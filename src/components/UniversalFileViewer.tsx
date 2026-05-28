/**
 * UniversalFileViewer – A comprehensive in-app document viewer for FileForge
 *
 * Supports:
 *   Images  → Native <Image> with pinch-to-zoom and error fallback
 *   Text    → Scrollable, selectable monospace text viewer
 *   PDF     → WebView-based renderer using pdf.js (CDN) with offline fallback
 *   HTML    → WebView renderer for converted HTML files
 *   Audio   → Beautiful metadata card with "Play in Music App" button
 *   Video   → Beautiful metadata card with "Play in Video App" button
 *   Office  → Metadata card with "Open with System App" button
 *   Generic → File info card with "Open Externally" button
 */
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  Platform,
  Clipboard,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import { readAsStringAsync, getInfoAsync, EncodingType } from '../utils/fs';

// ─── Constants ───────────────────────────────────────────────────────────────
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const MAX_PDF_BASE64_SIZE = 20_000_000; // ~15 MB PDF → ~20 MB base64

// ─── File-type detection sets ────────────────────────────────────────────────
const IMAGE_EXTS = new Set([
  'png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'ico',
  'tiff', 'tif', 'heic', 'heif', 'avif', 'apng', 'svg',
]);

const TEXT_EXTS = new Set([
  'txt', 'md', 'markdown', 'json', 'xml', 'csv',
  'yaml', 'yml', 'toml', 'rst', 'tex', 'rtf',
  'log', 'ini', 'cfg', 'conf', 'properties', 'env',
]);

const HTML_EXTS = new Set(['html', 'htm']);

const AUDIO_EXTS = new Set([
  'mp3', 'wav', 'm4a', 'ogg', 'flac', 'aac',
  'opus', 'wma', 'aiff', 'ape', 'amr', 'mid',
]);

const VIDEO_EXTS = new Set([
  'mp4', 'avi', 'mov', 'mkv', 'webm', '3gp',
  'flv', 'wmv', 'ogv', 'ts', 'mts', 'm2ts',
  'vob', 'mpg', 'mpeg', 'm4v', 'asf',
]);

// ─── Type inference ──────────────────────────────────────────────────────────
type ViewerType =
  | 'image'
  | 'text'
  | 'pdf'
  | 'html'
  | 'audio'
  | 'video'
  | 'generic';

function detectViewerType(ext: string): ViewerType {
  const e = ext.toLowerCase();
  if (IMAGE_EXTS.has(e)) return 'image';
  if (TEXT_EXTS.has(e)) return 'text';
  if (e === 'pdf') return 'pdf';
  if (HTML_EXTS.has(e)) return 'html';
  if (AUDIO_EXTS.has(e)) return 'audio';
  if (VIDEO_EXTS.has(e)) return 'video';
  return 'generic';
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatFileUri(path: string | null | undefined): string {
  if (!path) return '';
  if (
    path.startsWith('file://') ||
    path.startsWith('content://') ||
    path.startsWith('http')
  )
    return path;
  return `file://${path}`;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFormatIcon(ext: string): keyof typeof Ionicons.glyphMap {
  const e = ext.toLowerCase();
  if (IMAGE_EXTS.has(e)) return 'image';
  if (e === 'pdf') return 'document-text';
  if (AUDIO_EXTS.has(e)) return 'musical-notes';
  if (VIDEO_EXTS.has(e)) return 'videocam';
  if (['docx', 'doc', 'odt', 'rtf'].includes(e)) return 'document-text';
  if (['xlsx', 'xls', 'ods', 'csv'].includes(e)) return 'grid';
  if (['pptx', 'ppt', 'odp'].includes(e)) return 'easel';
  if (['zip', 'tar', 'gz', '7z', 'rar', 'bz2', 'xz'].includes(e)) return 'file-tray-stacked';
  if (['ttf', 'otf', 'woff', 'woff2'].includes(e)) return 'text';
  return 'document';
}

// ─── PDF viewer HTML generator ───────────────────────────────────────────────
function createPdfViewerHtml(base64Data: string): string {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=5,user-scalable=yes">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;padding:8px}
.ld{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:80vh;color:#64748B}
.sp{width:36px;height:36px;border:3px solid #E2E8F0;border-top-color:#E03E3E;border-radius:50%;animation:r .7s linear infinite;margin-bottom:14px}
@keyframes r{to{transform:rotate(360deg)}}
.lt{font-size:13px;font-weight:500}
canvas{display:block;margin:0 auto 6px;max-width:100%;background:#fff;border-radius:6px;box-shadow:0 1px 8px rgba(0,0,0,0.07)}
.pl{text-align:center;font-size:10px;color:#94A3B8;margin-bottom:16px;font-weight:600;letter-spacing:0.3px}
.er{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;text-align:center;padding:24px;color:#64748B}
.ei{font-size:44px;margin-bottom:10px}
.et{font-size:15px;font-weight:600;color:#0F172A;margin-bottom:6px}
.es{font-size:12px;line-height:1.6}
</style>
</head>
<body>
<div id="ld" class="ld"><div class="sp"></div><div class="lt">Rendering PDF pages…</div></div>
<div id="vw" style="display:none"></div>
<div id="er" class="er" style="display:none">
<div class="ei">📄</div>
<div class="et">PDF Preview Unavailable Offline</div>
<div class="es">Internet is needed for the built-in PDF renderer.<br>Use the <b>Save</b> or <b>Share</b> button to open this PDF in your device's viewer.</div>
</div>
<script>
(function(){
  var s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  s.onload=function(){
    try{
      var raw=atob(document.getElementById('b64').textContent);
      var arr=new Uint8Array(raw.length);
      for(var i=0;i<raw.length;i++)arr[i]=raw.charCodeAt(i);
      pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      pdfjsLib.getDocument({data:arr}).promise.then(function(pdf){
        document.getElementById('ld').style.display='none';
        var v=document.getElementById('vw');v.style.display='block';
        var rp=function(n){
          if(n>pdf.numPages)return;
          pdf.getPage(n).then(function(pg){
            var cw=document.body.clientWidth-16;
            var vp1=pg.getViewport({scale:1});
            var sc=Math.min(cw/vp1.width,2);
            var vp=pg.getViewport({scale:sc});
            var c=document.createElement('canvas');
            c.width=vp.width;c.height=vp.height;
            v.appendChild(c);
            var l=document.createElement('div');
            l.className='pl';l.textContent='Page '+n+' of '+pdf.numPages;
            v.appendChild(l);
            pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise.then(function(){rp(n+1)});
          });
        };
        rp(1);
      }).catch(function(){
        document.getElementById('ld').style.display='none';
        document.getElementById('er').style.display='flex';
      });
    }catch(e){
      document.getElementById('ld').style.display='none';
      document.getElementById('er').style.display='flex';
    }
  };
  s.onerror=function(){
    document.getElementById('ld').style.display='none';
    document.getElementById('er').style.display='flex';
  };
  document.head.appendChild(s);
})();
</script>
<script id="b64" type="text/plain">${base64Data}</script>
</body>
</html>`;
}

// ─── Component Props ─────────────────────────────────────────────────────────
interface UniversalFileViewerProps {
  /** Absolute URI to the converted output file */
  uri: string;
  /** Display name of the file including extension */
  fileName: string;
  /** Optional URI of the original input file (for fallback preview) */
  originalUri?: string;
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function UniversalFileViewer({
  uri,
  fileName,
  originalUri,
}: UniversalFileViewerProps) {
  const ext = (fileName.split('.').pop() ?? '').toLowerCase();
  const viewerType = detectViewerType(ext);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState(0);

  // Viewer-specific content
  const [textContent, setTextContent] = useState('');
  const [pdfBase64, setPdfBase64] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [imageError, setImageError] = useState(false);
  const [currentImageUri, setCurrentImageUri] = useState(uri);
  const [copied, setCopied] = useState(false);

  // ─── Load file content on mount ──────────────────────────────────────────
  const loadContent = useCallback(async () => {
    setLoading(true);
    setError(null);
    setImageError(false);
    setCurrentImageUri(uri);

    try {
      const info = await getInfoAsync(uri);
      if (info.exists) {
        setFileSize((info as any).size ?? 0);
      }

      switch (viewerType) {
        case 'text': {
          const text = await readAsStringAsync(uri);
          setTextContent(text);
          break;
        }
        case 'pdf': {
          const b64 = await readAsStringAsync(uri, {
            encoding: EncodingType.Base64,
          });
          if (b64.length > MAX_PDF_BASE64_SIZE) {
            setError('pdf-too-large');
          } else {
            setPdfBase64(b64);
          }
          break;
        }
        case 'html': {
          const html = await readAsStringAsync(uri);
          setHtmlContent(html);
          break;
        }
      }
    } catch (err: any) {
      console.error('[UniversalFileViewer] Load error:', err);
      setError(err?.message ?? 'Failed to load file preview');
    } finally {
      setLoading(false);
    }
  }, [uri, viewerType]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  // ─── Open externally handler ─────────────────────────────────────────────
  const handleOpenExternally = async () => {
    try {
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: '*/*',
          dialogTitle: `Open ${fileName}`,
        });
      }
    } catch {
      // Silently ignore share failures
    }
  };

  // ─── Loading state ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={s.loadingBox}>
        <ActivityIndicator size="large" color="#E03E3E" />
        <Text style={s.loadingLabel}>Loading preview…</Text>
      </View>
    );
  }

  // ─── Error state ────────────────────────────────────────────────────────
  if (error && error !== 'pdf-too-large') {
    return (
      <View style={s.centerBox}>
        <MetadataCard
          iconName="alert-circle"
          title={fileName}
          subtitle={`Preview Error`}
          details={[
            { label: 'Format', value: ext.toUpperCase() },
            { label: 'Error', value: error },
          ]}
          actionLabel="Open with System App"
          actionIcon="open-outline"
          onAction={handleOpenExternally}
        />
      </View>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // IMAGE VIEWER
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewerType === 'image') {
    if (imageError) {
      return (
        <View style={s.centerBox}>
          <MetadataCard
            iconName="image"
            title={fileName}
            subtitle={`${ext.toUpperCase()} Image • ${formatSize(fileSize)}`}
            details={[
              { label: 'Format', value: ext.toUpperCase() },
              { label: 'Size', value: formatSize(fileSize) },
            ]}
            actionLabel="Open with System Viewer"
            actionIcon="open-outline"
            onAction={handleOpenExternally}
          />
        </View>
      );
    }

    return (
      <ScrollView
        contentContainerStyle={s.imageScrollBox}
        maximumZoomScale={5}
        minimumZoomScale={1}
        showsVerticalScrollIndicator={false}
        bounces
      >
        <Image
          source={{ uri: formatFileUri(currentImageUri) }}
          style={s.image}
          resizeMode="contain"
          onError={() => {
            if (currentImageUri !== originalUri && originalUri) {
              setCurrentImageUri(originalUri);
            } else {
              setImageError(true);
            }
          }}
        />
      </ScrollView>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // TEXT VIEWER
  // ═══════════════════════════════════════════════════════════════════════════
  const handleCopyText = () => {
    if (!textContent) return;
    Clipboard.setString(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (viewerType === 'text') {
    return (
      <View style={{ flex: 1, backgroundColor: '#1E293B' }}>
        {/* Copy Floating Header Bar */}
        <View style={s.textHeaderBar}>
          <View style={s.textHeaderLeft}>
            <Ionicons name="document-text-outline" size={16} color="#94A3B8" />
            <Text style={s.textHeaderTitle} numberOfLines={1}>{fileName}</Text>
          </View>
          <TouchableOpacity
            style={[s.copyBtn, copied && s.copyBtnActive]}
            onPress={handleCopyText}
            activeOpacity={0.7}
          >
            <Ionicons
              name={copied ? "checkmark-circle-outline" : "copy-outline"}
              size={14}
              color="#FFFFFF"
            />
            <Text style={s.copyBtnText}>{copied ? "Copied!" : "Copy Text"}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={s.textScrollBox}
          showsVerticalScrollIndicator
        >
          <Text style={s.textContent} selectable>
            {textContent || '(Empty file)'}
          </Text>
        </ScrollView>
      </View>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PDF VIEWER (WebView + pdf.js)
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewerType === 'pdf') {
    // If base64 loaded OK → render via WebView
    if (pdfBase64 && error !== 'pdf-too-large') {
      return (
        <View style={s.webviewContainer}>
          <WebView
            source={{ html: createPdfViewerHtml(pdfBase64) }}
            style={s.webview}
            javaScriptEnabled
            domStorageEnabled
            originWhitelist={['*']}
            mixedContentMode="compatibility"
            startInLoadingState
            renderLoading={() => (
              <View style={[s.webviewLoadingOverlay]}>
                <ActivityIndicator size="large" color="#E03E3E" />
                <Text style={s.loadingLabel}>Rendering PDF…</Text>
              </View>
            )}
            onError={() => {
              // WebView itself failed, not pdf.js – show fallback
            }}
            scalesPageToFit={Platform.OS === 'android'}
          />
        </View>
      );
    }

    // Fallback: show original source image if the PDF was converted from an image
    const origExt = (originalUri?.split('.').pop() ?? '').toLowerCase();
    if (originalUri && IMAGE_EXTS.has(origExt)) {
      return (
        <ScrollView contentContainerStyle={s.imageScrollBox}>
          <Image
            source={{ uri: formatFileUri(originalUri) }}
            style={s.image}
            resizeMode="contain"
          />
          <View style={s.pdfFallbackBanner}>
            <Ionicons name="document-text" size={14} color="#E03E3E" />
            <Text style={s.pdfFallbackLabel}>
              PDF created from this image
            </Text>
          </View>
        </ScrollView>
      );
    }

    // Final fallback: metadata card
    return (
      <View style={s.centerBox}>
        <MetadataCard
          iconName="document-text"
          title={fileName}
          subtitle={`PDF Document • ${formatSize(fileSize)}`}
          details={[
            { label: 'Format', value: 'PDF (Portable Document Format)' },
            { label: 'Size', value: formatSize(fileSize) },
          ]}
          actionLabel="Open with PDF Viewer"
          actionIcon="open-outline"
          onAction={handleOpenExternally}
        />
      </View>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // HTML VIEWER
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewerType === 'html') {
    if (htmlContent) {
      return (
        <View style={s.webviewContainer}>
          <WebView
            source={{ html: htmlContent }}
            style={s.webview}
            javaScriptEnabled
            domStorageEnabled
            originWhitelist={['*']}
          />
        </View>
      );
    }
    return (
      <View style={s.centerBox}>
        <MetadataCard
          iconName="code-slash"
          title={fileName}
          subtitle={`HTML Document • ${formatSize(fileSize)}`}
          details={[{ label: 'Size', value: formatSize(fileSize) }]}
          actionLabel="Open in Browser"
          actionIcon="globe-outline"
          onAction={handleOpenExternally}
        />
      </View>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // AUDIO METADATA VIEWER
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewerType === 'audio') {
    return (
      <View style={s.centerBox}>
        <View style={s.mediaCard}>
          <View style={s.audioIconCircle}>
            <Ionicons name="musical-notes" size={44} color="#FFFFFF" />
          </View>
          <Text style={s.mediaTitle} numberOfLines={2}>
            {fileName}
          </Text>
          <Text style={s.mediaSubtitle}>
            {ext.toUpperCase()} Audio • {formatSize(fileSize)}
          </Text>

          {/* Decorative waveform */}
          <View style={s.waveformRow}>
            {[8, 16, 24, 18, 12, 20, 28, 22, 14, 8, 16, 24, 18, 12, 20, 8].map(
              (h, i) => (
                <View
                  key={i}
                  style={[s.waveformBar, { height: h }]}
                />
              ),
            )}
          </View>

          <TouchableOpacity
            style={s.actionBtn}
            onPress={handleOpenExternally}
            activeOpacity={0.8}
          >
            <Ionicons
              name="play-circle-outline"
              size={18}
              color="#FFFFFF"
            />
            <Text style={s.actionBtnText}>Play in Music App</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VIDEO METADATA VIEWER
  // ═══════════════════════════════════════════════════════════════════════════
  if (viewerType === 'video') {
    return (
      <View style={s.centerBox}>
        <View style={s.mediaCard}>
          <View style={s.videoIconCircle}>
            <Ionicons name="videocam" size={44} color="#FFFFFF" />
          </View>
          <Text style={s.mediaTitle} numberOfLines={2}>
            {fileName}
          </Text>
          <Text style={s.mediaSubtitle}>
            {ext.toUpperCase()} Video • {formatSize(fileSize)}
          </Text>

          <View style={s.detailsGrid}>
            <DetailItem label="Format" value={ext.toUpperCase()} />
            <DetailItem label="Size" value={formatSize(fileSize)} />
          </View>

          <TouchableOpacity
            style={s.actionBtn}
            onPress={handleOpenExternally}
            activeOpacity={0.8}
          >
            <Ionicons
              name="play-circle-outline"
              size={18}
              color="#FFFFFF"
            />
            <Text style={s.actionBtnText}>Play in Video App</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // GENERIC / OFFICE / ARCHIVE / FONT VIEWER
  // ═══════════════════════════════════════════════════════════════════════════
  const iconName = getFormatIcon(ext);
  return (
    <View style={s.centerBox}>
      <MetadataCard
        iconName={iconName}
        title={fileName}
        subtitle={`${ext.toUpperCase()} File • ${formatSize(fileSize)}`}
        details={[
          { label: 'Format', value: ext.toUpperCase() },
          { label: 'Size', value: formatSize(fileSize) },
        ]}
        actionLabel="Open with System App"
        actionIcon="open-outline"
        onAction={handleOpenExternally}
      />
    </View>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

interface DetailItemProps {
  label: string;
  value: string;
}
function DetailItem({ label, value }: DetailItemProps) {
  return (
    <View style={s.detailItem}>
      <Text style={s.detailLabel}>{label}</Text>
      <Text style={s.detailValue}>{value}</Text>
    </View>
  );
}

interface MetadataCardProps {
  iconName: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  details?: { label: string; value: string }[];
  actionLabel?: string;
  actionIcon?: keyof typeof Ionicons.glyphMap;
  onAction?: () => void;
}

function MetadataCard({
  iconName,
  title,
  subtitle,
  details,
  actionLabel,
  actionIcon,
  onAction,
}: MetadataCardProps) {
  return (
    <View style={s.metaCard}>
      <View style={s.metaIconCircle}>
        <Ionicons name={iconName} size={48} color="#E03E3E" />
      </View>

      <Text style={s.metaTitle} numberOfLines={2}>
        {title}
      </Text>
      <Text style={s.metaSubtitle}>{subtitle}</Text>

      {details && details.length > 0 && (
        <View style={s.detailsGrid}>
          {details.map((d, i) => (
            <DetailItem key={i} label={d.label} value={d.value} />
          ))}
        </View>
      )}

      {actionLabel && onAction && (
        <TouchableOpacity
          style={s.actionBtn}
          onPress={onAction}
          activeOpacity={0.8}
        >
          {actionIcon && (
            <Ionicons name={actionIcon} size={16} color="#FFFFFF" />
          )}
          <Text style={s.actionBtnText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  // Layout containers
  loadingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
    gap: 12,
  },
  loadingLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 4,
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  // ─── Image viewer ──────────────────────────
  imageScrollBox: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F172A',
    padding: 4,
  },
  image: {
    width: SCREEN_WIDTH - 8,
    height: SCREEN_WIDTH * 1.2,
    borderRadius: 6,
  },

  // ─── Text viewer ──────────────────────────
  textScrollBox: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#1E293B',
  },
  textContent: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12,
    color: '#E2E8F0',
    lineHeight: 19,
  },

  // ─── WebView (PDF / HTML) ──────────────────
  webviewContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  webviewLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  // ─── PDF fallback banner ───────────────────
  pdfFallbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(224, 62, 62, 0.08)',
    borderRadius: 8,
    marginTop: 12,
    marginBottom: 8,
  },
  pdfFallbackLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E03E3E',
  },

  // ─── Media cards (audio/video) ─────────────
  mediaCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  audioIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E03E3E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  videoIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  mediaTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 4,
  },
  mediaSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 20,
  },

  // ─── Waveform (audio) ─────────────────────
  waveformRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    height: 36,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  waveformBar: {
    width: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
  },

  // ─── Metadata card ────────────────────────
  metaCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  metaIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  metaTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 4,
  },
  metaSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 20,
  },

  // ─── Details grid ──────────────────────────
  detailsGrid: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    marginBottom: 20,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
    maxWidth: '55%',
    textAlign: 'right',
  },

  // ─── Action button ─────────────────────────
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#E03E3E',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '100%',
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  textHeaderBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0F172A',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  textHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    marginRight: 12,
  },
  textHeaderTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E03E3E',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  copyBtnActive: {
    backgroundColor: '#10B981',
  },
  copyBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

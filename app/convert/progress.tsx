import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated,
  Dimensions, Alert, ScrollView, Modal, Image, Platform,
} from 'react-native';
import * as Sharing from 'expo-sharing';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { File, Directory } from 'expo-file-system';
import { StorageAccessFramework } from 'expo-file-system/legacy';
import * as MediaLibrary from 'expo-media-library';
import Theme from '../../src/theme';
import { useConversionStore } from '../../src/store/conversionStore';
import { readAsStringAsync, writeAsStringAsync, EncodingType } from '../../src/utils/fs';
import ProgressRing from '../../src/components/ui/ProgressRing';
import UniversalFileViewer from '../../src/components/UniversalFileViewer';

const { width, height: SCREEN_HEIGHT } = Dimensions.get('window');
const RING_SIZE = 160;

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

function isTextFormat(ext: string): boolean {
  const t = ext.toLowerCase();
  return ['txt', 'md', 'markdown', 'html', 'htm', 'json', 'xml', 'csv', 'yaml', 'yml', 'toml'].includes(t);
}

function isImageFormat(ext: string): boolean {
  const t = ext.toLowerCase();
  return ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'ico'].includes(t);
}

function formatFileUri(path: string | null): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  if (path.startsWith('file://')) {
    return path;
  }
  if (path.startsWith('content://')) {
    return path;
  }
  if (path.startsWith('file:/')) {
    return `file://${path.substring(6)}`;
  }
  return `file://${path}`;
}

export default function ProgressScreen() {
  const router = useRouter();
  const { status, activeJob, resetJob } = useConversionStore();
  const successAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Preview Modal States
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>('');
  const [previewExt, setPreviewExt] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const [originalUri, setOriginalUri] = useState<string>('');

  const progress = activeJob?.progress ?? 0;

  useEffect(() => {
    if (status === 'done') {
      Animated.spring(successAnim, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 150 }).start();
    }
  }, [status]);

  useEffect(() => {
    if (status === 'converting') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.05, duration: 900, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1,    duration: 900, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [status]);



  const handleShareFile = async (filePath: string) => {
    const canShare = await Sharing.isAvailableAsync();
    if (!canShare) {
      Alert.alert('Sharing not available on this device');
      return;
    }
    try {
      await Sharing.shareAsync(filePath, {
        mimeType: '*/*',
        dialogTitle: 'Share Converted File',
      });
    } catch (e) {
      Alert.alert('Share Failed', 'Failed to share the file.');
    }
  };

  const handleDownloadFile = async (filePath: string, fileName: string) => {
    setIsSaving(true);
    try {
      const ext = fileName.split('.').pop()?.toLowerCase() ?? '';

      // 1. iOS: Use Share sheet which natively offers "Save Image", "Save Video", and "Save to Files"
      if (Platform.OS === 'ios') {
        const canShare = await Sharing.isAvailableAsync();
        if (canShare) {
          await Sharing.shareAsync(filePath, {
            mimeType: '*/*',
            dialogTitle: `Save ${fileName}`,
          });
        } else {
          Alert.alert('Error', 'Unable to save/share files on this device.');
        }
        setIsSaving(false);
        return;
      }

      // 2. Android: Use SAF StorageAccessFramework to write directly to the content URI!
      // This bypasses new File(filePath).copy(destFile) which fails with Content URIs.
      const dir = await Directory.pickDirectoryAsync();
      if (dir) {
        let mimeType = 'application/octet-stream';
        if (ext === 'pdf') mimeType = 'application/pdf';
        else if (ext === 'txt') mimeType = 'text/plain';
        else if (ext === 'csv') mimeType = 'text/csv';
        else if (ext === 'json') mimeType = 'application/json';
        else if (ext === 'zip') mimeType = 'application/zip';
        else if (ext === 'mp3') mimeType = 'audio/mpeg';
        else if (ext === 'png') mimeType = 'image/png';
        else if (ext === 'jpg' || ext === 'jpeg') mimeType = 'image/jpeg';
        else if (ext === 'gif') mimeType = 'image/gif';
        else if (ext === 'webp') mimeType = 'image/webp';
        else if (ext === 'mp4') mimeType = 'video/mp4';

        // Create the file via StorageAccessFramework using dir.uri
        const fileUri = await StorageAccessFramework.createFileAsync(
          dir.uri,
          fileName,
          mimeType
        );

        // Read original file as base64
        const fileContent = await readAsStringAsync(filePath, { encoding: EncodingType.Base64 });

        // Write directly to content URI using StorageAccessFramework
        await StorageAccessFramework.writeAsStringAsync(fileUri, fileContent, { encoding: EncodingType.Base64 });

        Alert.alert('Success', `Successfully saved "${fileName}" to your selected folder!`);
      }
    } catch (err: any) {
      console.error('Download Failed:', err);
      Alert.alert('Download Failed', err?.message ?? 'Failed to save file.');
    } finally {
      setIsSaving(false);
    }
  };

  const openPreview = async (filePath: string, fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
    setPreviewUri(filePath);
    setPreviewName(fileName);
    setPreviewExt(ext);

    // Find the matching original input file path for fallback preview
    const matchingInput = activeJob?.inputs?.find(inp => {
      const inpBase = inp.name.split('.').slice(0, -1).join('.');
      const outBase = fileName.split('.').slice(0, -1).join('.');
      return inpBase === outBase;
    });
    const original = matchingInput ? matchingInput.uri : (activeJob?.inputPath || filePath);
    setOriginalUri(original);

    setIsPreviewOpen(true);
  };

  const handleDone = () => {
    resetJob();
    router.replace('/(tabs)/convert');
  };

  const isConverting = status === 'converting';
  const isDone = status === 'done';
  const isError = status === 'error';

  const ringColor = isError ? Theme.colors.error : isDone ? Theme.colors.success : Theme.colors.accent;

  const isMultiple = activeJob && activeJob.inputs && activeJob.inputs.length > 1;

  return (
    <View style={styles.container}>
      {/* ─── Main Rings Progress Layout ─── */}
      {!isDone || !isMultiple ? (
        <Animated.View style={[styles.ringWrapper, { transform: [{ scale: pulseAnim }] }]}>
          <ProgressRing
            progress={progress}
            size={RING_SIZE}
            color={ringColor}
            label={isDone ? ' ' : undefined}
          />
          {isDone ? (
            <Animated.View style={[styles.ringCenterOverlay, { transform: [{ scale: successAnim }] }]}>
              <Ionicons name="checkmark-circle" size={56} color={Theme.colors.success} />
            </Animated.View>
          ) : isError ? (
            <View style={styles.ringCenterOverlay}>
              <Ionicons name="close-circle" size={56} color={Theme.colors.error} />
            </View>
          ) : null}
        </Animated.View>
      ) : (
        /* Multi Batch Finished Banner */
        <Animated.View style={[styles.batchDoneHeader, { transform: [{ scale: successAnim }] }]}>
          <View style={styles.batchDoneHeaderLeft}>
            <View style={styles.batchSuccessBadge}>
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.batchDoneTitle}>Batch Completed!</Text>
              <Text style={styles.batchDoneSubtitle}>All {activeJob.inputs?.length} files converted successfully.</Text>
            </View>
          </View>
        </Animated.View>
      )}

      {/* Progress Status Message */}
      <Text style={styles.statusMsg}>{activeJob?.progressMessage ?? 'Preparing…'}</Text>

      {/* ─── Conversions Card / Batch List ─── */}
      {activeJob && (
        <View style={[styles.fileCard, isMultiple && isDone && { flex: 1, maxHeight: SCREEN_HEIGHT * 0.45 }]}>
          {/* Scroll List of Converted Files if Done & Multiple */}
          {isMultiple && isDone && activeJob.outputs && activeJob.outputs.length > 0 ? (
            <View style={{ flex: 1 }}>
              <Text style={styles.batchListHeader}>Converted Outputs ({activeJob.outputs.length})</Text>
              <ScrollView showsVerticalScrollIndicator={false} style={styles.batchScroll}>
                {activeJob.outputs.map((out, idx) => (
                  <View key={`${out.uri}_${idx}`} style={styles.batchOutRow}>
                    <View style={styles.batchOutMeta}>
                      <Text style={styles.batchOutName} numberOfLines={1}>{out.name}</Text>
                      <Text style={styles.batchOutDetails}>
                        {formatSize(out.size)} • {formatDuration(out.durationMs)}
                      </Text>
                    </View>
                    <View style={styles.batchOutActions}>
                      <TouchableOpacity
                        style={styles.batchRowActionBtn}
                        onPress={() => openPreview(out.uri, out.name)}
                        activeOpacity={0.75}
                      >
                        <Ionicons name="eye-outline" size={15} color="#E03E3E" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.batchRowActionBtn, { backgroundColor: 'rgba(59, 130, 246, 0.08)' }]}
                        onPress={() => handleDownloadFile(out.uri, out.name)}
                        activeOpacity={0.75}
                      >
                        <Ionicons name="cloud-download-outline" size={15} color="#3B82F6" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.batchRowActionBtn, { backgroundColor: '#F1F5F9' }]}
                        onPress={() => handleShareFile(out.uri)}
                        activeOpacity={0.75}
                      >
                        <Ionicons name="share-social-outline" size={15} color="#475569" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>
          ) : (
            /* Standard Single File / Loading details card */
            <View>
              <View style={styles.fileRow}>
                <Ionicons name="document" size={16} color={Theme.colors.textMuted} />
                <Text style={styles.fileCardText} numberOfLines={1}>{activeJob.inputName}</Text>
              </View>
              <View style={styles.conversionRow}>
                <View style={styles.formatBadge}>
                  <Text style={styles.formatBadgeText}>{(activeJob?.inputFormat || '').toUpperCase()}</Text>
                </View>
                <Ionicons name="arrow-forward" size={14} color={Theme.colors.textMuted} />
                <View style={[styles.formatBadge, { backgroundColor: 'rgba(224, 62, 62, 0.08)', borderColor: 'rgba(224, 62, 62, 0.15)' }]}>
                  <Text style={[styles.formatBadgeText, { color: Theme.colors.accent }]}>
                    {(activeJob?.outputFormat || '').toUpperCase()}
                  </Text>
                </View>
              </View>

              {/* Single Result Details */}
              {isDone && activeJob.result && (
                <View style={styles.resultInfo}>
                  <View style={styles.resultItem}>
                    <Ionicons name="document-outline" size={13} color={Theme.colors.success} />
                    <Text style={styles.resultText}>{formatSize(activeJob.result.outputSize)}</Text>
                  </View>
                  <View style={styles.resultItem}>
                    <Ionicons name="time-outline" size={13} color={Theme.colors.success} />
                    <Text style={styles.resultText}>{formatDuration(activeJob.result.durationMs)}</Text>
                  </View>
                </View>
              )}
            </View>
          )}

          {/* Error Information Panel */}
          {isError && activeJob.error && (
            <View style={styles.errorBox}>
              <Ionicons name="warning" size={14} color={Theme.colors.error} />
              <Text style={styles.errorText} numberOfLines={3}>{activeJob.error}</Text>
            </View>
          )}
        </View>
      )}

      {/* ─── Bottom Actions Panel ─── */}
      {isDone && (
        <View style={styles.actions}>
          {!isMultiple && activeJob?.result && (
            <View style={styles.actionRowGrid}>
              {/* Preview Single Converted File Button */}
              <TouchableOpacity
                style={[styles.previewBtn, { flex: 1 }]}
                onPress={() => openPreview(activeJob.result!.outputPath, activeJob.inputName.split('.')[0] + '.' + activeJob.outputFormat.toLowerCase())}
                activeOpacity={0.85}
              >
                <Ionicons name="eye-outline" size={18} color="#E03E3E" />
                <Text style={styles.previewBtnText}>Preview</Text>
              </TouchableOpacity>

              {/* Download File Button */}
              <TouchableOpacity
                style={[styles.downloadBtn, { flex: 1 }]}
                onPress={() => handleDownloadFile(activeJob.result!.outputPath, activeJob.inputName.split('.')[0] + '.' + activeJob.outputFormat.toLowerCase())}
                disabled={isSaving}
                activeOpacity={0.85}
              >
                <Ionicons name="cloud-download-outline" size={18} color="#3B82F6" />
                <Text style={styles.downloadBtnText}>{isSaving ? 'Saving…' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
          )}

          {!isMultiple && activeJob?.result && (
            <TouchableOpacity
              style={styles.shareBtn}
              onPress={() => handleShareFile(activeJob.result!.outputPath)}
              activeOpacity={0.85}
            >
              <Ionicons name="share-outline" size={20} color="#fff" />
              <Text style={styles.shareBtnText}>Share File</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.doneBtn} onPress={handleDone} activeOpacity={0.85}>
            <Text style={styles.doneBtnText}>Convert More Files</Text>
          </TouchableOpacity>
        </View>
      )}

      {isError && (
        <TouchableOpacity style={styles.retryBtn} onPress={handleDone} activeOpacity={0.85}>
          <Ionicons name="refresh" size={18} color="#fff" />
          <Text style={styles.shareBtnText}>Try Again</Text>
        </TouchableOpacity>
      )}

      {/* ─── INTERACTIVE FILE PREVIEW MODAL ─── */}
      <Modal
        visible={isPreviewOpen}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setIsPreviewOpen(false)}
      >
        <View style={styles.previewModalContainer}>
          {/* Header */}
          <View style={styles.previewHeader}>
            <View style={styles.previewHeaderLeft}>
              <View style={styles.previewFormatBadge}>
                <Text style={styles.previewFormatBadgeText}>{previewExt.toUpperCase()}</Text>
              </View>
              <Text style={styles.previewTitle} numberOfLines={1}>{previewName}</Text>
            </View>
            <TouchableOpacity onPress={() => setIsPreviewOpen(false)} style={styles.previewCloseBtn}>
              <Ionicons name="close" size={22} color="#0F172A" />
            </TouchableOpacity>
          </View>

          {/* Body Viewer – Universal Document Viewer */}
          <View style={styles.previewBody}>
            {previewUri ? (
              <UniversalFileViewer
                uri={previewUri}
                fileName={previewName}
                originalUri={originalUri}
              />
            ) : null}
          </View>

          {/* Footer Share & Download */}
          <View style={styles.previewFooter}>
            <View style={styles.previewFooterRow}>
              {/* Save/Download Button in Preview */}
              <TouchableOpacity
                style={styles.previewDownloadBtn}
                onPress={() => previewUri && handleDownloadFile(previewUri, previewName)}
                disabled={isSaving}
                activeOpacity={0.85}
              >
                <Ionicons name="cloud-download-outline" size={18} color="#E03E3E" style={{ marginRight: 6 }} />
                <Text style={styles.previewDownloadBtnText}>{isSaving ? 'Saving…' : 'Save Locally'}</Text>
              </TouchableOpacity>

              {/* Share Button in Preview */}
              <TouchableOpacity
                style={styles.previewShareBtn}
                onPress={() => previewUri && handleShareFile(previewUri)}
                activeOpacity={0.85}
              >
                <Ionicons name="share-social-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.previewShareBtnText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: Theme.colors.background,
    alignItems: 'center', justifyContent: 'center', padding: 24,
  },

  // Single Ring Progress layout
  ringWrapper: {
    width: RING_SIZE, height: RING_SIZE, marginBottom: 24,
    alignItems: 'center', justifyContent: 'center',
    position: 'relative',
  },
  ringCenterOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Multi Batch completion header banner
  batchDoneHeader: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 24,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  batchDoneHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batchSuccessBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  batchDoneTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  batchDoneSubtitle: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },

  statusMsg: {
    fontSize: 14, color: Theme.colors.textSecondary,
    fontWeight: '500', marginBottom: 24, textAlign: 'center',
  },

  // Conversions card / batch lists
  fileCard: {
    width: '100%', backgroundColor: Theme.colors.surface,
    borderRadius: 18, padding: 16,
    borderWidth: 1, borderColor: Theme.colors.border,
    marginBottom: 24,
  },
  fileRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  fileCardText: { flex: 1, fontSize: 13, color: Theme.colors.textSecondary },
  conversionRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  formatBadge: {
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1, borderColor: Theme.colors.border,
  },
  formatBadgeText: { fontSize: 12, fontWeight: '700', color: Theme.colors.textSecondary },

  resultInfo: { flexDirection: 'row', gap: 16, marginTop: 14, paddingTop: 14,
    borderTopWidth: 1, borderTopColor: Theme.colors.divider },
  resultItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  resultText: { fontSize: 13, color: Theme.colors.success, fontWeight: '600' },

  // Batch completion list styles
  batchListHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  batchScroll: {
    width: '100%',
  },
  batchOutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
    padding: 12,
    marginBottom: 8,
  },
  batchOutMeta: {
    flex: 1,
    marginRight: 10,
  },
  batchOutName: {
    fontSize: 13,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
  },
  batchOutDetails: {
    fontSize: 11,
    color: Theme.colors.textMuted,
    marginTop: 3,
  },
  batchOutActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  batchRowActionBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: 'rgba(224, 62, 62, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  errorBox: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8,
    backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: 10,
    padding: 10, marginTop: 14,
  },
  errorText: { flex: 1, fontSize: 12, color: Theme.colors.error, lineHeight: 18 },

  // Actions panel
  actions: { width: '100%', gap: 10 },
  actionRowGrid: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    marginBottom: 2,
  },
  previewBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: 'rgba(224, 62, 62, 0.06)', borderRadius: 14, paddingVertical: 14,
    borderWidth: 1, borderColor: 'rgba(224, 62, 62, 0.15)',
  },
  previewBtnText: { fontSize: 14, fontWeight: '700', color: '#E03E3E' },
  downloadBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: 'rgba(59, 130, 246, 0.06)', borderRadius: 14, paddingVertical: 14,
    borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.15)',
  },
  downloadBtnText: { fontSize: 14, fontWeight: '700', color: '#3B82F6' },
  shareBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: Theme.colors.primary, borderRadius: 14, paddingVertical: 15,
    shadowColor: Theme.colors.primary, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25, shadowRadius: 14, elevation: 6,
  },
  shareBtnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  doneBtn: {
    borderRadius: 14, paddingVertical: 14,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1, borderColor: Theme.colors.border,
    alignItems: 'center',
  },
  doneBtnText: { fontSize: 15, fontWeight: '600', color: Theme.colors.textSecondary },
  retryBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: Theme.colors.error, borderRadius: 14, paddingVertical: 15,
    width: '100%',
  },

  // ─── INTERACTIVE PREVIEW MODAL STYLING ───
  previewModalContainer: {
    flex: 1,
    backgroundColor: '#0A0C1B', // Dark theme for high-contrast viewing
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  previewHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  previewFormatBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: '#FFF5F5',
    borderWidth: 1,
    borderColor: 'rgba(224, 62, 62, 0.2)',
    marginRight: 8,
  },
  previewFormatBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#E03E3E',
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
    flex: 1,
  },
  previewCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewBody: {
    flex: 1,
    backgroundColor: '#0A0C1B',
  },
  centeredPreviewWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    padding: 20,
  },

  // Image Previewer
  imagePreviewWrapper: {
    flex: 1,
    width: '100%',
    padding: 16,
    backgroundColor: '#12142A', // Checkerboard backing simulator
  },
  imagePreview: {
    flex: 1,
    width: '100%',
  },

  // Text Previewer
  textPreviewScroll: {
    flexGrow: 1,
    backgroundColor: '#0A0B14',
    padding: 18,
  },
  textPreviewContent: {
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 12,
    lineHeight: 18,
    color: '#E2E8F0', // light grey text for dark scroll
  },

  // Audio Mock Player
  audioPlayerContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 24,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  audioPlayerDiskWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F1F5F9',
    borderWidth: 4,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  audioDisk: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioDiskPlaying: {
    borderColor: '#E03E3E',
    borderWidth: 2,
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 4,
    height: 36,
    marginBottom: 20,
  },
  waveformBar: {
    width: 3,
    borderRadius: 1.5,
  },
  audioTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 4,
    paddingHorizontal: 12,
  },
  audioArtist: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 20,
  },
  audioProgressBarBg: {
    width: '100%',
    height: 4,
    backgroundColor: '#F1F5F9',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  audioProgressFill: {
    height: 4,
    backgroundColor: '#E03E3E',
  },
  audioTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  audioTimeText: {
    fontSize: 10,
    color: '#94A3B8',
  },
  playerControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 8,
  },
  playerPlayBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E03E3E',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  playerMinorBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Video Mock Player
  videoPlayerContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  videoPlayerScreen: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000000',
    position: 'relative',
    marginBottom: 16,
  },
  videoThumbnail: {
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },
  videoPlayOverlay: {
    position: 'absolute',
    top: 0, bottom: 0, left: 0, right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoPlayBtnCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(224, 62, 62, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  videoControlsBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: 32,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  videoTrackBarBg: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 1.5,
  },
  videoTrackBarFill: {
    height: 3,
    backgroundColor: '#E03E3E',
    borderRadius: 1.5,
  },
  videoTimeText: {
    fontSize: 9,
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // PDF & General Inspectors
  pdfInspectorContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 24,
    alignItems: 'center',
  },
  pdfBadgeContainer: {
    width: 96,
    height: 96,
    borderRadius: 20,
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(224, 62, 62, 0.1)',
  },
  pdfThumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  pdfTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 6,
    paddingHorizontal: 8,
  },
  pdfSubtitle: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 24,
  },
  fileStatsCard: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.03)',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  statValText: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '600',
  },

  // General Inspector details
  inspectorContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 24,
    alignItems: 'center',
  },
  inspectorIconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(224, 62, 62, 0.15)',
  },
  inspectorText: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },

  // Fonts Map Specimen panel
  characterMapPanel: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginTop: 16,
  },
  charMapHeader: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  charMapText: {
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },

  // Archives Tree Panel preview
  archiveTreePanel: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginTop: 16,
  },
  treeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  treeText: {
    fontSize: 11,
    color: '#0F172A',
    fontWeight: '500',
  },

  // Preview Footer Share & Download
  previewFooter: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
  },
  previewFooterRow: {
    flexDirection: 'row',
    gap: 12,
  },
  previewDownloadBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F5',
    borderWidth: 1,
    borderColor: '#E03E3E',
    borderRadius: 14,
    paddingVertical: 14,
  },
  previewDownloadBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E03E3E',
  },
  previewShareBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E03E3E',
    borderRadius: 14,
    paddingVertical: 14,
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  previewShareBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

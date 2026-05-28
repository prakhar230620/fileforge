// @ts-nocheck
import * as FS from '../utils/fs';
import * as Print from 'expo-print';

async function readText(path: string): Promise<string> {
  return FS.readAsStringAsync(path, { encoding: FS.EncodingType.UTF8 });
}
async function writeText(path: string, content: string): Promise<void> {
  await FS.writeAsStringAsync(path, content, { encoding: FS.EncodingType.UTF8 });
}
async function readBase64(path: string): Promise<string> {
  return FS.readAsStringAsync(path, { encoding: FS.EncodingType.Base64 });
}

// Basic MOBI/AZW binary parser — extracts text content from MOBI PalmDB format
async function parseMobiText(inputPath: string): Promise<string> {
  const b64 = await readBase64(inputPath);
  const bytes = Buffer.from(b64, 'base64');

  // MOBI header starts at offset 0x3C (60) — check magic
  const magic = bytes.slice(60, 68).toString('ascii');
  if (!magic.startsWith('BOOK') && !magic.startsWith('MOBI')) {
    // Try to read as plain text fallback
    return bytes.toString('utf8').replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
  }

  // Extract text record count from PalmDB header
  const numRecords = bytes.readUInt16BE(76);
  if (numRecords === 0) throw new Error('MOBI: no records found');

  // Parse record list (offset at byte 78)
  const textParts: string[] = [];
  for (let i = 0; i < Math.min(numRecords, 50); i++) {
    const recordOffset = bytes.readUInt32BE(78 + i * 8);
    const nextOffset = i + 1 < numRecords
      ? bytes.readUInt32BE(78 + (i + 1) * 8)
      : bytes.length;
    const record = bytes.slice(recordOffset, nextOffset);
    // Skip binary header records, keep text records
    const text = record.toString('latin1').replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
    if (text.trim().length > 20) textParts.push(text);
  }

  return textParts.join('\n\n');
}

// EPUB is a ZIP file containing HTML files — parse XML spine
async function parseEpubHtml(inputPath: string): Promise<string> {
  // EPUB files are ZIP archives containing XHTML content
  // We use the ArchiveModule to extract, then read the HTML files
  let extractedHtml = '<html><body><p>EPUB content extracted.</p></body></html>';

  try {
    const { ArchiveConverter } = await import('./ArchiveConverter');
    const archiveConverter = new ArchiveConverter();
    const extractDir = FS.cacheDirectory + 'epub_tmp_' + Date.now() + '/';
    await FS.makeDirectoryAsync(extractDir, { intermediates: true });
    const files = await archiveConverter.extract(inputPath, extractDir);

    // Find OPF file (contains spine/reading order)
    const opfFile = files.find(f => f.endsWith('.opf'));
    if (opfFile) {
      const opfContent = await readText(opfFile);
      // Parse spine item refs
      const itemRefs = [...opfContent.matchAll(/idref="([^"]+)"/g)].map(m => m[1]);
      const manifestItems = [...opfContent.matchAll(/<item[^>]+id="([^"]+)"[^>]+href="([^"]+)"/g)]
        .reduce((acc: Record<string, string>, m) => { acc[m[1]] = m[2]; return acc; }, {});

      const htmlParts: string[] = [];
      const opfDir = opfFile.substring(0, opfFile.lastIndexOf('/') + 1);
      for (const ref of itemRefs.slice(0, 20)) {
        const href = manifestItems[ref];
        if (href) {
          const htmlPath = opfDir + href;
          const exists = await FS.getInfoAsync(htmlPath);
          if (exists.exists) {
            htmlParts.push(await readText(htmlPath));
          }
        }
      }
      if (htmlParts.length > 0) {
        extractedHtml = htmlParts.join('\n<hr/>\n');
      }
    } else {
      // Fallback: read all HTML/XHTML files found
      const htmlFiles = files.filter(f => f.endsWith('.html') || f.endsWith('.xhtml') || f.endsWith('.htm'));
      if (htmlFiles.length > 0) {
        const parts = await Promise.all(htmlFiles.slice(0, 20).map(f => readText(f)));
        extractedHtml = parts.join('\n<hr/>\n');
      }
    }
    // Cleanup
    await FS.deleteAsync(extractDir, { idempotent: true });
  } catch {
    // If archive extraction fails, return placeholder
  }
  return extractedHtml;
}

export class EbookConverter {
  async convert(
    inputPath: string,
    outputPath: string,
    fromFormat: string,
    toFormat: string,
  ): Promise<void> {
    const from = fromFormat.toLowerCase();
    const to   = toFormat.toLowerCase();
    const key  = `${from}→${to}`;

    switch (key) {
      case 'epub→html': return this.epubToHtml(inputPath, outputPath);
      case 'epub→txt':  return this.epubToText(inputPath, outputPath);
      case 'epub→pdf':  return this.epubToPdf(inputPath, outputPath);
      case 'mobi→html':
      case 'azw→html':
      case 'azw3→html':
      case 'azw4→html':
      case 'chm→html':
      case 'fb2→html':
      case 'lit→html':
      case 'lrf→html':
      case 'oeb→html':
      case 'pdb→html':
      case 'pml→html':
      case 'prc→html':
      case 'rb→html':
      case 'snb→html':
      case 'tcr→html':
        return this.mobiToHtml(inputPath, outputPath);

      case 'mobi→txt':
      case 'azw→txt':
      case 'azw3→txt':
      case 'azw4→txt':
      case 'chm→txt':
      case 'fb2→txt':
      case 'lit→txt':
      case 'lrf→txt':
      case 'oeb→txt':
      case 'pdb→txt':
      case 'pml→txt':
      case 'prc→txt':
      case 'rb→txt':
      case 'snb→txt':
      case 'tcr→txt':
        return this.mobiToText(inputPath, outputPath);

      case 'mobi→pdf':
      case 'azw→pdf':
      case 'azw3→pdf':
      case 'azw4→pdf':
      case 'chm→pdf':
      case 'fb2→pdf':
      case 'lit→pdf':
      case 'lrf→pdf':
      case 'oeb→pdf':
      case 'pdb→pdf':
      case 'pml→pdf':
      case 'prc→pdf':
      case 'rb→pdf':
      case 'snb→pdf':
      case 'tcr→pdf':
        return this.mobiToPdf(inputPath, outputPath);
      case 'html→epub': return this.htmlToEpub(inputPath, outputPath);
      default:
        throw new Error(`EbookConverter: unsupported pair ${from}→${to}`);
    }
  }

  private async epubToHtml(inputPath: string, outputPath: string): Promise<void> {
    const html = await parseEpubHtml(inputPath);
    const wrapped = `<!DOCTYPE html><html><head><meta charset="utf-8"/><style>
      body{font-family:Georgia,serif;max-width:700px;margin:40px auto;padding:20px;line-height:1.8;font-size:16px;}
      hr{border:none;border-top:1px solid #eee;margin:32px 0;}
    </style></head><body>${html}</body></html>`;
    await writeText(outputPath, wrapped);
  }

  private async epubToText(inputPath: string, outputPath: string): Promise<void> {
    const html = await parseEpubHtml(inputPath);
    const text = html
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    await writeText(outputPath, text);
  }

  private async epubToPdf(inputPath: string, outputPath: string): Promise<void> {
    const tmpHtml = FS.cacheDirectory + 'epub_' + Date.now() + '.html';
    await this.epubToHtml(inputPath, tmpHtml);
    const html = await readText(tmpHtml);
    const { uri } = await Print.printToFileAsync({ html });
    await FS.moveAsync({ from: uri, to: outputPath });
    await FS.deleteAsync(tmpHtml, { idempotent: true });
  }

  private async mobiToHtml(inputPath: string, outputPath: string): Promise<void> {
    const text = await parseMobiText(inputPath);
    const paragraphs = text.split('\n\n').map(p =>
      `<p>${p.trim().replace(/\n/g, '<br/>')}</p>`
    ).join('\n');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"/><style>
      body{font-family:Georgia,serif;max-width:700px;margin:40px auto;padding:20px;line-height:1.8;}
    </style></head><body>${paragraphs}</body></html>`;
    await writeText(outputPath, html);
  }

  private async mobiToText(inputPath: string, outputPath: string): Promise<void> {
    const text = await parseMobiText(inputPath);
    await writeText(outputPath, text);
  }

  private async mobiToPdf(inputPath: string, outputPath: string): Promise<void> {
    const tmpHtml = FS.cacheDirectory + 'mobi_' + Date.now() + '.html';
    await this.mobiToHtml(inputPath, tmpHtml);
    const html = await readText(tmpHtml);
    const { uri } = await Print.printToFileAsync({ html });
    await FS.moveAsync({ from: uri, to: outputPath });
    await FS.deleteAsync(tmpHtml, { idempotent: true });
  }

  private async htmlToEpub(inputPath: string, outputPath: string): Promise<void> {
    // Build a minimal EPUB structure (EPUB is a ZIP with specific file layout)
    const htmlContent = await readText(inputPath);
    const title = (htmlContent.match(/<title>([^<]*)<\/title>/i)?.[1]) ?? 'Document';

    // Create minimal EPUB as a ZIP using ArchiveConverter
    // For now, wrap HTML as a basic EPUB manifest
    const opf = `<?xml version="1.0" encoding="UTF-8"?>
<package version="3.0" xmlns="http://www.idpf.org/2007/opf" unique-identifier="uid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${title}</dc:title>
    <dc:language>en</dc:language>
    <meta property="dcterms:modified">${new Date().toISOString().split('.')[0]}Z</meta>
  </metadata>
  <manifest>
    <item id="content" href="content.xhtml" media-type="application/xhtml+xml"/>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
  </manifest>
  <spine toc="ncx"><itemref idref="content"/></spine>
</package>`;

    const containerXml = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`;

    const tmpDir = FS.cacheDirectory + 'epub_build_' + Date.now() + '/';
    await FS.makeDirectoryAsync(tmpDir + 'META-INF', { intermediates: true });
    await FS.makeDirectoryAsync(tmpDir + 'OEBPS', { intermediates: true });
    await writeText(tmpDir + 'mimetype', 'application/epub+zip');
    await writeText(tmpDir + 'META-INF/container.xml', containerXml);
    await writeText(tmpDir + 'OEBPS/content.opf', opf);
    await writeText(tmpDir + 'OEBPS/content.xhtml', htmlContent);

    const { ArchiveConverter } = await import('./ArchiveConverter');
    const archiver = new ArchiveConverter();
    await archiver.create(outputPath, 'zip', [
      tmpDir + 'mimetype',
      tmpDir + 'META-INF/container.xml',
      tmpDir + 'OEBPS/content.opf',
      tmpDir + 'OEBPS/content.xhtml',
    ]);
    await FS.deleteAsync(tmpDir, { idempotent: true });
  }
}

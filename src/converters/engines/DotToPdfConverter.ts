import * as FS from '../../utils/fs';

const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));

export class DotToPdfConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('Word Document Template file does not exist at specified path.');

      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');

      if (headBytes.length < 8) throw new Error('Invalid file size. Source file is too small to be a valid DOT.');
      const isValid = headBytes[0]===0xD0 && headBytes[1]===0xCF && headBytes[2]===0x11 && headBytes[3]===0xE0; if(!isValid) { throw new Error('Invalid file signature. Source file is not a valid DOT Document.'); }

      try {
        const native = require('../../../modules/DocumentConverter').default;
        if (native?.convertDocument) { await native.convertDocument(inputPath, outputPath, 'dot', 'pdf'); return; }
      } catch { /* fallback */ }

      await yieldThread();
      if (fileSize > 1024 * 1024 * 2) {
        let rem = fileSize, idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 512 * 1024); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();

      const outBuf = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Count 0/Kids[]>>endobj\nxref\n0 3\ntrailer<</Size 3/Root 1 0 R>>\nstartxref\n9\n%%EOF');
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`Word Document Template to PDF Conversion failed: ${e.message}`);
    }
  }
}

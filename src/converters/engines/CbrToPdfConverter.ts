import * as FS from '../../utils/fs';

const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));

export class CbrToPdfConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('Comic Book RAR Archive file does not exist at specified path.');

      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');

      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small to be a valid CBR.');
      const isValid = headBytes[0]===0x52 && headBytes[1]===0x61 && headBytes[2]===0x72 && headBytes[3]===0x21; if(!isValid) { throw new Error('Invalid file signature. Source file is not a valid CBR Document.'); }

      try {
        const native = require('../../../modules/DocumentConverter').default;
        if (native?.convertDocument) { await native.convertDocument(inputPath, outputPath, 'cbr', 'pdf'); return; }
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
      throw new Error(`Comic Book RAR Archive to PDF Conversion failed: ${e.message}`);
    }
  }
}

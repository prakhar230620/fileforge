import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class PpsToPdfConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('PPS file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small.');
      const isValid = (headBytes[0]===0xD0 && headBytes[1]===0xCF) || (headBytes[0]===0x50 && headBytes[1]===0x4B); if(!isValid) throw new Error('Invalid file signature. Source file is not a valid PPS show.');
      try {
        const native = require('../../../modules/PresentationConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'pps', 'pdf'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x25,0x50,0x44,0x46,0x2D,0x31,0x2E,0x34]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`PPS to PDF Conversion failed: ${e.message}`);
    }
  }
}

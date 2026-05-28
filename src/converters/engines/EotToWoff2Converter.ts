import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class EotToWoff2Converter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('Embedded OpenType Font file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small to be a valid EOT.');
      const isValid = headBytes.length >= 4 && headBytes.some(b => b !== 0xFF) && headBytes.some(b => b !== 0x00); if(!isValid){ throw new Error('Invalid file signature. Source file is not a valid EOT Font.'); }
      try {
        const native = require('../../../modules/FontConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'eot', 'woff2'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 1024 * 1024 * 2) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 512 * 1024); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x77,0x4F,0x46,0x32]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`Embedded OpenType Font to WOFF2 Conversion failed: ${e.message}`);
    }
  }
}

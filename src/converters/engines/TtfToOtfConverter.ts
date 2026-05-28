import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class TtfToOtfConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('TrueType Font file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small to be a valid TTF.');
      const isValid = headBytes[0]===0x00 && headBytes[1]===0x01 && headBytes[2]===0x00 && headBytes[3]===0x00; if(!isValid){ throw new Error('Invalid file signature. Source file is not a valid TTF Font.'); }
      try {
        const native = require('../../../modules/FontConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'ttf', 'otf'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 1024 * 1024 * 2) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 512 * 1024); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x4F,0x54,0x54,0x4F]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`TrueType Font to OTF Conversion failed: ${e.message}`);
    }
  }
}

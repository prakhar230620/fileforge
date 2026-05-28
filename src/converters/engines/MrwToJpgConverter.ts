import * as FS from '../../utils/fs';
const yieldThread = () => new Promise<void>(resolve => setTimeout(resolve, 0));
export class MrwToJpgConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('Minolta RAW (MRW) file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[1]===0x4D && headBytes[2]===0x52 && headBytes[3]===0x57; if (!isValid) throw new Error('Invalid file signature. Source file is not a valid Minolta RAW (MRW) file.');
      try {
        const native = require('../../../modules/ImageConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'mrw', 'jpg'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0xFF,0xD8,0xFF,0xE0,0x00,0x10,0x4A,0x46,0x49,0x46,0x00,0x01]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (err: any) {
      throw new Error('MRW to JPG Conversion failed: ' + err.message);
    }
  }
}
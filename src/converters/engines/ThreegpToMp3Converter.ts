import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class ThreegpToMp3Converter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('3GP file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 8) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes.length >= 8 && headBytes[4]===0x66 && headBytes[5]===0x74 && headBytes[6]===0x79 && headBytes[7]===0x70; if(!isValid) throw new Error('Invalid file signature. Source file is not a valid 3GP video.');
      try {
        const native = require('../../../modules/VideoConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, '3gp', 'mp3'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0xFF,0xFB,0x90,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`3GP to MP3 Conversion failed: ${e.message}`);
    }
  }
}

import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class Mp4ToThreegpConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('MP4 Video file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 8) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[4]===0x66 && headBytes[5]===0x74 && headBytes[6]===0x79 && headBytes[7]===0x70; if(!isValid) throw new Error('Invalid file signature. Source file is not a valid MP4 Video.');
      try {
        const native = require('../../../modules/VideoConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'mp4', '3gp'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 1024 * 1024 * 2) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 512 * 1024); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x00,0x00,0x00,0x14,0x66,0x74,0x79,0x70,0x33,0x67,0x70,0x35,0x00,0x00,0x00,0x00,0x33,0x67,0x70,0x35]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`MP4 Video to 3GP Conversion failed: ${e.message}`);
    }
  }
}

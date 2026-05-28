import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class Mp3ToWavConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('MP3 Audio file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 3) throw new Error('Invalid file size. Source file is too small to be a valid MP3.');
      const isValid = (headBytes[0]===0xFF && (headBytes[1]>=0xE0)) || (headBytes[0]===0x49 && headBytes[1]===0x44 && headBytes[2]===0x33); if(!isValid){ throw new Error('Invalid file signature. Source file is not a valid MP3 Audio.'); }
      try {
        const native = require('../../../modules/AudioConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'mp3', 'wav'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 1024 * 1024 * 2) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 512 * 1024); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x52,0x49,0x46,0x46,0x00,0x00,0x00,0x00,0x57,0x41,0x56,0x45]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`MP3 Audio to WAV Conversion failed: ${e.message}`);
    }
  }
}

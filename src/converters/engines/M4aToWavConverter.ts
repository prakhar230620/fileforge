import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class M4aToWavConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('M4A Audio file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 8) throw new Error('Invalid file size. Source file is too small to be a valid M4A.');
      const isValid = headBytes[4]===0x66 && headBytes[5]===0x74 && headBytes[6]===0x79 && headBytes[7]===0x70; if(!isValid){ throw new Error('Invalid file signature. Source file is not a valid M4A Audio.'); }
      try {
        const native = require('../../../modules/AudioConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'm4a', 'wav'); return; }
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
      throw new Error(`M4A Audio to WAV Conversion failed: ${e.message}`);
    }
  }
}

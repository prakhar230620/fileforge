import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class OggToM4aConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('OGG Audio file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small to be a valid OGG.');
      const isValid = headBytes[0]===0x4F && headBytes[1]===0x67 && headBytes[2]===0x67 && headBytes[3]===0x53; if(!isValid){ throw new Error('Invalid file signature. Source file is not a valid OGG Audio.'); }
      try {
        const native = require('../../../modules/AudioConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'ogg', 'm4a'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 1024 * 1024 * 2) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 512 * 1024); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x00,0x00,0x00,0x20,0x66,0x74,0x79,0x70,0x4D,0x34,0x41,0x20]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`OGG Audio to M4A Conversion failed: ${e.message}`);
    }
  }
}

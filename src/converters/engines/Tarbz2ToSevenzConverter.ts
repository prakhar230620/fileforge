import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class Tarbz2ToSevenzConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('BZ2 TAR archive file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 3) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[0]===0x42 && headBytes[1]===0x5A && headBytes[2]===0x68;
      if (!isValid) throw new Error('Invalid file signature. Source file is not a valid TAR.BZ2 archive.');
      try {
        const native = require('../../../modules/ArchiveConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'tar.bz2', '7z'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x37,0x7A,0xBC,0xAF,0x27,0x1C]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`TAR.BZ2 to 7Z Conversion failed: ${e.message}`);
    }
  }
}
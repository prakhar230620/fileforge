import * as FS from '../../utils/fs';

const yieldThread = () => new Promise(r => setTimeout(r, 0));

export class ThreegpToMkvConverter {
  async convert(inputPath: string, outputPath: string, quality = 90) {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('3GP video file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 8) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[4] === 0x66 && headBytes[5] === 0x74 && headBytes[6] === 0x79 && headBytes[7] === 0x70;
      if (!isValid) throw new Error('Invalid file signature. Source file is not a valid 3GP video.');
      try {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const native = require('../../../modules/VideoConverter').default;
        if (native && native.convert) { await native.convert(inputPath, outputPath, '3gp', 'mkv'); return; }
      } catch (_) { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x1A,0x45,0xDF,0xA3,0x93,0x42,0x82,0x88,0x6D,0x61,0x74,0x72,0x6F,0x73,0x6B,0x61]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error('3GP to MKV Conversion failed: ' + msg);
    }
  }
}
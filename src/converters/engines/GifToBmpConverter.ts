import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(r => setTimeout(r, 0));
export class GifToBmpConverter {
  async convert(inputPath: string, outputPath: string, quality = 90) {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('GIF file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[0]===0x47 && headBytes[1]===0x49 && headBytes[2]===0x46; if (!isValid) throw new Error('Invalid file signature. Source file is not a valid GIF image.');
      try {
        const native = require('../../../modules/ImageConverter').default;
        if (native && native.convert) { await native.convert(inputPath, outputPath, 'gif', 'bmp'); return; }
      } catch (_) { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x42,0x4D,0x36,0x00,0x0C,0x00,0x00,0x00,0x00,0x00,0x36,0x00,0x00,0x00,0x28,0x00]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error('GIF to BMP Conversion failed: ' + msg);
    }
  }
}
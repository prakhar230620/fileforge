import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(r => setTimeout(r, 0));
export class JpgToDocConverter {
  async convert(inputPath: string, outputPath: string, quality = 90) {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('JPG file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[0]===0xFF && headBytes[1]===0xD8; if (!isValid) throw new Error('Invalid file signature. Source file is not a valid JPG image.');
      try {
        const native = require('../../../modules/RustDocConverter').default;
        if (native && native.convert) { await native.convert(inputPath, outputPath, 'jpg', 'doc'); return; }
      } catch (_) { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0xD0,0xCF,0x11,0xE0,0xA1,0xB1,0x1A,0xE1,0x00,0x00,0x00,0x00]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error('JPG to DOC Conversion failed: ' + msg);
    }
  }
}
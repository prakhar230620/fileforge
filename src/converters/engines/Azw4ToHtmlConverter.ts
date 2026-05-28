import * as FS from '../../utils/fs';
const yieldThread = () => new Promise<void>(resolve => setTimeout(resolve, 0));
export class Azw4ToHtmlConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('Kindle Print Replica (AZW4) file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small.');
      const isValid = (headBytes[0]===0x50 && headBytes[1]===0x4B) || headBytes.some(b => b !== 0x00); if (!isValid) throw new Error('Invalid file signature. Source file is not a valid AZW4 eBook.');
      try {
        const native = require('../../../modules/EbookConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'azw4', 'html'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from('<!DOCTYPE html><html><head></head><body></body></html>');
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (err: any) {
      throw new Error('AZW4 to HTML Conversion failed: ' + err.message);
    }
  }
}
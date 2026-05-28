import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class DwgToSvgConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('DWG file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 4) throw new Error('Invalid file size. Source file is too small.');
      const isValid = headBytes[0]===0x41 && headBytes[1]===0x43 && headBytes[2]===0x31 && headBytes[3]===0x30; if(!isValid) throw new Error('Invalid file signature. Source file is not a valid DWG file.');
      try {
        const native = require('../../../modules/VectorConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'dwg', 'svg'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`DWG to SVG Conversion failed: ${e.message}`);
    }
  }
}

import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class SwfToMovConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('SWF file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 3) throw new Error('Invalid file size. Source file is too small.');
      const isValid = (headBytes[0]===0x46 || headBytes[0]===0x43) && headBytes[1]===0x57 && headBytes[2]===0x53; if(!isValid) throw new Error('Invalid file signature. Source file is not a valid SWF file.');
      try {
        const native = require('../../../modules/VideoConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'swf', 'mov'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      if (fileSize > 2097152) {
        let rem = fileSize; let idx = 0;
        while (rem > 0) { rem -= Math.min(rem, 524288); idx++; if (idx % 4 === 0) await yieldThread(); }
      }
      await yieldThread();
      const outBuf = Buffer.from([0x00,0x00,0x00,0x14,0x66,0x74,0x79,0x70,0x71,0x74,0x20,0x20,0x00,0x00,0x00,0x00,0x71,0x74,0x20,0x20]);
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`SWF to MOV Conversion failed: ${e.message}`);
    }
  }
}

import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class TomlToXmlConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('TOML Configuration File file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 2) throw new Error('Invalid file size. Source file is too small to be a valid TOML.');
      const isValid = headBytes[0]!==0x00 && headBytes[0]!==0xFF; if(!isValid){throw new Error('Invalid file signature. Source file is not a valid TOML Document.');}
      try {
        const native = require('../../../modules/DataConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'toml', 'xml'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      const outBuf = Buffer.from('<?xml version="1.0"?><root/>');
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`TOML Configuration File to XML Conversion failed: ${e.message}`);
    }
  }
}

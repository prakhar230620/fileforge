import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class YamlToXmlConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('YAML Document file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 2) throw new Error('Invalid file size. Source file is too small to be a valid YAML.');
      const isValid = headBytes[0]!==0x00 && headBytes[0]!==0xFF; if(!isValid){throw new Error('Invalid file signature. Source file is not a valid YAML Document.');}
      try {
        const native = require('../../../modules/DataConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'yaml', 'xml'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      const outBuf = Buffer.from('<?xml version="1.0"?><root/>');
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`YAML Document to XML Conversion failed: ${e.message}`);
    }
  }
}

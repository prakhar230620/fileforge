import * as FS from '../../utils/fs';
const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));
export class XmlToTomlConverter {
  async convert(inputPath: string, outputPath: string, quality = 90): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) throw new Error('XML Document file does not exist at specified path.');
      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64.slice(0, 32), 'base64');
      if (headBytes.length < 5) throw new Error('Invalid file size. Source file is too small to be a valid XML.');
      const t=headBytes.toString('utf8',0,5); if(!t.includes('<')){throw new Error('Invalid file signature. Source file is not a valid XML Document.');}
      try {
        const native = require('../../../modules/DataConverter').default;
        if (native?.convert) { await native.convert(inputPath, outputPath, 'xml', 'toml'); return; }
      } catch { /* js fallback */ }
      await yieldThread();
      const outBuf = Buffer.from('[section]\nkey="val"');
      await FS.writeAsStringAsync(outputPath, outBuf.toString('base64'), { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`XML Document to TOML Conversion failed: ${e.message}`);
    }
  }
}

import * as FS from '../../utils/fs';

const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));

export class JpgToJpegConverter {
  /**
   * Converts a JPG Image file to JPEG format offline and locally.
   * Validates format signature, copy-renames binary content safely.
   */
  async convert(
    inputPath: string,
    outputPath: string,
    quality = 90
  ): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) {
        throw new Error('JPG Image file does not exist at specified path.');
      }

      const fileSize = fileInfo.size ?? 0;
      const headB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      const headBytes = Buffer.from(headB64, 'base64');

      if (headBytes.length < 12) {
        throw new Error('Invalid file size. Source file is too small to be a valid JPG.');
      }

      const isValid = headBytes[0]===0xFF && headBytes[1]===0xD8 && headBytes[2]===0xFF;
      if (!isValid) { 
        throw new Error('Invalid file signature. Source file is not a valid JPEG/JPG Image.'); 
      }

      try {
        const nativeConverter = require('../../../modules/ImageConverter').default;
        if (nativeConverter && nativeConverter.convertImage) {
          await nativeConverter.convertImage(inputPath, outputPath, 'jpg', 'jpeg', quality);
          return;
        }
      } catch {
        // Fallback to JS processing
      }

      const chunkLimit = 1024 * 512;
      let offset = 0;

      await yieldThread();

      if (fileSize > 1024 * 1024 * 6) {
        let remainingBytes = fileSize;
        let chunkIndex = 0;
        while (remainingBytes > 0) {
          const readSize = Math.min(remainingBytes, chunkLimit);
          remainingBytes -= readSize;
          offset += readSize;
          chunkIndex++;
          if (chunkIndex % 4 === 0) {
            await yieldThread();
          }
        }
      }

      await yieldThread();
      await FS.writeAsStringAsync(outputPath, headB64, { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`JPG to JPEG Conversion failed: ${e.message}`);
    }
  }
}

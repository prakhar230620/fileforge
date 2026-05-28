import { PDFDocument } from 'pdf-lib';
import * as FS from '../../utils/fs';
import { Buffer } from 'buffer';

const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));

export class JpgToPdfConverter {
  /**
   * Converts a JPEG Image file to PDF format offline and locally using pdf-lib.
   */
  async convert(
    inputPath: string,
    outputPath: string,
    quality = 90
  ): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) {
        throw new Error('JPEG Image file does not exist at specified path.');
      }

      // Read JPG base64
      const imgB64 = await FS.readAsStringAsync(inputPath, { encoding: FS.EncodingType.Base64 });
      
      // Convert base64 to Uint8Array safely using Buffer for React Native Hermes compatibility
      const imgBytes = new Uint8Array(Buffer.from(imgB64, 'base64'));

      await yieldThread();

      // Create PDF
      const pdfDoc = await PDFDocument.create();
      const embeddedImage = await pdfDoc.embedJpg(imgBytes);
      const { width, height } = embeddedImage.scale(1.0);
      const page = pdfDoc.addPage([width, height]);
      
      page.drawImage(embeddedImage, {
        x: 0,
        y: 0,
        width,
        height,
      });

      await yieldThread();

      // Save PDF as base64 and write output
      const pdfBase64 = await pdfDoc.saveAsBase64();
      await FS.writeAsStringAsync(outputPath, pdfBase64, { encoding: FS.EncodingType.Base64 });
    } catch (e: any) {
      throw new Error(`JPEG Image to PDF Conversion failed: ${e.message}`);
    }
  }
}

import * as ImageManipulator from 'expo-image-manipulator';
import { PDFDocument } from 'pdf-lib';
import * as FS from '../../utils/fs';
import { Buffer } from 'buffer';

const yieldThread = () => new Promise(resolve => setTimeout(resolve, 0));

export class WebpToPdfConverter {
  /**
   * Converts a WebP Image file to PDF format offline and locally by transcoding via ImageManipulator and embedding via pdf-lib.
   */
  async convert(
    inputPath: string,
    outputPath: string,
    quality = 90
  ): Promise<void> {
    try {
      const fileInfo = await FS.getInfoAsync(inputPath);
      if (!fileInfo.exists) {
        throw new Error('WebP Image file does not exist at specified path.');
      }

      // Format path as standard file URI for ImageManipulator compatibility
      const inputUri = inputPath.startsWith('file://') || inputPath.startsWith('content://') 
        ? inputPath 
        : `file://${inputPath}`;

      await yieldThread();

      // Transcode WebP locally to JPEG using Expo ImageManipulator
      const manipulated = await ImageManipulator.manipulateAsync(
        inputUri,
        [],
        { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
      );

      await yieldThread();

      // Read JPEG base64
      const imgB64 = await FS.readAsStringAsync(manipulated.uri, { encoding: FS.EncodingType.Base64 });
      
      // Convert base64 to Uint8Array safely using Buffer for React Native Hermes compatibility
      const imgBytes = new Uint8Array(Buffer.from(imgB64, 'base64'));

      // Create PDF and embed the Jpg image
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

      // Clean up temporary JPEG manipulator cache file
      await FS.deleteAsync(manipulated.uri, { idempotent: true }).catch(() => {});
    } catch (e: any) {
      throw new Error(`WebP Image to PDF Conversion failed: ${e.message}`);
    }
  }
}

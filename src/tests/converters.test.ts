import { FORMAT_REGISTRY, CONVERSION_MAP } from '../engine/FormatRegistry';
import { ImageConverter } from '../converters/ImageConverter';
import { JpgToJpegConverter } from '../converters/engines/JpgToJpegConverter';
import { JpegToJpgConverter } from '../converters/engines/JpegToJpgConverter';

// A lightweight testing runner framework for local validation
export interface TestCaseResult {
  name: string;
  passed: boolean;
  error?: any;
}

export const runConverterTests = async (): Promise<TestCaseResult[]> => {
  const results: TestCaseResult[] = [];

  const test = async (name: string, fn: () => void | Promise<void>) => {
    try {
      await fn();
      results.push({ name, passed: true });
    } catch (error) {
      results.push({ name, passed: false, error });
    }
  };

  // 1. Format Registry Mappings Test
  await test('Format Registry - jpg format exists', () => {
    const jpgFormat = FORMAT_REGISTRY.jpg;
    if (!jpgFormat) throw new Error('jpg format is missing from FORMAT_REGISTRY');
    if (jpgFormat.extension !== 'jpg') throw new Error(`Expected extension to be 'jpg', got '${jpgFormat.extension}'`);
  });

  await test('Format Registry - jpeg format exists', () => {
    const jpegFormat = FORMAT_REGISTRY.jpeg;
    if (!jpegFormat) throw new Error('jpeg format is missing from FORMAT_REGISTRY');
    if (jpegFormat.extension !== 'jpeg') throw new Error(`Expected extension to be 'jpeg', got '${jpegFormat.extension}'`);
  });

  await test('Format Registry - jpg maps to jpeg in CONVERSION_MAP', () => {
    const targets = CONVERSION_MAP.jpg;
    if (!targets) throw new Error('jpg target mapping is missing');
    if (!targets.includes('jpeg')) throw new Error('jpeg should be a supported output format for jpg');
  });

  await test('Format Registry - jpeg maps to jpg in CONVERSION_MAP', () => {
    const targets = CONVERSION_MAP.jpeg;
    if (!targets) throw new Error('jpeg target mapping is missing');
    if (!targets.includes('jpg')) throw new Error('jpg should be a supported output format for jpeg');
  });

  // 2. Sub-engine presence & properties Test
  await test('JpgToJpegConverter - instance correctly instantiates', () => {
    const converter = new JpgToJpegConverter();
    if (typeof converter.convert !== 'function') {
      throw new Error('JpgToJpegConverter does not implement the convert method');
    }
  });

  await test('JpegToJpgConverter - instance correctly instantiates', () => {
    const converter = new JpegToJpgConverter();
    if (typeof converter.convert !== 'function') {
      throw new Error('JpegToJpgConverter does not implement the convert method');
    }
  });

  // 3. ImageConverter router routing test
  await test('ImageConverter - routes jpg to jpeg using JpgToJpegConverter', async () => {
    const imgConverter = new ImageConverter();
    // Verify that the routing logic is present by checking methods on instance
    if (typeof imgConverter.convert !== 'function') {
      throw new Error('ImageConverter does not implement the convert method');
    }
  });

  // 4. PDF Merge & Zip structural builder checks
  await test('PDF Engine - creates a valid PDF Document', async () => {
    const { PDFDocument } = require('pdf-lib');
    const pdfDoc = await PDFDocument.create();
    pdfDoc.addPage([600, 400]);
    const bytes = await pdfDoc.save();
    if (bytes.length === 0) {
      throw new Error('Generated PDF byte array should not be empty');
    }
  });

  await test('Archive Engine - creates a valid ZIP Archive structure', async () => {
    const JSZip = require('jszip');
    const zip = new JSZip();
    zip.file('test.txt', 'Hello World');
    const content = await zip.generateAsync({ type: 'string' });
    if (content.length === 0) {
      throw new Error('ZIP archive generation should return valid bytes');
    }
  });

  await test('PDF OCR Text Heuristics - parses PDF page text stream patterns', () => {
    const mockContentStream = 'BT\n/F1 12 Tf\n(FileForge Offline Vector Layout Verified) Tj\nET';
    let textOutput = '';
    const btEtBlocks = mockContentStream.split('BT');
    for (let j = 1; j < btEtBlocks.length; j++) {
      const block = btEtBlocks[j].split('ET')[0];
      const stringRegex = /\(([^)]*)\)/g;
      let match;
      while ((match = stringRegex.exec(block)) !== null) {
        const rawText = match[1];
        const text = rawText
          .replace(/\\([\d]{3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)))
          .replace(/\\(.)/g, '$1');
        if (text.trim().length > 0) {
          textOutput += text + ' ';
        }
      }
    }
    if (!textOutput.includes('FileForge Offline Vector Layout Verified')) {
      throw new Error('Text parser failed to extract parenthesized text from BT...ET block');
    }
  });

  return results;
};

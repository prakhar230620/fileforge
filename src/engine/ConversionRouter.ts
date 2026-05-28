import * as FS from '../utils/fs';
import { getConversionEngine, getFormatByExtension } from './FormatRegistry';

export interface ConversionJob {
  id: string;
  inputPath: string;
  inputFormat: string;
  outputFormat: string;
  outputDir?: string;
  onProgress?: (pct: number, message: string) => void;
}

export interface ConversionResult {
  outputPath: string;
  outputSize: number;
  durationMs: number;
}

// Lazy imports to avoid circular dependencies
async function getDocumentConverter() {
  const m = await import('../converters/DocumentConverter');
  return new m.DocumentConverter();
}
async function getDataConverter() {
  const m = await import('../converters/DataConverter');
  return new m.DataConverter();
}
async function getFontConverter() {
  const m = await import('../converters/FontConverter');
  return new m.FontConverter();
}
async function getEbookConverter() {
  const m = await import('../converters/EbookConverter');
  return new m.EbookConverter();
}
async function getImageConverter() {
  const m = await import('../converters/ImageConverter');
  return new m.ImageConverter();
}
async function getAudioVideoConverter() {
  const m = await import('../converters/AudioVideoConverter');
  return new m.AudioVideoConverter();
}
async function getArchiveConverter() {
  const m = await import('../converters/ArchiveConverter');
  return new m.ArchiveConverter();
}

export async function runConversion(job: ConversionJob): Promise<ConversionResult> {
  const start = Date.now();
  const { inputPath, inputFormat, outputFormat, onProgress } = job;

  onProgress?.(5, 'Preparing conversion…');

  // Build output path
  const outputDir =
    job.outputDir ??
    FS.documentDirectory + 'converted/';
  await FS.makeDirectoryAsync(outputDir, { intermediates: true }).catch(() => {});

  const baseName = inputPath.split('/').pop()?.replace(/\.[^/.]+$/, '') ?? 'output';
  const outputPath = `${outputDir}${baseName}_converted.${outputFormat}`;

  const engine = getConversionEngine(inputFormat, outputFormat);
  onProgress?.(15, `Using ${engine} engine…`);

  switch (engine) {
    case 'rust': {
      const converter = await getDocumentConverter();
      await converter.convert(inputPath, outputPath, inputFormat, outputFormat);
      break;
    }
    case 'cpp-image':
    case 'os-api': {
      const converter = await getImageConverter();
      await converter.convert(inputPath, outputPath, inputFormat, outputFormat);
      break;
    }
    case 'ffmpeg': {
      const converter = await getAudioVideoConverter();
      await converter.convert(inputPath, outputPath, inputFormat, outputFormat, onProgress);
      break;
    }
    case 'archive': {
      const converter = await getArchiveConverter();
      await converter.convert(inputPath, outputPath, inputFormat, outputFormat);
      break;
    }
    case 'js': {
      // Route JS conversions by category
      const fromFmt = getFormatByExtension(inputFormat);
      const toFmt   = getFormatByExtension(outputFormat);
      if (!fromFmt || !toFmt) throw new Error(`Unknown format pair: ${inputFormat} → ${outputFormat}`);

      const fromCat = fromFmt.category;
      if (fromCat === 'DATA' || toFmt.category === 'DATA') {
        const c = await getDataConverter();
        await c.convert(inputPath, outputPath, inputFormat, outputFormat);
      } else if (fromCat === 'FONT' || toFmt.category === 'FONT') {
        const c = await getFontConverter();
        await c.convert(inputPath, outputPath, inputFormat as any, outputFormat as any);
      } else if (fromCat === 'EBOOK' || toFmt.category === 'EBOOK') {
        const c = await getEbookConverter();
        await c.convert(inputPath, outputPath, inputFormat, outputFormat);
      } else if (fromCat === 'DOCUMENT' || toFmt.category === 'DOCUMENT') {
        const c = await getDocumentConverter();
        await c.convert(inputPath, outputPath, inputFormat, outputFormat);
      } else if (fromCat === 'IMAGE' || toFmt.category === 'IMAGE') {
        const c = await getImageConverter();
        await c.convert(inputPath, outputPath, inputFormat, outputFormat);
      } else {
        throw new Error(`No JS handler for ${inputFormat} → ${outputFormat}`);
      }
      break;
    }
    default:
      throw new Error(`Unknown engine: ${engine}`);
  }

  onProgress?.(95, 'Finalizing…');

  const info = await FS.getInfoAsync(outputPath);
  const outputSize = info.exists ? (info as any).size ?? 0 : 0;
  const durationMs = Date.now() - start;

  onProgress?.(100, 'Done!');
  return { outputPath, outputSize, durationMs };
}

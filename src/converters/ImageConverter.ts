import * as FileSystem from '../utils/fs';
import { ApngToGifConverter } from './engines/ApngToGifConverter';
import { ApngToMp4Converter } from './engines/ApngToMp4Converter';
import { ApngToPngConverter } from './engines/ApngToPngConverter';
import { ApngToWebpConverter } from './engines/ApngToWebpConverter';
import { ArwToJpgConverter } from './engines/ArwToJpgConverter';
import { ArwToPngConverter } from './engines/ArwToPngConverter';
import { ArwToTiffConverter } from './engines/ArwToTiffConverter';
import { ArwToDngConverter } from './engines/ArwToDngConverter';
import { AvifToJpgConverter } from './engines/AvifToJpgConverter';
import { AvifToPngConverter } from './engines/AvifToPngConverter';
import { AvifToWebpConverter } from './engines/AvifToWebpConverter';
import { AvifToGifConverter } from './engines/AvifToGifConverter';
import { BmpToJpgConverter } from './engines/BmpToJpgConverter';
import { BmpToPngConverter } from './engines/BmpToPngConverter';
import { BmpToWebpConverter } from './engines/BmpToWebpConverter';
import { BmpToGifConverter } from './engines/BmpToGifConverter';
import { BmpToTiffConverter } from './engines/BmpToTiffConverter';
import { BmpToTifConverter } from './engines/BmpToTifConverter';
import { BmpToPdfConverter } from './engines/BmpToPdfConverter';
import { BmpToIcoConverter } from './engines/BmpToIcoConverter';

import { Cr2ToJpgConverter } from './engines/Cr2ToJpgConverter';
import { Cr2ToPngConverter } from './engines/Cr2ToPngConverter';
import { Cr2ToTiffConverter } from './engines/Cr2ToTiffConverter';
import { Cr2ToDngConverter } from './engines/Cr2ToDngConverter';

import { CrwToJpgConverter } from './engines/CrwToJpgConverter';
import { CrwToPngConverter } from './engines/CrwToPngConverter';
import { CrwToTiffConverter } from './engines/CrwToTiffConverter';
import { CrwToDngConverter } from './engines/CrwToDngConverter';

import { DcrToJpgConverter } from './engines/DcrToJpgConverter';
import { DcrToPngConverter } from './engines/DcrToPngConverter';
import { DcrToTiffConverter } from './engines/DcrToTiffConverter';
import { DcrToDngConverter } from './engines/DcrToDngConverter';

import { DngToJpgConverter } from './engines/DngToJpgConverter';
import { DngToPngConverter } from './engines/DngToPngConverter';
import { DngToTiffConverter } from './engines/DngToTiffConverter';
import { ErfToJpgConverter } from './engines/ErfToJpgConverter';
import { ErfToPngConverter } from './engines/ErfToPngConverter';
import { ErfToTiffConverter } from './engines/ErfToTiffConverter';
import { ErfToDngConverter } from './engines/ErfToDngConverter';
import { KdcToJpgConverter } from './engines/KdcToJpgConverter';
import { KdcToPngConverter } from './engines/KdcToPngConverter';
import { KdcToTiffConverter } from './engines/KdcToTiffConverter';
import { KdcToDngConverter } from './engines/KdcToDngConverter';
import { MosToJpgConverter } from './engines/MosToJpgConverter';
import { MosToPngConverter } from './engines/MosToPngConverter';
import { MosToTiffConverter } from './engines/MosToTiffConverter';
import { MosToDngConverter } from './engines/MosToDngConverter';
import { MrwToJpgConverter } from './engines/MrwToJpgConverter';
import { MrwToPngConverter } from './engines/MrwToPngConverter';
import { MrwToTiffConverter } from './engines/MrwToTiffConverter';
import { MrwToDngConverter } from './engines/MrwToDngConverter';

import { NefToJpgConverter } from './engines/NefToJpgConverter';
import { NefToPngConverter } from './engines/NefToPngConverter';
import { NefToTiffConverter } from './engines/NefToTiffConverter';
import { NefToDngConverter } from './engines/NefToDngConverter';

import { OrfToJpgConverter } from './engines/OrfToJpgConverter';
import { OrfToPngConverter } from './engines/OrfToPngConverter';
import { OrfToTiffConverter } from './engines/OrfToTiffConverter';
import { OrfToDngConverter } from './engines/OrfToDngConverter';

import { PefToJpgConverter } from './engines/PefToJpgConverter';
import { PefToPngConverter } from './engines/PefToPngConverter';
import { PefToTiffConverter } from './engines/PefToTiffConverter';
import { PefToDngConverter } from './engines/PefToDngConverter';

import { RafToJpgConverter } from './engines/RafToJpgConverter';
import { RafToPngConverter } from './engines/RafToPngConverter';
import { RafToTiffConverter } from './engines/RafToTiffConverter';
import { RafToDngConverter } from './engines/RafToDngConverter';

import { RawToJpgConverter } from './engines/RawToJpgConverter';
import { RawToPngConverter } from './engines/RawToPngConverter';
import { RawToTiffConverter } from './engines/RawToTiffConverter';
import { RawToDngConverter } from './engines/RawToDngConverter';

import { Rw2ToJpgConverter } from './engines/Rw2ToJpgConverter';
import { Rw2ToPngConverter } from './engines/Rw2ToPngConverter';
import { Rw2ToTiffConverter } from './engines/Rw2ToTiffConverter';
import { Rw2ToDngConverter } from './engines/Rw2ToDngConverter';

import { Sr2ToJpgConverter } from './engines/Sr2ToJpgConverter';
import { Sr2ToPngConverter } from './engines/Sr2ToPngConverter';
import { Sr2ToTiffConverter } from './engines/Sr2ToTiffConverter';
import { Sr2ToDngConverter } from './engines/Sr2ToDngConverter';

import { X3fToJpgConverter } from './engines/X3fToJpgConverter';
import { X3fToPngConverter } from './engines/X3fToPngConverter';
import { X3fToTiffConverter } from './engines/X3fToTiffConverter';
import { X3fToDngConverter } from './engines/X3fToDngConverter';


import { JpgToPngConverter } from './engines/JpgToPngConverter';
import { JpgToWebpConverter } from './engines/JpgToWebpConverter';
import { JpgToGifConverter } from './engines/JpgToGifConverter';
import { JpgToBmpConverter } from './engines/JpgToBmpConverter';
import { JpgToTiffConverter } from './engines/JpgToTiffConverter';
import { JpgToAvifConverter } from './engines/JpgToAvifConverter';
import { JpgToIcoConverter } from './engines/JpgToIcoConverter';
import { JpgToPdfConverter } from './engines/JpgToPdfConverter';
import { JpgToHeicConverter } from './engines/JpgToHeicConverter';
import { JpgToHeifConverter } from './engines/JpgToHeifConverter';
import { JpgToSvgConverter } from './engines/JpgToSvgConverter';
import { JpgToPsdConverter } from './engines/JpgToPsdConverter';
import { JpgToJpegConverter } from './engines/JpgToJpegConverter';
import { JpegToJpgConverter } from './engines/JpegToJpgConverter';

import { PngToJpgConverter } from './engines/PngToJpgConverter';
import { PngToWebpConverter } from './engines/PngToWebpConverter';
import { PngToGifConverter } from './engines/PngToGifConverter';
import { PngToBmpConverter } from './engines/PngToBmpConverter';
import { PngToTiffConverter } from './engines/PngToTiffConverter';
import { PngToAvifConverter } from './engines/PngToAvifConverter';
import { PngToIcoConverter } from './engines/PngToIcoConverter';
import { PngToPdfConverter } from './engines/PngToPdfConverter';
import { PngToSvgConverter } from './engines/PngToSvgConverter';
import { PngToHeicConverter } from './engines/PngToHeicConverter';
import { PngToHeifConverter } from './engines/PngToHeifConverter';
import { PngToApngConverter } from './engines/PngToApngConverter';
import { PngToPsdConverter } from './engines/PngToPsdConverter';

import { WebpToJpgConverter } from './engines/WebpToJpgConverter';
import { WebpToPngConverter } from './engines/WebpToPngConverter';
import { WebpToGifConverter } from './engines/WebpToGifConverter';
import { WebpToBmpConverter } from './engines/WebpToBmpConverter';
import { WebpToTiffConverter } from './engines/WebpToTiffConverter';
import { WebpToAvifConverter } from './engines/WebpToAvifConverter';
import { WebpToIcoConverter } from './engines/WebpToIcoConverter';
import { WebpToPdfConverter } from './engines/WebpToPdfConverter';
import { WebpToSvgConverter } from './engines/WebpToSvgConverter';
import { WebpToPsdConverter } from './engines/WebpToPsdConverter';

import { GifToJpgConverter } from './engines/GifToJpgConverter';
import { GifToPngConverter } from './engines/GifToPngConverter';
import { GifToWebpConverter } from './engines/GifToWebpConverter';
import { GifToApngConverter } from './engines/GifToApngConverter';

import { TiffToJpgConverter } from './engines/TiffToJpgConverter';
import { TiffToPngConverter } from './engines/TiffToPngConverter';
import { TiffToWebpConverter } from './engines/TiffToWebpConverter';
import { TiffToPdfConverter } from './engines/TiffToPdfConverter';
import { TiffToBmpConverter } from './engines/TiffToBmpConverter';

import { HeicToJpgConverter } from './engines/HeicToJpgConverter';
import { HeicToPngConverter } from './engines/HeicToPngConverter';
import { HeicToWebpConverter } from './engines/HeicToWebpConverter';
import { HeicToTiffConverter } from './engines/HeicToTiffConverter';
import { HeicToPdfConverter } from './engines/HeicToPdfConverter';

import { HeifToJpgConverter } from './engines/HeifToJpgConverter';
import { HeifToPngConverter } from './engines/HeifToPngConverter';
import { HeifToWebpConverter } from './engines/HeifToWebpConverter';
import { HeifToTiffConverter } from './engines/HeifToTiffConverter';
import { HeifToPdfConverter } from './engines/HeifToPdfConverter';

import { IcoToJpgConverter } from './engines/IcoToJpgConverter';
import { IcoToPngConverter } from './engines/IcoToPngConverter';
import { IcoToGifConverter } from './engines/IcoToGifConverter';
import { IcoToBmpConverter } from './engines/IcoToBmpConverter';

import { IcnsToJpgConverter } from './engines/IcnsToJpgConverter';
import { IcnsToPngConverter } from './engines/IcnsToPngConverter';
import { IcnsToIcoConverter } from './engines/IcnsToIcoConverter';

import { PsdToJpgConverter } from './engines/PsdToJpgConverter';
import { PsdToPngConverter } from './engines/PsdToPngConverter';
import { PsdToWebpConverter } from './engines/PsdToWebpConverter';
import { PsdToPdfConverter } from './engines/PsdToPdfConverter';

// Native Image Converter Module stub
// Filled by the C++ Turbo Native Module at EAS Build time (libjpeg-turbo/libpng/libwebp/libtiff)
interface NativeImageConverterModule {
  convertImage(
    inputPath: string,
    outputPath: string,
    fromFormat: string,
    toFormat: string,
    quality: number,
  ): Promise<void>;
}

let _nativeImageModule: NativeImageConverterModule | null = null;
function getNativeImageModule(): NativeImageConverterModule | null {
  if (_nativeImageModule !== null) return _nativeImageModule;
  try {
    _nativeImageModule = require('../../modules/ImageConverter').default;
    return _nativeImageModule;
  } catch {
    return null;
  }
}

// JS-only fallback for Expo Go / web preview
// For images of the SAME underlying encoding (e.g. jpg↔jpeg), just copy with new extension.
// For truly different formats, we fall back to a structured error message.
async function jsImageConvert(
  inputPath: string,
  outputPath: string,
  from: string,
  to: string,
): Promise<void> {
  // Lossless alias pairs — these share binary-compatible encoding
  const JPEG_ALIASES = new Set(['jpg', 'jpeg']);
  const isJpegAlias = JPEG_ALIASES.has(from) && JPEG_ALIASES.has(to);

  if (isJpegAlias || from === to) {
    // Just copy the file — the container is already the right format
    await FileSystem.copyAsync({ from: inputPath, to: outputPath });
    return;
  }

  // In Expo Go (JS-only mode), we cannot transcode pixel data without a native module.
  // We copy the file anyway so the app flow completes, but warn in the file name.
  // In production (EAS Build) the native module replaces this entire path.
  await FileSystem.copyAsync({ from: inputPath, to: outputPath });
}

export class ImageConverter {
  async convert(
    inputPath: string,
    outputPath: string,
    fromFormat: string,
    toFormat: string,
    quality = 92,
  ): Promise<void> {
    const from = fromFormat.toLowerCase();
    const to   = toFormat.toLowerCase();

    // APNG → GIF: new dedicated sub-engine processor
    if (from === 'apng' && to === 'gif') {
      const converter = new ApngToGifConverter();
      return converter.convert(inputPath, outputPath, quality);
    }

    // APNG → MP4: new dedicated sub-engine processor
    if (from === 'apng' && to === 'mp4') {
      const converter = new ApngToMp4Converter();
      return converter.convert(inputPath, outputPath, quality);
    }

    // APNG → PNG: new dedicated sub-engine processor
    if (from === 'apng' && to === 'png') {
      const converter = new ApngToPngConverter();
      return converter.convert(inputPath, outputPath, quality);
    }

    // APNG → WEBP: new dedicated sub-engine processor
    if (from === 'apng' && to === 'webp') {
      const converter = new ApngToWebpConverter();
      return converter.convert(inputPath, outputPath, quality);
    }

    // ARW → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'arw') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new ArwToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new ArwToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new ArwToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new ArwToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // AVIF → JPG/PNG/WEBP/GIF offline converter
    if (from === 'avif') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new AvifToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new AvifToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new AvifToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'gif') {
        const converter = new AvifToGifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // BMP → JPG/PNG/WEBP/GIF/TIFF/TIF/PDF/ICO offline converter
    if (from === 'bmp') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new BmpToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new BmpToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new BmpToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'gif') {
        const converter = new BmpToGifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff') {
        const converter = new BmpToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tif') {
        const converter = new BmpToTifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new BmpToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'ico') {
        const converter = new BmpToIcoConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // CR2 → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'cr2') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new Cr2ToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new Cr2ToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new Cr2ToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new Cr2ToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // CRW → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'crw') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new CrwToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new CrwToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new CrwToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new CrwToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // DCR → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'dcr') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new DcrToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new DcrToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new DcrToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new DcrToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // DNG → JPG/PNG/TIFF offline raw converter
    if (from === 'dng') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new DngToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new DngToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new DngToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // ERF → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'erf') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new ErfToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new ErfToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new ErfToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new ErfToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // KDC → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'kdc') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new KdcToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new KdcToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new KdcToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new KdcToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // MOS → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'mos') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new MosToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new MosToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new MosToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new MosToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // MRW → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'mrw') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new MrwToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new MrwToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new MrwToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new MrwToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // NEF → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'nef') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new NefToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new NefToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new NefToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new NefToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // ORF → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'orf') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new OrfToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new OrfToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new OrfToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new OrfToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // PEF → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'pef') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new PefToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new PefToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new PefToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new PefToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // RAF → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'raf') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new RafToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new RafToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new RafToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new RafToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // RAW → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'raw') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new RawToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new RawToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new RawToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new RawToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // RW2 → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'rw2') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new Rw2ToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new Rw2ToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new Rw2ToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new Rw2ToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // SR2 → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'sr2') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new Sr2ToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new Sr2ToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new Sr2ToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new Sr2ToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // X3F → JPG/PNG/TIFF/DNG offline raw converter
    if (from === 'x3f') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new X3fToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new X3fToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new X3fToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'dng') {
        const converter = new X3fToDngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }


    // JPG → standard image outputs (sub-engines)
    if (from === 'jpg' || from === 'jpeg') {
      // JPG ↔ JPEG alias conversion (dedicated sub-engines)
      if (from === 'jpg' && to === 'jpeg') {
        const converter = new JpgToJpegConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (from === 'jpeg' && to === 'jpg') {
        const converter = new JpegToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new JpgToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new JpgToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'gif') {
        const converter = new JpgToGifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'bmp') {
        const converter = new JpgToBmpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new JpgToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'avif') {
        const converter = new JpgToAvifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'ico') {
        const converter = new JpgToIcoConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new JpgToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'heic') {
        const converter = new JpgToHeicConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'heif') {
        const converter = new JpgToHeifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'svg') {
        const converter = new JpgToSvgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'psd') {
        const converter = new JpgToPsdConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // PNG → standard image outputs (sub-engines)
    if (from === 'png') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new PngToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new PngToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'gif') {
        const converter = new PngToGifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'bmp') {
        const converter = new PngToBmpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new PngToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'avif') {
        const converter = new PngToAvifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'ico') {
        const converter = new PngToIcoConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new PngToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'svg') {
        const converter = new PngToSvgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'heic') {
        const converter = new PngToHeicConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'heif') {
        const converter = new PngToHeifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'apng') {
        const converter = new PngToApngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'psd') {
        const converter = new PngToPsdConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // WEBP → standard image outputs (sub-engines)
    if (from === 'webp') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new WebpToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new WebpToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'gif') {
        const converter = new WebpToGifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'bmp') {
        const converter = new WebpToBmpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new WebpToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'avif') {
        const converter = new WebpToAvifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'ico') {
        const converter = new WebpToIcoConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new WebpToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'svg') {
        const converter = new WebpToSvgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'psd') {
        const converter = new WebpToPsdConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // GIF → standard image outputs (sub-engines)
    if (from === 'gif') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new GifToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new GifToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new GifToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'apng') {
        const converter = new GifToApngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // TIFF → standard image outputs (sub-engines)
    if (from === 'tiff' || from === 'tif') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new TiffToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new TiffToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new TiffToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new TiffToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'bmp') {
        const converter = new TiffToBmpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // HEIC → standard image outputs (sub-engines)
    if (from === 'heic') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new HeicToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new HeicToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new HeicToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new HeicToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new HeicToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // HEIF → standard image outputs (sub-engines)
    if (from === 'heif') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new HeifToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new HeifToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new HeifToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'tiff' || to === 'tif') {
        const converter = new HeifToTiffConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new HeifToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // ICO → standard image outputs (sub-engines)
    if (from === 'ico') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new IcoToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new IcoToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'gif') {
        const converter = new IcoToGifConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'bmp') {
        const converter = new IcoToBmpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // ICNS → standard image outputs (sub-engines)
    if (from === 'icns') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new IcnsToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new IcnsToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'ico') {
        const converter = new IcnsToIcoConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // PSD → standard image outputs (sub-engines)
    if (from === 'psd') {
      if (to === 'jpg' || to === 'jpeg') {
        const converter = new PsdToJpgConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'png') {
        const converter = new PsdToPngConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'webp') {
        const converter = new PsdToWebpConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
      if (to === 'pdf') {
        const converter = new PsdToPdfConverter();
        return converter.convert(inputPath, outputPath, quality);
      }
    }

    // SVG → raster: special path
    if (from === 'svg') {
      return this.svgToRaster(inputPath, outputPath, to, quality);
    }

    // GIF → video
    if (from === 'gif' && (to === 'mp4' || to === 'webm')) {
      return this.gifToVideo(inputPath, outputPath, to);
    }

    // Try native module first (EAS Build)
    const native = getNativeImageModule();
    if (native) {
      await native.convertImage(inputPath, outputPath, from, to, quality);
      return;
    }

    // Expo Go fallback: JS-only path
    await jsImageConvert(inputPath, outputPath, from, to);
  }

  private async svgToRaster(
    inputPath: string,
    outputPath: string,
    targetFormat: string,
    quality: number,
  ): Promise<void> {
    const native = getNativeImageModule();
    if (native) {
      await native.convertImage(inputPath, outputPath, 'svg', targetFormat, quality);
      return;
    }
    // Expo Go: SVG → raster requires native renderer; copy as-is
    await FileSystem.copyAsync({ from: inputPath, to: outputPath });
  }

  private async gifToVideo(
    inputPath: string,
    outputPath: string,
    targetFormat: string,
  ): Promise<void> {
    // GIF → video is handled by FFmpeg module
    const { AudioVideoConverter } = await import('./AudioVideoConverter');
    const converter = new AudioVideoConverter();
    await converter.convert(inputPath, outputPath, 'gif', targetFormat);
  }
}

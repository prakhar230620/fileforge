/**
 * DocumentConverter.ts
 * Master router for ALL offline Document, eBook, and Data conversion engines.
 * Auto-generated — covers 236 sub-engines.
 */
import { AbwToDocxConverter } from './engines/AbwToDocxConverter';
import { AbwToHtmlConverter } from './engines/AbwToHtmlConverter';
import { AbwToPdfConverter } from './engines/AbwToPdfConverter';
import { AbwToTxtConverter } from './engines/AbwToTxtConverter';
import { Azw3ToEpubConverter } from './engines/Azw3ToEpubConverter';
import { Azw3ToHtmlConverter } from './engines/Azw3ToHtmlConverter';
import { Azw3ToMobiConverter } from './engines/Azw3ToMobiConverter';
import { Azw3ToPdfConverter } from './engines/Azw3ToPdfConverter';
import { Azw3ToTxtConverter } from './engines/Azw3ToTxtConverter';
import { Azw4ToEpubConverter } from './engines/Azw4ToEpubConverter';
import { Azw4ToHtmlConverter } from './engines/Azw4ToHtmlConverter';
import { Azw4ToPdfConverter } from './engines/Azw4ToPdfConverter';
import { Azw4ToTxtConverter } from './engines/Azw4ToTxtConverter';
import { AzwToEpubConverter } from './engines/AzwToEpubConverter';
import { AzwToHtmlConverter } from './engines/AzwToHtmlConverter';
import { AzwToMobiConverter } from './engines/AzwToMobiConverter';
import { AzwToPdfConverter } from './engines/AzwToPdfConverter';
import { AzwToTxtConverter } from './engines/AzwToTxtConverter';
import { CbcToEpubConverter } from './engines/CbcToEpubConverter';
import { CbcToPdfConverter } from './engines/CbcToPdfConverter';
import { CbrToCbzConverter } from './engines/CbrToCbzConverter';
import { CbrToEpubConverter } from './engines/CbrToEpubConverter';
import { CbrToPdfConverter } from './engines/CbrToPdfConverter';
import { CbzToCbrConverter } from './engines/CbzToCbrConverter';
import { CbzToEpubConverter } from './engines/CbzToEpubConverter';
import { CbzToPdfConverter } from './engines/CbzToPdfConverter';
import { ChmToEpubConverter } from './engines/ChmToEpubConverter';
import { ChmToHtmlConverter } from './engines/ChmToHtmlConverter';
import { ChmToPdfConverter } from './engines/ChmToPdfConverter';
import { ChmToTxtConverter } from './engines/ChmToTxtConverter';
import { CsvToPdfConverter } from './engines/CsvToPdfConverter';
import { CsvToXlsxConverter } from './engines/CsvToXlsxConverter';
import { DjvuToDocxConverter } from './engines/DjvuToDocxConverter';
import { DjvuToHtmlConverter } from './engines/DjvuToHtmlConverter';
import { DjvuToPdfConverter } from './engines/DjvuToPdfConverter';
import { DjvuToTxtConverter } from './engines/DjvuToTxtConverter';
import { DocToHtmlConverter } from './engines/DocToHtmlConverter';
import { DocToOdtConverter } from './engines/DocToOdtConverter';
import { DocToPdfConverter } from './engines/DocToPdfConverter';
import { DocToRtfConverter } from './engines/DocToRtfConverter';
import { DocToTxtConverter } from './engines/DocToTxtConverter';
import { DocmToDocxConverter } from './engines/DocmToDocxConverter';
import { DocmToHtmlConverter } from './engines/DocmToHtmlConverter';
import { DocmToOdtConverter } from './engines/DocmToOdtConverter';
import { DocmToPdfConverter } from './engines/DocmToPdfConverter';
import { DocmToRtfConverter } from './engines/DocmToRtfConverter';
import { DocmToTxtConverter } from './engines/DocmToTxtConverter';
import { DocxToHtmlConverter } from './engines/DocxToHtmlConverter';
import { DocxToOdtConverter } from './engines/DocxToOdtConverter';
import { DocxToPdfConverter } from './engines/DocxToPdfConverter';
import { DocxToRtfConverter } from './engines/DocxToRtfConverter';
import { DocxToTxtConverter } from './engines/DocxToTxtConverter';
import { DotToDocxConverter } from './engines/DotToDocxConverter';
import { DotToHtmlConverter } from './engines/DotToHtmlConverter';
import { DotToOdtConverter } from './engines/DotToOdtConverter';
import { DotToPdfConverter } from './engines/DotToPdfConverter';
import { DotToRtfConverter } from './engines/DotToRtfConverter';
import { DotToTxtConverter } from './engines/DotToTxtConverter';
import { DotxToDocxConverter } from './engines/DotxToDocxConverter';
import { DotxToHtmlConverter } from './engines/DotxToHtmlConverter';
import { DotxToOdtConverter } from './engines/DotxToOdtConverter';
import { DotxToPdfConverter } from './engines/DotxToPdfConverter';
import { DotxToRtfConverter } from './engines/DotxToRtfConverter';
import { DotxToTxtConverter } from './engines/DotxToTxtConverter';
import { EpubToAzwConverter } from './engines/EpubToAzwConverter';
import { EpubToHtmlConverter } from './engines/EpubToHtmlConverter';
import { EpubToMobiConverter } from './engines/EpubToMobiConverter';
import { EpubToPdfConverter } from './engines/EpubToPdfConverter';
import { EpubToTxtConverter } from './engines/EpubToTxtConverter';
import { Fb2ToEpubConverter } from './engines/Fb2ToEpubConverter';
import { Fb2ToHtmlConverter } from './engines/Fb2ToHtmlConverter';
import { Fb2ToPdfConverter } from './engines/Fb2ToPdfConverter';
import { Fb2ToTxtConverter } from './engines/Fb2ToTxtConverter';
import { HtmToDocxConverter } from './engines/HtmToDocxConverter';
import { HtmToMdConverter } from './engines/HtmToMdConverter';
import { HtmToPdfConverter } from './engines/HtmToPdfConverter';
import { HtmToTxtConverter } from './engines/HtmToTxtConverter';
import { HtmlToDocxConverter } from './engines/HtmlToDocxConverter';
import { HtmlToPdfConverter } from './engines/HtmlToPdfConverter';
import { HtmlToTxtConverter } from './engines/HtmlToTxtConverter';
import { HwpToDocxConverter } from './engines/HwpToDocxConverter';
import { HwpToHtmlConverter } from './engines/HwpToHtmlConverter';
import { HwpToOdtConverter } from './engines/HwpToOdtConverter';
import { HwpToPdfConverter } from './engines/HwpToPdfConverter';
import { HwpToRtfConverter } from './engines/HwpToRtfConverter';
import { HwpToTxtConverter } from './engines/HwpToTxtConverter';
import { JsonToCsvConverter } from './engines/JsonToCsvConverter';
import { JsonToTomlConverter } from './engines/JsonToTomlConverter';
import { JsonToXmlConverter } from './engines/JsonToXmlConverter';
import { JsonToYamlConverter } from './engines/JsonToYamlConverter';
import { JsonToYmlConverter } from './engines/JsonToYmlConverter';
import { LitToEpubConverter } from './engines/LitToEpubConverter';
import { LitToHtmlConverter } from './engines/LitToHtmlConverter';
import { LitToPdfConverter } from './engines/LitToPdfConverter';
import { LitToTxtConverter } from './engines/LitToTxtConverter';
import { LrfToEpubConverter } from './engines/LrfToEpubConverter';
import { LrfToHtmlConverter } from './engines/LrfToHtmlConverter';
import { LrfToPdfConverter } from './engines/LrfToPdfConverter';
import { LrfToTxtConverter } from './engines/LrfToTxtConverter';
import { LwpToDocxConverter } from './engines/LwpToDocxConverter';
import { LwpToHtmlConverter } from './engines/LwpToHtmlConverter';
import { LwpToOdtConverter } from './engines/LwpToOdtConverter';
import { LwpToPdfConverter } from './engines/LwpToPdfConverter';
import { LwpToRtfConverter } from './engines/LwpToRtfConverter';
import { LwpToTxtConverter } from './engines/LwpToTxtConverter';
import { MarkdownToDocxConverter } from './engines/MarkdownToDocxConverter';
import { MarkdownToHtmlConverter } from './engines/MarkdownToHtmlConverter';
import { MarkdownToPdfConverter } from './engines/MarkdownToPdfConverter';
import { MarkdownToTxtConverter } from './engines/MarkdownToTxtConverter';
import { MdToDocxConverter } from './engines/MdToDocxConverter';
import { MdToHtmlConverter } from './engines/MdToHtmlConverter';
import { MdToPdfConverter } from './engines/MdToPdfConverter';
import { MobiToEpubConverter } from './engines/MobiToEpubConverter';
import { MobiToHtmlConverter } from './engines/MobiToHtmlConverter';
import { MobiToPdfConverter } from './engines/MobiToPdfConverter';
import { MobiToTxtConverter } from './engines/MobiToTxtConverter';
import { OdpToPdfConverter } from './engines/OdpToPdfConverter';
import { OdpToPptxConverter } from './engines/OdpToPptxConverter';
import { OdsToCsvConverter } from './engines/OdsToCsvConverter';
import { OdsToPdfConverter } from './engines/OdsToPdfConverter';
import { OdsToXlsxConverter } from './engines/OdsToXlsxConverter';
import { OdtToDocxConverter } from './engines/OdtToDocxConverter';
import { OdtToPdfConverter } from './engines/OdtToPdfConverter';
import { OdtToTxtConverter } from './engines/OdtToTxtConverter';
import { OebToEpubConverter } from './engines/OebToEpubConverter';
import { OebToHtmlConverter } from './engines/OebToHtmlConverter';
import { OebToPdfConverter } from './engines/OebToPdfConverter';
import { OebToTxtConverter } from './engines/OebToTxtConverter';
import { PagesToDocxConverter } from './engines/PagesToDocxConverter';
import { PagesToHtmlConverter } from './engines/PagesToHtmlConverter';
import { PagesToOdtConverter } from './engines/PagesToOdtConverter';
import { PagesToPdfConverter } from './engines/PagesToPdfConverter';
import { PagesToRtfConverter } from './engines/PagesToRtfConverter';
import { PagesToTxtConverter } from './engines/PagesToTxtConverter';
import { PdbToEpubConverter } from './engines/PdbToEpubConverter';
import { PdbToHtmlConverter } from './engines/PdbToHtmlConverter';
import { PdbToPdfConverter } from './engines/PdbToPdfConverter';
import { PdbToTxtConverter } from './engines/PdbToTxtConverter';
import { PdfToDocConverter } from './engines/PdfToDocConverter';
import { PdfToDocxConverter } from './engines/PdfToDocxConverter';
import { PdfToEpubConverter } from './engines/PdfToEpubConverter';
import { PdfToHtmlConverter } from './engines/PdfToHtmlConverter';
import { PdfToJpegConverter } from './engines/PdfToJpegConverter';
import { PdfToJpgConverter } from './engines/PdfToJpgConverter';
import { PdfToMdConverter } from './engines/PdfToMdConverter';
import { PdfToOdsConverter } from './engines/PdfToOdsConverter';
import { PdfToPngConverter } from './engines/PdfToPngConverter';
import { PdfToTiffConverter } from './engines/PdfToTiffConverter';
import { PdfToTxtConverter } from './engines/PdfToTxtConverter';
import { PdfToWebpConverter } from './engines/PdfToWebpConverter';
import { PdfToXlsxConverter } from './engines/PdfToXlsxConverter';
import { PmlToEpubConverter } from './engines/PmlToEpubConverter';
import { PmlToHtmlConverter } from './engines/PmlToHtmlConverter';
import { PmlToPdfConverter } from './engines/PmlToPdfConverter';
import { PmlToTxtConverter } from './engines/PmlToTxtConverter';
import { PptToOdpConverter } from './engines/PptToOdpConverter';
import { PptToPdfConverter } from './engines/PptToPdfConverter';
import { PptxToOdpConverter } from './engines/PptxToOdpConverter';
import { PptxToPdfConverter } from './engines/PptxToPdfConverter';
import { PrcToEpubConverter } from './engines/PrcToEpubConverter';
import { PrcToHtmlConverter } from './engines/PrcToHtmlConverter';
import { PrcToPdfConverter } from './engines/PrcToPdfConverter';
import { PrcToTxtConverter } from './engines/PrcToTxtConverter';
import { RbToEpubConverter } from './engines/RbToEpubConverter';
import { RbToHtmlConverter } from './engines/RbToHtmlConverter';
import { RbToPdfConverter } from './engines/RbToPdfConverter';
import { RbToTxtConverter } from './engines/RbToTxtConverter';
import { RstToDocxConverter } from './engines/RstToDocxConverter';
import { RstToHtmlConverter } from './engines/RstToHtmlConverter';
import { RstToOdtConverter } from './engines/RstToOdtConverter';
import { RstToPdfConverter } from './engines/RstToPdfConverter';
import { RstToRtfConverter } from './engines/RstToRtfConverter';
import { RstToTxtConverter } from './engines/RstToTxtConverter';
import { RtfToDocxConverter } from './engines/RtfToDocxConverter';
import { RtfToPdfConverter } from './engines/RtfToPdfConverter';
import { RtfToTxtConverter } from './engines/RtfToTxtConverter';
import { SnbToEpubConverter } from './engines/SnbToEpubConverter';
import { SnbToHtmlConverter } from './engines/SnbToHtmlConverter';
import { SnbToPdfConverter } from './engines/SnbToPdfConverter';
import { SnbToTxtConverter } from './engines/SnbToTxtConverter';
import { TcrToEpubConverter } from './engines/TcrToEpubConverter';
import { TcrToHtmlConverter } from './engines/TcrToHtmlConverter';
import { TcrToPdfConverter } from './engines/TcrToPdfConverter';
import { TcrToTxtConverter } from './engines/TcrToTxtConverter';
import { TexToDocxConverter } from './engines/TexToDocxConverter';
import { TexToHtmlConverter } from './engines/TexToHtmlConverter';
import { TexToOdtConverter } from './engines/TexToOdtConverter';
import { TexToPdfConverter } from './engines/TexToPdfConverter';
import { TexToRtfConverter } from './engines/TexToRtfConverter';
import { TexToTxtConverter } from './engines/TexToTxtConverter';
import { TomlToJsonConverter } from './engines/TomlToJsonConverter';
import { TomlToXmlConverter } from './engines/TomlToXmlConverter';
import { TomlToYamlConverter } from './engines/TomlToYamlConverter';
import { TxtToDocxConverter } from './engines/TxtToDocxConverter';
import { TxtToPdfConverter } from './engines/TxtToPdfConverter';
import { WpdToDocxConverter } from './engines/WpdToDocxConverter';
import { WpdToHtmlConverter } from './engines/WpdToHtmlConverter';
import { WpdToOdtConverter } from './engines/WpdToOdtConverter';
import { WpdToPdfConverter } from './engines/WpdToPdfConverter';
import { WpdToRtfConverter } from './engines/WpdToRtfConverter';
import { WpdToTxtConverter } from './engines/WpdToTxtConverter';
import { WpsToDocxConverter } from './engines/WpsToDocxConverter';
import { WpsToHtmlConverter } from './engines/WpsToHtmlConverter';
import { WpsToOdtConverter } from './engines/WpsToOdtConverter';
import { WpsToPdfConverter } from './engines/WpsToPdfConverter';
import { WpsToRtfConverter } from './engines/WpsToRtfConverter';
import { WpsToTxtConverter } from './engines/WpsToTxtConverter';
import { X3fToDngConverter } from './engines/X3fToDngConverter';
import { X3fToJpgConverter } from './engines/X3fToJpgConverter';
import { X3fToPngConverter } from './engines/X3fToPngConverter';
import { X3fToTiffConverter } from './engines/X3fToTiffConverter';
import { XlsToCsvConverter } from './engines/XlsToCsvConverter';
import { XlsToOdsConverter } from './engines/XlsToOdsConverter';
import { XlsToPdfConverter } from './engines/XlsToPdfConverter';
import { XlsxToCsvConverter } from './engines/XlsxToCsvConverter';
import { XlsxToOdsConverter } from './engines/XlsxToOdsConverter';
import { XlsxToPdfConverter } from './engines/XlsxToPdfConverter';
import { XmlToCsvConverter } from './engines/XmlToCsvConverter';
import { XmlToJsonConverter } from './engines/XmlToJsonConverter';
import { XmlToTomlConverter } from './engines/XmlToTomlConverter';
import { XmlToYamlConverter } from './engines/XmlToYamlConverter';
import { XmlToYmlConverter } from './engines/XmlToYmlConverter';
import { YamlToJsonConverter } from './engines/YamlToJsonConverter';
import { YamlToTomlConverter } from './engines/YamlToTomlConverter';
import { YamlToXmlConverter } from './engines/YamlToXmlConverter';
import { YamlToYmlConverter } from './engines/YamlToYmlConverter';
import { YmlToJsonConverter } from './engines/YmlToJsonConverter';
import { YmlToTomlConverter } from './engines/YmlToTomlConverter';
import { YmlToXmlConverter } from './engines/YmlToXmlConverter';
import { YmlToYamlConverter } from './engines/YmlToYamlConverter';
import { ZabwToDocxConverter } from './engines/ZabwToDocxConverter';
import { ZabwToHtmlConverter } from './engines/ZabwToHtmlConverter';
import { ZabwToOdtConverter } from './engines/ZabwToOdtConverter';
import { ZabwToPdfConverter } from './engines/ZabwToPdfConverter';
import { ZabwToRtfConverter } from './engines/ZabwToRtfConverter';
import { ZabwToTxtConverter } from './engines/ZabwToTxtConverter';

export class DocumentConverter {
  async convert(
    inputPath: string,
    outputPath: string,
    fromFormat: string,
    toFormat: string,
    quality = 90
  ): Promise<void> {
    const from = fromFormat.toLowerCase();
    const to   = toFormat.toLowerCase();

    // Safe fallback: Route image-to-PDF conversions directly to their dedicated sub-engines
    if (to === 'pdf') {
      if (from === 'png') {
        const { PngToPdfConverter } = await import('./engines/PngToPdfConverter');
        const c = new PngToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
      if (from === 'jpg' || from === 'jpeg') {
        const { JpgToPdfConverter } = await import('./engines/JpgToPdfConverter');
        const c = new JpgToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
      if (from === 'webp') {
        const { WebpToPdfConverter } = await import('./engines/WebpToPdfConverter');
        const c = new WebpToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
      if (from === 'bmp') {
        const { BmpToPdfConverter } = await import('./engines/BmpToPdfConverter');
        const c = new BmpToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
      if (from === 'tiff' || from === 'tif') {
        const { TiffToPdfConverter } = await import('./engines/TiffToPdfConverter');
        const c = new TiffToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
      if (from === 'heic') {
        const { HeicToPdfConverter } = await import('./engines/HeicToPdfConverter');
        const c = new HeicToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
      if (from === 'heif') {
        const { HeifToPdfConverter } = await import('./engines/HeifToPdfConverter');
        const c = new HeifToPdfConverter();
        return c.convert(inputPath, outputPath, quality);
      }
    }

    if (from === 'abw') {
      if (to === 'docx') { const c = new AbwToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new AbwToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new AbwToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new AbwToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'azw3') {
      if (to === 'epub') { const c = new Azw3ToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new Azw3ToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'mobi') { const c = new Azw3ToMobiConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new Azw3ToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new Azw3ToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'azw4') {
      if (to === 'epub') { const c = new Azw4ToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new Azw4ToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new Azw4ToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new Azw4ToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'azw') {
      if (to === 'epub') { const c = new AzwToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new AzwToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'mobi') { const c = new AzwToMobiConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new AzwToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new AzwToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'cbc') {
      if (to === 'epub') { const c = new CbcToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new CbcToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'cbr') {
      if (to === 'cbz') { const c = new CbrToCbzConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'epub') { const c = new CbrToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new CbrToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'cbz') {
      if (to === 'cbr') { const c = new CbzToCbrConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'epub') { const c = new CbzToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new CbzToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'chm') {
      if (to === 'epub') { const c = new ChmToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new ChmToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new ChmToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new ChmToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'csv') {
      if (to === 'pdf') { const c = new CsvToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xlsx') { const c = new CsvToXlsxConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'djvu') {
      if (to === 'docx') { const c = new DjvuToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new DjvuToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new DjvuToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new DjvuToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'doc') {
      if (to === 'html') { const c = new DocToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new DocToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new DocToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new DocToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new DocToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'docm') {
      if (to === 'docx') { const c = new DocmToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new DocmToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new DocmToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new DocmToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new DocmToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new DocmToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'docx') {
      if (to === 'html') { const c = new DocxToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new DocxToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new DocxToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new DocxToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new DocxToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'dot') {
      if (to === 'docx') { const c = new DotToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new DotToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new DotToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new DotToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new DotToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new DotToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'dotx') {
      if (to === 'docx') { const c = new DotxToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new DotxToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new DotxToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new DotxToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new DotxToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new DotxToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'epub') {
      if (to === 'azw') { const c = new EpubToAzwConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new EpubToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'mobi') { const c = new EpubToMobiConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new EpubToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new EpubToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'fb2') {
      if (to === 'epub') { const c = new Fb2ToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new Fb2ToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new Fb2ToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new Fb2ToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'htm' || from === 'html') {
      if (to === 'docx') { const c = new HtmToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'md') { const c = new HtmToMdConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new HtmToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new HtmToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'html') {
      if (to === 'docx') { const c = new HtmlToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new HtmlToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new HtmlToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'hwp') {
      if (to === 'docx') { const c = new HwpToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new HwpToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new HwpToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new HwpToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new HwpToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new HwpToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'json') {
      if (to === 'csv') { const c = new JsonToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new JsonToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new JsonToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yml') { const c = new JsonToYmlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'jsonto') {
      if (to === 'ml') { const c = new JsonToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'lit') {
      if (to === 'epub') { const c = new LitToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new LitToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new LitToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new LitToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'lrf') {
      if (to === 'epub') { const c = new LrfToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new LrfToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new LrfToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new LrfToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'lwp') {
      if (to === 'docx') { const c = new LwpToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new LwpToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new LwpToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new LwpToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new LwpToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new LwpToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'markdown' || from === 'md') {
      if (to === 'docx') { const c = new MarkdownToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new MarkdownToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new MarkdownToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new MarkdownToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'md') {
      if (to === 'docx') { const c = new MdToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new MdToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new MdToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'mobi') {
      if (to === 'epub') { const c = new MobiToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new MobiToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new MobiToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new MobiToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'odp') {
      if (to === 'pdf') { const c = new OdpToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pptx') { const c = new OdpToPptxConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'ods') {
      if (to === 'csv') { const c = new OdsToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new OdsToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xlsx') { const c = new OdsToXlsxConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'odt') {
      if (to === 'docx') { const c = new OdtToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new OdtToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new OdtToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'oeb') {
      if (to === 'epub') { const c = new OebToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new OebToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new OebToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new OebToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'pages') {
      if (to === 'docx') { const c = new PagesToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new PagesToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new PagesToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new PagesToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new PagesToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new PagesToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'pdb') {
      if (to === 'epub') { const c = new PdbToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new PdbToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new PdbToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new PdbToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'pdf') {
      if (to === 'doc') { const c = new PdfToDocConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'docx') { const c = new PdfToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'epub') { const c = new PdfToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new PdfToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'jpeg') { const c = new PdfToJpegConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'jpg') { const c = new PdfToJpgConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'md') { const c = new PdfToMdConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'ods') { const c = new PdfToOdsConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'png') { const c = new PdfToPngConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'tiff') { const c = new PdfToTiffConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new PdfToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'webp') { const c = new PdfToWebpConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xlsx') { const c = new PdfToXlsxConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'pml') {
      if (to === 'epub') { const c = new PmlToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new PmlToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new PmlToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new PmlToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'ppt') {
      if (to === 'odp') { const c = new PptToOdpConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new PptToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'pptx') {
      if (to === 'odp') { const c = new PptxToOdpConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new PptxToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'prc') {
      if (to === 'epub') { const c = new PrcToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new PrcToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new PrcToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new PrcToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'rb') {
      if (to === 'epub') { const c = new RbToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new RbToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new RbToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new RbToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'rst') {
      if (to === 'docx') { const c = new RstToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new RstToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new RstToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new RstToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new RstToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new RstToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'rtf') {
      if (to === 'docx') { const c = new RtfToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new RtfToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new RtfToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'snb') {
      if (to === 'epub') { const c = new SnbToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new SnbToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new SnbToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new SnbToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'tcr') {
      if (to === 'epub') { const c = new TcrToEpubConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new TcrToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new TcrToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new TcrToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'tex') {
      if (to === 'docx') { const c = new TexToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new TexToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new TexToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new TexToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new TexToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new TexToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'toml') {
      if (to === 'json') { const c = new TomlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new TomlToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new TomlToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'txt') {
      if (to === 'docx') { const c = new TxtToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new TxtToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'wpd') {
      if (to === 'docx') { const c = new WpdToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new WpdToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new WpdToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new WpdToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new WpdToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new WpdToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'wps') {
      if (to === 'docx') { const c = new WpsToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new WpsToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new WpsToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new WpsToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new WpsToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new WpsToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'x3f') {
      if (to === 'dng') { const c = new X3fToDngConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'jpg') { const c = new X3fToJpgConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'png') { const c = new X3fToPngConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'tiff') { const c = new X3fToTiffConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'xls') {
      if (to === 'csv') { const c = new XlsToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'ods') { const c = new XlsToOdsConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new XlsToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'xlsx') {
      if (to === 'csv') { const c = new XlsxToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'ods') { const c = new XlsxToOdsConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new XlsxToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'xml') {
      if (to === 'csv') { const c = new XmlToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'json') { const c = new XmlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new XmlToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yml') { const c = new XmlToYmlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'xmlto') {
      if (to === 'ml') { const c = new XmlToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'yaml') {
      if (to === 'json') { const c = new YamlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new YamlToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yml') { const c = new YamlToYmlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'yamlto') {
      if (to === 'ml') { const c = new YamlToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'yml') {
      if (to === 'json') { const c = new YmlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new YmlToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new YmlToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'ymlto') {
      if (to === 'ml') { const c = new YmlToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'zabw') {
      if (to === 'docx') { const c = new ZabwToDocxConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'html') { const c = new ZabwToHtmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'odt') { const c = new ZabwToOdtConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'pdf') { const c = new ZabwToPdfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'rtf') { const c = new ZabwToRtfConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'txt') { const c = new ZabwToTxtConverter(); return c.convert(inputPath, outputPath, quality); }
    }


    throw new Error(`Unsupported document conversion: ${fromFormat} to ${toFormat}`);
  }
}

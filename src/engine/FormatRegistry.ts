/**
 * FormatRegistry.ts
 * Central registry of all supported file formats, conversion pairs, and helper utilities
 * for the FileForge conversion engine.
 */

// ─────────────────────────────────────────────
// Enums
// ─────────────────────────────────────────────

export enum FormatCategory {
  IMAGE        = 'IMAGE',
  DOCUMENT     = 'DOCUMENT',
  AUDIO        = 'AUDIO',
  VIDEO        = 'VIDEO',
  ARCHIVE      = 'ARCHIVE',
  EBOOK        = 'EBOOK',
  DATA         = 'DATA',
  FONT         = 'FONT',
  CAD          = 'CAD',
  PRESENTATION = 'PRESENTATION',
  SPREADSHEET  = 'SPREADSHEET',
  VECTOR       = 'VECTOR',
}

// ─────────────────────────────────────────────
// Core Types
// ─────────────────────────────────────────────

export interface FileFormat {
  /** Unique stable identifier (usually equals the primary extension) */
  id: string;
  /** Human-readable display name */
  name: string;
  /** Primary file extension (without leading dot) */
  extension: string;
  /** Official MIME type */
  mimeType: string;
  /** Logical category for grouping in UI */
  category: FormatCategory;
  /** Brand / accent hex color used in chips and icons */
  color: string;
  /** Lucide icon name to render alongside the format */
  icon: string;
}

export interface ConversionPair {
  /** Source format id */
  from: string;
  /** Array of supported output format ids */
  to: string[];
}

// ─────────────────────────────────────────────
// FORMAT_REGISTRY
// ─────────────────────────────────────────────

export const FORMAT_REGISTRY: Record<string, FileFormat> = {

  // ── Images ────────────────────────────────
  jpg: {
    id: 'jpg', name: 'JPEG Image', extension: 'jpg', mimeType: 'image/jpeg',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  jpeg: {
    id: 'jpeg', name: 'JPEG Image', extension: 'jpeg', mimeType: 'image/jpeg',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  png: {
    id: 'png', name: 'PNG Image', extension: 'png', mimeType: 'image/png',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  webp: {
    id: 'webp', name: 'WebP Image', extension: 'webp', mimeType: 'image/webp',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  gif: {
    id: 'gif', name: 'GIF Animation', extension: 'gif', mimeType: 'image/gif',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Film',
  },
  bmp: {
    id: 'bmp', name: 'BMP Image', extension: 'bmp', mimeType: 'image/bmp',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  tiff: {
    id: 'tiff', name: 'TIFF Image', extension: 'tiff', mimeType: 'image/tiff',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  tif: {
    id: 'tif', name: 'TIFF Image', extension: 'tif', mimeType: 'image/tiff',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  heic: {
    id: 'heic', name: 'HEIC Image', extension: 'heic', mimeType: 'image/heic',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  heif: {
    id: 'heif', name: 'HEIF Image', extension: 'heif', mimeType: 'image/heif',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  ico: {
    id: 'ico', name: 'ICO Icon', extension: 'ico', mimeType: 'image/x-icon',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'MousePointerClick',
  },
  icns: {
    id: 'icns', name: 'macOS Icon (ICNS)', extension: 'icns', mimeType: 'image/x-icns',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'MousePointerClick',
  },
  avif: {
    id: 'avif', name: 'AVIF Image', extension: 'avif', mimeType: 'image/avif',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },
  apng: {
    id: 'apng', name: 'Animated PNG', extension: 'apng', mimeType: 'image/apng',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Film',
  },
  psd: {
    id: 'psd', name: 'Photoshop Document (PSD)', extension: 'psd', mimeType: 'image/vnd.adobe.photoshop',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Image',
  },

  // ── Camera RAW ─────────────────────────────
  raw: {
    id: 'raw', name: 'RAW Image', extension: 'raw', mimeType: 'image/x-raw',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  cr2: {
    id: 'cr2', name: 'Canon RAW (CR2)', extension: 'cr2', mimeType: 'image/x-canon-cr2',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  crw: {
    id: 'crw', name: 'Canon RAW (CRW)', extension: 'crw', mimeType: 'image/x-canon-crw',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  nef: {
    id: 'nef', name: 'Nikon RAW (NEF)', extension: 'nef', mimeType: 'image/x-nikon-nef',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  arw: {
    id: 'arw', name: 'Sony RAW (ARW)', extension: 'arw', mimeType: 'image/x-sony-arw',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  dng: {
    id: 'dng', name: 'Adobe Digital Negative (DNG)', extension: 'dng', mimeType: 'image/x-adobe-dng',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  raf: {
    id: 'raf', name: 'Fujifilm RAW (RAF)', extension: 'raf', mimeType: 'image/x-fuji-raf',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  rw2: {
    id: 'rw2', name: 'Panasonic RAW (RW2)', extension: 'rw2', mimeType: 'image/x-panasonic-rw2',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  orf: {
    id: 'orf', name: 'Olympus RAW (ORF)', extension: 'orf', mimeType: 'image/x-olympus-orf',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  pef: {
    id: 'pef', name: 'Pentax RAW (PEF)', extension: 'pef', mimeType: 'image/x-pentax-pef',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  mos: {
    id: 'mos', name: 'Leaf RAW (MOS)', extension: 'mos', mimeType: 'image/x-leaf-mos',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  mrw: {
    id: 'mrw', name: 'Minolta RAW (MRW)', extension: 'mrw', mimeType: 'image/x-minolta-mrw',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  kdc: {
    id: 'kdc', name: 'Kodak RAW (KDC)', extension: 'kdc', mimeType: 'image/x-kodak-kdc',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  dcr: {
    id: 'dcr', name: 'Kodak RAW (DCR)', extension: 'dcr', mimeType: 'image/x-kodak-dcr',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  '3fr': {
    id: '3fr', name: 'Hasselblad RAW (3FR)', extension: '3fr', mimeType: 'image/x-hasselblad-3fr',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  erf: {
    id: 'erf', name: 'Epson RAW (ERF)', extension: 'erf', mimeType: 'image/x-epson-erf',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  sr2: {
    id: 'sr2', name: 'Sony RAW (SR2)', extension: 'sr2', mimeType: 'image/x-sony-sr2',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },
  x3f: {
    id: 'x3f', name: 'Sigma RAW (X3F)', extension: 'x3f', mimeType: 'image/x-sigma-x3f',
    category: FormatCategory.IMAGE, color: '#3B82F6', icon: 'Aperture',
  },

  // ── Documents ─────────────────────────────
  pdf: {
    id: 'pdf', name: 'Portable Document Format (PDF)', extension: 'pdf', mimeType: 'application/pdf',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  docx: {
    id: 'docx', name: 'Word Document (DOCX)', extension: 'docx',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  doc: {
    id: 'doc', name: 'Word Document (DOC)', extension: 'doc', mimeType: 'application/msword',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  odt: {
    id: 'odt', name: 'OpenDocument Text (ODT)', extension: 'odt', mimeType: 'application/vnd.oasis.opendocument.text',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  rtf: {
    id: 'rtf', name: 'Rich Text Format (RTF)', extension: 'rtf', mimeType: 'application/rtf',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  txt: {
    id: 'txt', name: 'Plain Text (TXT)', extension: 'txt', mimeType: 'text/plain',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  html: {
    id: 'html', name: 'HTML Document', extension: 'html', mimeType: 'text/html',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  htm: {
    id: 'htm', name: 'HTML Document', extension: 'htm', mimeType: 'text/html',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  md: {
    id: 'md', name: 'Markdown (MD)', extension: 'md', mimeType: 'text/markdown',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  markdown: {
    id: 'markdown', name: 'Markdown (MD)', extension: 'markdown', mimeType: 'text/markdown',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  abw: {
    id: 'abw', name: 'AbiWord Document', extension: 'abw', mimeType: 'application/x-abiword',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  djvu: {
    id: 'djvu', name: 'DjVu Document', extension: 'djvu', mimeType: 'image/vnd.djvu',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  docm: {
    id: 'docm', name: 'Word Macro-Enabled Doc', extension: 'docm', mimeType: 'application/vnd.ms-word.document.macroEnabled.12',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  dot: {
    id: 'dot', name: 'Word Document Template', extension: 'dot', mimeType: 'application/msword',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  dotx: {
    id: 'dotx', name: 'Word Document Template (XML)', extension: 'dotx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.template',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  hwp: {
    id: 'hwp', name: 'Hangul Word Processor', extension: 'hwp', mimeType: 'application/x-hwp',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  lwp: {
    id: 'lwp', name: 'Lotus Word Pro', extension: 'lwp', mimeType: 'application/vnd.lotus-wordpro',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  pages: {
    id: 'pages', name: 'Apple Pages Document', extension: 'pages', mimeType: 'application/x-iwork-pages-sffpages',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  rst: {
    id: 'rst', name: 'ReStructuredText', extension: 'rst', mimeType: 'text/x-rst',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  tex: {
    id: 'tex', name: 'LaTeX Document', extension: 'tex', mimeType: 'application/x-tex',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  wpd: {
    id: 'wpd', name: 'WordPerfect Document', extension: 'wpd', mimeType: 'application/wordperfect',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  wps: {
    id: 'wps', name: 'WPS Writer Document', extension: 'wps', mimeType: 'application/vnd.ms-works',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },
  zabw: {
    id: 'zabw', name: 'Compressed AbiWord', extension: 'zabw', mimeType: 'application/x-abiword',
    category: FormatCategory.DOCUMENT, color: '#EF4444', icon: 'FileText',
  },

  // ── Audio ─────────────────────────────────
  mp3: {
    id: 'mp3', name: 'MP3 Audio', extension: 'mp3', mimeType: 'audio/mpeg',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  wav: {
    id: 'wav', name: 'WAV Audio', extension: 'wav', mimeType: 'audio/wav',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  flac: {
    id: 'flac', name: 'FLAC Lossless Audio', extension: 'flac', mimeType: 'audio/flac',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  aac: {
    id: 'aac', name: 'AAC Audio', extension: 'aac', mimeType: 'audio/aac',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  m4a: {
    id: 'm4a', name: 'Apple M4A Audio', extension: 'm4a', mimeType: 'audio/mp4',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  wma: {
    id: 'wma', name: 'WMA Audio', extension: 'wma', mimeType: 'audio/x-ms-wma',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  ogg: {
    id: 'ogg', name: 'Ogg Vorbis Audio', extension: 'ogg', mimeType: 'audio/ogg',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  opus: {
    id: 'opus', name: 'Opus Audio', extension: 'opus', mimeType: 'audio/opus',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  aiff: {
    id: 'aiff', name: 'AIFF Audio', extension: 'aiff', mimeType: 'audio/x-aiff',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  ape: {
    id: 'ape', name: 'Monkey\'s Audio (APE)', extension: 'ape', mimeType: 'audio/x-ape',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  amr: {
    id: 'amr', name: 'AMR Voice Audio', extension: 'amr', mimeType: 'audio/amr',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },
  mid: {
    id: 'mid', name: 'MIDI Audio', extension: 'mid', mimeType: 'audio/midi',
    category: FormatCategory.AUDIO, color: '#F97316', icon: 'Music',
  },

  // ── Video ─────────────────────────────────
  mp4: {
    id: 'mp4', name: 'MP4 Video', extension: 'mp4', mimeType: 'video/mp4',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  avi: {
    id: 'avi', name: 'AVI Video', extension: 'avi', mimeType: 'video/x-msvideo',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  webm: {
    id: 'webm', name: 'WebM Video', extension: 'webm', mimeType: 'video/webm',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  mkv: {
    id: 'mkv', name: 'Matroska Video (MKV)', extension: 'mkv', mimeType: 'video/x-matroska',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  mov: {
    id: 'mov', name: 'Apple QuickTime Video (MOV)', extension: 'mov', mimeType: 'video/quicktime',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  flv: {
    id: 'flv', name: 'Flash Video (FLV)', extension: 'flv', mimeType: 'video/x-flv',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  wmv: {
    id: 'wmv', name: 'Windows Media Video (WMV)', extension: 'wmv', mimeType: 'video/x-ms-wmv',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  '3gp': {
    id: '3gp', name: '3GP Mobile Video', extension: '3gp', mimeType: 'video/3gpp',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  ogv: {
    id: 'ogv', name: 'Ogg Video', extension: 'ogv', mimeType: 'video/ogg',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  ts: {
    id: 'ts', name: 'MPEG Transport Stream', extension: 'ts', mimeType: 'video/mp2t',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  mts: {
    id: 'mts', name: 'AVCHD Video (MTS)', extension: 'mts', mimeType: 'video/mts',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  m2ts: {
    id: 'm2ts', name: 'MPEG-2 Video (M2TS)', extension: 'm2ts', mimeType: 'video/mp2t',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  vob: {
    id: 'vob', name: 'DVD Video Object (VOB)', extension: 'vob', mimeType: 'video/dvd',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  mpg: {
    id: 'mpg', name: 'MPEG Video', extension: 'mpg', mimeType: 'video/mpeg',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  mpeg: {
    id: 'mpeg', name: 'MPEG Video', extension: 'mpeg', mimeType: 'video/mpeg',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  asf: {
    id: 'asf', name: 'Advanced Systems Format', extension: 'asf', mimeType: 'video/x-ms-asf',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },
  swf: {
    id: 'swf', name: 'Shockwave Flash (SWF)', extension: 'swf', mimeType: 'application/x-shockwave-flash',
    category: FormatCategory.VIDEO, color: '#10B981', icon: 'Video',
  },

  // ── Archives ──────────────────────────────
  zip: {
    id: 'zip', name: 'ZIP Archive', extension: 'zip', mimeType: 'application/zip',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  rar: {
    id: 'rar', name: 'RAR Archive', extension: 'rar', mimeType: 'application/vnd.rar',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  '7z': {
    id: '7z', name: '7-Zip Archive', extension: '7z', mimeType: 'application/x-7z-compressed',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  tar: {
    id: 'tar', name: 'TAR Ball Archive', extension: 'tar', mimeType: 'application/x-tar',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  'tar.gz': {
    id: 'tar.gz', name: 'Gzipped TAR Archive', extension: 'tar.gz', mimeType: 'application/x-gtar',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  'tar.bz2': {
    id: 'tar.bz2', name: 'Bzip2 TAR Archive', extension: 'tar.bz2', mimeType: 'application/x-bzip2',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  ace: {
    id: 'ace', name: 'ACE Archive', extension: 'ace', mimeType: 'application/x-ace-compressed',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  alz: {
    id: 'alz', name: 'ALZip Archive', extension: 'alz', mimeType: 'application/x-alz-compressed',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  cab: {
    id: 'cab', name: 'Windows Cabinet File', extension: 'cab', mimeType: 'application/vnd.ms-cab-compressed',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  cpio: {
    id: 'cpio', name: 'CPIO Archive', extension: 'cpio', mimeType: 'application/x-cpio',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  dmg: {
    id: 'dmg', name: 'macOS Disk Image (DMG)', extension: 'dmg', mimeType: 'application/x-apple-diskimage',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  jar: {
    id: 'jar', name: 'Java Archive (JAR)', extension: 'jar', mimeType: 'application/java-archive',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  lha: {
    id: 'lha', name: 'LHA Compressed File', extension: 'lha', mimeType: 'application/x-lzh-compressed',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  lz: {
    id: 'lz', name: 'Lzip Archive', extension: 'lz', mimeType: 'application/x-lzip',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  lzma: {
    id: 'lzma', name: 'LZMA Compressed File', extension: 'lzma', mimeType: 'application/x-lzma',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  lzo: {
    id: 'lzo', name: 'LZO Compressed File', extension: 'lzo', mimeType: 'application/x-lzop',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },
  rpm: {
    id: 'rpm', name: 'RedHat Package Manager', extension: 'rpm', mimeType: 'application/x-redhat-package-manager',
    category: FormatCategory.ARCHIVE, color: '#F59E0B', icon: 'Archive',
  },

  // ── eBooks ────────────────────────────────
  epub: {
    id: 'epub', name: 'EPUB eBook', extension: 'epub', mimeType: 'application/epub+zip',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  mobi: {
    id: 'mobi', name: 'Mobipocket eBook', extension: 'mobi', mimeType: 'application/x-mobipocket-ebook',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  azw: {
    id: 'azw', name: 'Amazon Kindle eBook', extension: 'azw', mimeType: 'application/vnd.amazon.ebook',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  azw3: {
    id: 'azw3', name: 'Kindle Format 8 (AZW3)', extension: 'azw3', mimeType: 'application/x-mobi-8-ebook',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  azw4: {
    id: 'azw4', name: 'Kindle Print Replica (AZW4)', extension: 'azw4', mimeType: 'application/vnd.amazon.ebook-azw4',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  cbz: {
    id: 'cbz', name: 'Comic Book ZIP Archive', extension: 'cbz', mimeType: 'application/x-cbz',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  cbr: {
    id: 'cbr', name: 'Comic Book RAR Archive', extension: 'cbr', mimeType: 'application/x-cbr',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  cbc: {
    id: 'cbc', name: 'Comic Book Collection', extension: 'cbc', mimeType: 'application/octet-stream',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  chm: {
    id: 'chm', name: 'Compiled HTML Help (CHM)', extension: 'chm', mimeType: 'application/vnd.ms-htmlhelp',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  fb2: {
    id: 'fb2', name: 'FictionBook 2.0', extension: 'fb2', mimeType: 'application/x-fb2',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  lit: {
    id: 'lit', name: 'Microsoft Reader eBook', extension: 'lit', mimeType: 'application/x-ms-reader',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  lrf: {
    id: 'lrf', name: 'Sony BroadBand eBook', extension: 'lrf', mimeType: 'application/x-sony-bbeb',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  oeb: {
    id: 'oeb', name: 'Open eBook Format', extension: 'oeb', mimeType: 'application/x-opf+xml',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  pdb: {
    id: 'pdb', name: 'Palm Database eBook', extension: 'pdb', mimeType: 'application/vnd.palm',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  pml: {
    id: 'pml', name: 'Palm Markup Language', extension: 'pml', mimeType: 'application/octet-stream',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  prc: {
    id: 'prc', name: 'Mobipocket PRC eBook', extension: 'prc', mimeType: 'application/x-mobipocket-ebook',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  rb: {
    id: 'rb', name: 'Rocket eBook Format', extension: 'rb', mimeType: 'application/octet-stream',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  snb: {
    id: 'snb', name: 'Shanda Bambook eBook', extension: 'snb', mimeType: 'application/octet-stream',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },
  tcr: {
    id: 'tcr', name: 'Psion Text eBook', extension: 'tcr', mimeType: 'application/octet-stream',
    category: FormatCategory.EBOOK, color: '#EC4899', icon: 'BookOpen',
  },

  // ── Fonts ─────────────────────────────────
  ttf: {
    id: 'ttf', name: 'TrueType Font (TTF)', extension: 'ttf', mimeType: 'font/ttf',
    category: FormatCategory.FONT, color: '#8B5CF6', icon: 'Text',
  },
  otf: {
    id: 'otf', name: 'OpenType Font (OTF)', extension: 'otf', mimeType: 'font/otf',
    category: FormatCategory.FONT, color: '#8B5CF6', icon: 'Text',
  },
  woff: {
    id: 'woff', name: 'Web Open Font (WOFF)', extension: 'woff', mimeType: 'font/woff',
    category: FormatCategory.FONT, color: '#8B5CF6', icon: 'Text',
  },
  woff2: {
    id: 'woff2', name: 'Web Open Font 2.0 (WOFF2)', extension: 'woff2', mimeType: 'font/woff2',
    category: FormatCategory.FONT, color: '#8B5CF6', icon: 'Text',
  },
  eot: {
    id: 'eot', name: 'Embedded OpenType Font', extension: 'eot', mimeType: 'application/vnd.ms-fontobject',
    category: FormatCategory.FONT, color: '#8B5CF6', icon: 'Text',
  },

  // ── CAD ─────────────────────────────
  dwg: {
    id: 'dwg', name: 'AutoCAD Drawing (DWG)', extension: 'dwg', mimeType: 'image/vnd.dwg',
    category: FormatCategory.CAD, color: '#6366F1', icon: 'Construct',
  },
  dxf: {
    id: 'dxf', name: 'Drawing Exchange Format', extension: 'dxf', mimeType: 'image/vnd.dxf',
    category: FormatCategory.CAD, color: '#6366F1', icon: 'Construct',
  },

  // ── Presentation ─────────────────────────────
  pot: {
    id: 'pot', name: 'PowerPoint Template (POT)', extension: 'pot', mimeType: 'application/vnd.ms-powerpoint',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  potx: {
    id: 'potx', name: 'PowerPoint Template (XML)', extension: 'potx', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.template',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  pps: {
    id: 'pps', name: 'PowerPoint Show (PPS)', extension: 'pps', mimeType: 'application/vnd.ms-powerpoint',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  ppsx: {
    id: 'ppsx', name: 'PowerPoint Show (PPSX)', extension: 'ppsx', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.slideshow',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  potm: {
    id: 'potm', name: 'PowerPoint Macro Template', extension: 'potm', mimeType: 'application/vnd.ms-powerpoint.template.macroEnabled.12',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  sda: {
    id: 'sda', name: 'StarOffice Draw Document', extension: 'sda', mimeType: 'application/vnd.stardivision.draw',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  key: {
    id: 'key', name: 'Apple Keynote Presentation', extension: 'key', mimeType: 'application/x-iwork-keynote-sffkey',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  dps: {
    id: 'dps', name: 'WPS Presentation Document', extension: 'dps', mimeType: 'application/vnd.ms-powerpoint',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  ppt: {
    id: 'ppt', name: 'PowerPoint (PPT)', extension: 'ppt', mimeType: 'application/vnd.ms-powerpoint',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  pptx: {
    id: 'pptx', name: 'PowerPoint (PPTX)', extension: 'pptx', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },
  odp: {
    id: 'odp', name: 'OpenDocument Presentation', extension: 'odp', mimeType: 'application/vnd.oasis.opendocument.presentation',
    category: FormatCategory.PRESENTATION, color: '#EC4899', icon: 'Easel',
  },

  // ── Spreadsheet ─────────────────────────────
  xls: {
    id: 'xls', name: 'Excel Spreadsheet (XLS)', extension: 'xls', mimeType: 'application/vnd.ms-excel',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },
  xlsx: {
    id: 'xlsx', name: 'Excel Spreadsheet (XLSX)', extension: 'xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },
  csv: {
    id: 'csv', name: 'Comma-Separated Values', extension: 'csv', mimeType: 'text/csv',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },
  ods: {
    id: 'ods', name: 'OpenDocument Sheet (ODS)', extension: 'ods', mimeType: 'application/vnd.oasis.opendocument.spreadsheet',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },
  numbers: {
    id: 'numbers', name: 'Apple Numbers Spreadsheet', extension: 'numbers', mimeType: 'application/x-iwork-numbers-sffnumbers',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },
  et: {
    id: 'et', name: 'WPS Spreadsheets Document', extension: 'et', mimeType: 'application/vnd.ms-excel',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },
  xlsm: {
    id: 'xlsm', name: 'Excel Macro-Enabled Sheet', extension: 'xlsm', mimeType: 'application/vnd.ms-excel.sheet.macroEnabled.12',
    category: FormatCategory.SPREADSHEET, color: '#10B981', icon: 'Grid',
  },

  // ── Vector ─────────────────────────────
  svg: {
    id: 'svg', name: 'Scalable Vector Graphic (SVG)', extension: 'svg', mimeType: 'image/svg+xml',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  svgz: {
    id: 'svgz', name: 'Compressed Vector Graphic', extension: 'svgz', mimeType: 'image/svg+xml',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  ai: {
    id: 'ai', name: 'Adobe Illustrator Vector', extension: 'ai', mimeType: 'application/postscript',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  cdr: {
    id: 'cdr', name: 'CorelDRAW Vector Graphics', extension: 'cdr', mimeType: 'application/cdr',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  cgm: {
    id: 'cgm', name: 'Computer Graphics Metafile', extension: 'cgm', mimeType: 'image/cgm',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  emf: {
    id: 'emf', name: 'Windows Enhanced Metafile', extension: 'emf', mimeType: 'image/x-emf',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  eps: {
    id: 'eps', name: 'Encapsulated PostScript', extension: 'eps', mimeType: 'application/postscript',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  plt: {
    id: 'plt', name: 'HPGL Plotter Document', extension: 'plt', mimeType: 'application/vnd.hp-hpgl',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  ps: {
    id: 'ps', name: 'PostScript Document (PS)', extension: 'ps', mimeType: 'application/postscript',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  sk: {
    id: 'sk', name: 'Sketch Vector Design', extension: 'sk', mimeType: 'application/octet-stream',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  sk1: {
    id: 'sk1', name: 'sK1 Pre-press Vector', extension: 'sk1', mimeType: 'application/octet-stream',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },
  wmf: {
    id: 'wmf', name: 'Windows Metafile (WMF)', extension: 'wmf', mimeType: 'application/x-msmetafile',
    category: FormatCategory.VECTOR, color: '#F59E0B', icon: 'Pen',
  },

  // ── Data ──────────────────────────────────
  json: {
    id: 'json', name: 'JSON Document', extension: 'json', mimeType: 'application/json',
    category: FormatCategory.DATA, color: '#3B82F6', icon: 'Code',
  },
  xml: {
    id: 'xml', name: 'XML Document', extension: 'xml', mimeType: 'application/xml',
    category: FormatCategory.DATA, color: '#3B82F6', icon: 'Code',
  },
  yaml: {
    id: 'yaml', name: 'YAML Document', extension: 'yaml', mimeType: 'application/x-yaml',
    category: FormatCategory.DATA, color: '#3B82F6', icon: 'Code',
  },
  yml: {
    id: 'yml', name: 'YAML Document', extension: 'yml', mimeType: 'application/x-yaml',
    category: FormatCategory.DATA, color: '#3B82F6', icon: 'Code',
  },
  toml: {
    id: 'toml', name: 'TOML Configuration File', extension: 'toml', mimeType: 'application/toml',
    category: FormatCategory.DATA, color: '#3B82F6', icon: 'Code',
  },
};

// ─────────────────────────────────────────────
// CONVERSION_MAP
// Maps each format id → list of supported output format ids
// ─────────────────────────────────────────────

export const CONVERSION_MAP: Record<string, string[]> = {

  // ── Images ────────────────────────────────
  jpg:      ['jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'tif', 'avif', 'ico', 'pdf', 'heic', 'heif', 'svg', 'psd'],
  jpeg:     ['jpg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'tif', 'avif', 'ico', 'pdf', 'heic', 'heif', 'svg', 'psd'],
  png:      ['jpg', 'jpeg', 'webp', 'gif', 'bmp', 'tiff', 'tif', 'avif', 'ico', 'pdf', 'svg', 'heic', 'heif', 'apng', 'psd'],
  webp:     ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'tif', 'avif', 'ico', 'pdf', 'svg', 'psd'],
  gif:      ['jpg', 'png', 'webp', 'apng', 'mp4', 'webm'],
  bmp:      ['jpg', 'png', 'webp', 'gif', 'tiff', 'tif', 'pdf', 'ico'],
  tiff:     ['jpg', 'png', 'webp', 'pdf', 'bmp'],
  tif:      ['jpg', 'png', 'webp', 'pdf', 'bmp'],
  heic:     ['jpg', 'png', 'webp', 'tiff', 'pdf'],
  heif:     ['jpg', 'png', 'webp', 'tiff', 'pdf'],
  ico:      ['png', 'jpg', 'gif', 'bmp'],
  icns:     ['png', 'jpg', 'ico'],
  avif:     ['jpg', 'png', 'webp', 'gif'],
  apng:     ['gif', 'png', 'webp', 'mp4'],
  psd:      ['png', 'jpg', 'webp', 'pdf'],

  // ── Camera RAW ──────────────────────────
  raw:      ['jpg', 'png', 'tiff', 'dng'],
  cr2:      ['jpg', 'png', 'tiff', 'dng'],
  crw:      ['jpg', 'png', 'tiff', 'dng'],
  nef:      ['jpg', 'png', 'tiff', 'dng'],
  arw:      ['jpg', 'png', 'tiff', 'dng'],
  dng:      ['jpg', 'png', 'tiff'],
  raf:      ['jpg', 'png', 'tiff', 'dng'],
  rw2:      ['jpg', 'png', 'tiff', 'dng'],
  orf:      ['jpg', 'png', 'tiff', 'dng'],
  pef:      ['jpg', 'png', 'tiff', 'dng'],
  mos:      ['jpg', 'png', 'tiff', 'dng'],
  mrw:      ['jpg', 'png', 'tiff', 'dng'],
  kdc:      ['jpg', 'png', 'tiff', 'dng'],
  dcr:      ['jpg', 'png', 'tiff', 'dng'],
  '3fr':    ['jpg', 'png', 'tiff', 'dng'],
  erf:      ['jpg', 'png', 'tiff', 'dng'],
  sr2:      ['jpg', 'png', 'tiff', 'dng'],
  x3f:      ['jpg', 'png', 'tiff', 'dng'],

  // ── Documents ─────────────────────────────
  pdf:      ['docx', 'doc', 'txt', 'html', 'md', 'epub', 'jpg', 'jpeg', 'png', 'webp', 'tiff', 'ods', 'xlsx'],
  docx:     ['pdf', 'odt', 'rtf', 'txt', 'html', 'md', 'epub', 'jpg', 'png'],
  doc:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  odt:      ['pdf', 'docx', 'rtf', 'txt', 'html'],
  rtf:      ['pdf', 'docx', 'odt', 'txt', 'html'],
  txt:      ['pdf', 'docx', 'html', 'md', 'epub'],
  html:     ['pdf', 'docx', 'md', 'txt'],
  htm:      ['pdf', 'docx', 'md', 'txt'],
  md:       ['pdf', 'html', 'docx', 'txt'],
  markdown: ['pdf', 'html', 'docx', 'txt'],
  abw:      ['pdf', 'docx', 'txt', 'html'],
  djvu:     ['pdf', 'docx', 'txt', 'html'],
  docm:     ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  dot:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  dotx:     ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  hwp:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  lwp:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  pages:    ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  rst:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  tex:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  wpd:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  wps:      ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],
  zabw:     ['pdf', 'docx', 'odt', 'rtf', 'txt', 'html'],

  // ── Audio ─────────────────────────────────
  mp3:  ['wav', 'flac', 'aac', 'ogg', 'm4a', 'opus', 'wma', 'aiff'],
  wav:  ['mp3', 'flac', 'aac', 'ogg', 'm4a', 'opus', 'aiff'],
  flac: ['mp3', 'wav', 'aac', 'ogg', 'm4a', 'aiff'],
  aac:  ['mp3', 'wav', 'flac', 'ogg', 'm4a', 'opus'],
  m4a:  ['mp3', 'wav', 'flac', 'aac', 'ogg'],
  wma:  ['mp3', 'wav', 'flac', 'aac', 'ogg'],
  ogg:  ['mp3', 'wav', 'flac', 'aac', 'm4a', 'opus'],
  opus: ['mp3', 'wav', 'ogg', 'flac'],
  aiff: ['mp3', 'wav', 'flac', 'aac'],
  ape:  ['mp3', 'wav', 'flac', 'aac'],
  amr:  ['mp3', 'wav', 'aac', 'ogg'],
  mid:  ['mp3', 'wav', 'ogg', 'aac'],

  // ── Video ─────────────────────────────────
  mp4:  ['avi', 'mov', 'mkv', 'webm', 'flv', 'wmv', '3gp', 'm4v', 'gif', 'mp3', 'wav'],
  avi:  ['mp4', 'mov', 'mkv', 'webm', 'wmv', 'mp3'],
  webm: ['mp4', 'mkv', 'gif', 'mp3'],
  mkv:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  mov:  ['mp4', 'avi', 'mkv', 'webm', 'm4v', 'mp3'],
  flv:  ['mp4', 'avi', 'mkv', 'webm', 'mp3'],
  wmv:  ['mp4', 'avi', 'mkv', 'mov', 'mp3'],
  '3gp':['mp4', 'avi', 'mp3'],
  ogv:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  ts:   ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  mts:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  m2ts: ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  vob:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  mpg:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  mpeg: ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  asf:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],
  swf:  ['mp4', 'avi', 'mov', 'webm', 'mp3'],

  // ── Archives ──────────────────────────────
  zip:  ['tar', 'gz', 'bz2', '7z', 'tgz', 'tbz2'],
  rar:  ['zip', 'tar', 'gz', '7z'],
  '7z': ['zip', 'tar', 'gz', 'bz2'],
  tar:  ['zip', 'gz', 'bz2', '7z', 'tgz', 'tbz2'],
  'tar.gz':  ['zip', 'tar', '7z'],
  'tar.bz2': ['zip', 'tar', '7z'],
  ace:  ['zip', 'tar', '7z'],
  alz:  ['zip', 'tar', '7z'],
  cab:  ['zip', 'tar', '7z'],
  cpio: ['zip', 'tar', '7z'],
  dmg:  ['zip', 'tar', '7z'],
  jar:  ['zip', 'tar', '7z'],
  lha:  ['zip', 'tar', '7z'],
  lz:   ['zip', 'tar', '7z'],
  lzma: ['zip', 'tar', '7z'],
  lzo:  ['zip', 'tar', '7z'],
  rpm:  ['zip', 'tar', '7z'],

  // ── eBooks ────────────────────────────────
  epub: ['mobi', 'azw', 'pdf', 'txt', 'html'],
  mobi: ['epub', 'pdf', 'txt', 'html'],
  azw:  ['epub', 'mobi', 'pdf', 'txt', 'html'],
  azw3: ['epub', 'mobi', 'pdf', 'txt', 'html'],
  azw4: ['epub', 'mobi', 'pdf', 'txt', 'html'],
  cbz:  ['cbr', 'pdf', 'epub'],
  cbr:  ['cbz', 'pdf', 'epub'],
  cbc:  ['epub', 'pdf'],
  chm:  ['pdf', 'epub', 'txt', 'html'],
  fb2:  ['epub', 'pdf', 'txt', 'html'],
  lit:  ['epub', 'pdf', 'txt', 'html'],
  lrf:  ['epub', 'pdf', 'txt', 'html'],
  oeb:  ['epub', 'pdf', 'txt', 'html'],
  pdb:  ['epub', 'pdf', 'txt', 'html'],
  pml:  ['epub', 'pdf', 'txt', 'html'],
  prc:  ['epub', 'pdf', 'txt', 'html'],
  rb:   ['epub', 'pdf', 'txt', 'html'],
  snb:  ['epub', 'pdf', 'txt', 'html'],
  tcr:  ['epub', 'pdf', 'txt', 'html'],

  // ── Fonts ─────────────────────────────────
  ttf:   ['otf', 'woff', 'woff2', 'eot'],
  otf:   ['ttf', 'woff', 'woff2', 'eot'],
  woff:  ['ttf', 'otf', 'woff2', 'eot'],
  woff2: ['ttf', 'otf', 'woff', 'eot'],
  eot:   ['ttf', 'otf', 'woff', 'woff2'],

  // ── CAD ─────────────────────────────────
  dwg:   ['dxf', 'pdf', 'png', 'jpg', 'svg'],
  dxf:   ['dwg', 'pdf', 'png', 'jpg', 'svg'],

  // ── Presentation ─────────────────────────────────
  pot:   ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  potx:  ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  pps:   ['pot', 'potx', 'pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  ppsx:  ['pot', 'potx', 'pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  potm:  ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  sda:   ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  key:   ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  dps:   ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  ppt:   ['pdf', 'pptx', 'odp', 'jpg', 'png', 'html'],
  pptx:  ['pdf', 'odp', 'html', 'jpg', 'png'],
  odp:   ['pdf', 'pptx', 'jpg', 'png', 'html'],

  // ── Spreadsheet ─────────────────────────────────
  xls:   ['pdf', 'xlsx', 'ods', 'csv', 'json', 'html'],
  xlsx:  ['pdf', 'ods', 'csv', 'json', 'html', 'txt'],
  csv:   ['xlsx', 'json', 'xml', 'yaml', 'toml', 'ods', 'html'],
  ods:   ['xlsx', 'csv', 'json', 'pdf', 'html'],
  numbers: ['pdf', 'xlsx', 'csv', 'json', 'html'],
  et:    ['pdf', 'xlsx', 'csv', 'json', 'html'],
  xlsm:  ['pdf', 'xlsx', 'csv', 'json', 'html'],

  // ── Vector ─────────────────────────────────
  svg:   ['png', 'jpg', 'pdf', 'webp', 'gif'],
  svgz:  ['png', 'jpg', 'pdf', 'webp', 'svg'],
  ai:    ['png', 'jpg', 'pdf', 'webp', 'svg'],
  cdr:   ['png', 'jpg', 'pdf', 'webp', 'svg'],
  cgm:   ['png', 'jpg', 'pdf', 'webp', 'svg'],
  emf:   ['png', 'jpg', 'pdf', 'webp', 'svg'],
  eps:   ['png', 'jpg', 'pdf', 'webp', 'svg'],
  plt:   ['png', 'jpg', 'pdf', 'webp', 'svg'],
  ps:    ['png', 'jpg', 'pdf', 'webp', 'svg'],
  sk:    ['png', 'jpg', 'pdf', 'webp', 'svg'],
  sk1:   ['png', 'jpg', 'pdf', 'webp', 'svg'],
  wmf:   ['png', 'jpg', 'pdf', 'webp', 'svg'],

  // ── Data ──────────────────────────────────
  json: ['xml', 'yaml', 'yml', 'toml', 'csv'],
  xml:  ['json', 'yaml', 'yml', 'toml', 'csv'],
  yaml: ['json', 'xml', 'toml', 'yml'],
  yml:  ['json', 'xml', 'toml', 'yaml'],
  toml: ['json', 'yaml', 'xml'],
};

// ─────────────────────────────────────────────
// Conversion Engine Type
// ─────────────────────────────────────────────

export type ConversionEngine =
  | 'rust'       // Rust-native engine (fast, image/archive ops)
  | 'cpp-image'  // C++ image processing library
  | 'ffmpeg'     // FFmpeg for audio/video transcoding
  | 'archive'    // libarchive / custom archive handler
  | 'js'         // Pure JavaScript / WebAssembly path
  | 'os-api';    // Native OS API (e.g. iOS Core Image, Android Bitmap)

// ─────────────────────────────────────────────
// Helper Functions
// ─────────────────────────────────────────────

/**
 * Returns the list of `FileFormat` objects that `formatId` can be converted to.
 * Returns an empty array for unknown formats.
 */
export function getCompatibleOutputs(formatId: string): FileFormat[] {
  const outputIds = CONVERSION_MAP[formatId] ?? [];
  return outputIds
    .map((id) => FORMAT_REGISTRY[id])
    .filter((fmt): fmt is FileFormat => fmt !== undefined);
}

/**
 * Looks up a `FileFormat` by its file extension (with or without leading dot).
 * The lookup is case-insensitive.
 */
export function getFormatByExtension(ext: string): FileFormat | undefined {
  const normalised = ext.replace(/^\./, '').toLowerCase();
  return FORMAT_REGISTRY[normalised] ??
    // Fallback: search the entire registry for a matching extension field
    Object.values(FORMAT_REGISTRY).find(
      (fmt) => fmt.extension.toLowerCase() === normalised,
    );
}

/**
 * Returns all `FileFormat` entries belonging to the given `FormatCategory`.
 */
export function getFormatsByCategory(category: FormatCategory): FileFormat[] {
  return Object.values(FORMAT_REGISTRY).filter((fmt) => fmt.category === category);
}

/**
 * Determines the optimal conversion engine to use for a given (from → to) pair.
 * Falls back to `'js'` if the conversion is unknown.
 */
export function getConversionEngine(from: string, to: string): ConversionEngine {
  const fromLower = from.toLowerCase();
  const toLower   = to.toLowerCase();

  const fromFmt = FORMAT_REGISTRY[fromLower];
  const toFmt   = FORMAT_REGISTRY[toLower];

  if (!fromFmt || !toFmt) return 'js';

  const fromCat = fromFmt.category;
  const toCat   = toFmt.category;

  // Audio / Video always goes through FFmpeg
  if (
    fromCat === FormatCategory.AUDIO ||
    fromCat === FormatCategory.VIDEO ||
    toCat   === FormatCategory.AUDIO ||
    toCat   === FormatCategory.VIDEO
  ) {
    return 'ffmpeg';
  }

  // Archive ↔ Archive handled by the archive engine
  if (fromCat === FormatCategory.ARCHIVE && toCat === FormatCategory.ARCHIVE) {
    return 'archive';
  }

  // RAW camera formats need the Rust/C++ image pipeline
  const rawFormats = new Set([
    'raw', 'cr2', 'crw', 'nef', 'arw', 'dng', 'raf', 'rw2', 'orf', 'pef', 'mos', 'mrw', 'kdc', 'dcr', '3fr', 'erf', 'sr2', 'x3f'
  ]);
  if (rawFormats.has(fromLower) || rawFormats.has(toLower)) {
    return 'cpp-image';
  }

  // Raster image ↔ raster image — prefer native OS API for simple pixel ops
  if (fromCat === FormatCategory.IMAGE && toCat === FormatCategory.IMAGE) {
    const osApiPairs = new Set(['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif', 'tiff', 'tif', 'heic', 'heif', 'avif', 'psd', 'ico', 'icns']);
    if (osApiPairs.has(fromLower) && osApiPairs.has(toLower)) return 'os-api';
    return 'cpp-image';
  }

  // Intercept Image/Vector conversions to Document/Vector/Image formats so they route to the ImageConverter
  if (fromCat === FormatCategory.IMAGE || fromCat === FormatCategory.VECTOR) {
    if (toCat === FormatCategory.DOCUMENT || toCat === FormatCategory.VECTOR) {
      return 'os-api';
    }
  }

  // Document conversions (PDF, DOCX, etc.) use the Rust engine
  if (
    fromCat === FormatCategory.DOCUMENT || toCat === FormatCategory.DOCUMENT ||
    fromCat === FormatCategory.CAD      || toCat === FormatCategory.CAD      ||
    fromCat === FormatCategory.PRESENTATION || toCat === FormatCategory.PRESENTATION ||
    fromCat === FormatCategory.SPREADSHEET  || toCat === FormatCategory.SPREADSHEET  ||
    fromCat === FormatCategory.VECTOR       || toCat === FormatCategory.VECTOR
  ) {
    return 'rust';
  }

  // Data / Font / eBook conversions handled in JS / WASM
  if (
    fromCat === FormatCategory.DATA    ||
    fromCat === FormatCategory.FONT    ||
    fromCat === FormatCategory.EBOOK   ||
    toCat   === FormatCategory.DATA    ||
    toCat   === FormatCategory.FONT    ||
    toCat   === FormatCategory.EBOOK
  ) {
    return 'js';
  }

  return 'js';
}

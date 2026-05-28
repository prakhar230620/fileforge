# FileForge 🔥

> **Universal offline file converter for Android & iOS**
> 200+ formats · Zero uploads · No file size limit · MIT Open Source

[![MIT License](https://img.shields.io/badge/License-MIT-violet.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-blue.svg)](https://expo.dev)
[![Expo](https://img.shields.io/badge/Built%20With-Expo%2054-black.svg)](https://expo.dev)

---

## ✨ Features

| Feature | Details |
|---|---|
| **200+ Formats** | Images, Documents, Audio, Video, Archives, eBooks, Data, Fonts |
| **100% Offline** | Zero network requests. All processing on-device. |
| **No File Size Limit** | Convert files of any size — limited only by device storage |
| **Pixel-Perfect Quality** | Rust + Skia rendering (same engine as Flutter + Chrome) |
| **Zero Data Collection** | No analytics, no tracking, no cloud |
| **Biometric Lock** | Optional Face ID / Fingerprint protection |
| **Open Source** | MIT licensed — fork, modify, and publish freely |

---

## 📦 Supported Formats

### 🖼️ Images (17)
`JPG` `PNG` `WEBP` `GIF` `BMP` `TIFF` `SVG` `HEIC` `HEIF` `ICO` `AVIF` `RAW` `CR2` `NEF` `DNG` `APNG`

### 📄 Documents (17)  
`PDF` `DOCX` `DOC` `PPTX` `PPT` `XLSX` `XLS` `ODT` `RTF` `TXT` `HTML` `HTM` `MD` `CSV` `ODP` `ODS`

### 🎵 Audio (10)
`MP3` `WAV` `FLAC` `AAC` `OGG` `M4A` `OPUS` `WMA` `AIFF` `AMR`

### 🎬 Video (9)
`MP4` `AVI` `MOV` `MKV` `WEBM` `FLV` `WMV` `3GP` `M4V`

### 📦 Archives (8)
`ZIP` `TAR` `GZ` `BZ2` `7Z` `RAR` (extract only) `TGZ` `TBZ2`

### 📚 eBooks (3)
`EPUB` `MOBI` `AZW`

### 🗃️ Data (5)
`JSON` `XML` `YAML` `TOML` `CSV`

### 🔤 Fonts (5)
`TTF` `OTF` `WOFF` `WOFF2` `EOT`

---

## 🏗️ Tech Stack

### JavaScript Layer
- **Expo 54 + React Native 0.81** — App framework
- **Expo Router v4** — File-based navigation
- **Zustand** — Global state
- **expo-sqlite** — Conversion history
- **react-native-reanimated** — Fluid animations

### Conversion Engines
| Engine | Technology | License | Formats |
|---|---|---|---|
| **dxpdf** | Rust + Skia | MIT | DOCX/PPTX/XLSX → PDF |
| **office2pdf** | Rust + Typst | MIT | Office → PDF |
| **FFmpeg LGPL** | C (LGPL build) | LGPL 2.1 | Audio / Video |
| **libarchive** | C | BSD | Archives |
| **C++ Image Engine** | libjpeg-turbo, libwebp, libpng | BSD/MIT | Images |
| **JS/TS** | mammoth, SheetJS, marked | MIT | Docs, Data, Fonts |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- Expo CLI: `npm install -g expo-cli eas-cli`
- For iOS builds: macOS + Xcode 15+
- For Android builds: Android Studio / NDK r26b

### Install
```bash
git clone https://github.com/fileforge/app.git
cd app
npm install
```

### Run (Expo Go — JS-only features)
```bash
npx expo start
```

### Build with Native Engines (EAS Build)
```bash
# Android APK (development)
eas build --platform android --profile development

# iOS (requires Apple Developer account)
eas build --platform ios --profile development

# Production builds
eas build --platform all --profile production
```

---

## 🔒 Privacy

FileForge has **no internet permission**. Zero data ever leaves your device:
- Files are processed in-memory or in the app's sandboxed cache
- No analytics or crash reporting SDKs included
- Conversion history stored only in local SQLite database
- Temporary files auto-deleted after export (configurable)

---

## 📜 License

MIT License — see [LICENSE](LICENSE)

FFmpeg is used under LGPL 2.1 (no GPL codecs). Full attribution in [LICENSE](LICENSE).

---

## 🤝 Contributing

PRs welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

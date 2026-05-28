// FFmpeg Native Bridge
// This module is backed by the FFmpeg LGPL build compiled via Android NDK / iOS xcframework
// at EAS Build time. The interface is defined here; the native implementation lives in
// modules/FFmpegBridge/android/ and modules/FFmpegBridge/ios/
// In Expo Go, audio/video conversion falls back to a graceful error with clear messaging.

export interface FFmpegProgress {
  percent: number;
  currentTime: number;  // seconds processed
  totalTime: number;    // total seconds
  speed: number;        // e.g. 2.5x
  bitrate: string;      // e.g. "320kbps"
  size: number;         // bytes so far
}

interface FFmpegBridgeModule {
  execute(command: string): Promise<{ returnCode: number; output: string }>;
  getMediaInfo(inputPath: string): Promise<{
    duration: number;
    bitrate: number;
    streams: Array<{ type: 'video' | 'audio'; codec: string; bitrate?: number }>;
  }>;
  cancel(): void;
}

let _ffmpegModule: FFmpegBridgeModule | null = null;
let _ffmpegChecked = false;

function getFFmpegModule(): FFmpegBridgeModule | null {
  if (_ffmpegChecked) return _ffmpegModule;
  _ffmpegChecked = true;
  try {
    _ffmpegModule = require('../../modules/FFmpegBridge').default;
  } catch {
    _ffmpegModule = null;
  }
  return _ffmpegModule;
}

// Audio codec map (LGPL-safe codecs only)
const AUDIO_CODEC_MAP: Record<string, string> = {
  mp3:  '-c:a libmp3lame -q:a 2',
  wav:  '-c:a pcm_s16le',
  flac: '-c:a flac',
  aac:  '-c:a aac -b:a 192k',
  ogg:  '-c:a libvorbis -q:a 6',
  m4a:  '-c:a aac -b:a 192k',
  opus: '-c:a libopus -b:a 128k',
  wma:  '-c:a wmav2',
  aiff: '-c:a pcm_s16be',
  amr:  '-c:a libopencore_amrnb -b:a 12.2k',
};

// Video codec map (uses OS hardware encoders — no GPL libx264)
const VIDEO_CODEC_MAP: Record<string, string> = {
  mp4:  '-c:v h264_mediacodec -c:a aac',          // Android HW
  mov:  '-c:v h264_mediacodec -c:a aac -movflags +faststart',
  mkv:  '-c:v copy -c:a copy',                    // stream copy for MKV
  webm: '-c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus',
  avi:  '-c:v mpeg4 -c:a libmp3lame',
  flv:  '-c:v flv -c:a libmp3lame',
  wmv:  '-c:v wmv2 -c:a wmav2',
  '3gp':'-c:v h263 -c:a libopencore_amrnb -b:a 12.2k -r 25',
  m4v:  '-c:v h264_mediacodec -c:a aac',
  gif:  '-vf "fps=10,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0',
};

export class AudioVideoConverter {
  async convert(
    inputPath: string,
    outputPath: string,
    fromFormat: string,
    toFormat: string,
    onProgress?: (pct: number, message: string) => void,
  ): Promise<void> {
    const from = fromFormat.toLowerCase();
    const to   = toFormat.toLowerCase();
    const ffmpeg = getFFmpegModule();

    if (!ffmpeg) {
      // Expo Go fallback: FFmpeg native module not available
      throw new Error(
        `Audio/video conversion (${from.toUpperCase()} → ${to.toUpperCase()}) requires a native build.\n\n` +
        `This feature works in the final app built with EAS Build. ` +
        `In Expo Go preview, audio and video conversion is not available.`
      );
    }

    let command: string;

    // Audio-only extract from video
    if (['mp4','avi','mov','mkv','webm','flv','wmv','3gp','m4v'].includes(from) &&
        ['mp3','wav','aac','flac','ogg','m4a','opus'].includes(to)) {
      const audioCodec = AUDIO_CODEC_MAP[to] ?? '-c:a copy';
      command = `-i "${inputPath}" -vn ${audioCodec} "${outputPath}"`;
    }
    // Video → GIF
    else if (['mp4','mov','avi','mkv','webm'].includes(from) && to === 'gif') {
      command = `-i "${inputPath}" ${VIDEO_CODEC_MAP.gif} "${outputPath}"`;
    }
    // Audio → Audio
    else if (AUDIO_CODEC_MAP[from] !== undefined && AUDIO_CODEC_MAP[to] !== undefined) {
      const codec = AUDIO_CODEC_MAP[to] ?? '-c:a copy';
      command = `-i "${inputPath}" ${codec} "${outputPath}"`;
    }
    // Video → Video
    else {
      const codec = VIDEO_CODEC_MAP[to] ?? '-c copy';
      command = `-i "${inputPath}" ${codec} "${outputPath}"`;
    }

    onProgress?.(10, 'Starting FFmpeg…');
    const result = await ffmpeg.execute(command);

    if (result.returnCode !== 0) {
      throw new Error(`FFmpeg failed (code ${result.returnCode}): ${result.output.slice(-500)}`);
    }
    onProgress?.(90, 'FFmpeg finished');
  }

  async getMediaInfo(inputPath: string) {
    const ffmpeg = getFFmpegModule();
    if (!ffmpeg) throw new Error('FFmpegBridge not available in Expo Go');
    return ffmpeg.getMediaInfo(inputPath);
  }

  cancel() {
    getFFmpegModule()?.cancel();
  }
}

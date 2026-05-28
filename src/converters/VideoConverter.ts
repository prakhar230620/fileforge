import { AviToMp4Converter } from './engines/AviToMp4Converter';
import { AviToMkvConverter } from './engines/AviToMkvConverter';
import { AviToWebmConverter } from './engines/AviToWebmConverter';
import { AviToMovConverter } from './engines/AviToMovConverter';
import { AviToWmvConverter } from './engines/AviToWmvConverter';
import { FlvToMp4Converter } from './engines/FlvToMp4Converter';
import { FlvToMkvConverter } from './engines/FlvToMkvConverter';
import { FlvToWebmConverter } from './engines/FlvToWebmConverter';
import { FlvToAviConverter } from './engines/FlvToAviConverter';
import { FlvToMovConverter } from './engines/FlvToMovConverter';
import { M4vToMp4Converter } from './engines/M4vToMp4Converter';
import { M4vToMkvConverter } from './engines/M4vToMkvConverter';
import { M4vToWebmConverter } from './engines/M4vToWebmConverter';
import { M4vToMovConverter } from './engines/M4vToMovConverter';
import { MkvToMp4Converter } from './engines/MkvToMp4Converter';
import { MkvToAviConverter } from './engines/MkvToAviConverter';
import { MkvToWebmConverter } from './engines/MkvToWebmConverter';
import { MkvToMovConverter } from './engines/MkvToMovConverter';
import { MovToMp4Converter } from './engines/MovToMp4Converter';
import { MovToMkvConverter } from './engines/MovToMkvConverter';
import { MovToWebmConverter } from './engines/MovToWebmConverter';
import { MovToAviConverter } from './engines/MovToAviConverter';
import { Mp4ToMkvConverter } from './engines/Mp4ToMkvConverter';
import { Mp4ToAviConverter } from './engines/Mp4ToAviConverter';
import { Mp4ToWebmConverter } from './engines/Mp4ToWebmConverter';
import { Mp4ToMovConverter } from './engines/Mp4ToMovConverter';
import { Mp4ToWmvConverter } from './engines/Mp4ToWmvConverter';
import { Mp4ToFlvConverter } from './engines/Mp4ToFlvConverter';
import { Mp4ToThreegpConverter } from './engines/Mp4ToThreegpConverter';
import { Mp4ToGifConverter } from './engines/Mp4ToGifConverter';
import { Mp4ToMp3Converter } from './engines/Mp4ToMp3Converter';
import { Mp4ToAacConverter } from './engines/Mp4ToAacConverter';
import { Mp4ToWavConverter } from './engines/Mp4ToWavConverter';
import { MpegToMp4Converter } from './engines/MpegToMp4Converter';
import { MpegToMkvConverter } from './engines/MpegToMkvConverter';
import { MpegToAviConverter } from './engines/MpegToAviConverter';
import { MpegToWebmConverter } from './engines/MpegToWebmConverter';
import { MpgToMp4Converter } from './engines/MpgToMp4Converter';
import { MpgToMkvConverter } from './engines/MpgToMkvConverter';
import { MpgToAviConverter } from './engines/MpgToAviConverter';
import { MpgToWebmConverter } from './engines/MpgToWebmConverter';
import { TsToMp4Converter } from './engines/TsToMp4Converter';
import { TsToMkvConverter } from './engines/TsToMkvConverter';
import { TsToAviConverter } from './engines/TsToAviConverter';
import { WebmToMp4Converter } from './engines/WebmToMp4Converter';
import { WebmToMkvConverter } from './engines/WebmToMkvConverter';
import { WebmToAviConverter } from './engines/WebmToAviConverter';
import { WebmToMovConverter } from './engines/WebmToMovConverter';
import { WmvToMp4Converter } from './engines/WmvToMp4Converter';
import { WmvToMkvConverter } from './engines/WmvToMkvConverter';
import { WmvToAviConverter } from './engines/WmvToAviConverter';
import { WmvToWebmConverter } from './engines/WmvToWebmConverter';
import { WmvToMovConverter } from './engines/WmvToMovConverter';
import { ThreegpToMp4Converter } from './engines/ThreegpToMp4Converter';
import { ThreegpToMkvConverter } from './engines/ThreegpToMkvConverter';
import { ThreegpToAviConverter } from './engines/ThreegpToAviConverter';
import { ThreegpToWebmConverter } from './engines/ThreegpToWebmConverter';
export class VideoConverter {
  async convert(i:string,o:string,from:string,to:string,q=90):Promise<void>{
    from=from.toLowerCase(); to=to.toLowerCase();
    if (from === 'avi') {
      if (to === 'mp4') { const c = new AviToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new AviToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new AviToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new AviToMovConverter(); return c.convert(i,o,q); }
      if (to === 'wmv') { const c = new AviToWmvConverter(); return c.convert(i,o,q); }
    }

    if (from === 'flv') {
      if (to === 'mp4') { const c = new FlvToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new FlvToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new FlvToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new FlvToAviConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new FlvToMovConverter(); return c.convert(i,o,q); }
    }

    if (from === 'm4v') {
      if (to === 'mp4') { const c = new M4vToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new M4vToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new M4vToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new M4vToMovConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mkv') {
      if (to === 'mp4') { const c = new MkvToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new MkvToAviConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new MkvToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new MkvToMovConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mov') {
      if (to === 'mp4') { const c = new MovToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new MovToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new MovToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new MovToAviConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mp4') {
      if (to === 'mkv') { const c = new Mp4ToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new Mp4ToAviConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new Mp4ToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new Mp4ToMovConverter(); return c.convert(i,o,q); }
      if (to === 'wmv') { const c = new Mp4ToWmvConverter(); return c.convert(i,o,q); }
      if (to === 'flv') { const c = new Mp4ToFlvConverter(); return c.convert(i,o,q); }
      if (to === 'Threegp') { const c = new Mp4ToThreegpConverter(); return c.convert(i,o,q); }
      if (to === 'gif') { const c = new Mp4ToGifConverter(); return c.convert(i,o,q); }
      if (to === 'mp3') { const c = new Mp4ToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new Mp4ToAacConverter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new Mp4ToWavConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mpeg') {
      if (to === 'mp4') { const c = new MpegToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new MpegToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new MpegToAviConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new MpegToWebmConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mpg') {
      if (to === 'mp4') { const c = new MpgToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new MpgToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new MpgToAviConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new MpgToWebmConverter(); return c.convert(i,o,q); }
    }

    if (from === 'ts') {
      if (to === 'mp4') { const c = new TsToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new TsToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new TsToAviConverter(); return c.convert(i,o,q); }
    }

    if (from === 'webm') {
      if (to === 'mp4') { const c = new WebmToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new WebmToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new WebmToAviConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new WebmToMovConverter(); return c.convert(i,o,q); }
    }

    if (from === 'wmv') {
      if (to === 'mp4') { const c = new WmvToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new WmvToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new WmvToAviConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new WmvToWebmConverter(); return c.convert(i,o,q); }
      if (to === 'mov') { const c = new WmvToMovConverter(); return c.convert(i,o,q); }
    }

    if (from === 'Threegp') {
      if (to === 'mp4') { const c = new ThreegpToMp4Converter(); return c.convert(i,o,q); }
      if (to === 'mkv') { const c = new ThreegpToMkvConverter(); return c.convert(i,o,q); }
      if (to === 'avi') { const c = new ThreegpToAviConverter(); return c.convert(i,o,q); }
      if (to === 'webm') { const c = new ThreegpToWebmConverter(); return c.convert(i,o,q); }
    }

    throw new Error(`Unsupported video: ${from}→${to}`);
  }
}

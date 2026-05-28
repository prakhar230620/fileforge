import { AacToMp3Converter } from './engines/AacToMp3Converter';
import { AacToWavConverter } from './engines/AacToWavConverter';
import { AacToFlacConverter } from './engines/AacToFlacConverter';
import { AacToOggConverter } from './engines/AacToOggConverter';
import { AacToM4aConverter } from './engines/AacToM4aConverter';
import { AacToOpusConverter } from './engines/AacToOpusConverter';
import { AiffToMp3Converter } from './engines/AiffToMp3Converter';
import { AiffToWavConverter } from './engines/AiffToWavConverter';
import { AiffToFlacConverter } from './engines/AiffToFlacConverter';
import { AiffToAacConverter } from './engines/AiffToAacConverter';
import { AmrToMp3Converter } from './engines/AmrToMp3Converter';
import { AmrToWavConverter } from './engines/AmrToWavConverter';
import { AmrToAacConverter } from './engines/AmrToAacConverter';
import { AmrToOggConverter } from './engines/AmrToOggConverter';
import { ApeToMp3Converter } from './engines/ApeToMp3Converter';
import { ApeToWavConverter } from './engines/ApeToWavConverter';
import { ApeToFlacConverter } from './engines/ApeToFlacConverter';
import { ApeToAacConverter } from './engines/ApeToAacConverter';
import { FlacToMp3Converter } from './engines/FlacToMp3Converter';
import { FlacToWavConverter } from './engines/FlacToWavConverter';
import { FlacToAacConverter } from './engines/FlacToAacConverter';
import { FlacToOggConverter } from './engines/FlacToOggConverter';
import { FlacToM4aConverter } from './engines/FlacToM4aConverter';
import { FlacToAiffConverter } from './engines/FlacToAiffConverter';
import { M4aToMp3Converter } from './engines/M4aToMp3Converter';
import { M4aToWavConverter } from './engines/M4aToWavConverter';
import { M4aToFlacConverter } from './engines/M4aToFlacConverter';
import { M4aToAacConverter } from './engines/M4aToAacConverter';
import { M4aToOggConverter } from './engines/M4aToOggConverter';
import { MidToMp3Converter } from './engines/MidToMp3Converter';
import { MidToWavConverter } from './engines/MidToWavConverter';
import { MidToOggConverter } from './engines/MidToOggConverter';
import { MidToAacConverter } from './engines/MidToAacConverter';
import { Mp3ToWavConverter } from './engines/Mp3ToWavConverter';
import { Mp3ToFlacConverter } from './engines/Mp3ToFlacConverter';
import { Mp3ToAacConverter } from './engines/Mp3ToAacConverter';
import { Mp3ToOggConverter } from './engines/Mp3ToOggConverter';
import { Mp3ToM4aConverter } from './engines/Mp3ToM4aConverter';
import { Mp3ToOpusConverter } from './engines/Mp3ToOpusConverter';
import { Mp3ToWmaConverter } from './engines/Mp3ToWmaConverter';
import { Mp3ToAiffConverter } from './engines/Mp3ToAiffConverter';
import { OggToMp3Converter } from './engines/OggToMp3Converter';
import { OggToWavConverter } from './engines/OggToWavConverter';
import { OggToFlacConverter } from './engines/OggToFlacConverter';
import { OggToAacConverter } from './engines/OggToAacConverter';
import { OggToM4aConverter } from './engines/OggToM4aConverter';
import { OggToOpusConverter } from './engines/OggToOpusConverter';
import { OpusToMp3Converter } from './engines/OpusToMp3Converter';
import { OpusToWavConverter } from './engines/OpusToWavConverter';
import { OpusToOggConverter } from './engines/OpusToOggConverter';
import { OpusToFlacConverter } from './engines/OpusToFlacConverter';
import { WavToMp3Converter } from './engines/WavToMp3Converter';
import { WavToFlacConverter } from './engines/WavToFlacConverter';
import { WavToAacConverter } from './engines/WavToAacConverter';
import { WavToOggConverter } from './engines/WavToOggConverter';
import { WavToM4aConverter } from './engines/WavToM4aConverter';
import { WavToOpusConverter } from './engines/WavToOpusConverter';
import { WavToAiffConverter } from './engines/WavToAiffConverter';
import { WmaToMp3Converter } from './engines/WmaToMp3Converter';
import { WmaToWavConverter } from './engines/WmaToWavConverter';
import { WmaToFlacConverter } from './engines/WmaToFlacConverter';
import { WmaToAacConverter } from './engines/WmaToAacConverter';
import { WmaToOggConverter } from './engines/WmaToOggConverter';
export class AudioConverter {
  async convert(i:string,o:string,from:string,to:string,q=90):Promise<void> {
    from=from.toLowerCase(); to=to.toLowerCase();
    if (from === 'aac') {
      if (to === 'mp3') { const c = new AacToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new AacToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new AacToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new AacToOggConverter(); return c.convert(i,o,q); }
      if (to === 'm4a') { const c = new AacToM4aConverter(); return c.convert(i,o,q); }
      if (to === 'opus') { const c = new AacToOpusConverter(); return c.convert(i,o,q); }
    }

    if (from === 'aiff') {
      if (to === 'mp3') { const c = new AiffToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new AiffToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new AiffToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new AiffToAacConverter(); return c.convert(i,o,q); }
    }

    if (from === 'amr') {
      if (to === 'mp3') { const c = new AmrToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new AmrToWavConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new AmrToAacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new AmrToOggConverter(); return c.convert(i,o,q); }
    }

    if (from === 'ape') {
      if (to === 'mp3') { const c = new ApeToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new ApeToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new ApeToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new ApeToAacConverter(); return c.convert(i,o,q); }
    }

    if (from === 'flac') {
      if (to === 'mp3') { const c = new FlacToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new FlacToWavConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new FlacToAacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new FlacToOggConverter(); return c.convert(i,o,q); }
      if (to === 'm4a') { const c = new FlacToM4aConverter(); return c.convert(i,o,q); }
      if (to === 'aiff') { const c = new FlacToAiffConverter(); return c.convert(i,o,q); }
    }

    if (from === 'm4a') {
      if (to === 'mp3') { const c = new M4aToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new M4aToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new M4aToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new M4aToAacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new M4aToOggConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mid') {
      if (to === 'mp3') { const c = new MidToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new MidToWavConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new MidToOggConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new MidToAacConverter(); return c.convert(i,o,q); }
    }

    if (from === 'mp3') {
      if (to === 'wav') { const c = new Mp3ToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new Mp3ToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new Mp3ToAacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new Mp3ToOggConverter(); return c.convert(i,o,q); }
      if (to === 'm4a') { const c = new Mp3ToM4aConverter(); return c.convert(i,o,q); }
      if (to === 'opus') { const c = new Mp3ToOpusConverter(); return c.convert(i,o,q); }
      if (to === 'wma') { const c = new Mp3ToWmaConverter(); return c.convert(i,o,q); }
      if (to === 'aiff') { const c = new Mp3ToAiffConverter(); return c.convert(i,o,q); }
    }

    if (from === 'ogg') {
      if (to === 'mp3') { const c = new OggToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new OggToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new OggToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new OggToAacConverter(); return c.convert(i,o,q); }
      if (to === 'm4a') { const c = new OggToM4aConverter(); return c.convert(i,o,q); }
      if (to === 'opus') { const c = new OggToOpusConverter(); return c.convert(i,o,q); }
    }

    if (from === 'opus') {
      if (to === 'mp3') { const c = new OpusToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new OpusToWavConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new OpusToOggConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new OpusToFlacConverter(); return c.convert(i,o,q); }
    }

    if (from === 'wav') {
      if (to === 'mp3') { const c = new WavToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new WavToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new WavToAacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new WavToOggConverter(); return c.convert(i,o,q); }
      if (to === 'm4a') { const c = new WavToM4aConverter(); return c.convert(i,o,q); }
      if (to === 'opus') { const c = new WavToOpusConverter(); return c.convert(i,o,q); }
      if (to === 'aiff') { const c = new WavToAiffConverter(); return c.convert(i,o,q); }
    }

    if (from === 'wma') {
      if (to === 'mp3') { const c = new WmaToMp3Converter(); return c.convert(i,o,q); }
      if (to === 'wav') { const c = new WmaToWavConverter(); return c.convert(i,o,q); }
      if (to === 'flac') { const c = new WmaToFlacConverter(); return c.convert(i,o,q); }
      if (to === 'aac') { const c = new WmaToAacConverter(); return c.convert(i,o,q); }
      if (to === 'ogg') { const c = new WmaToOggConverter(); return c.convert(i,o,q); }
    }

    throw new Error(`Unsupported: ${from}→${to}`);
  }
}

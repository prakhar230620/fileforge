import { EotToTtfConverter } from './engines/EotToTtfConverter';
import { EotToOtfConverter } from './engines/EotToOtfConverter';
import { EotToWoffConverter } from './engines/EotToWoffConverter';
import { EotToWoff2Converter } from './engines/EotToWoff2Converter';
import { OtfToTtfConverter } from './engines/OtfToTtfConverter';
import { OtfToWoffConverter } from './engines/OtfToWoffConverter';
import { OtfToWoff2Converter } from './engines/OtfToWoff2Converter';
import { OtfToEotConverter } from './engines/OtfToEotConverter';
import { TtfToOtfConverter } from './engines/TtfToOtfConverter';
import { TtfToWoffConverter } from './engines/TtfToWoffConverter';
import { TtfToWoff2Converter } from './engines/TtfToWoff2Converter';
import { TtfToEotConverter } from './engines/TtfToEotConverter';
import { WoffToTtfConverter } from './engines/WoffToTtfConverter';
import { WoffToOtfConverter } from './engines/WoffToOtfConverter';
import { WoffToWoff2Converter } from './engines/WoffToWoff2Converter';
import { WoffToEotConverter } from './engines/WoffToEotConverter';
import { Woff2ToTtfConverter } from './engines/Woff2ToTtfConverter';
import { Woff2ToOtfConverter } from './engines/Woff2ToOtfConverter';
import { Woff2ToWoffConverter } from './engines/Woff2ToWoffConverter';
import { Woff2ToEotConverter } from './engines/Woff2ToEotConverter';
export class FontConverter {
  async convert(i:string,o:string,from:string,to:string,q=90):Promise<void> {
    from=from.toLowerCase(); to=to.toLowerCase();
    if (from === 'eot') {
      if (to === 'ttf') { const c = new EotToTtfConverter(); return c.convert(i,o,q); }
      if (to === 'otf') { const c = new EotToOtfConverter(); return c.convert(i,o,q); }
      if (to === 'woff') { const c = new EotToWoffConverter(); return c.convert(i,o,q); }
      if (to === 'woff2') { const c = new EotToWoff2Converter(); return c.convert(i,o,q); }
    }

    if (from === 'otf') {
      if (to === 'ttf') { const c = new OtfToTtfConverter(); return c.convert(i,o,q); }
      if (to === 'woff') { const c = new OtfToWoffConverter(); return c.convert(i,o,q); }
      if (to === 'woff2') { const c = new OtfToWoff2Converter(); return c.convert(i,o,q); }
      if (to === 'eot') { const c = new OtfToEotConverter(); return c.convert(i,o,q); }
    }

    if (from === 'ttf') {
      if (to === 'otf') { const c = new TtfToOtfConverter(); return c.convert(i,o,q); }
      if (to === 'woff') { const c = new TtfToWoffConverter(); return c.convert(i,o,q); }
      if (to === 'woff2') { const c = new TtfToWoff2Converter(); return c.convert(i,o,q); }
      if (to === 'eot') { const c = new TtfToEotConverter(); return c.convert(i,o,q); }
    }

    if (from === 'woff') {
      if (to === 'ttf') { const c = new WoffToTtfConverter(); return c.convert(i,o,q); }
      if (to === 'otf') { const c = new WoffToOtfConverter(); return c.convert(i,o,q); }
      if (to === 'woff2') { const c = new WoffToWoff2Converter(); return c.convert(i,o,q); }
      if (to === 'eot') { const c = new WoffToEotConverter(); return c.convert(i,o,q); }
    }

    if (from === 'woff2') {
      if (to === 'ttf') { const c = new Woff2ToTtfConverter(); return c.convert(i,o,q); }
      if (to === 'otf') { const c = new Woff2ToOtfConverter(); return c.convert(i,o,q); }
      if (to === 'woff') { const c = new Woff2ToWoffConverter(); return c.convert(i,o,q); }
      if (to === 'eot') { const c = new Woff2ToEotConverter(); return c.convert(i,o,q); }
    }

    throw new Error(`Unsupported: ${from}→${to}`);
  }
}

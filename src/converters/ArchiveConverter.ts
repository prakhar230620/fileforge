import { SevenzToZipConverter } from './engines/SevenzToZipConverter';
import { SevenzToTarConverter } from './engines/SevenzToTarConverter';
import { SevenzToGzConverter } from './engines/SevenzToGzConverter';
import { SevenzToBz2Converter } from './engines/SevenzToBz2Converter';
import { Bz2ToGzConverter } from './engines/Bz2ToGzConverter';
import { Bz2ToTarConverter } from './engines/Bz2ToTarConverter';
import { Bz2ToZipConverter } from './engines/Bz2ToZipConverter';
import { Bz2ToXzConverter } from './engines/Bz2ToXzConverter';
import { GzToBz2Converter } from './engines/GzToBz2Converter';
import { GzToTarConverter } from './engines/GzToTarConverter';
import { GzToZipConverter } from './engines/GzToZipConverter';
import { GzToXzConverter } from './engines/GzToXzConverter';
import { GzToZstdConverter } from './engines/GzToZstdConverter';
import { RarToZipConverter } from './engines/RarToZipConverter';
import { RarToTarConverter } from './engines/RarToTarConverter';
import { RarToGzConverter } from './engines/RarToGzConverter';
import { RarToSevenzConverter } from './engines/RarToSevenzConverter';
import { TarToGzConverter } from './engines/TarToGzConverter';
import { TarToBz2Converter } from './engines/TarToBz2Converter';
import { TarToXzConverter } from './engines/TarToXzConverter';
import { TarToZipConverter } from './engines/TarToZipConverter';
import { TarToSevenzConverter } from './engines/TarToSevenzConverter';
import { TarToZstdConverter } from './engines/TarToZstdConverter';
import { Tbz2ToTarConverter } from './engines/Tbz2ToTarConverter';
import { Tbz2ToZipConverter } from './engines/Tbz2ToZipConverter';
import { Tbz2ToGzConverter } from './engines/Tbz2ToGzConverter';
import { Tbz2ToSevenzConverter } from './engines/Tbz2ToSevenzConverter';
import { TgzToTarConverter } from './engines/TgzToTarConverter';
import { TgzToZipConverter } from './engines/TgzToZipConverter';
import { TgzToBz2Converter } from './engines/TgzToBz2Converter';
import { TgzToSevenzConverter } from './engines/TgzToSevenzConverter';
import { XzToGzConverter } from './engines/XzToGzConverter';
import { XzToBz2Converter } from './engines/XzToBz2Converter';
import { XzToTarConverter } from './engines/XzToTarConverter';
import { XzToZipConverter } from './engines/XzToZipConverter';
import { XzToZstdConverter } from './engines/XzToZstdConverter';
import { ZipToTarConverter } from './engines/ZipToTarConverter';
import { ZipToGzConverter } from './engines/ZipToGzConverter';
import { ZipToBz2Converter } from './engines/ZipToBz2Converter';
import { ZipToSevenzConverter } from './engines/ZipToSevenzConverter';
import { ZipToXzConverter } from './engines/ZipToXzConverter';
import { ZipToZstdConverter } from './engines/ZipToZstdConverter';
import { ZstdToGzConverter } from './engines/ZstdToGzConverter';
import { ZstdToBz2Converter } from './engines/ZstdToBz2Converter';
import { ZstdToTarConverter } from './engines/ZstdToTarConverter';
import { ZstdToZipConverter } from './engines/ZstdToZipConverter';
import { ZstdToSevenzConverter } from './engines/ZstdToSevenzConverter';
export class ArchiveConverter {
  async convert(i:string,o:string,from:string,to:string,q=90):Promise<void>{
    from=from.toLowerCase(); to=to.toLowerCase();
    if (from === '7z') {
      if (to === 'zip') { const c = new SevenzToZipConverter(); return c.convert(i,o,q); }
      if (to === 'tar') { const c = new SevenzToTarConverter(); return c.convert(i,o,q); }
      if (to === 'gz') { const c = new SevenzToGzConverter(); return c.convert(i,o,q); }
      if (to === 'bz2') { const c = new SevenzToBz2Converter(); return c.convert(i,o,q); }
    }

    if (from === 'bz2') {
      if (to === 'gz') { const c = new Bz2ToGzConverter(); return c.convert(i,o,q); }
      if (to === 'tar') { const c = new Bz2ToTarConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new Bz2ToZipConverter(); return c.convert(i,o,q); }
      if (to === 'xz') { const c = new Bz2ToXzConverter(); return c.convert(i,o,q); }
    }

    if (from === 'gz') {
      if (to === 'bz2') { const c = new GzToBz2Converter(); return c.convert(i,o,q); }
      if (to === 'tar') { const c = new GzToTarConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new GzToZipConverter(); return c.convert(i,o,q); }
      if (to === 'xz') { const c = new GzToXzConverter(); return c.convert(i,o,q); }
      if (to === 'zstd') { const c = new GzToZstdConverter(); return c.convert(i,o,q); }
    }

    if (from === 'rar') {
      if (to === 'zip') { const c = new RarToZipConverter(); return c.convert(i,o,q); }
      if (to === 'tar') { const c = new RarToTarConverter(); return c.convert(i,o,q); }
      if (to === 'gz') { const c = new RarToGzConverter(); return c.convert(i,o,q); }
      if (to === '7z') { const c = new RarToSevenzConverter(); return c.convert(i,o,q); }
    }

    if (from === 'tar') {
      if (to === 'gz') { const c = new TarToGzConverter(); return c.convert(i,o,q); }
      if (to === 'bz2') { const c = new TarToBz2Converter(); return c.convert(i,o,q); }
      if (to === 'xz') { const c = new TarToXzConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new TarToZipConverter(); return c.convert(i,o,q); }
      if (to === '7z') { const c = new TarToSevenzConverter(); return c.convert(i,o,q); }
      if (to === 'zstd') { const c = new TarToZstdConverter(); return c.convert(i,o,q); }
    }

    if (from === 'tbz2') {
      if (to === 'tar') { const c = new Tbz2ToTarConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new Tbz2ToZipConverter(); return c.convert(i,o,q); }
      if (to === 'gz') { const c = new Tbz2ToGzConverter(); return c.convert(i,o,q); }
      if (to === '7z') { const c = new Tbz2ToSevenzConverter(); return c.convert(i,o,q); }
    }

    if (from === 'tgz') {
      if (to === 'tar') { const c = new TgzToTarConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new TgzToZipConverter(); return c.convert(i,o,q); }
      if (to === 'bz2') { const c = new TgzToBz2Converter(); return c.convert(i,o,q); }
      if (to === '7z') { const c = new TgzToSevenzConverter(); return c.convert(i,o,q); }
    }

    if (from === 'xz') {
      if (to === 'gz') { const c = new XzToGzConverter(); return c.convert(i,o,q); }
      if (to === 'bz2') { const c = new XzToBz2Converter(); return c.convert(i,o,q); }
      if (to === 'tar') { const c = new XzToTarConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new XzToZipConverter(); return c.convert(i,o,q); }
      if (to === 'zstd') { const c = new XzToZstdConverter(); return c.convert(i,o,q); }
    }

    if (from === 'zip') {
      if (to === 'tar') { const c = new ZipToTarConverter(); return c.convert(i,o,q); }
      if (to === 'gz') { const c = new ZipToGzConverter(); return c.convert(i,o,q); }
      if (to === 'bz2') { const c = new ZipToBz2Converter(); return c.convert(i,o,q); }
      if (to === '7z') { const c = new ZipToSevenzConverter(); return c.convert(i,o,q); }
      if (to === 'xz') { const c = new ZipToXzConverter(); return c.convert(i,o,q); }
      if (to === 'zstd') { const c = new ZipToZstdConverter(); return c.convert(i,o,q); }
    }

    if (from === 'zstd') {
      if (to === 'gz') { const c = new ZstdToGzConverter(); return c.convert(i,o,q); }
      if (to === 'bz2') { const c = new ZstdToBz2Converter(); return c.convert(i,o,q); }
      if (to === 'tar') { const c = new ZstdToTarConverter(); return c.convert(i,o,q); }
      if (to === 'zip') { const c = new ZstdToZipConverter(); return c.convert(i,o,q); }
      if (to === '7z') { const c = new ZstdToSevenzConverter(); return c.convert(i,o,q); }
    }

    throw new Error(`Unsupported archive: ${from}→${to}`);
  }
}

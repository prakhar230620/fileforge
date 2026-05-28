/**
 * FileSystem compatibility shim
 * expo-file-system v19+ changed the API from legacy (documentDirectory, readAsStringAsync, etc.)
 * to the new class-based API (File, Directory, Paths).
 * This shim provides the legacy interface backed by the new API.
 */

import {
  File,
  Directory,
  Paths,
} from 'expo-file-system';

export enum EncodingType {
  UTF8 = 'utf8',
  Base64 = 'base64',
}

export const documentDirectory: string = Paths.document.uri.endsWith('/')
  ? Paths.document.uri
  : Paths.document.uri + '/';

export const cacheDirectory: string = Paths.cache.uri.endsWith('/')
  ? Paths.cache.uri
  : Paths.cache.uri + '/';

export async function readAsStringAsync(
  uri: string,
  options?: { encoding?: EncodingType },
): Promise<string> {
  const file = new File(uri);
  const enc = options?.encoding ?? EncodingType.UTF8;
  if (enc === EncodingType.Base64) {
    const buf = await file.bytes();
    // Convert Uint8Array to base64
    let binary = '';
    const bytes = new Uint8Array(buf);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
  return file.text();
}

export async function writeAsStringAsync(
  uri: string,
  content: string,
  options?: { encoding?: EncodingType },
): Promise<void> {
  const file = new File(uri);
  const enc = options?.encoding ?? EncodingType.UTF8;
  if (enc === EncodingType.Base64) {
    const binary = atob(content);
    const buf = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      buf[i] = binary.charCodeAt(i);
    }
    await file.write(buf);
  } else {
    await file.write(content);
  }
}

export async function getInfoAsync(
  uri: string,
): Promise<{ exists: boolean; uri: string; isDirectory: boolean; size?: number; modificationTime?: number }> {
  const info = Paths.info(uri);
  if (!info.exists) {
    return { exists: false, uri, isDirectory: false };
  }
  const file = new File(uri);
  let size: number | undefined;
  try {
    size = file.size;
  } catch { /* directory or unavailable */ }
  return {
    exists: true,
    uri,
    isDirectory: info.isDirectory === true,
    size,
  };
}

export async function makeDirectoryAsync(
  uri: string,
  options?: { intermediates?: boolean },
): Promise<void> {
  const dir = new Directory(uri);
  if (!dir.exists) {
    dir.create();
  }
}

export async function deleteAsync(
  uri: string,
  options?: { idempotent?: boolean },
): Promise<void> {
  try {
    const info = Paths.info(uri);
    if (info.exists) {
      if (info.isDirectory === true) {
        const dir = new Directory(uri);
        dir.delete();
      } else {
        const file = new File(uri);
        file.delete();
      }
    }
  } catch (e) {
    if (!options?.idempotent) throw e;
  }
}

export async function moveAsync(options: { from: string; to: string }): Promise<void> {
  const file = new File(options.from);
  file.move(new File(options.to));
}

export async function copyAsync(options: { from: string; to: string }): Promise<void> {
  const file = new File(options.from);
  file.copy(new File(options.to));
}

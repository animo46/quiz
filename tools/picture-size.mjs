// A WebP picture's width and height, from its header.
import { readFileSync } from 'node:fs';

export function pictureSize(file) {
  const data = readFileSync(file);
  const kind = data.toString('latin1', 8, 16);
  if (kind === 'WEBPVP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
  if (kind === 'WEBPVP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  if (kind === 'WEBPVP8L') {
    const bits = data.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  throw new Error(`${file}: not a WebP picture`);
}

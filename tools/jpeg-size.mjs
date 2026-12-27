// A JPEG's width and height, from its header.
import { readFileSync } from 'node:fs';

export function jpegSize(file) {
  const data = readFileSync(file);
  let at = 2;
  while (at < data.length) {
    const marker = data[at + 1];
    // The frame header (C0 to CF, but for three that are something else) has the size
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [data.readUInt16BE(at + 7), data.readUInt16BE(at + 5)];
    at += 2 + data.readUInt16BE(at + 2);
  }
  throw new Error(`${file}: no size in it`);
}

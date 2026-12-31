import fs from "fs";
import path from "path";

export type ImageSize = {
  width: number;
  height: number;
};

/**
 * Reads the intrinsic width and height of a PNG, JPEG, or WebP file under
 * `public/` from its header bytes. Returns null when the file is missing or
 * the format is not recognised, so callers can omit dimensions rather than
 * publishing wrong ones.
 */
export function getPublicImageSize(src: string): ImageSize | null {
  try {
    const relative = src.split("?")[0].replace(/^\//, "");
    const filePath = path.join(process.cwd(), "public", relative);
    if (!fs.existsSync(filePath)) return null;

    const buf = fs.readFileSync(filePath);

    // PNG: 8-byte signature, then IHDR width/height at offsets 16 and 20.
    if (
      buf.length >= 24 &&
      buf[0] === 0x89 &&
      buf.toString("ascii", 1, 4) === "PNG"
    ) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }

    // WebP: RIFF container with VP8, VP8L, or VP8X chunk.
    if (
      buf.length >= 30 &&
      buf.toString("ascii", 0, 4) === "RIFF" &&
      buf.toString("ascii", 8, 12) === "WEBP"
    ) {
      const format = buf.toString("ascii", 12, 16);
      if (format === "VP8X") {
        const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { width, height };
      }
      if (format === "VP8 ") {
        return {
          width: buf.readUInt16LE(26) & 0x3fff,
          height: buf.readUInt16LE(28) & 0x3fff,
        };
      }
      if (format === "VP8L") {
        const b0 = buf[21];
        const b1 = buf[22];
        const b2 = buf[23];
        const b3 = buf[24];
        return {
          width: 1 + (((b1 & 0x3f) << 8) | b0),
          height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)),
        };
      }
    }

    // JPEG: walk markers until a Start Of Frame segment.
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 9 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset += 1;
          continue;
        }
        const marker = buf[offset + 1];
        if (
          marker === 0xd8 ||
          marker === 0x01 ||
          (marker >= 0xd0 && marker <= 0xd9)
        ) {
          offset += 2;
          continue;
        }
        const length = buf.readUInt16BE(offset + 2);
        const isStartOfFrame =
          marker >= 0xc0 &&
          marker <= 0xcf &&
          marker !== 0xc4 &&
          marker !== 0xc8 &&
          marker !== 0xcc;
        if (isStartOfFrame) {
          return {
            width: buf.readUInt16BE(offset + 7),
            height: buf.readUInt16BE(offset + 5),
          };
        }
        offset += 2 + length;
      }
    }

    return null;
  } catch {
    return null;
  }
}

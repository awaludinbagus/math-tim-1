import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { deflateSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(rootDirectory, "src", "assets");

const COLORS = {
  background: [23, 26, 19, 255],
  ink: [195, 169, 107, 255],
};

const PIXEL_BLOCKS = [
  [176, 136],
  [296, 136],
  [216, 176],
  [256, 176],
  [336, 176],
  [216, 216],
  [296, 216],
  [176, 256],
  [256, 256],
  [336, 256],
  [216, 296],
  [296, 296],
  [176, 336],
  [296, 336],
];

async function generateIcon(size, filename) {
  const pixels = Buffer.alloc(size * size * 4);
  fillRect(pixels, size, 0, 0, 512, 512, COLORS.background);

  fillRect(pixels, size, 28, 28, 456, 24, COLORS.ink);
  fillRect(pixels, size, 28, 460, 456, 24, COLORS.ink);
  fillRect(pixels, size, 28, 28, 24, 456, COLORS.ink);
  fillRect(pixels, size, 460, 28, 24, 456, COLORS.ink);

  fillRect(pixels, size, 96, 120, 40, 272, COLORS.ink);
  fillRect(pixels, size, 376, 120, 40, 272, COLORS.ink);

  for (const [x, y] of PIXEL_BLOCKS) {
    fillRect(pixels, size, x, y, 40, 40, COLORS.ink);
  }

  const png = encodePng(pixels, size);
  await writeFile(path.join(outputDirectory, filename), png);
  console.log(`Dibuat: src/assets/${filename}`);
}

function fillRect(pixels, canvasSize, x, y, width, height, color) {
  const scale = canvasSize / 512;
  const startX = Math.round(x * scale);
  const startY = Math.round(y * scale);
  const endX = Math.round((x + width) * scale);
  const endY = Math.round((y + height) * scale);

  for (let py = startY; py < endY; py += 1) {
    for (let px = startX; px < endX; px += 1) {
      const offset = (py * canvasSize + px) * 4;
      pixels[offset] = color[0];
      pixels[offset + 1] = color[1];
      pixels[offset + 2] = color[2];
      pixels[offset + 3] = color[3];
    }
  }
}

function encodePng(pixels, size) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;

  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y += 1) {
    const rowStart = y * stride;
    const destination = y * (stride + 1);
    raw[destination] = 0;
    pixels.copy(raw, destination + 1, rowStart, rowStart + stride);
  }

  return Buffer.concat([
    signature,
    createChunk("IHDR", header),
    createChunk("IDAT", deflateSync(raw)),
    createChunk("IEND", Buffer.alloc(0)),
  ]);
}

function createChunk(type, data) {
  const typeBuffer = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);

  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);

  return Buffer.concat([length, typeBuffer, data, checksum]);
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

await mkdir(outputDirectory, { recursive: true });
await generateIcon(192, "icon-192.png");
await generateIcon(512, "icon-512.png");
await generateIcon(180, "apple-touch-icon.png");

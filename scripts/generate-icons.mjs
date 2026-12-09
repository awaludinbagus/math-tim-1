import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { deflateSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(rootDirectory, "src", "assets");
const androidResources = path.join(rootDirectory, "android", "app", "src", "main", "res");

const COLORS = {
  background: [23, 26, 19, 255],
  ink: [195, 169, 107, 255],
  transparent: [0, 0, 0, 0],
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

const ANDROID_DENSITIES = [
  { name: "mdpi", legacy: 48, adaptive: 108, portrait: [320, 480], landscape: [480, 320] },
  { name: "hdpi", legacy: 72, adaptive: 162, portrait: [480, 800], landscape: [800, 480] },
  { name: "xhdpi", legacy: 96, adaptive: 216, portrait: [640, 960], landscape: [960, 640] },
  { name: "xxhdpi", legacy: 144, adaptive: 324, portrait: [960, 1440], landscape: [1440, 960] },
  { name: "xxxhdpi", legacy: 192, adaptive: 432, portrait: [1280, 1920], landscape: [1920, 1280] },
];

await mkdir(outputDirectory, { recursive: true });
await writePng(path.join(outputDirectory, "icon-192.png"), createIconPixels(192), 192, 192);
await writePng(path.join(outputDirectory, "icon-512.png"), createIconPixels(512), 512, 512);
await writePng(path.join(outputDirectory, "apple-touch-icon.png"), createIconPixels(180), 180, 180);
console.log("Ikon web dan PWA diperbarui.");

if (await exists(androidResources)) {
  await generateAndroidAssets();
}

function createIconPixels(size, transparentBackground = false) {
  const pixels = createCanvas(size, size, transparentBackground ? COLORS.transparent : COLORS.background);

  fillRect(pixels, size, 28, 28, 456, 24, COLORS.ink);
  fillRect(pixels, size, 28, 460, 456, 24, COLORS.ink);
  fillRect(pixels, size, 28, 28, 24, 456, COLORS.ink);
  fillRect(pixels, size, 460, 28, 24, 456, COLORS.ink);

  fillRect(pixels, size, 96, 120, 40, 272, COLORS.ink);
  fillRect(pixels, size, 376, 120, 40, 272, COLORS.ink);

  for (const [x, y] of PIXEL_BLOCKS) {
    fillRect(pixels, size, x, y, 40, 40, COLORS.ink);
  }

  return pixels;
}

async function generateAndroidAssets() {
  const glyph = createIconPixels(512, true);

  for (const density of ANDROID_DENSITIES) {
    const mipmapDirectory = path.join(androidResources, `mipmap-${density.name}`);
    await mkdir(mipmapDirectory, { recursive: true });

    const legacy = createIconPixels(density.legacy);
    await writePng(path.join(mipmapDirectory, "ic_launcher.png"), legacy, density.legacy, density.legacy);
    await writePng(
      path.join(mipmapDirectory, "ic_launcher_round.png"),
      legacy,
      density.legacy,
      density.legacy,
    );

    const foreground = createCanvas(density.adaptive, density.adaptive, COLORS.transparent);
    const glyphSize = Math.round(density.adaptive * 0.68);
    drawScaled(
      foreground,
      density.adaptive,
      density.adaptive,
      glyph,
      512,
      512,
      Math.round((density.adaptive - glyphSize) / 2),
      Math.round((density.adaptive - glyphSize) / 2),
      glyphSize,
      glyphSize,
    );
    await writePng(
      path.join(mipmapDirectory, "ic_launcher_foreground.png"),
      foreground,
      density.adaptive,
      density.adaptive,
    );

    for (const [orientation, [width, height]] of Object.entries({
      port: density.portrait,
      land: density.landscape,
    })) {
      const splashDirectory = path.join(androidResources, `drawable-${orientation}-${density.name}`);
      await mkdir(splashDirectory, { recursive: true });
      const splash = createCanvas(width, height, COLORS.background);
      const splashGlyphSize = Math.round(Math.min(width, height) * 0.3);
      drawScaled(
        splash,
        width,
        height,
        glyph,
        512,
        512,
        Math.round((width - splashGlyphSize) / 2),
        Math.round((height - splashGlyphSize) / 2),
        splashGlyphSize,
        splashGlyphSize,
      );
      await writePng(path.join(splashDirectory, "splash.png"), splash, width, height);
    }
  }

  const defaultSplash = createCanvas(960, 640, COLORS.background);
  drawScaled(defaultSplash, 960, 640, glyph, 512, 512, 384, 208, 192, 192);
  await writePng(
    path.join(androidResources, "drawable", "splash.png"),
    defaultSplash,
    960,
    640,
  );
  console.log("Ikon launcher dan splash Android diperbarui.");
}

function createCanvas(width, height, color) {
  const pixels = Buffer.alloc(width * height * 4);
  for (let offset = 0; offset < pixels.length; offset += 4) {
    pixels[offset] = color[0];
    pixels[offset + 1] = color[1];
    pixels[offset + 2] = color[2];
    pixels[offset + 3] = color[3];
  }
  return pixels;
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

function drawScaled(
  destination,
  destinationWidth,
  destinationHeight,
  source,
  sourceWidth,
  sourceHeight,
  destinationX,
  destinationY,
  width,
  height,
) {
  for (let y = 0; y < height; y += 1) {
    const sourceY = Math.min(sourceHeight - 1, Math.floor((y / height) * sourceHeight));
    for (let x = 0; x < width; x += 1) {
      const sourceX = Math.min(sourceWidth - 1, Math.floor((x / width) * sourceWidth));
      const sourceOffset = (sourceY * sourceWidth + sourceX) * 4;
      if (source[sourceOffset + 3] === 0) continue;

      const targetX = destinationX + x;
      const targetY = destinationY + y;
      if (
        targetX < 0 ||
        targetX >= destinationWidth ||
        targetY < 0 ||
        targetY >= destinationHeight
      ) {
        continue;
      }
      const targetOffset = (targetY * destinationWidth + targetX) * 4;
      destination[targetOffset] = source[sourceOffset];
      destination[targetOffset + 1] = source[sourceOffset + 1];
      destination[targetOffset + 2] = source[sourceOffset + 2];
      destination[targetOffset + 3] = source[sourceOffset + 3];
    }
  }
}

async function writePng(filePath, pixels, width, height) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, encodePng(pixels, width, height));
}

function encodePng(pixels, width, height) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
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

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

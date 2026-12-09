import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("manifest PWA valid dan mengarah ke ikon yang tersedia", async () => {
  const manifest = JSON.parse(await read("manifest.webmanifest"));
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.theme_color, "#171a13");
  assert.ok(manifest.icons.length >= 2);

  for (const icon of manifest.icons) {
    await access(new URL(`../${icon.src}`, import.meta.url));
  }
});

test("halaman memuat manifest, ikon, dan tema arsip", async () => {
  const html = await read("index.html");
  assert.match(html, /rel="manifest"/);
  assert.match(html, /apple-touch-icon/);
  assert.match(html, /src\/styles\/reverse-1999\.css/);
  assert.match(html, /data-toggle-sign="input-a"/);
  assert.match(html, /data-toggle-sign="input-b"/);
  assert.match(html, /data-toggle-sign="input-c"/);
  assert.doesNotMatch(html, /src\/styles\/pixel\.css/);
  assert.match(html, /Manual/);
});

test("service worker menyimpan seluruh modul dan aset tema", async () => {
  const serviceWorker = await read("sw.js");
  assert.match(serviceWorker, /takarir-archive-v2/);
  assert.match(serviceWorker, /reverse-1999\.css/);
  assert.match(serviceWorker, /grain\.svg/);
  assert.match(serviceWorker, /src\/pwa\.js/);
  assert.match(serviceWorker, /src\/utils\/escape-markup\.js/);
  assert.doesNotMatch(serviceWorker, /src\/ui\/dom\.js/);
  assert.doesNotMatch(serviceWorker, /pixel\.css/);
  assert.match(serviceWorker, /addEventListener\("fetch"/);
});

test("konfigurasi Vercel dan registrasi PWA lengkap", async () => {
  const vercel = JSON.parse(await read("vercel.json"));
  assert.match(vercel.buildCommand, /manifest\.webmanifest/);
  assert.match(vercel.buildCommand, /sw\.js/);

  const pwa = await read("src/pwa.js");
  assert.match(pwa, /serviceWorker\.register/);
  assert.match(pwa, /isSecureContext/);
});

test("tema Reverse:1999 memiliki palet dan tekstur khas", async () => {
  const theme = await read("src/styles/reverse-1999.css");
  assert.match(theme, /#171a13/);
  assert.match(theme, /#c3a96b/);
  assert.match(theme, /Baskerville/);
  assert.match(theme, /grain\.svg/);
  assert.match(theme, /result-summary/);
});

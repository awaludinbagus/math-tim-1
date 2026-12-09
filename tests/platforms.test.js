import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("konfigurasi Capacitor dan proyek Android tersedia", async () => {
  const capacitor = JSON.parse(await read("capacitor.config.json"));
  assert.equal(capacitor.appId, "com.awaludinbagus.takarir");
  assert.equal(capacitor.appName, "Takarir");
  assert.equal(capacitor.webDir, "dist");

  const manifest = await read("android/app/src/main/AndroidManifest.xml");
  assert.match(manifest, /android.permission.INTERNET/);
  assert.match(manifest, /android.intent.action.MAIN/);

  const buildGradle = await read("android/app/build.gradle");
  assert.match(buildGradle, /applicationId "com.awaludinbagus.takarir"/);
  await access(new URL("../android/gradlew", import.meta.url));
  await access(new URL("../android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png", import.meta.url));
});

test("konfigurasi Electron mengarah ke entry point desktop", async () => {
  const packageJson = JSON.parse(await read("package.json"));
  assert.equal(packageJson.main, "desktop/main.mjs");
  assert.equal(packageJson.scripts["desktop:smoke"], "electron . --smoke-test");
  assert.equal(packageJson.scripts["desktop:build"], "electron-builder --win nsis --x64");
  assert.equal(packageJson.scripts["apk:build"], "node scripts/build-apk.mjs");

  const builder = await read("electron-builder.yml");
  assert.match(builder, /productName: Takarir/);
  assert.match(builder, /target: nsis/);
  assert.match(builder, /desktop\/\*\*\/\*/);

  const desktop = await read("desktop/main.mjs");
  assert.match(desktop, /contextIsolation: true/);
  assert.match(desktop, /nodeIntegration: false/);
  assert.match(desktop, /sandbox: true/);
  assert.match(desktop, /127\.0\.0\.1/);
  assert.match(desktop, /setWindowOpenHandler/);
});

test("skrip build menghasilkan artefak APK dan EXE yang mudah ditemukan", async () => {
  const apkBuild = await read("scripts/build-apk.mjs");
  assert.match(apkBuild, /assembleDebug/);
  assert.match(apkBuild, /Takarir-debug\.apk/);
  assert.match(apkBuild, /release/);

  const webBuild = await read("scripts/build-web.mjs");
  assert.match(webBuild, /manifest\.webmanifest/);
  assert.match(webBuild, /MANUAL\.md/);
  assert.match(webBuild, /"src"/);
});

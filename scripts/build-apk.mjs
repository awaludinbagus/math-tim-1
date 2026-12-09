import { spawnSync } from "node:child_process";
import { access, cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const androidDirectory = path.join(rootDirectory, "android");
const capacitorCli = path.join(
  rootDirectory,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "cap.cmd" : "cap",
);
const gradleWrapper = path.join(
  androidDirectory,
  process.platform === "win32" ? "gradlew.bat" : "gradlew",
);
const outputDirectory = path.join(rootDirectory, "release");

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: rootDirectory,
    stdio: "inherit",
    shell: process.platform === "win32",
    ...options,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} gagal dengan kode ${result.status ?? "tidak diketahui"}.`);
  }
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(androidDirectory))) {
  run(capacitorCli, ["add", "android"]);
}

run("npm", ["run", "build:web"]);
run(capacitorCli, ["sync", "android"]);
run(gradleWrapper, ["assembleDebug"], { cwd: androidDirectory });

const builtApk = path.join(
  androidDirectory,
  "app",
  "build",
  "outputs",
  "apk",
  "debug",
  "app-debug.apk",
);
if (!(await exists(builtApk))) {
  throw new Error(`APK tidak ditemukan di ${builtApk}`);
}

await mkdir(outputDirectory, { recursive: true });
const finalApk = path.join(outputDirectory, "Takarir-debug.apk");
await cp(builtApk, finalApk);
console.log(`APK siap dipasang: ${path.relative(rootDirectory, finalApk)}`);

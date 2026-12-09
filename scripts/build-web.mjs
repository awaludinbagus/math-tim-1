import { cp, mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(rootDirectory, "dist");
const requiredFiles = ["index.html", "manifest.webmanifest", "sw.js", "MANUAL.md"];

for (const file of requiredFiles) {
  try {
    await readFile(path.join(rootDirectory, file));
  } catch {
    throw new Error(`Berkas wajib tidak ditemukan: ${file}`);
  }
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of requiredFiles) {
  await cp(path.join(rootDirectory, file), path.join(outputDirectory, file));
}
await cp(path.join(rootDirectory, "src"), path.join(outputDirectory, "src"), {
  recursive: true,
});

console.log(`Build web selesai: ${path.relative(rootDirectory, outputDirectory)}`);

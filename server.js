import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startAppServer } from "./server/app-server.js";

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";

const { url } = await startAppServer({ rootDirectory, host, port });
const displayUrl = new URL(url);
if (displayUrl.hostname === "0.0.0.0" || displayUrl.hostname === "[::]") {
  displayUrl.hostname = "localhost";
}
console.log(`Takarir berjalan di ${displayUrl.href}`);

const networkAddresses = getNetworkAddresses(url);
if (networkAddresses.length > 0) {
  console.log("Buka dari HP pada Wi-Fi yang sama:");
  for (const address of networkAddresses) console.log(`  ${address}`);
}

function getNetworkAddresses(localUrl) {
  const parsed = new URL(localUrl);
  const addresses = [];
  for (const interfaces of Object.values(os.networkInterfaces())) {
    for (const info of interfaces ?? []) {
      if (info.family === "IPv4" && !info.internal) {
        addresses.push(`http://${info.address}:${parsed.port}`);
      }
    }
  }
  return addresses;
}

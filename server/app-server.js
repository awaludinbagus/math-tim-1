import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".md": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self'",
  "worker-src 'self'",
  "connect-src 'self'",
].join("; ");

function isBlockedPath(relativePath) {
  return relativePath
    .split(path.sep)
    .some((part) => part.startsWith(".") || part === "node_modules");
}

async function resolveRequest(rootDirectory, requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    return { status: 400, message: "Permintaan tidak valid." };
  }

  if (pathname === "/") pathname = "/index.html";
  if (pathname.includes("\0")) return { status: 400, message: "Permintaan tidak valid." };

  const filePath = path.resolve(rootDirectory, `.${pathname}`);
  const relativePath = path.relative(rootDirectory, filePath);
  if (
    relativePath.startsWith("..") ||
    path.isAbsolute(relativePath) ||
    isBlockedPath(relativePath)
  ) {
    return { status: 403, message: "Forbidden" };
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) return { status: 404, message: "Not Found" };
    return { filePath };
  } catch {
    return { status: 404, message: "Halaman tidak ditemukan." };
  }
}

export function createAppServer({ rootDirectory }) {
  const root = path.resolve(rootDirectory);

  return http.createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end("Method Not Allowed");
      return;
    }

    try {
      const requestUrl = new URL(request.url, "http://localhost");
      const resolved = await resolveRequest(root, requestUrl);
      if (resolved.status) {
        response.writeHead(resolved.status, { "Content-Type": "text/plain; charset=utf-8" });
        response.end(resolved.message);
        return;
      }

      const content = await readFile(resolved.filePath);
      response.writeHead(200, {
        "Content-Type": MIME_TYPES[path.extname(resolved.filePath)] || "application/octet-stream",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy": CONTENT_SECURITY_POLICY,
      });
      response.end(request.method === "HEAD" ? undefined : content);
    } catch {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Terjadi kesalahan pada server.");
    }
  });
}

export function startAppServer({ rootDirectory, host = "127.0.0.1", port = 0 }) {
  const server = createAppServer({ rootDirectory });

  return new Promise((resolve, reject) => {
    const onError = (error) => {
      server.off("listening", onListening);
      reject(error);
    };
    const onListening = () => {
      server.off("error", onError);
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close();
        reject(new Error("Alamat server tidak tersedia."));
        return;
      }

      const urlHost = host.includes(":") ? `[${host}]` : host;
      resolve({
        server,
        host,
        port: address.port,
        url: `http://${urlHost}:${address.port}`,
      });
    };

    server.once("error", onError);
    server.once("listening", onListening);
    server.listen(port, host);
  });
}

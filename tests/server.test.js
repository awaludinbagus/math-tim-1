import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startAppServer } from "../server/app-server.js";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("server aplikasi melayani halaman dan keamanan dasar", async (t) => {
  const { server, url } = await startAppServer({ rootDirectory, host: "127.0.0.1", port: 0 });
  t.after(() => new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve()))));

  const response = await fetch(url);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.match(response.headers.get("content-security-policy"), /default-src 'self'/);
  assert.match(await response.text(), /Takarir/);

  const moduleResponse = await fetch(`${url}/src/core/solver.js`);
  assert.equal(moduleResponse.status, 200);
  assert.match(moduleResponse.headers.get("content-type"), /text\/javascript/);

  const headResponse = await fetch(url, { method: "HEAD" });
  assert.equal(headResponse.status, 200);
  assert.equal(await headResponse.text(), "");

  const missingResponse = await fetch(`${url}/tidak-ada.html`);
  assert.equal(missingResponse.status, 404);

  const traversalResponse = await fetch(`${url}/..%2f..%2fetc%2fpasswd`);
  assert.equal(traversalResponse.status, 403);

  const hiddenResponse = await fetch(`${url}/.git/config`);
  assert.equal(hiddenResponse.status, 403);

  const postResponse = await fetch(url, { method: "POST" });
  assert.equal(postResponse.status, 405);
});

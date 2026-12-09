import test from "node:test";
import assert from "node:assert/strict";
import { escapeMarkup } from "../src/utils/escape-markup.js";
import { renderEndpointCircle } from "../src/views/plot-utils.js";

test("escapeMarkup mengamankan karakter khusus HTML dan SVG", () => {
  assert.equal(
    escapeMarkup(`<tag data-value=\"x\" title='y'>&`),
    "&lt;tag data-value=&quot;x&quot; title=&#39;y&#39;&gt;&amp;",
  );
});

test("renderEndpointCircle menjaga ukuran konfigurasi visual", () => {
  assert.equal(
    renderEndpointCircle(10, 20, false),
    '<circle cx="10" cy="20" r="5.5" fill="#ffffff" stroke="#059669" stroke-width="2.5"></circle>',
  );
  assert.equal(
    renderEndpointCircle(10, 20, true, { radius: 7, strokeWidth: 3 }),
    '<circle cx="10" cy="20" r="7" fill="#059669" stroke="#059669" stroke-width="3"></circle>',
  );
});

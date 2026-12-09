const ESCAPED_CHARACTERS = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escape text before interpolating it into HTML or SVG markup. */
export function escapeMarkup(value) {
  return String(value).replace(/[&<>"']/g, (character) => ESCAPED_CHARACTERS[character]);
}

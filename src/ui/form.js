import { parseInequalityInput } from "../core/parser.js";
import { formatFullInequality } from "../format/inequality.js";
import { escapeHtml } from "./dom.js";

export function getFormValues() {
  return {
    mode: document.querySelector('.mode-button[aria-selected="true"]')?.dataset.mode ?? "linear",
    a: document.getElementById("input-a").value,
    b: document.getElementById("input-b").value,
    c: document.getElementById("input-c").value,
    operator: document.getElementById("input-operator").value,
  };
}

export function setFormValues(values) {
  document.getElementById("input-a").value = values.a ?? "";
  document.getElementById("input-b").value = values.b ?? "";
  document.getElementById("input-c").value = values.c ?? "";
  document.getElementById("input-operator").value = values.operator ?? "<";
  setMode(values.mode ?? "linear");
  clearErrors();
  updatePreview();
}

export function setMode(mode) {
  document.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.setAttribute("aria-selected", String(active));
    button.classList.toggle("is-active", active);
  });

  const absolute = mode === "absolute";
  document.getElementById("concept-title").textContent = absolute
    ? "Aturan dua kasus nilai mutlak"
    : "Aturan pertidaksamaan linear";
  document.getElementById("concept-body").innerHTML = absolute
    ? "Untuk <strong>&lt;</strong> atau <strong>≤</strong>, hasil dua kasus diiriskan. Untuk <strong>&gt;</strong> atau <strong>≥</strong>, hasilnya digabungkan."
    : "Kedua ruas dapat ditambah atau dikurangi bilangan yang sama. Saat dibagi <strong>a</strong>, tanda dibalik jika <strong>a &lt; 0</strong>.";
  updateConceptFormula();
}

function updateConceptFormula() {
  const mode = document.querySelector('.mode-button[aria-selected="true"]')?.dataset.mode ?? "linear";
  const operator = document.getElementById("input-operator").value;
  const formula = document.getElementById("concept-formula");
  if (!formula) return;

  if (mode === "absolute") {
    const lessCase = operator === "<" || operator === "≤";
    formula.textContent = `HP = HP₁ ${lessCase ? "∩" : "∪"} HP₂`;
  } else {
    formula.textContent = "ax ⋈ c − b";
  }
}

export function updatePreview() {
  const preview = document.getElementById("expression-preview");
  updateConceptFormula();
  try {
    const input = parseInequalityInput(getFormValues());
    preview.classList.remove("is-invalid");
    preview.innerHTML = `<span class="preview-label">Bentuk soal</span><strong>${escapeHtml(
      formatFullInequality(input.a, input.b, input.c, input.operator, input.mode),
    )}</strong>`;
  } catch {
    preview.classList.add("is-invalid");
    preview.innerHTML = `<span class="preview-label">Bentuk soal</span><strong>Lengkapi a, b, dan c yang valid</strong>`;
  }
}

export function showError(error) {
  clearErrors();
  const banner = document.getElementById("form-error");
  banner.textContent = error.message;
  banner.hidden = false;

  const field = document.getElementById(`input-${error.field}`);
  if (field) {
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    field.focus();
  }
}

export function clearErrors() {
  const banner = document.getElementById("form-error");
  banner.textContent = "";
  banner.hidden = true;
  document.querySelectorAll(".input-field").forEach((field) => {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
  });
}

export function renderExampleButtons(examples, onSelect) {
  const container = document.getElementById("example-list");
  container.innerHTML = examples
    .map(
      (example, index) => `
        <button class="example-button" type="button" data-example-index="${index}">
          <span>${escapeHtml(example.expression)}</span>
          <small>${escapeHtml(example.label)}</small>
        </button>
      `,
    )
    .join("");

  const buttons = [...container.querySelectorAll("[data-example-index]")];
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const example = examples[Number(button.dataset.exampleIndex)];
      onSelect(example);
    });
  });

  const searchInput = document.getElementById("example-search");
  const emptyState = document.getElementById("example-empty");
  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    buttons.forEach((button, index) => {
      const example = examples[index];
      const searchable = `${example.expression} ${example.label}`.toLowerCase();
      const visible = !query || searchable.includes(query);
      button.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount !== 0;
  });
}

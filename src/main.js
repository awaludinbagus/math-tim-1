import { solveInequality } from "./core/solver.js";
import { registerServiceWorker } from "./pwa.js";
import { renderResults } from "./views/results.js";
import { EXAMPLES } from "./ui/examples.js";
import {
  clearErrors,
  getFormValues,
  renderExampleButtons,
  setFormValues,
  setMode,
  showError,
  toggleNumericSign,
  updatePreview,
} from "./ui/form.js";

const form = document.getElementById("inequality-form");
const resultContent = document.getElementById("result-content");
const resultHeading = document.getElementById("result-heading");

function runSolver() {
  clearErrors();
  try {
    const result = solveInequality(getFormValues());
    resultContent.innerHTML = renderResults(result);
    resultHeading.textContent = "Hasil diperbarui";
    window.setTimeout(() => {
      resultHeading.textContent = "Hasil penyelesaian";
    }, 1200);
  } catch (error) {
    showError(error);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  runSolver();
});

form.addEventListener("input", () => {
  clearErrors();
  updatePreview();
});

document.querySelectorAll("[data-toggle-sign]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.toggleSign);
    if (!input) return;
    input.value = toggleNumericSign(input.value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  });
});

document.getElementById("input-operator").addEventListener("change", runSolver);

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    setMode(button.dataset.mode);
    updatePreview();
    runSolver();
  });
});

document.getElementById("reset-button").addEventListener("click", () => {
  setFormValues({ mode: "linear", a: "", b: "", c: "", operator: "<" });
  document.getElementById("input-a").focus();
});

renderExampleButtons(EXAMPLES, (example) => {
  setFormValues(example);
  runSolver();
});

const initialExample = EXAMPLES[3];
setFormValues(initialExample);
runSolver();
registerServiceWorker();

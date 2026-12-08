import { solveInequality } from "./core/solver.js";
import { renderResults } from "./views/results.js";
import { EXAMPLES } from "./ui/examples.js";
import {
  clearErrors,
  getFormValues,
  renderExampleButtons,
  setFormValues,
  setMode,
  showError,
  updatePreview,
} from "./ui/form.js";

const form = document.getElementById("inequality-form");
const resultContent = document.getElementById("result-content");
const resultHeading = document.getElementById("result-heading");

const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const menuButton = document.getElementById("menu-button");

function setSidebarOpen(open) {
  sidebar?.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  menuButton?.setAttribute("aria-expanded", String(open));
  if (sidebarOverlay) sidebarOverlay.hidden = !open;
}

menuButton?.addEventListener("click", () => {
  setSidebarOpen(!sidebar?.classList.contains("is-open"));
});

sidebarOverlay?.addEventListener("click", () => setSidebarOpen(false));

document.querySelectorAll(".side-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".side-nav a").forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    setSidebarOpen(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setSidebarOpen(false);
});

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

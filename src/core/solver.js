import { parseInequalityInput } from "./parser.js";
import { solveLinearInequality } from "./linear-inequality.js";
import { solveAbsoluteInequality } from "./absolute-inequality.js";

/** Titik masuk tunggal untuk seluruh aplikasi. */
export function solveInequality(source) {
  const input = parseInequalityInput(source);
  const result = input.mode === "absolute"
    ? solveAbsoluteInequality(input)
    : solveLinearInequality(input);
  return Object.freeze({ ...result, input });
}

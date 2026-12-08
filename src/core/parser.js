import { Fraction } from "./fraction.js";
import { OPERATORS } from "./operators.js";

export class InputError extends Error {
  constructor(message, field = "") {
    super(message);
    this.name = "InputError";
    this.field = field;
  }
}

const DECIMAL_PATTERN = /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;
const FRACTION_PATTERN = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/;
const MAX_DIGITS = 30;

/** Mengubah bilangan desimal atau pecahan menjadi Fraction eksak. */
export function parseExactNumber(rawValue, label = "Angka", field = label) {
  if (rawValue === null || rawValue === undefined) {
    throw new InputError(`${label} harus diisi.`, field);
  }

  const original = String(rawValue).trim();
  if (!original) {
    throw new InputError(`${label} harus diisi.`, field);
  }

  const fractionMatch = original.match(FRACTION_PATTERN);
  if (fractionMatch) {
    const numerator = fractionMatch[1];
    const denominator = fractionMatch[2];
    if (numerator.replace(/[+-]/g, "").length > MAX_DIGITS) {
      throw new InputError(`${label} terlalu panjang.`, field);
    }
    if (denominator.replace(/[+-]/g, "").length > MAX_DIGITS) {
      throw new InputError(`${label} terlalu panjang.`, field);
    }
    if (BigInt(denominator) === 0n) {
      throw new InputError(`${label} memiliki penyebut nol.`, field);
    }
    return new Fraction(BigInt(numerator), BigInt(denominator));
  }

  const normalized = original.replace(",", ".");
  if (!DECIMAL_PATTERN.test(normalized)) {
    throw new InputError(
      `${label} harus berupa bilangan desimal atau pecahan, misalnya -2, 1,5, atau 1/2.`,
      field,
    );
  }

  const negative = normalized.startsWith("-");
  const unsigned = normalized.replace(/^[+-]/, "");
  const [wholePart = "0", decimalPart = ""] = unsigned.split(".");
  const whole = wholePart || "0";
  const digits = `${whole}${decimalPart}`.replace(/^0+(?=\d)/, "");

  if (digits.length > MAX_DIGITS) {
    throw new InputError(`${label} terlalu panjang.`, field);
  }

  const numerator = BigInt(digits || "0") * (negative ? -1n : 1n);
  const denominator = 10n ** BigInt(decimalPart.length);
  return new Fraction(numerator, denominator);
}

/** Memvalidasi dan mengubah data formulir menjadi objek matematika. */
export function parseInequalityInput(source) {
  const mode = source.mode === "absolute" ? "absolute" : "linear";
  const fieldMap = {
    a: "Koefisien a",
    b: "Konstanta b",
    c: "Nilai c",
  };

  const a = parseExactNumber(source.a, fieldMap.a, "a");
  const b = parseExactNumber(source.b, fieldMap.b, "b");
  const c = parseExactNumber(source.c, fieldMap.c, "c");

  if (!OPERATORS.includes(source.operator)) {
    throw new InputError("Pilih tanda pertidaksamaan yang valid.", "operator");
  }

  return Object.freeze({ mode, a, b, c, operator: source.operator });
}

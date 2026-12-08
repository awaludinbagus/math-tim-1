/**
 * Pecahan eksak berbasis BigInt.
 * Dipakai agar hasil perhitungan tidak mengalami pembulatan floating-point.
 */
export class Fraction {
  constructor(numerator, denominator = 1n) {
    if (typeof numerator === "number") {
      if (!Number.isSafeInteger(numerator)) {
        throw new Error("Pembilang harus berupa bilangan bulat aman.");
      }
      numerator = BigInt(numerator);
    }
    if (typeof denominator === "number") {
      if (!Number.isSafeInteger(denominator)) {
        throw new Error("Penyebut harus berupa bilangan bulat aman.");
      }
      denominator = BigInt(denominator);
    }

    if (typeof numerator !== "bigint" || typeof denominator !== "bigint") {
      throw new TypeError("Pembilang dan penyebut harus berupa BigInt.");
    }
    if (denominator === 0n) {
      throw new Error("Penyebut tidak boleh nol.");
    }

    if (denominator < 0n) {
      numerator = -numerator;
      denominator = -denominator;
    }

    const divisor = greatestCommonDivisor(numerator, denominator);
    this.numerator = numerator / divisor;
    this.denominator = denominator / divisor;
  }

  static from(value) {
    if (value instanceof Fraction) return value;
    if (typeof value === "bigint") return new Fraction(value);
    if (typeof value === "number") return new Fraction(value);
    throw new TypeError("Nilai tidak dapat diubah menjadi pecahan.");
  }

  static get zero() {
    return new Fraction(0n);
  }

  static get one() {
    return new Fraction(1n);
  }

  add(other) {
    other = Fraction.from(other);
    return new Fraction(
      this.numerator * other.denominator + other.numerator * this.denominator,
      this.denominator * other.denominator,
    );
  }

  subtract(other) {
    other = Fraction.from(other);
    return new Fraction(
      this.numerator * other.denominator - other.numerator * this.denominator,
      this.denominator * other.denominator,
    );
  }

  multiply(other) {
    other = Fraction.from(other);
    return new Fraction(
      this.numerator * other.numerator,
      this.denominator * other.denominator,
    );
  }

  divide(other) {
    other = Fraction.from(other);
    if (other.isZero()) throw new Error("Tidak dapat membagi dengan nol.");
    return new Fraction(
      this.numerator * other.denominator,
      this.denominator * other.numerator,
    );
  }

  negate() {
    return new Fraction(-this.numerator, this.denominator);
  }

  abs() {
    return new Fraction(
      this.numerator < 0n ? -this.numerator : this.numerator,
      this.denominator,
    );
  }

  compare(other) {
    other = Fraction.from(other);
    const left = this.numerator * other.denominator;
    const right = other.numerator * this.denominator;
    return left < right ? -1 : left > right ? 1 : 0;
  }

  equals(other) {
    try {
      other = Fraction.from(other);
      return (
        this.numerator === other.numerator &&
        this.denominator === other.denominator
      );
    } catch {
      return false;
    }
  }

  isZero() {
    return this.numerator === 0n;
  }

  isNegative() {
    return this.numerator < 0n;
  }

  isInteger() {
    return this.denominator === 1n;
  }

  toNumber() {
    return Number(this.numerator) / Number(this.denominator);
  }

  toString() {
    if (this.denominator === 1n) return String(this.numerator);
    return `${this.numerator}/${this.denominator}`;
  }

  toJSON() {
    return this.toString();
  }
}

function greatestCommonDivisor(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a === 0n ? 1n : a;
}

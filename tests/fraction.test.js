import test from "node:test";
import assert from "node:assert/strict";
import { Fraction } from "../src/core/fraction.js";
import { parseExactNumber } from "../src/core/parser.js";

test("pecahan disederhanakan dan operasi dasar eksak", () => {
  const value = new Fraction(2n, 4n);
  assert.equal(value.toString(), "1/2");
  assert.equal(value.add(new Fraction(1n, 3n)).toString(), "5/6");
  assert.equal(value.subtract(new Fraction(1n, 3n)).toString(), "1/6");
  assert.equal(value.multiply(new Fraction(3n, 2n)).toString(), "3/4");
  assert.equal(value.divide(new Fraction(3n, 2n)).toString(), "1/3");
  assert.equal(value.negate().toString(), "-1/2");
});

test("desimal diubah menjadi pecahan eksak", () => {
  assert.equal(parseExactNumber("1,5", "Nilai").toString(), "3/2");
  assert.equal(parseExactNumber("-0.25", "Nilai").toString(), "-1/4");
  assert.equal(parseExactNumber("2/8", "Nilai").toString(), "1/4");
});

test("parser menolak masukan tidak valid", () => {
  assert.throws(() => parseExactNumber("1/0", "Nilai", "a"), /penyebut nol/);
  assert.throws(() => parseExactNumber("2x", "Nilai", "b"), /bilangan desimal/);
  assert.throws(() => parseExactNumber("", "Nilai", "c"), /harus diisi/);
});

test("perbandingan pecahan tidak menggunakan pembulatan", () => {
  assert.ok(new Fraction(1n, 3n).compare(new Fraction(2n, 6n)) === 0);
  assert.ok(new Fraction(-1n, 3n).compare(new Fraction(-1n, 4n)) < 0);
  assert.equal(Fraction.from(-0).toString(), "0");
});

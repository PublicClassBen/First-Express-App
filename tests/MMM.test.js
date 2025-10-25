import { describe, test, expect } from "vitest";
const { mean, median, mode } = require("../MMM");

describe("MMM tests", () => {
  test("mean", () => {
    expect(mean([1, 2, 3, 4])).toBe(2.5);
  });

  test("median odd", () => {
    expect(median([1, 2, 3])).toBe(2);
  });

  test("median even", () => {
    expect(median([1, 2, 3, 4])).toBe(2.5);
  });

  test("mode singles", () => {
    expect(mode([1, 2, 3, 4])).toStrictEqual([1, 2, 3, 4]);
  });

  test("mode doebles", () => {
    expect(mode([1, 2, 3, 4, 4])).toStrictEqual([4]);
  });
});

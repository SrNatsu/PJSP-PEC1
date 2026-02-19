import { ex1, ex2 } from "./pec1";

describe("ex1", () => {
  test("should return true when value is between 0 and max", () => {
    expect(ex1(2, 10)).toBe(true);
    expect(ex1(-2, 10)).toBe(false);
    expect(ex1(20, 10)).toBe(false);
    expect(ex1(0, 10)).toBe(true);
    expect(ex1(10, 10)).toBe(true);
  });
});

describe("ex2", () => {
  test("should apply the Ohm Law", () => {
    expect(ex2(10, 10)).toBe(100);
    expect(ex2(20, 0)).toBe(0);
    expect(ex2(0, 10)).toBe(0);
  });
});

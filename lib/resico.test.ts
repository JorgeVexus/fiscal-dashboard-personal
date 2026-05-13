import { describe, expect, it } from "vitest";
import { estimateResicoIsr } from "./resico";

describe("estimateResicoIsr", () => {
  it("returns zero for no income", () => {
    expect(estimateResicoIsr(0)).toBe(0);
  });

  it("uses one percent up to 25000", () => {
    expect(estimateResicoIsr(25000)).toBe(250);
  });

  it("uses one point one percent up to 50000", () => {
    expect(estimateResicoIsr(50000)).toBe(550);
  });

  it("uses one point five percent up to 83333.33", () => {
    expect(estimateResicoIsr(80000)).toBe(1200);
  });

  it("uses two percent up to 208333.33", () => {
    expect(estimateResicoIsr(100000)).toBe(2000);
  });

  it("uses two point five percent above 208333.33", () => {
    expect(estimateResicoIsr(300000)).toBe(7500);
  });
});

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("../../public/lumen.html", import.meta.url), "utf8");

describe("Lumen regressions", () => {
  it("keeps the study-tools runner separate from the Lumen AI runner", () => {
    const declarations = Array.from(source.matchAll(/function\s+(aiRun|toolRun)\s*\(/g), (m) => m[1]);

    expect(declarations).toEqual(["toolRun", "aiRun"]);
    expect(source).toContain("function toolRun(key,prompt)");
    expect(source).toContain("function aiRun(t)");
  });

  it("offers every requested education stage", () => {
    const stages = [
      "inf",
      "f1",
      "f2",
      "f3",
      "f4",
      "f5",
      "f6",
      "f7",
      "f8",
      "f9",
      "m1",
      "m2",
      "m3",
      "tec",
      "sup",
      "pos",
      "eja",
    ];

    for (const stage of stages) expect(source).toContain(`['${stage}',`);
  });
});

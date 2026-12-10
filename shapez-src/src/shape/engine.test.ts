import { parse, toCode, canonicalRotation } from "./code";
import { ops, gravity, validate } from "./physics";
import { solve } from "./solver";
import { MILESTONES, SCENARIOS } from "../data/game";

const S = (c: string) => parse(c).shape!;
const C = (s: any) => toCode(s);

describe("codes", () => {
  it("parses and prints", () => { expect(C(S("CuCuCuCu:RuRuRuRu"))).toBe("CuCuCuCu:RuRuRuRu"); });
  it("rejects bad codes", () => { expect(parse("CuCu").ok).toBe(false); expect(parse("XuCuCuCu").ok).toBe(false); expect(parse("HuHuHuHu").ok).toBe(false); });
  it("canonical rotation", () => { expect(canonicalRotation(S("--Cu----"))).toBe(canonicalRotation(S("Cu------"))); });
});

describe("buildings (wiki examples)", () => {
  it("painter", () => { expect(C(ops.paint(S("CuCuCuCu"), "r"))).toBe("CrCrCrCr"); });
  it("pin pusher", () => { expect(C(ops.pinPush(S("CuCuCuCu")))).toBe("P-P-P-P-:CuCuCuCu"); });
  it("crystal generator", () => { expect(C(ops.crystallize(S("Su--Su--"), "r"))).toBe("SucrSucr"); });
  it("cutter halves", () => { const [e, w] = ops.cut(S("CuCuCuCu")); expect(C(e)).toBe("CuCu----"); expect(C(w)).toBe("----CuCu"); });
  it("rotate", () => { expect(C(ops.rotateCW(S("CuRu----")))).toBe("--CuRu--"); });
  it("stack two full shapes", () => { expect(C(ops.stack(S("CuCuCuCu"), S("RuRuRuRu")))).toBe("CuCuCuCu:RuRuRuRu"); });
  it("stack opposite halves merges", () => { expect(C(ops.stack(S("CuCu----"), S("----RuRu")))).toBe("CuCuRuRu"); });
  it("stacked crystals shatter", () => { expect(C(ops.stack(S("CuCuCuCu"), S("crcrcrcr")))).toBe("CuCuCuCu"); });
  it("cut shatters crystals across the cut", () => { expect(C(ops.halfDestroy(S("crcrcrcr")))).toBe(""); });
  it("crystal separated from normal part is safe", () => { expect(C(ops.halfDestroy(S("crcrCuCu")))).toBe("crcr----"); });
  it("layer limit", () => { expect(ops.stack(S("Cu------:Cu------:Cu------:Cu------"), S("Ru------")).length).toBe(4); });
  it("floating part falls", () => { expect(C(gravity(S("Cu------:--Ru----")))).toBe("CuRu----"); });
  it("validate floating", () => { expect(validate(S("Cu------:--Ru----"), 4).length).toBe(1); expect(validate(S("CuCu----:--Ru----"), 4).length).toBe(0); });
  it("unstack", () => { const [t, r] = ops.unstack(S("P-P-P-P-:CuCuCuCu")); expect(C(t)).toBe("CuCuCuCu"); expect(C(r)).toBe("P-P-P-P-"); });
});

describe("solver", () => {
  const all = [...MILESTONES.flatMap(m => m.shapes.map(s => s.code)), ...SCENARIOS.regular.lines.flatMap(l => l.shape ? [l.shape] : [])];
  for (const code of new Set(all)) it(`solves ${code}`, () => {
    const r = solve(code, 4);
    if (!r.ok || !r.verified) console.log(code, r.problems, r.steps.at(-1)?.output);
    expect(r.ok).toBe(true);
    expect(r.verified).toBe(true);
  });
  it("hex", () => { const r = solve("HrHr--FbFbFb", 4); expect(r.verified).toBe(true); });
});

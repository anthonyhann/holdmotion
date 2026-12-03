import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {formulaStackDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, formulaStackSchema} from "../content/schemas.ts";
import {FORMULA_STACK_FRAMES, HEIGHT, WIDTH} from "../content/timing.ts";
import {tokens} from "../tokens.ts";
import {enterAt, settledAt} from "./stagger.ts";
import {
  FORMULA_MAX_TERMS,
  FORMULA_MIN_TERMS,
  FORMULA_MOTION,
  assertFormulaCopy,
  assertFormulaResult,
  assertFormulaSource,
  assertFormulaTerms,
  formulaStackHeight,
  formulaSum,
  sumAt,
  sumSlots,
  termAt,
  termEnterAt,
  termGroupSettledAt,
  termSettledAt,
  termSlots,
} from "./formula.ts";

const root = process.cwd();
const terms = formulaStackDefaults.terms;
const count = terms.length;
const settled = termGroupSettledAt(count);

test("sum-settle reveals on the stagger beat and then holds the sum", () => {
  assert.equal(FORMULA_MOTION, "sum-settle");
  assert.equal(count, 2);
  assert.equal(termEnterAt(0, count), enterAt(0));
  assert.equal(termEnterAt(1, count), enterAt(1));
  assert.equal(termSettledAt(0, count), settledAt(0));
  assert.equal(termSettledAt(1, count), settledAt(1));
  assert.equal(termEnterAt(0, count), 18);
  assert.equal(termSettledAt(0, count), 30);
  assert.equal(termEnterAt(1, count), 48);
  assert.equal(termSettledAt(1, count), 60);
  assert.equal(settled, 60);
  assert.equal(FORMULA_STACK_FRAMES - settled > 45, true);
  assert.equal(termEnterAt(1, count) > termSettledAt(0, count), true);
  assert.equal(termAt(0, 0, terms), null);
  assert.equal(termAt(18, 0, terms), null);
  assert.equal(termAt(24, 0, terms), 84);
  assert.equal(termAt(24, 1, terms), null);
  assert.equal(sumAt(24, terms), 84);
  assert.equal(termAt(30, 0, terms), 96);
  assert.equal(termAt(30, 1, terms), null);
  assert.equal(sumAt(30, terms), 96);
  assert.equal(termAt(48, 1, terms), null);
  assert.equal(sumAt(48, terms), 96);
  assert.equal(termAt(54, 1, terms), 126);
  assert.equal(sumAt(54, terms), 222);
  assert.equal(termAt(60, 0, terms), 96);
  assert.equal(termAt(60, 1, terms), 144);
  assert.equal(sumAt(60, terms), 240);
  assert.equal(sumAt(150, terms), 240);
  assert.equal(sumAt(FORMULA_STACK_FRAMES - 1, terms), formulaSum(terms));
  assert.equal(sumAt(0, terms), null);
});

test("the total is only the integers already drawn, and each term only grows", () => {
  let previous = 0;
  for (let frame = 0; frame <= termSettledAt(0, count); frame += 1) {
    const shown = termAt(frame, 0, terms) ?? 0;
    assert.ok(shown >= previous, `frame ${frame}`);
    assert.ok(shown <= terms[0]?.value);
    previous = shown;
    const total = sumAt(frame, terms);
    let expected = 0;
    let any = false;
    for (let index = 0; index < count; index += 1) {
      const part = termAt(frame, index, terms);
      if (part !== null) {
        expected += part;
        any = true;
      }
    }
    assert.equal(total, any ? expected : null);
  }
  const start = 12;
  assert.equal(termAt(0, 0, terms, start), null);
  assert.equal(termAt(start, 0, terms, start), null);
  assert.equal(termAt(termSettledAt(0, count, start), 0, terms, start), 96);
  assert.equal(termAt(start + 24, 0, terms, start), 84);
});

test("three terms still finish inside the hold, and the ends are rejected", () => {
  const three = [
    {label: "上缘", value: 96},
    {label: "下缘", value: 144},
    {label: "侧缘", value: 128},
  ];
  assert.equal(termGroupSettledAt(FORMULA_MIN_TERMS), 60);
  assert.equal(termGroupSettledAt(FORMULA_MAX_TERMS), 90);
  assert.equal(FORMULA_STACK_FRAMES - termGroupSettledAt(FORMULA_MAX_TERMS) > 45, true);
  assert.equal(termAt(24, 2, three), null);
  assert.equal(termAt(90, 2, three), 128);
  assert.equal(sumAt(90, three), 96 + 144 + 128);
  assert.throws(() => termAt(0, 0, [{label: "上缘", value: 96}]), /two or three/);
  assert.throws(() => sumAt(0, [...three, {label: "再加", value: 1}]), /two or three/);
  assert.throws(() => termAt(0, 2, terms), /outside this formula/);
  assert.throws(() => termAt(-1, 0, terms), /frame/);
  assert.throws(() => termAt(0, 0, terms, -1), /startFrame/);
});

test("the shipped stack fits the safe column, including three terms", () => {
  const safeHeight = HEIGHT - tokens.safe.top - tokens.safe.bottom;
  const titleBlock = 18 + 22 + 120 * 1.02 + 28 + 26 * 1.4;
  const sourceLine = tokens.type.gloss * 1.4;
  const occupied = (rows: number) =>
    titleBlock + formulaStackHeight(rows) + sourceLine + tokens.hairline;
  assert.equal(tokens.measure <= WIDTH - tokens.safe.x * 2, true);
  assert.equal(occupied(2) < safeHeight, true);
  assert.equal(occupied(3) < safeHeight, true);
  assert.equal(termSlots(96), 2);
  assert.equal(termSlots(144), 3);
  assert.equal(sumSlots(terms), 3);
});

test("the shipped terms are the safe insets, and the total is their sum", () => {
  assert.equal(formulaStackDefaults.terms[0]?.value, tokens.safe.top);
  assert.equal(formulaStackDefaults.terms[1]?.value, tokens.safe.bottom);
  assert.equal(formulaStackDefaults.terms[0]?.label, "上缘");
  assert.equal(formulaStackDefaults.terms[1]?.label, "下缘");
  assert.equal(formulaStackDefaults.result, "合计");
  assert.equal(formulaSum(terms), tokens.safe.top + tokens.safe.bottom);
  assert.equal(formulaSum(terms), 240);
  assert.equal(formulaStackDefaults.source.includes("出处"), true);
  assert.equal(formulaStackDefaults.source.includes("src/tokens.ts"), true);
  assert.equal(formulaStackSchema.safeParse(formulaStackDefaults).success, true);
});

test("bad formula inputs are rejected", () => {
  assert.throws(() => assertFormulaSource("未写来源"), /出处/);
  assert.throws(() => assertFormulaSource("出处：12"), /another number/);
  assert.throws(() => assertFormulaCopy("留白 2", "gloss"), /digit/);
  assert.throws(() => assertFormulaTerms([]), /two or three/);
  assert.throws(
    () =>
      assertFormulaTerms([
        {label: "上缘", value: 1},
        {label: "下缘", value: 1},
        {label: "侧缘", value: 1},
        {label: "再加", value: 1},
      ]),
    /two or three/,
  );
  assert.throws(
    () =>
      assertFormulaTerms([
        {label: "上缘", value: 0},
        {label: "下缘", value: 1},
      ]),
    /1 to 9999/,
  );
  assert.throws(
    () =>
      assertFormulaTerms([
        {label: "上缘", value: 96},
        {label: "上缘", value: 144},
      ]),
    /unique/,
  );
  assert.throws(
    () => assertFormulaResult("上缘", terms),
    /differ/,
  );
  assert.throws(() => termSlots(0), /1 to 9999/);
});

test("the shipped formula is sourced addition, and extras fail", () => {
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, source: "未写来源"}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, gloss: "留白 2"}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, source: "出处：2"}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, calendar: true}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, ring: true}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, count: true}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({
      ...formulaStackDefaults,
      terms: [{label: "上缘", value: 96}],
    }).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({
      ...formulaStackDefaults,
      terms: [
        {label: "上缘", value: 96},
        {label: "下缘", value: 144},
        {label: "侧缘", value: 128},
        {label: "再加", value: 1},
      ],
    }).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({
      ...formulaStackDefaults,
      terms: [
        {label: "上缘", value: 0},
        {label: "下缘", value: 144},
      ],
    }).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, total: 240}).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({
      ...formulaStackDefaults,
      terms: [
        {label: "上缘", value: 96},
        {label: "上缘", value: 144},
      ],
    }).success,
    false,
  );
  assert.equal(
    formulaStackSchema.safeParse({...formulaStackDefaults, result: "上缘"}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("FormulaStack").success, false);
});

test("FormulaStack is not a hard-cut card and is not wired into earlier pictures", () => {
  const untouched = [
    "src/components/CalendarGrid.tsx",
    "src/components/RingPercent.tsx",
    "src/components/CountUp.tsx",
    "src/components/IconStagger.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/AmbientLoop.tsx",
    "src/components/DeviceFrame.tsx",
    "src/components/PlanarCamera.tsx",
    "src/motion/calendar.ts",
    "src/motion/ring.ts",
    "src/motion/count.ts",
    "src/templates/data-compare/DataCompare.tsx",
    "src/templates/diagram-explain/DiagramExplain.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/page-scroll/PageScroll.tsx",
    "src/templates/scroll-camera/ScrollCamera.tsx",
    "src/templates/space-onelongtake/keys.ts",
  ];
  for (const file of untouched) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("FormulaStack"), false, file);
    assert.equal(source.includes("sum-settle"), false, file);
    assert.equal(source.includes("sumAt"), false, file);
  }
  const component = readFileSync(path.join(root, "src/components/FormulaStack.tsx"), "utf8");
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("translateY"), false);
  assert.equal(component.includes("translateX"), false);
  assert.equal(component.includes("borderRadius"), false);
  assert.equal(component.includes("linear-gradient"), false);
  assert.equal(component.includes("CountUp"), true);
  assert.equal(component.includes("<CountUp"), false);
  assert.equal(component.includes("RingPercent"), false);
  assert.equal(component.includes("CalendarGrid"), false);
  assert.equal(component.includes("termAt"), true);
  assert.equal(component.includes("sumAt"), true);
  const preview = readFileSync(
    path.join(root, "src/previews/FormulaStackPreview.tsx"),
    "utf8",
  );
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("motion={false}"), true);
  assert.equal(preview.includes("useFrame("), false);
  assert.equal(preview.includes("opacity"), false);
  assert.equal(preview.includes("translateY"), false);
  const motion = readFileSync(path.join(root, "src/motion/formula.ts"), "utf8");
  assert.equal(motion.includes("enterAt"), true);
  assert.equal(motion.includes("settledAt"), true);
  assert.equal(motion.includes("from \"./stagger.ts\""), true);
  assert.equal(motion.includes("countAt"), false);
  assert.equal(motion.includes("ringAt"), false);
  assert.equal(motion.includes("dateScale"), false);
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
  assert.equal(motion.includes("@react-three"), false);
});

import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {
  diagramExplainDefaults,
  diagramExplainMatrixDefaults,
  diagramExplainVennDefaults,
} from "../../content/defaults.ts";
import {cardTemplateIdSchema, diagramExplainSchema} from "../../content/schemas.ts";
import {DIAGRAM_EXPLAIN_FRAMES} from "../../content/timing.ts";
import {wipeSettledFrame} from "../../motion/mask.ts";
import {settledAt} from "../../motion/stagger.ts";
import {tokens} from "../../tokens.ts";
import {
  FLOW,
  VENN,
  cellShift,
  cellVisible,
  flowHeight,
  flowLabelShift,
  flowLabelVisible,
  flowSettledFrame,
  matrixHeight,
  matrixIndex,
  matrixSettledFrame,
  matrixWidth,
  overlapRevealed,
  stemReach,
  vennLayout,
  vennSettledFrame,
} from "./diagram.ts";

const root = process.cwd();
const digit = /[0-9０-９]/;

test("flow stems follow the stagger beat and then hold", () => {
  assert.equal(flowSettledFrame(), settledAt(2));
  assert.equal(flowSettledFrame(), 90);
  assert.ok(DIAGRAM_EXPLAIN_FRAMES - flowSettledFrame() >= 45);
  assert.equal(stemReach(0, 1), 0);
  assert.equal(flowLabelVisible(0, 0), false);
  assert.equal(flowLabelShift(0, 0), 0);
  assert.equal(stemReach(settledAt(1), 1), FLOW.stem);
  assert.equal(stemReach(settledAt(1), 2), 0);
  assert.equal(flowLabelVisible(settledAt(2), 2), true);
  assert.equal(flowLabelShift(settledAt(2), 2), 0);
  assert.equal(stemReach(150, 1), stemReach(90, 1));
  assert.equal(stemReach(150, 2), stemReach(90, 2));
  assert.equal(flowHeight(), 72 * 3 + 36 * 2);
  assert.ok(flowHeight() < 840);
});

test("a matrix is four slots on the same beat, not a bar pair", () => {
  assert.equal(matrixWidth(), tokens.measure);
  assert.equal(matrixIndex(0, 0), 0);
  assert.equal(matrixIndex(0, 1), 1);
  assert.equal(matrixIndex(1, 0), 2);
  assert.equal(matrixIndex(1, 1), 3);
  assert.equal(matrixSettledFrame(), settledAt(3));
  assert.equal(matrixSettledFrame(), 120);
  assert.ok(DIAGRAM_EXPLAIN_FRAMES - matrixSettledFrame() >= 45);
  assert.equal(cellVisible(0, 0), false);
  assert.equal(cellVisible(settledAt(0), 0), true);
  assert.equal(cellVisible(settledAt(0), 1), false);
  assert.equal(cellVisible(90, 3), false);
  assert.equal(cellVisible(matrixSettledFrame(), 3), true);
  assert.equal(cellShift(matrixSettledFrame(), 3), 0);
  assert.equal(cellShift(150, 3), cellShift(120, 3));
  assert.equal(cellVisible(150, 2), cellVisible(120, 2));
  assert.ok(matrixHeight() < 840);
});

test("the venn lens reveals on the mask wipe and then holds", () => {
  const layout = vennLayout();
  assert.equal(layout.h, 120);
  assert.equal(layout.lensW, 120);
  assert.equal(layout.lensLeft, 320);
  assert.equal(layout.left, 290);
  assert.equal(layout.right, 470);
  assert.equal(layout.mid, 380);
  assert.equal(vennSettledFrame(), wipeSettledFrame(0));
  assert.equal(vennSettledFrame(), 48);
  assert.ok(DIAGRAM_EXPLAIN_FRAMES - vennSettledFrame() >= 45);
  assert.equal(overlapRevealed(0), 0);
  assert.ok(overlapRevealed(8) > 0);
  assert.ok(overlapRevealed(8) < layout.lensW);
  assert.equal(overlapRevealed(48), layout.lensW);
  assert.equal(overlapRevealed(150), overlapRevealed(48));
  assert.ok(layout.leftLabel + 48 < layout.lensLeft);
  assert.ok(layout.rightLabel - 48 > layout.lensLeft + layout.lensW);
  assert.ok(layout.path.includes("M 380 50"));
  assert.ok(layout.path.includes("0 0 1"));
  const onCircle = (cx: number, x: number, y: number) => {
    const distance = Math.hypot(x - cx, y - layout.cy);
    assert.ok(Math.abs(distance - VENN.radius) < 0.001);
  };
  onCircle(layout.right, layout.mid, layout.top);
  onCircle(layout.left, layout.mid, layout.bottom);
  onCircle(layout.right, layout.lensLeft, layout.cy);
  onCircle(layout.left, layout.lensLeft + layout.lensW, layout.cy);
  assert.ok(layout.left - VENN.radius > 0);
  assert.ok(layout.right + VENN.radius < VENN.stageWidth);
});

test("bad diagram indexes are rejected", () => {
  assert.throws(() => stemReach(0, 0));
  assert.throws(() => stemReach(0, 3));
  assert.throws(() => flowLabelVisible(0, 3));
  assert.throws(() => cellVisible(0, 4));
  assert.throws(() => matrixIndex(2, 0));
  assert.throws(() => matrixIndex(0, 2));
});

test("the three diagrams share one id and do not carry digits", () => {
  assert.equal(diagramExplainDefaults.diagram, "flow");
  assert.equal(diagramExplainMatrixDefaults.diagram, "matrix");
  assert.equal(diagramExplainVennDefaults.diagram, "venn");
  assert.equal(diagramExplainDefaults.index, "06");
  assert.notEqual(diagramExplainDefaults.title, diagramExplainMatrixDefaults.title);
  assert.notEqual(diagramExplainDefaults.title, diagramExplainVennDefaults.title);
  assert.equal(diagramExplainSchema.safeParse(diagramExplainDefaults).success, true);
  assert.equal(diagramExplainSchema.safeParse(diagramExplainMatrixDefaults).success, true);
  assert.equal(diagramExplainSchema.safeParse(diagramExplainVennDefaults).success, true);
  assert.equal(
    diagramExplainSchema.safeParse({...diagramExplainDefaults, diagram: "bars"}).success,
    false,
  );
  assert.equal(
    diagramExplainSchema.safeParse({...diagramExplainDefaults, bars: true}).success,
    false,
  );
  assert.equal(
    diagramExplainSchema.safeParse({
      ...diagramExplainDefaults,
      steps: ["先写句子", "增长12%", "停稳再读"],
    }).success,
    false,
  );
  const copy = [
    diagramExplainDefaults.title,
    diagramExplainDefaults.gloss,
    ...diagramExplainDefaults.steps,
    diagramExplainMatrixDefaults.title,
    ...diagramExplainMatrixDefaults.cols,
    ...diagramExplainMatrixDefaults.rows,
    ...diagramExplainMatrixDefaults.cells,
    diagramExplainVennDefaults.left,
    diagramExplainVennDefaults.right,
    diagramExplainVennDefaults.overlap,
  ];
  for (const value of copy) {
    assert.equal(digit.test(value), false);
  }
  assert.equal(cardTemplateIdSchema.safeParse("diagram-explain").success, false);
});

test("the diagram stays flat and reuses the two clocks", () => {
  const source = readFileSync(
    path.join(root, "src/templates/diagram-explain/DiagramExplain.tsx"),
    "utf8",
  );
  const motion = readFileSync(
    path.join(root, "src/templates/diagram-explain/diagram.ts"),
    "utf8",
  );
  assert.equal(source.includes("motion={false}"), true);
  assert.equal(source.includes("useCurrentFrame"), true);
  assert.equal(source.includes("useFrame"), false);
  assert.equal(source.includes("tokens.color.hold"), false);
  assert.equal(source.includes("opacity"), false);
  assert.equal(source.includes("translateY"), false);
  assert.equal(source.includes("borderRadius"), false);
  assert.equal(source.includes("@react-three"), false);
  assert.equal(source.includes("space-onelongtake"), false);
  assert.equal(source.includes("CountUp"), false);
  assert.equal(source.includes("PlanarCamera"), false);
  assert.equal(source.includes("IconStagger"), false);
  assert.equal(motion.includes("from \"../../motion/stagger.ts\""), true);
  assert.equal(motion.includes("from \"../../motion/mask.ts\""), true);
  assert.equal(motion.includes("interpolate"), false);
  assert.equal(motion.includes("useFrame"), false);
  assert.equal(motion.includes("#"), false);
  for (const value of Object.values(tokens.color)) {
    assert.equal(source.includes(value), false);
    assert.equal(motion.includes(value), false);
  }
});

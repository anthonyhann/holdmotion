import assert from "node:assert/strict";
import {test} from "node:test";
import {MASK_REVEAL_FRAMES} from "../content/timing.ts";
import {
  MASK_PANEL,
  MASK_WIPE,
  maskCovers,
  revealedWidth,
  shapeCoverRadius,
  shapeCovers,
  shapeRadius,
  transitionEdge,
  wipeOpen,
  wipeProgress,
  wipeSettledFrame,
} from "./mask.ts";

const width = MASK_PANEL.width;
const height = MASK_PANEL.height;

test("the wipe settles, then the hold is long enough to read", () => {
  assert.equal(wipeSettledFrame(0), MASK_WIPE.openFrames);
  assert.equal(wipeSettledFrame(0), 48);
  assert.equal(wipeOpen(47, 0), false);
  assert.equal(wipeOpen(48, 0), true);
  assert.equal(wipeOpen(150, 0), true);
  assert.ok(MASK_REVEAL_FRAMES - wipeSettledFrame(0) >= 45);
  assert.equal(wipeProgress(0, 0), 0);
  assert.equal(wipeProgress(48, 0), 1);
  assert.equal(wipeProgress(150, 0), 1);
  const mid = wipeProgress(24, 0);
  assert.ok(mid > 24 / MASK_WIPE.openFrames);
  assert.ok(mid < 1);
});

test("mask-reveal and mask-transition are the same edge", () => {
  assert.equal(revealedWidth(0, width, 0), 0);
  assert.equal(transitionEdge(0, width, 0), 0);
  assert.equal(revealedWidth(48, width, 0), width);
  assert.equal(transitionEdge(48, width, 0), width);
  assert.equal(revealedWidth(150, width, 0), width);
  assert.equal(transitionEdge(150, width, 0), revealedWidth(150, width, 0));
  const mid = revealedWidth(24, width, 0);
  assert.equal(transitionEdge(24, width, 0), mid);
  assert.ok(mid > 0);
  assert.ok(mid < width);
  assert.equal(mid, Math.round(wipeProgress(24, 0) * width));
});

test("shape-transition opens from the center and then covers the corners", () => {
  const cover = shapeCoverRadius(width, height);
  assert.equal(shapeRadius(0, width, height, 0), 0);
  assert.equal(shapeRadius(48, width, height, 0), cover);
  assert.equal(shapeRadius(150, width, height, 0), cover);
  const mid = shapeRadius(24, width, height, 0);
  assert.ok(mid > 0);
  assert.ok(mid < cover);
  assert.ok(Math.abs(mid - wipeProgress(24, 0) * cover) < 1e-9);
});

test("the rectangle and the circle do not uncover the same point", () => {
  const left = 0;
  const middleY = height / 2;
  assert.equal(maskCovers(left, middleY, 0, width, height, 0), false);
  assert.equal(shapeCovers(left, middleY, 0, width, height, 0), false);
  assert.equal(maskCovers(left, middleY, 24, width, height, 0), true);
  assert.equal(shapeCovers(left, middleY, 24, width, height, 0), false);
  assert.equal(maskCovers(width - 1, height - 1, 48, width, height, 0), true);
  assert.equal(shapeCovers(width - 1, height - 1, 48, width, height, 0), true);
  assert.equal(maskCovers(width / 2, middleY, 24, width, height, 0), true);
  assert.equal(shapeCovers(width / 2, middleY, 24, width, height, 0), true);
});

test("a later start waits, and bad numbers throw", () => {
  assert.equal(revealedWidth(9, width, 10), 0);
  assert.ok(revealedWidth(10, width, 10) === 0);
  assert.equal(wipeSettledFrame(10), 58);
  assert.equal(revealedWidth(58, width, 10), width);
  assert.throws(() => wipeSettledFrame(-1), /startFrame/);
  assert.throws(() => wipeProgress(1.5, 0), /frame/);
  assert.throws(() => revealedWidth(0, 0, 0), /span/);
  assert.throws(() => shapeCoverRadius(width, 0), /span/);
});

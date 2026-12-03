import {beatMark, beatVisible} from "../../motion/stagger.ts";

/**
 * Geometry for the generic UI layer.
 * Widths are whole pixels and stay inside the 760 column.
 * The clock is the existing stagger beat. This file does not start a second one.
 */
export const UI_MARK = 88;
export const CELL_OUTER = 244;
export const CELL_INNER = 242;
export const CELL_GAP = 14;
export const CELL_H = 64;
export const SHEET_ROW = 104;
export const TICK = 12;

const assertCount = (count: number) => {
  if (!Number.isInteger(count) || count < 1 || count > 3) {
    throw new Error("walk count must be an integer from 1 to 3");
  }
};

const assertIndex = (index: number, count: number) => {
  assertCount(count);
  if (!Number.isInteger(index) || index < 0 || index >= count) {
    throw new Error("walk index out of range");
  }
};

export const cellLeft = (index: number) => {
  if (!Number.isInteger(index) || index < 0 || index > 2) {
    throw new Error("cell index out of range");
  }
  return index * (CELL_OUTER + CELL_GAP);
};

export const sheetSlot = (count: number) => {
  assertCount(count);
  return count * SHEET_ROW;
};

/** Overlay height. It finishes on the first beat and then stays put. */
export const sheetOpen = (frame: number, count: number) =>
  beatMark(frame, 0, sheetSlot(count));

/** The segment that owns the current beat. -1 before the first beat. */
export const selectedSegment = (frame: number, count: number) => {
  assertCount(count);
  let selected = -1;
  for (let index = 0; index < count; index += 1) {
    if (beatVisible(frame, index)) {
      selected = index;
    }
  }
  return selected;
};

export const segmentMark = (frame: number, index: number, count: number) => {
  assertIndex(index, count);
  if (selectedSegment(frame, count) !== index) {
    return 0;
  }
  return beatMark(frame, index, CELL_INNER);
};

/** Right edge of a cell, including its border. The step line locks to these edges. */
export const stepReach = (index: number, count: number) => {
  assertIndex(index, count);
  return cellLeft(index) + CELL_OUTER;
};

export const tickCenter = (index: number, count: number) => {
  assertIndex(index, count);
  return cellLeft(index) + CELL_OUTER / 2;
};

/** How far the step line has locked. Later beats extend it. They do not restart it. */
export const stepProgress = (frame: number, count: number) => {
  assertCount(count);
  let edge = 0;
  for (let index = 0; index < count; index += 1) {
    if (!beatVisible(frame, index)) {
      break;
    }
    const start = index === 0 ? 0 : stepReach(index - 1, count);
    const span = stepReach(index, count) - start;
    const head = start + beatMark(frame, index, span);
    if (head > edge) {
      edge = head;
    }
  }
  return edge;
};

export const stepLit = (frame: number, index: number, count: number) => {
  assertIndex(index, count);
  return stepProgress(frame, count) >= tickCenter(index, count);
};

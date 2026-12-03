import {Easing, interpolate} from "remotion";
import {enterAt, settledAt} from "./stagger.ts";

/**
 * One icon pop on the existing stagger beat.
 * pop-settle scales one mark from nothing to its slot, then holds.
 * The beat spacing is stagger-beat. The scale is not a second move,
 * and it is not a separate light-up. There is no logo wall.
 */
export const ICON_MOTION = "pop-settle" as const;

export const ICON_COUNT = 3;

/** Unitless scale. 0 is hidden inside the reserved slot. 1 is home. */
export const ICON_POP = {
  from: 0,
  to: 1,
} as const;

const clampEase = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.out(Easing.cubic),
} as const;

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

/** Enter frame for this mark. The clock is stagger-beat, shifted by startFrame. */
export const iconEnterAt = (index: number, startFrame: number = 0) => {
  assertStart(startFrame);
  if (!Number.isInteger(index) || index < 0 || index >= ICON_COUNT) {
    throw new Error("icon index must be 0, 1, or 2");
  }
  return enterAt(index) + startFrame;
};

/** The frame when this mark is exactly home, and every later frame stays there. */
export const iconSettledAt = (index: number, startFrame: number = 0) => {
  assertStart(startFrame);
  return settledAt(index) + startFrame;
};

/** The frame when the last of the three marks is home. */
export const iconGroupSettledAt = (startFrame: number = 0) =>
  iconSettledAt(ICON_COUNT - 1, startFrame);

/**
 * Scale of one mark at this frame.
 * At and before the enter frame this is exactly 0.
 * At and after the settle frame this is exactly 1.
 */
export const iconScale = (
  frame: number,
  index: number,
  startFrame: number = 0,
) => {
  assertFrame(frame);
  const enter = iconEnterAt(index, startFrame);
  const settled = iconSettledAt(index, startFrame);
  if (frame <= enter) {
    return ICON_POP.from;
  }
  if (frame >= settled) {
    return ICON_POP.to;
  }
  return interpolate(
    frame,
    [enter, settled],
    [ICON_POP.from, ICON_POP.to],
    clampEase,
  );
};

/** Copy around the marks may not smuggle a digit or a percent. */
export const assertIconCopy = (value: string, name: string) => {
  if (value.length === 0) {
    throw new Error(`${name} must not be empty`);
  }
  if (/[0-9０-９%％]/.test(value)) {
    throw new Error(`${name} must not carry a digit`);
  }
};

/** Exactly three short labels. A fourth mark, or a logo field, is not this component. */
export const assertIconItems = (items: readonly {label: string}[]) => {
  if (items.length !== ICON_COUNT) {
    throw new Error("IconStagger keeps exactly three marks");
  }
  items.forEach((item, index) => {
    assertIconCopy(item.label, `items.${index}.label`);
    if (item.label.length > 4) {
      throw new Error(`items.${index}.label must stay within four characters`);
    }
  });
};

/**
 * 夜门 v1 starting palette.
 * A working set for week 1, not a calibration against any model.
 * Ground is a green-black field. The only bold color is 锁黄.
 * The warm paper ground and terracotta accent are intentionally absent.
 */
export const tokens = {
  color: {
    field: "#141716",
    glint: "#F3F6F4",
    mist: "#A3ADA6",
    quiet: "#86948C",
    hold: "#F2E14C",
    line: "#4A5C54",
  },
  safe: {
    x: 128,
    top: 96,
    bottom: 144,
  },
  fontFamily: '"Noto Sans SC Variable", "Noto Sans SC", sans-serif',
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export type TokenColor = keyof typeof tokens.color;

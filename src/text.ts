import type {CSSProperties} from "react";
import {tokens} from "./tokens";

export const text = (
  size: number,
  weight: number,
  color: string,
  lineHeight = 1.2,
): CSSProperties => ({
  fontFamily: tokens.fontFamily,
  fontSize: size,
  fontWeight: weight,
  color,
  lineHeight,
  margin: 0,
  fontSynthesis: "none",
  fontVariantNumeric: "tabular-nums",
});

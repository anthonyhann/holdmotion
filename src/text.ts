import type {CSSProperties} from "react";
import {tokens} from "./tokens";

export const text = (
  size: number,
  weight: number,
  color: string,
  lineHeight = 1.2,
  trackingEm = 0,
): CSSProperties => ({
  fontFamily: tokens.fontFamily,
  fontSize: size,
  fontWeight: weight,
  color,
  lineHeight,
  margin: 0,
  letterSpacing: trackingEm ? `${trackingEm}em` : undefined,
  fontSynthesis: "none",
  fontVariantNumeric: "tabular-nums",
});

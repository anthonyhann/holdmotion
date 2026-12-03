import type {CSSProperties} from "react";
import {useCurrentFrame} from "remotion";
import {ICON_COUNT, assertIconItems, iconScale} from "../motion/icons";
import {text} from "../text";
import {tokens} from "../tokens";

export type IconMark = {
  label: string;
};

export type IconStaggerProps = {
  items: readonly IconMark[];
  startFrame?: number;
};

const SLOT = 120;
const GLYPH = 72;
const STROKE = tokens.hairline * 2;

const bar = (
  left: number,
  top: number,
  width: number,
  height: number,
): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width,
  height,
  backgroundColor: tokens.color.glint,
});

/** Four corners. The middle stays empty. This is not a frame around a logo. */
const OpenMark = () => {
  return (
    <div style={{position: "relative", width: GLYPH, height: GLYPH}}>
      <div style={bar(16, 16, 14, STROKE)} />
      <div style={bar(16, 16, STROKE, 14)} />
      <div style={bar(42, 16, 14, STROKE)} />
      <div style={bar(54, 16, STROKE, 14)} />
      <div style={bar(16, 54, 14, STROKE)} />
      <div style={bar(16, 42, STROKE, 14)} />
      <div style={bar(42, 54, 14, STROKE)} />
      <div style={bar(54, 42, STROKE, 14)} />
    </div>
  );
};

/** Three strokes. The middle one is longer, so this is a beat, not a menu. */
const BeatMark = () => {
  return (
    <div style={{position: "relative", width: GLYPH, height: GLYPH}}>
      <div style={bar(26, 19, 20, STROKE)} />
      <div style={bar(14, 35, 44, STROKE)} />
      <div style={bar(26, 51, 20, STROKE)} />
    </div>
  );
};

/** A stem that has landed on a baseline, with a short cap. */
const RestMark = () => {
  return (
    <div style={{position: "relative", width: GLYPH, height: GLYPH}}>
      <div style={bar(26, 22, 20, STROKE)} />
      <div style={bar(35, 22, STROKE, 28)} />
      <div style={bar(14, 50, 44, STROKE)} />
    </div>
  );
};

const marks = [OpenMark, BeatMark, RestMark] as const;

/**
 * Three generic marks that pop on the stagger beat.
 * pop-settle only. Slots are reserved from the first frame.
 * The glyph and its word share one scale. No fade, no slide, no second light-up.
 * Lock yellow stays on the caller's title. These marks are not logos.
 */
export const IconStagger = ({items, startFrame = 0}: IconStaggerProps) => {
  const frame = useCurrentFrame();
  assertIconItems(items);
  return (
    <div
      style={{
        marginTop: 64,
        width: tokens.measure,
        display: "grid",
        gridTemplateColumns: `repeat(${ICON_COUNT}, ${SLOT}px)`,
        justifyContent: "space-between",
      }}
    >
      {items.map((item, index) => {
        const scale = iconScale(frame, index, startFrame);
        const shown = scale > 0;
        const Mark = marks[index];
        const pop = shown ? `scale(${scale})` : undefined;
        return (
          <div key={`${index}-${item.label}`} style={{width: SLOT}}>
            <div
              style={{
                width: SLOT,
                height: SLOT,
                boxSizing: "border-box",
                border: `${tokens.hairline}px solid ${tokens.color.line}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: GLYPH,
                  height: GLYPH,
                  transform: pop,
                  transformOrigin: "center",
                }}
              >
                {shown && Mark ? <Mark /> : null}
              </div>
            </div>
            <div
              style={{
                marginTop: 20,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  ...text(
                    tokens.type.gloss,
                    tokens.type.glossWeight,
                    tokens.color.glint,
                    1,
                  ),
                  transform: pop,
                  transformOrigin: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {shown ? item.label : ""}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

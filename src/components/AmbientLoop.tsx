import type {ReactNode} from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {
  AMBIENT_CLOCK,
  AMBIENT_FIELD,
  ambientMarks,
} from "../motion/ambient";
import {tokens} from "../tokens";

export type AmbientLoopProps = {
  period?: number;
  children?: ReactNode;
};

/**
 * A faint looping field behind whatever is passed as children.
 * phase-drift only. Children are not moved, faded, or scaled.
 * The marks use the line color. Lock yellow stays on the caller's title.
 */
export const AmbientLoop = ({
  period = AMBIENT_CLOCK.periodFrames,
  children,
}: AmbientLoopProps) => {
  const frame = useCurrentFrame();
  const marks = ambientMarks(
    frame,
    tokens.width,
    tokens.height - tokens.safe.bottom,
    period,
  );
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.field,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: AMBIENT_FIELD.opacity,
        }}
      >
        {marks.map((mark, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              left: mark.x,
              top: mark.y,
              width: AMBIENT_FIELD.dash,
              height: tokens.hairline,
              backgroundColor: tokens.color.line,
            }}
          />
        ))}
      </div>
      {children}
    </AbsoluteFill>
  );
};

import type {ReactNode} from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {PLANAR_CLOCK, planarAt} from "../motion/planar";
import {tokens} from "../tokens";

export type PlanarCameraProps = {
  children?: ReactNode;
  startFrame?: number;
};

/**
 * A 2D pan, tilt, and slight push on one frame.
 * planar-settle only. Scale is anchored at the safe-area origin,
 * so the column's first pixel moves only with pan and tilt.
 * No 3D camera and no fiber frame loop. Lock yellow stays on the caller's title.
 */
export const PlanarCamera = ({
  children,
  startFrame = PLANAR_CLOCK.startFrame,
}: PlanarCameraProps) => {
  const frame = useCurrentFrame();
  const pose = planarAt(frame, startFrame);
  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <AbsoluteFill
        style={{
          transformOrigin: `${tokens.safe.x}px ${tokens.safe.top}px`,
          transform: `translate(${pose.pan}px, ${pose.tilt}px) scale(${pose.push})`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

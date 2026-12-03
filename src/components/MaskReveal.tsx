import type {ReactNode} from "react";
import {useCurrentFrame} from "remotion";
import {
  revealedWidth,
  shapeRadius,
  wipeOpen,
  type MaskWipe,
} from "../motion/mask";

export type MaskRevealProps = {
  wipe: MaskWipe;
  width: number;
  height: number;
  startFrame?: number;
  children: ReactNode;
};

/**
 * Uncover a block or a line that is already in place.
 * mask opens a rectangle from the left: mask-reveal is the visible width,
 * mask-transition is that same edge. shape opens one circle: shape-transition.
 * The children do not slide, fade, or scale.
 */
export const MaskReveal = ({
  wipe,
  width,
  height,
  startFrame = 0,
  children,
}: MaskRevealProps) => {
  const frame = useCurrentFrame();
  const open = wipeOpen(frame, startFrame);
  const edge = revealedWidth(frame, width, startFrame);
  const radius = shapeRadius(frame, width, height, startFrame);
  const clipPath = open
    ? undefined
    : wipe === "mask"
      ? `inset(0px ${Math.max(0, width - edge)}px 0px 0px)`
      : `circle(${radius}px at 50% 50%)`;
  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
        clipPath,
      }}
    >
      {children}
    </div>
  );
};

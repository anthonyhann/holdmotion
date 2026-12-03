import type {ReactNode} from "react";
import {useCurrentFrame} from "remotion";
import {
  presetOffset,
  presetTrail,
  type MotionPresetName,
} from "../motion/presets";

export type MotionPresetsProps = {
  preset: MotionPresetName;
  from: number;
  to: number;
  startFrame?: number;
  /**
   * lead is the primary channel.
   * trail is the delayed channel, and only follow moves it separately.
   */
  channel?: "lead" | "trail";
  children: ReactNode;
};

/**
 * Place one child on a shared timing preset.
 * The sampled value is a horizontal offset. Other channels import
 * presetOffset or presetTrail and apply the number themselves.
 * anticipate is wind-back. follow is trail-settle. overshoot is past-return.
 */
export const MotionPresets = ({
  preset,
  from,
  to,
  startFrame = 0,
  channel = "lead",
  children,
}: MotionPresetsProps) => {
  const frame = useCurrentFrame();
  const x =
    channel === "trail"
      ? presetTrail(preset, frame, from, to, startFrame)
      : presetOffset(preset, frame, from, to, startFrame);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translateX(${x}px)`,
      }}
    >
      {children}
    </div>
  );
};

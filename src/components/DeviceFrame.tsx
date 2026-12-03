import type {ReactNode} from "react";
import {useHoldFont} from "../fonts";
import {DEVICE_BEZEL, DEVICE_RADIUS, SCREEN_PAD} from "../motion/device";
import {tokens} from "../tokens";

export type DeviceFrameProps = {
  children: ReactNode;
};

/**
 * One flat device outline.
 * The band is the line color, the screen is the night field, and the corners stay square.
 * The band is on screen from the first frame and does not move.
 * No radius, no hole, no stand, and no gloss.
 */
export const DeviceFrame = ({children}: DeviceFrameProps) => {
  useHoldFont();
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: tokens.color.line,
        borderRadius: DEVICE_RADIUS,
        fontFamily: tokens.fontFamily,
        fontSynthesis: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: DEVICE_BEZEL,
          right: DEVICE_BEZEL,
          top: DEVICE_BEZEL,
          bottom: DEVICE_BEZEL,
          backgroundColor: tokens.color.field,
          overflow: "hidden",
          borderRadius: DEVICE_RADIUS,
        }}
      >
        <div
          style={{
            height: "100%",
            boxSizing: "border-box",
            padding: SCREEN_PAD,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

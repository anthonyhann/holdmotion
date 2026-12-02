import type {ReactNode} from "react";
import {AbsoluteFill} from "remotion";
import {useHoldFont} from "../fonts";
import {text} from "../text";
import {tokens} from "../tokens";

export type SafeFrameProps = {
  children: ReactNode;
  showGuides?: boolean;
};

const guideOutset = 12;

const SafeGuides = () => {
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x - guideOutset,
          right: tokens.safe.x - guideOutset,
          top: tokens.safe.top - guideOutset,
          bottom: tokens.safe.bottom - guideOutset,
          border: `1px solid ${tokens.color.line}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x,
          top: 0,
          height: tokens.safe.top,
          display: "flex",
          alignItems: "center",
          ...text(18, 450, tokens.color.quiet),
        }}
      >
        安全区
      </div>
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x,
          right: tokens.safe.x,
          bottom: 0,
          height: tokens.safe.bottom,
          display: "flex",
          alignItems: "center",
          ...text(18, 450, tokens.color.quiet),
        }}
      >
        字幕带
      </div>
    </AbsoluteFill>
  );
};

export const SafeFrame = ({children, showGuides = false}: SafeFrameProps) => {
  useHoldFont();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.field,
        fontFamily: tokens.fontFamily,
        fontSynthesis: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x,
          right: tokens.safe.x,
          top: tokens.safe.top,
          bottom: tokens.safe.bottom,
        }}
      >
        {children}
      </div>
      {showGuides ? <SafeGuides /> : null}
    </AbsoluteFill>
  );
};

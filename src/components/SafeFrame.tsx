import type {ReactNode} from "react";
import {AbsoluteFill} from "remotion";
import {useHoldFont} from "../fonts";
import {text} from "../text";
import {tokens} from "../tokens";

export type SafeFrameProps = {
  children: ReactNode;
  showGuides?: boolean;
};

const SafeGuides = () => {
  const columnX = tokens.safe.x + tokens.measure;
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x,
          right: tokens.safe.x,
          top: tokens.safe.top,
          bottom: tokens.safe.bottom,
          border: `${tokens.hairline}px solid ${tokens.color.line}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: columnX,
          top: tokens.safe.top - 18,
          width: tokens.hairline,
          height: 18,
          backgroundColor: tokens.color.line,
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
          ...text(tokens.type.eyebrow, 450, tokens.color.quiet),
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
          borderTop: `${tokens.hairline}px solid ${tokens.color.line}`,
          ...text(tokens.type.eyebrow, 450, tokens.color.quiet),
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

import type {ChapterBumperProps} from "../content/schemas";
import {useLockShift} from "../motion/lockShift";
import {text} from "../text";
import {tokens} from "../tokens";

export const ChapterBumper = ({label, index, title}: ChapterBumperProps) => {
  const {x} = useLockShift();
  return (
    <div>
      <p style={text(22, 450, tokens.color.mist)}>{label}</p>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 28,
          marginTop: 20,
        }}
      >
        <div
          style={{
            ...text(180, 520, tokens.color.hold, 1),
            transform: `translateX(${x}px)`,
          }}
        >
          {index}
        </div>
        <div style={text(76, 520, tokens.color.glint, 1)}>{title}</div>
      </div>
      <div
        style={{
          width: 440,
          height: 1,
          backgroundColor: tokens.color.line,
          marginTop: 28,
        }}
      />
    </div>
  );
};

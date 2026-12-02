import {SafeFrame} from "../components/SafeFrame";
import {text} from "../text";
import {tokens} from "../tokens";

/** Static proof of the safe rect. Motion belongs to TypeLockup, not this frame. */
export const SafeFramePreview = () => {
  return (
    <SafeFrame showGuides>
      <div>
        <p style={text(22, 450, tokens.color.mist)}>安全框</p>
        <p style={{...text(96, 560, tokens.color.glint, 1.05), marginTop: 28}}>
          先<span style={{color: tokens.color.hold}}>留白</span>
        </p>
        <div
          style={{
            width: 72,
            height: 1,
            backgroundColor: tokens.color.line,
            marginTop: 28,
          }}
        />
        <p
          style={{
            ...text(30, 420, tokens.color.mist, 1.45),
            marginTop: 22,
            maxWidth: 820,
          }}
        >
          主信息停在安全区里，底带留给字幕。
        </p>
      </div>
    </SafeFrame>
  );
};

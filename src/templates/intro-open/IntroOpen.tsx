import {Sequence} from "remotion";
import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {IntroOpenProps} from "../../content/schemas";
import {INTRO_OPEN_FRAMES} from "../../content/timing";
import {BLACK_OPEN} from "../../motion/blackOpen";
import {tokens} from "../../tokens";

const GATE = 64;
const STROKE = tokens.hairline * 2;

/**
 * A static gate drawn with the existing hairline.
 * It does not move, it has no letters, and it is not a logo.
 */
const OpenGate = () => {
  return (
    <div
      style={{
        position: "relative",
        width: GATE,
        height: GATE,
        marginBottom: 40,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: STROKE,
          backgroundColor: tokens.color.line,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: STROKE,
          backgroundColor: tokens.color.line,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: STROKE,
          backgroundColor: tokens.color.line,
        }}
      />
    </div>
  );
};

/**
 * black-open-then-title.
 * The field holds, then TypeLockup locks the title.
 * No chapter index, and no cut into a lesson.
 */
export const IntroOpen = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  open,
}: IntroOpenProps) => {
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        {open === "ident" ? <OpenGate /> : null}
        <Sequence
          from={BLACK_OPEN.titleAt}
          durationInFrames={INTRO_OPEN_FRAMES - BLACK_OPEN.titleAt}
          layout="none"
        >
          <TypeLockup
            eyebrow={eyebrow}
            title={title}
            emphasis={emphasis}
            gloss={gloss}
          />
        </Sequence>
        <div
          style={{
            marginTop: "auto",
            height: tokens.hairline,
            backgroundColor: tokens.color.line,
          }}
        />
      </div>
    </SafeFrame>
  );
};

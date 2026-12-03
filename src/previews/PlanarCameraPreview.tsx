import {AbsoluteFill} from "remotion";
import {PlanarCamera} from "../components/PlanarCamera";
import {TypeLockup} from "../components/TypeLockup";
import type {PlanarCameraContent} from "../content/schemas";
import {useHoldFont} from "../fonts";
import {tokens} from "../tokens";

/**
 * Proof composition for one planar camera.
 * The title does not lock-shift. The plane is the only motion.
 * This is not a scene template, and it is not a 3D shot.
 */
export const PlanarCameraPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
}: PlanarCameraContent) => {
  useHoldFont();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.field,
        fontFamily: tokens.fontFamily,
        fontSynthesis: "none",
      }}
    >
      <PlanarCamera>
        <div
          style={{
            position: "absolute",
            left: tokens.safe.x,
            top: tokens.safe.top,
            width: tokens.measure,
          }}
        >
          <TypeLockup
            eyebrow={eyebrow}
            title={title}
            emphasis={emphasis}
            gloss={gloss}
            motion={false}
          />
          <div
            style={{
              marginTop: 48,
              height: 240,
              border: `${tokens.hairline}px solid ${tokens.color.line}`,
            }}
          />
        </div>
      </PlanarCamera>
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x,
          right: tokens.safe.x,
          bottom: tokens.safe.bottom,
          height: tokens.hairline,
          backgroundColor: tokens.color.line,
        }}
      />
    </AbsoluteFill>
  );
};

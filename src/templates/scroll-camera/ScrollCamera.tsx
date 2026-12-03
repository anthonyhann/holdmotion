import {AbsoluteFill, useCurrentFrame} from "remotion";
import {TypeLockup} from "../../components/TypeLockup";
import type {ScrollCameraProps} from "../../content/schemas";
import {useHoldFont} from "../../fonts";
import {text} from "../../text";
import {tokens} from "../../tokens";
import {REEL, cameraOffset, reelWidth} from "./camera.ts";

const line = tokens.color.line;
const hair = tokens.hairline;
/** Shared baseline. Sits below the first station's title block on every station. */
const SENTENCE_TOP = 420;
const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

const mark = (left: number) => ({
  position: "absolute" as const,
  left,
  top: tokens.safe.top,
  bottom: tokens.safe.bottom,
  width: hair,
  backgroundColor: line,
});

/**
 * The camera walks one way along a long scroll, then holds on the last station.
 * Stations are places on the scroll. The first station carries the title.
 * Later stations keep the criterion and one sentence. Nothing fades, types on,
 * or pushes. There is no inner window and no device frame.
 */
export const ScrollCamera = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  stations,
}: ScrollCameraProps) => {
  const frame = useCurrentFrame();
  const offset = cameraOffset(frame);
  useHoldFont();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.field,
        fontFamily: tokens.fontFamily,
        fontSynthesis: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: reelWidth(),
          height: tokens.height,
          transform: `translateX(${-offset}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: REEL.view,
            height: tokens.height,
          }}
        >
          <div style={mark(tokens.safe.x)} />
        </div>
        {stations.map((station, stationIndex) => (
          <div
            key={`${stationIndex}-${station}`}
            style={{
              position: "absolute",
              left: (stationIndex + 1) * REEL.view,
              top: 0,
              width: REEL.view,
              height: tokens.height,
            }}
          >
            <div style={mark(0)} />
            {stationIndex === 0 ? (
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
                  index={index}
                  title={title}
                  emphasis={emphasis}
                  gloss={gloss}
                  motion={false}
                />
              </div>
            ) : (
              <div
                style={{
                  position: "absolute",
                  left: tokens.safe.x,
                  top: tokens.safe.top,
                  width: tokens.measure,
                }}
              >
                <p
                  style={text(
                    tokens.type.eyebrow,
                    tokens.type.eyebrowWeight,
                    tokens.color.mist,
                    1.2,
                    tokens.type.eyebrowTracking,
                  )}
                >
                  {eyebrow}
                </p>
                <p
                  style={{
                    ...text(
                      tokens.type.gloss,
                      tokens.type.glossWeight,
                      tokens.color.mist,
                      1.4,
                    ),
                    marginTop: 28,
                    maxWidth: tokens.measure,
                  }}
                >
                  {gloss}
                </p>
              </div>
            )}
            <div
              style={{
                position: "absolute",
                left: tokens.safe.x,
                top: SENTENCE_TOP,
                width: tokens.measure,
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <span
                style={{
                  ...text(
                    tokens.type.index,
                    tokens.type.indexWeight,
                    tokens.color.quiet,
                  ),
                  width: 48,
                  flexShrink: 0,
                }}
              >
                {indexLabel(stationIndex)}
              </span>
              <span
                style={{
                  ...text(
                    tokens.type.list,
                    tokens.type.listWeight,
                    tokens.color.glint,
                    1.2,
                  ),
                  whiteSpace: "nowrap",
                }}
              >
                {station}
              </span>
            </div>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            width: reelWidth(),
            bottom: tokens.safe.bottom,
            height: hair,
            backgroundColor: line,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

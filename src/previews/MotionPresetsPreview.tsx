import {MotionPresets} from "../components/MotionPresets";
import {SafeFrame} from "../components/SafeFrame";
import type {MotionPresetsContent} from "../content/schemas";
import {PRESET_TRACK} from "../motion/presets";
import {splitEmphasis} from "../motion/emphasis";
import {text} from "../text";
import {tokens} from "../tokens";

const from = PRESET_TRACK.from;
const rest = from + PRESET_TRACK.span;
const bar = PRESET_TRACK.bar;

/**
 * Proof composition for the shared timing presets.
 * One preset moves a mark along a ruled track. It is not a scene template.
 * The sentence stays still. Lock yellow is only on one word.
 */
export const MotionPresetsPreview = ({
  eyebrow,
  line,
  emphasis,
  preset,
}: MotionPresetsContent) => {
  const parts = splitEmphasis(line, emphasis);
  return (
    <SafeFrame>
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
          ...text(tokens.type.hero, tokens.type.heroWeight, tokens.color.glint, 1.02),
          marginTop: 22,
        }}
      >
        {parts.map((part, partIndex) => (
          <span
            key={`${part.hold}-${partIndex}`}
            style={part.hold ? {color: tokens.color.hold} : undefined}
          >
            {part.text}
          </span>
        ))}
      </p>
      <div
        style={{
          position: "relative",
          width: PRESET_TRACK.width,
          height: 200,
          marginTop: 36,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 72,
            width: PRESET_TRACK.width,
            height: tokens.hairline,
            backgroundColor: tokens.color.line,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: from,
            top: 40,
            width: tokens.hairline,
            height: 64,
            backgroundColor: tokens.color.line,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: rest,
            top: 24,
            width: tokens.hairline,
            height: 96,
            backgroundColor: tokens.color.line,
          }}
        />
        <MotionPresets preset={preset} from={from} to={rest} startFrame={0}>
          <div
            style={{
              width: bar,
              height: 72,
              marginLeft: -bar / 2,
              marginTop: 36,
              backgroundColor: tokens.color.glint,
            }}
          />
        </MotionPresets>
        {preset === "follow" ? (
          <MotionPresets
            preset={preset}
            from={from}
            to={rest}
            startFrame={0}
            channel="trail"
          >
            <div
              style={{
                width: bar,
                height: 28,
                marginLeft: -bar / 2,
                marginTop: 124,
                backgroundColor: tokens.color.glint,
              }}
            />
          </MotionPresets>
        ) : null}
      </div>
    </SafeFrame>
  );
};

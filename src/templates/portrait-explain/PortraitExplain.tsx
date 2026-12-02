import {AbsoluteFill, Sequence} from "remotion";
import {ChapterBumper} from "../../components/ChapterBumper";
import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {PortraitExplainProps} from "../../content/schemas";
import {BUMPER_FRAMES, LESSON_FRAMES} from "../../content/timing";
import {text} from "../../text";
import {tokens} from "../../tokens";

const LessonBody = ({lesson}: {lesson: PortraitExplainProps["lesson"]}) => {
  return (
    <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
      <TypeLockup
        eyebrow={lesson.eyebrow}
        index={lesson.index}
        title={lesson.title}
        emphasis={lesson.emphasis}
        gloss={lesson.gloss}
      />
      <div style={{marginTop: 72, maxWidth: tokens.measure}}>
        {lesson.points.map((point) => (
          <div
            key={point}
            style={{
              borderTop: `${tokens.hairline}px solid ${tokens.color.line}`,
              minHeight: 88,
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={text(
                tokens.type.list,
                tokens.type.listWeight,
                tokens.color.glint,
                1.3,
              )}
            >
              {point}
            </span>
          </div>
        ))}
        <div
          style={{
            borderTop: `${tokens.hairline}px solid ${tokens.color.line}`,
          }}
        />
      </div>
      <div
        style={{
          marginTop: "auto",
          height: tokens.hairline,
          backgroundColor: tokens.color.line,
        }}
      />
    </div>
  );
};

export const PortraitExplain = ({bumper, lesson}: PortraitExplainProps) => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={BUMPER_FRAMES} premountFor={0}>
        <SafeFrame>
          <ChapterBumper {...bumper} />
        </SafeFrame>
      </Sequence>
      <Sequence
        from={BUMPER_FRAMES}
        durationInFrames={LESSON_FRAMES}
        premountFor={0}
      >
        <SafeFrame>
          <LessonBody lesson={lesson} />
        </SafeFrame>
      </Sequence>
    </AbsoluteFill>
  );
};

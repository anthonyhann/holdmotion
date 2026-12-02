import {AbsoluteFill, Sequence} from "remotion";
import {ChapterBumper} from "../../components/ChapterBumper";
import {SafeFrame} from "../../components/SafeFrame";
import type {LandscapeLessonProps} from "../../content/schemas";
import {BUMPER_FRAMES, LESSON_FRAMES} from "../../content/timing";
import {splitEmphasis} from "../../motion/emphasis";
import {useLockShift} from "../../motion/lockShift";
import {text} from "../../text";
import {tokens} from "../../tokens";

const LessonBody = ({lesson}: {lesson: LandscapeLessonProps["lesson"]}) => {
  const {x} = useLockShift();
  const parts = splitEmphasis(lesson.title, lesson.emphasis);
  return (
    <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
      <div style={{display: "flex", alignItems: "baseline", gap: 16}}>
        <p style={text(22, 450, tokens.color.mist)}>{lesson.label}</p>
        <p style={text(22, 450, tokens.color.quiet)}>{lesson.index}</p>
      </div>
      <h1
        style={{
          ...text(104, 560, tokens.color.glint, 1.02),
          marginTop: 28,
          transform: `translateX(${x}px)`,
        }}
      >
        {parts.map((part, index) => (
          <span
            key={`${part.hold}-${index}`}
            style={part.hold ? {color: tokens.color.hold} : undefined}
          >
            {part.text}
          </span>
        ))}
      </h1>
      <p style={{...text(18, 450, tokens.color.quiet), marginTop: 40}}>
        {lesson.criterionLabel}
      </p>
      <p style={{...text(32, 450, tokens.color.mist, 1.35), marginTop: 10}}>
        {lesson.criterion}
      </p>
      <div style={{marginTop: 36}}>
        {lesson.points.map((point) => (
          <div
            key={point}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              borderTop: `1px solid ${tokens.color.line}`,
              minHeight: 84,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                backgroundColor: tokens.color.quiet,
                flex: "0 0 auto",
              }}
            />
            <span style={text(36, 460, tokens.color.glint, 1.2)}>{point}</span>
          </div>
        ))}
        <div style={{borderTop: `1px solid ${tokens.color.line}`}} />
      </div>
      <div
        style={{
          marginTop: "auto",
          height: 1,
          backgroundColor: tokens.color.line,
        }}
      />
    </div>
  );
};

export const LandscapeLesson = ({bumper, lesson}: LandscapeLessonProps) => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={BUMPER_FRAMES}>
        <SafeFrame>
          <ChapterBumper {...bumper} />
        </SafeFrame>
      </Sequence>
      <Sequence from={BUMPER_FRAMES} durationInFrames={LESSON_FRAMES}>
        <SafeFrame>
          <LessonBody lesson={lesson} />
        </SafeFrame>
      </Sequence>
    </AbsoluteFill>
  );
};

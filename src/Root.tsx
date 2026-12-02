import {Composition} from "remotion";
import {ChapterBumper} from "./components/ChapterBumper";
import {SafeFrame} from "./components/SafeFrame";
import {
  chapterBumperDefaults,
  landscapeLessonDefaults,
  titleLockDefaults,
  typeLockupDefaults,
} from "./content/defaults";
import {
  chapterBumperSchema,
  landscapeLessonSchema,
  titleLockSchema,
  type ChapterBumperProps,
} from "./content/schemas";
import {
  CHAPTER_BUMPER_FRAMES,
  FPS,
  HEIGHT,
  LANDSCAPE_LESSON_FRAMES,
  SAFE_FRAME_FRAMES,
  TITLE_LOCK_FRAMES,
  TYPE_LOCKUP_FRAMES,
  WIDTH,
} from "./content/timing";
import {SafeFramePreview} from "./previews/SafeFramePreview";
import {LandscapeLesson} from "./templates/landscape-lesson/LandscapeLesson";
import {TitleLock} from "./templates/title-lock/TitleLock";

const frame = {
  fps: FPS,
  width: WIDTH,
  height: HEIGHT,
};

const ChapterBumperFrame = (props: ChapterBumperProps) => {
  return (
    <SafeFrame>
      <ChapterBumper {...props} />
    </SafeFrame>
  );
};

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="SafeFrame"
        component={SafeFramePreview}
        durationInFrames={SAFE_FRAME_FRAMES}
        {...frame}
      />
      <Composition
        id="TypeLockup"
        component={TitleLock}
        schema={titleLockSchema}
        defaultProps={typeLockupDefaults}
        durationInFrames={TYPE_LOCKUP_FRAMES}
        {...frame}
      />
      <Composition
        id="ChapterBumper"
        component={ChapterBumperFrame}
        schema={chapterBumperSchema}
        defaultProps={chapterBumperDefaults}
        durationInFrames={CHAPTER_BUMPER_FRAMES}
        {...frame}
      />
      <Composition
        id="title-lock"
        component={TitleLock}
        schema={titleLockSchema}
        defaultProps={titleLockDefaults}
        durationInFrames={TITLE_LOCK_FRAMES}
        {...frame}
      />
      <Composition
        id="landscape-lesson"
        component={LandscapeLesson}
        schema={landscapeLessonSchema}
        defaultProps={landscapeLessonDefaults}
        durationInFrames={LANDSCAPE_LESSON_FRAMES}
        {...frame}
      />
    </>
  );
};

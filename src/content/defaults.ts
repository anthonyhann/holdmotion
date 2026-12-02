import type {
  ChapterBumperProps,
  LandscapeLessonProps,
  Timeline,
  TitleLockProps,
} from "./schemas";

export const typeLockupDefaults = {
  eyebrow: "TITLE LOCK",
  title: "一句锁死",
  emphasis: "锁死",
  gloss: "主标题只承担一件事",
} satisfies TitleLockProps;

export const titleLockDefaults = {
  eyebrow: "TITLE LOCK",
  index: "01",
  title: "一句锁死",
  emphasis: "锁死",
  gloss: "主标题只承担一件事",
} satisfies TitleLockProps;

export const chapterBumperDefaults = {
  eyebrow: "CHAPTER",
  index: "01",
  title: "先留白",
  emphasis: "留白",
  gloss: "底带留给以后的字幕",
} satisfies ChapterBumperProps;

export const landscapeLessonDefaults = {
  bumper: chapterBumperDefaults,
  lesson: {
    eyebrow: "LESSON",
    index: "01",
    title: "字不贴边",
    emphasis: "贴边",
    gloss: "只留会挡住字幕的三条",
    points: ["标题留在上安全区", "正文停在字幕带之上", "角标让开主标题"],
  },
} satisfies LandscapeLessonProps;

export const emptyTimeline = {
  version: 1,
  fps: 30,
  width: 1920,
  height: 1080,
  mode: "hard-cut",
  tracks: {
    voice: [],
    picture: [],
    cards: [],
    captions: [],
    music: [],
  },
} satisfies Timeline;

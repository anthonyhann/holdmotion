import type {
  ChapterBumperProps,
  LandscapeLessonProps,
  Timeline,
  TitleLockProps,
} from "./schemas";

export const typeLockupDefaults = {
  kicker: "持镜",
  title: "一句锁死",
  emphasis: "锁死",
  deck: "主标题只承担一件事，停够再交给下一幕。",
} satisfies TitleLockProps;

export const titleLockDefaults = {
  ...typeLockupDefaults,
  aside: "01",
} satisfies TitleLockProps;

export const chapterBumperDefaults = {
  label: "章节",
  index: "01",
  title: "安全区",
} satisfies ChapterBumperProps;

export const landscapeLessonDefaults = {
  bumper: chapterBumperDefaults,
  lesson: {
    label: "章节",
    index: "01",
    title: "字不贴边",
    emphasis: "贴边",
    criterionLabel: "挑选标准",
    criterion: "只留会挡住字幕的三条",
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

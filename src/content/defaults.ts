import type {
  CaptionLayerProps,
  ChapterBumperProps,
  DataCompareProps,
  HookQuestionProps,
  LandscapeLessonProps,
  MethodCardsProps,
  OralCut,
  PortraitExplainProps,
  IntroOpenProps,
  PromoSequenceProps,
  UiFeatureWalkProps,
  TypewriterLineContent,
  MaskRevealContent,
  MotionPresetsContent,
  AmbientLoopContent,
  CountUpContent,
  RingPercentContent,
  CalendarGridContent,
  FormulaStackContent,
  PlanarCameraContent,
  IconStaggerContent,
  PageScrollProps,
  ScrollCameraProps,
  DeviceFrameContent,
  DiagramExplainProps,
  SpaceOnelongtakeProps,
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

export const portraitExplainDefaults = {
  bumper: {
    eyebrow: "PORTRAIT",
    index: "02",
    title: "竖屏开场",
    emphasis: "竖屏",
    gloss: "先把一件事说完",
  },
  lesson: {
    eyebrow: "EXPLAIN",
    index: "02",
    title: "一幕一事",
    emphasis: "一事",
    gloss: "只留竖屏要守的三条",
    points: ["标题留在上安全区", "正文停在底带之外", "问句不另起一色"],
  },
} satisfies PortraitExplainProps;

export const methodCardsDefaults = {
  eyebrow: "METHOD",
  index: "02",
  title: "只留三法",
  emphasis: "三法",
  gloss: "只留能改时间的三条",
  points: ["先写设计计划", "再选已过门禁的模版", "停稳之后才硬切"],
} satisfies MethodCardsProps;

export const dataCompareDefaults = {
  eyebrow: "COMPARE",
  index: "02",
  title: "字号对照",
  emphasis: "对照",
  gloss: "只比本库三档字号",
  source: "出处：src/tokens.ts 的 type",
  rows: [
    {label: "眉题", value: 15},
    {label: "题解", value: 26},
    {label: "标题", value: 120},
  ],
} satisfies DataCompareProps;

export const hookQuestionDefaults = {
  eyebrow: "HOOK",
  index: "02",
  title: "先问哪句？",
  emphasis: "哪句",
  gloss: "问句只留一个缺口",
} satisfies HookQuestionProps;

export const captionLayerDefaults = {
  text: "这行落在下缘字幕带",
} satisfies CaptionLayerProps;

export const spaceOnelongtakeDefaults = {
  eyebrow: "LONG TAKE",
  index: "03",
  title: "一镜穿过",
  emphasis: "穿过",
  gloss: "只留这一镜要守的三条",
  points: ["相机中途不切", "几何事先固定", "停稳之后再读"],
  caption: "这一镜没有硬切",
} satisfies SpaceOnelongtakeProps;

export const promoSequenceDefaults = {
  eyebrow: "PROMO",
  index: "04",
  title: "依次出场",
  emphasis: "出场",
  gloss: "只留能按拍进入的三条",
  rhythm: "features",
  points: ["先占住这一拍", "下一拍才让功能入场", "三拍之后停下来读"],
} satisfies PromoSequenceProps;

export const introOpenDefaults = {
  eyebrow: "COLD OPEN",
  title: "黑场开题",
  emphasis: "开题",
  gloss: "先空一场再把标题锁上",
  open: "cold",
} satisfies IntroOpenProps;

export const introOpenIdentDefaults = {
  eyebrow: "IDENT",
  title: "名号落定",
  emphasis: "落定",
  gloss: "只留这一下的识别",
  open: "ident",
} satisfies IntroOpenProps;

export const uiFeatureWalkDefaults = {
  eyebrow: "OVERLAY",
  index: "05",
  title: "浮层打开",
  emphasis: "打开",
  gloss: "先留出这一层的空位",
  walk: "overlay",
  points: ["这一层先留出空位", "句子按拍锁进层里", "三句之后停下来读"],
} satisfies UiFeatureWalkProps;

export const uiFeatureWalkSegmentDefaults = {
  eyebrow: "SEGMENT",
  index: "05",
  title: "分段切换",
  emphasis: "切换",
  gloss: "只留这一次要换的三段",
  walk: "segment",
  points: ["先停在第一段上", "下一拍才换到下一段", "三段之后不再换"],
} satisfies UiFeatureWalkProps;

export const uiFeatureWalkStepsDefaults = {
  eyebrow: "STEPS",
  index: "05",
  title: "步骤指示",
  emphasis: "指示",
  gloss: "只留要依次点明的三步",
  walk: "steps",
  points: ["第一步先被点明", "下一步接上前一步", "三步之后停下来读"],
} satisfies UiFeatureWalkProps;

export const typewriterDefaults = {
  eyebrow: "TYPE ON",
  title: "逐字停住",
  emphasis: "停住",
  gloss: "写完一行再往下",
  reveal: "type",
} satisfies TypewriterLineContent;

export const typewriterScrambleDefaults = {
  eyebrow: "SCRAMBLE",
  title: "乱码落定",
  emphasis: "落定",
  gloss: "先乱再落到正字",
  reveal: "scramble",
} satisfies TypewriterLineContent;

export const maskRevealDefaults = {
  eyebrow: "MASK",
  line: "遮罩揭开",
  emphasis: "揭开",
  wipe: "mask",
} satisfies MaskRevealContent;

export const maskShapeDefaults = {
  eyebrow: "SHAPE",
  line: "图形擦过",
  emphasis: "擦过",
  wipe: "shape",
} satisfies MaskRevealContent;

export const motionPresetsDefaults = {
  eyebrow: "WIND",
  line: "先回再走",
  emphasis: "回",
  preset: "anticipate",
} satisfies MotionPresetsContent;

export const motionPresetsFollowDefaults = {
  eyebrow: "TRAIL",
  line: "随后停住",
  emphasis: "随后",
  preset: "follow",
} satisfies MotionPresetsContent;

export const motionPresetsOvershootDefaults = {
  eyebrow: "PAST",
  line: "越过回位",
  emphasis: "越过",
  preset: "overshoot",
} satisfies MotionPresetsContent;

const diagramGroups = {
  steps: ["先写句子", "再排位置", "停稳再读"],
  cols: ["上屏", "稿外"],
  rows: ["有出处", "无出处"],
  cells: ["写上来源", "先留稿里", "这一格空", "删掉数字"],
  left: "动效",
  right: "口播",
  overlap: "可再改",
} satisfies Pick<
  DiagramExplainProps,
  "steps" | "cols" | "rows" | "cells" | "left" | "right" | "overlap"
>;

export const diagramExplainDefaults = {
  eyebrow: "FLOW",
  index: "06",
  title: "先后三步",
  emphasis: "先后",
  gloss: "只留要按序走完的三步",
  diagram: "flow",
  ...diagramGroups,
} satisfies DiagramExplainProps;

export const diagramExplainMatrixDefaults = {
  eyebrow: "MATRIX",
  index: "06",
  title: "出处四格",
  emphasis: "四格",
  gloss: "只留要分清出处的四格",
  diagram: "matrix",
  ...diagramGroups,
} satisfies DiagramExplainProps;

export const diagramExplainVennDefaults = {
  eyebrow: "VENN",
  index: "06",
  title: "重叠一块",
  emphasis: "重叠",
  gloss: "只留两边都要守的那一块",
  diagram: "venn",
  ...diagramGroups,
} satisfies DiagramExplainProps;

export const ambientLoopDefaults = {
  eyebrow: "DRIFT",
  line: "淡处让开",
  emphasis: "让",
} satisfies AmbientLoopContent;

export const countUpDefaults = {
  eyebrow: "COUNT",
  title: "字号计到",
  emphasis: "计到",
  gloss: "只计本库两档字号",
  label: "字号",
  source: "出处：src/tokens.ts 的 type",
  from: 15,
  to: 120,
} satisfies CountUpContent;

export const ringPercentDefaults = {
  eyebrow: "RING",
  title: "底边成环",
  emphasis: "成环",
  gloss: "只计底边在上下留白里的份额",
  source: "出处：src/tokens.ts 的 safe",
  percent: 60,
} satisfies RingPercentContent;

export const calendarGridDefaults = {
  eyebrow: "GRID",
  title: "日期落格",
  emphasis: "落格",
  gloss: "只标文首已经写下的日子",
  source: "出处：docs/gates 文首日期",
  year: 2026,
  month: 12,
  days: [2, 3],
} satisfies CalendarGridContent;

export const formulaStackDefaults = {
  eyebrow: "SUM",
  title: "留白累加",
  emphasis: "累加",
  gloss: "只加上缘与下缘",
  source: "出处：src/tokens.ts 的 safe",
  result: "合计",
  terms: [
    {label: "上缘", value: 96},
    {label: "下缘", value: 144},
  ],
} satisfies FormulaStackContent;

export const planarCameraDefaults = {
  eyebrow: "PLANAR",
  title: "收到这一栏",
  emphasis: "这一栏",
  gloss: "推摇只停在安全栏里",
} satisfies PlanarCameraContent;

export const iconStaggerDefaults = {
  eyebrow: "ICONS",
  title: "能力弹出",
  emphasis: "弹出",
  gloss: "只留会停住的三枚",
  items: [{label: "留白"}, {label: "节拍"}, {label: "停住"}],
} satisfies IconStaggerContent;

export const pageScrollDefaults = {
  eyebrow: "SCROLL",
  index: "07",
  title: "要点滚进",
  emphasis: "滚进",
  gloss: "只留要在这一窗里读完的三句",
  points: ["这一窗先空着", "下一句从窗底进来", "三句停稳再读完"],
} satisfies PageScrollProps;

export const scrollCameraDefaults = {
  eyebrow: "REEL",
  index: "08",
  title: "沿卷走读",
  emphasis: "沿卷",
  gloss: "只留顺着长卷读完的三站",
  stations: ["卷首先把这一站读完", "只往前走到下一站", "卷尾停稳再读完"],
} satisfies ScrollCameraProps;

export const deviceFrameDefaults = {
  eyebrow: "OVERLAY",
  index: "05",
  title: "浮层打开",
  emphasis: "打开",
  gloss: "先留出这一层的空位",
  points: ["这一层先留出空位", "句子按拍锁进层里", "三句之后停下来读"],
} satisfies DeviceFrameContent;

export const promoSequenceReleaseDefaults = {
  eyebrow: "RELEASE",
  index: "04",
  title: "节拍推进",
  emphasis: "推进",
  gloss: "只留这一次发布的三拍",
  rhythm: "release",
  points: ["这一拍先定下来", "下一拍接上前一拍", "停在还能读完的一拍"],
} satisfies PromoSequenceProps;

export const oralTimelineDefaults = {
  version: 1 as const,
  fps: 30,
  width: 1920,
  height: 1080,
  mode: "hard-cut" as const,
  tracks: {
    voice: [],
    picture: [],
    cards: [
      {
        src: "template:title-lock",
        from: 0,
        durationInFrames: 90,
        trimBefore: 0,
        playbackRate: 1,
        track: "cards" as const,
        templateId: "title-lock",
        props: {
          eyebrow: "ORAL CUT",
          index: "02",
          title: "先切后读",
          emphasis: "先切",
          gloss: "这一条还没有人声",
        },
      },
      {
        src: "template:method-cards",
        from: 90,
        durationInFrames: 150,
        trimBefore: 0,
        playbackRate: 1,
        track: "cards" as const,
        templateId: "method-cards",
        props: {
          eyebrow: "METHOD",
          index: "02",
          title: "三步成片",
          emphasis: "成片",
          gloss: "只留硬切能做的三步",
          points: ["画面先停稳", "字幕只占底带", "人声留到有文件"],
        },
      },
    ],
    captions: [
      {
        src: "inline:caption",
        from: 90,
        durationInFrames: 150,
        trimBefore: 0,
        playbackRate: 1,
        track: "captions" as const,
        templateId: "CaptionLayer",
        props: {
          text: "人声未挂，这行只占底带",
        },
      },
    ],
    music: [],
  },
} satisfies OralCut;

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

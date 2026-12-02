export type StillJob = {
  id: string;
  frame: number;
  name: string;
  propsFile?: string;
};

export const jobs: StillJob[] = [
  {id: "SafeFrame", frame: 0, name: "SafeFrame-f0"},
  {id: "SafeFrame", frame: 30, name: "SafeFrame-f30"},
  {id: "TypeLockup", frame: 0, name: "TypeLockup-f0"},
  {id: "TypeLockup", frame: 45, name: "TypeLockup-f45"},
  {id: "TypeLockup", frame: 100, name: "TypeLockup-f100"},
  {id: "ChapterBumper", frame: 0, name: "ChapterBumper-f0"},
  {id: "ChapterBumper", frame: 45, name: "ChapterBumper-f45"},
  {id: "ChapterBumper", frame: 80, name: "ChapterBumper-f80"},
  {id: "title-lock", frame: 0, name: "title-lock-f0"},
  {id: "title-lock", frame: 60, name: "title-lock-f60"},
  {id: "title-lock", frame: 130, name: "title-lock-f130"},
  {id: "landscape-lesson", frame: 0, name: "landscape-lesson-f0"},
  {id: "landscape-lesson", frame: 45, name: "landscape-lesson-f45"},
  {id: "landscape-lesson", frame: 74, name: "landscape-lesson-f74"},
  {id: "landscape-lesson", frame: 75, name: "landscape-lesson-f75"},
  {id: "landscape-lesson", frame: 120, name: "landscape-lesson-f120"},
  {id: "landscape-lesson", frame: 210, name: "landscape-lesson-f210"},
  {id: "portrait-explain", frame: 0, name: "portrait-explain-f0"},
  {id: "portrait-explain", frame: 45, name: "portrait-explain-f45"},
  {id: "portrait-explain", frame: 74, name: "portrait-explain-f74"},
  {id: "portrait-explain", frame: 75, name: "portrait-explain-f75"},
  {id: "portrait-explain", frame: 120, name: "portrait-explain-f120"},
  {id: "portrait-explain", frame: 210, name: "portrait-explain-f210"},
  {id: "method-cards", frame: 0, name: "method-cards-f0"},
  {id: "method-cards", frame: 45, name: "method-cards-f45"},
  {id: "method-cards", frame: 120, name: "method-cards-f120"},
  {id: "data-compare", frame: 0, name: "data-compare-f0"},
  {id: "data-compare", frame: 45, name: "data-compare-f45"},
  {id: "data-compare", frame: 120, name: "data-compare-f120"},
  {id: "HookQuestionLockup", frame: 0, name: "HookQuestionLockup-f0"},
  {id: "HookQuestionLockup", frame: 45, name: "HookQuestionLockup-f45"},
  {id: "HookQuestionLockup", frame: 100, name: "HookQuestionLockup-f100"},
  {id: "CaptionLayer", frame: 0, name: "CaptionLayer-f0"},
  {id: "CaptionLayer", frame: 30, name: "CaptionLayer-f30"},
  {id: "oral-timeline", frame: 0, name: "oral-timeline-f0"},
  {id: "oral-timeline", frame: 45, name: "oral-timeline-f45"},
  {id: "oral-timeline", frame: 89, name: "oral-timeline-f89"},
  {id: "oral-timeline", frame: 90, name: "oral-timeline-f90"},
  {id: "oral-timeline", frame: 135, name: "oral-timeline-f135"},
  {id: "oral-timeline", frame: 200, name: "oral-timeline-f200"},
  {id: "promo-sequence", frame: 0, name: "promo-sequence-f0"},
  {id: "promo-sequence", frame: 30, name: "promo-sequence-f30"},
  {id: "promo-sequence", frame: 60, name: "promo-sequence-f60"},
  {id: "promo-sequence", frame: 90, name: "promo-sequence-f90"},
  {id: "promo-sequence", frame: 150, name: "promo-sequence-f150"},
  {
    id: "promo-sequence",
    frame: 0,
    name: "promo-sequence-release-f0",
    propsFile: "skills/holdmotion/assets/examples/promo-sequence-release.json",
  },
  {
    id: "promo-sequence",
    frame: 30,
    name: "promo-sequence-release-f30",
    propsFile: "skills/holdmotion/assets/examples/promo-sequence-release.json",
  },
  {
    id: "promo-sequence",
    frame: 60,
    name: "promo-sequence-release-f60",
    propsFile: "skills/holdmotion/assets/examples/promo-sequence-release.json",
  },
  {
    id: "promo-sequence",
    frame: 90,
    name: "promo-sequence-release-f90",
    propsFile: "skills/holdmotion/assets/examples/promo-sequence-release.json",
  },
  {
    id: "promo-sequence",
    frame: 150,
    name: "promo-sequence-release-f150",
    propsFile: "skills/holdmotion/assets/examples/promo-sequence-release.json",
  },
  {id: "intro-open", frame: 0, name: "intro-open-f0"},
  {id: "intro-open", frame: 36, name: "intro-open-f36"},
  {id: "intro-open", frame: 81, name: "intro-open-f81"},
  {id: "intro-open", frame: 150, name: "intro-open-f150"},
  {
    id: "intro-open",
    frame: 0,
    name: "intro-open-ident-f0",
    propsFile: "skills/holdmotion/assets/examples/intro-open-ident.json",
  },
  {
    id: "intro-open",
    frame: 36,
    name: "intro-open-ident-f36",
    propsFile: "skills/holdmotion/assets/examples/intro-open-ident.json",
  },
  {
    id: "intro-open",
    frame: 81,
    name: "intro-open-ident-f81",
    propsFile: "skills/holdmotion/assets/examples/intro-open-ident.json",
  },
  {
    id: "intro-open",
    frame: 150,
    name: "intro-open-ident-f150",
    propsFile: "skills/holdmotion/assets/examples/intro-open-ident.json",
  },
];

export const relations: [string, string, "same" | "different"][] = [
  ["SafeFrame-f0", "SafeFrame-f30", "same"],
  ["TypeLockup-f0", "TypeLockup-f45", "different"],
  ["TypeLockup-f45", "TypeLockup-f100", "same"],
  ["ChapterBumper-f0", "ChapterBumper-f45", "different"],
  ["ChapterBumper-f45", "ChapterBumper-f80", "same"],
  ["title-lock-f0", "title-lock-f60", "different"],
  ["title-lock-f60", "title-lock-f130", "same"],
  ["landscape-lesson-f0", "landscape-lesson-f45", "different"],
  ["landscape-lesson-f45", "landscape-lesson-f75", "different"],
  ["landscape-lesson-f74", "landscape-lesson-f75", "different"],
  ["landscape-lesson-f75", "landscape-lesson-f120", "different"],
  ["landscape-lesson-f120", "landscape-lesson-f210", "same"],
  ["portrait-explain-f0", "portrait-explain-f45", "different"],
  ["portrait-explain-f45", "portrait-explain-f74", "same"],
  ["portrait-explain-f74", "portrait-explain-f75", "different"],
  ["portrait-explain-f75", "portrait-explain-f120", "different"],
  ["portrait-explain-f120", "portrait-explain-f210", "same"],
  ["method-cards-f0", "method-cards-f45", "different"],
  ["method-cards-f45", "method-cards-f120", "same"],
  ["data-compare-f0", "data-compare-f45", "different"],
  ["data-compare-f45", "data-compare-f120", "same"],
  ["HookQuestionLockup-f0", "HookQuestionLockup-f45", "different"],
  ["HookQuestionLockup-f45", "HookQuestionLockup-f100", "same"],
  ["CaptionLayer-f0", "CaptionLayer-f30", "same"],
  ["oral-timeline-f0", "oral-timeline-f45", "different"],
  ["oral-timeline-f45", "oral-timeline-f89", "same"],
  ["oral-timeline-f89", "oral-timeline-f90", "different"],
  ["oral-timeline-f90", "oral-timeline-f135", "different"],
  ["oral-timeline-f135", "oral-timeline-f200", "same"],
  ["promo-sequence-f0", "promo-sequence-f30", "different"],
  ["promo-sequence-f30", "promo-sequence-f60", "different"],
  ["promo-sequence-f60", "promo-sequence-f90", "different"],
  ["promo-sequence-f90", "promo-sequence-f150", "same"],
  ["promo-sequence-release-f0", "promo-sequence-release-f30", "different"],
  ["promo-sequence-release-f30", "promo-sequence-release-f60", "different"],
  ["promo-sequence-release-f60", "promo-sequence-release-f90", "different"],
  ["promo-sequence-release-f90", "promo-sequence-release-f150", "same"],
  ["promo-sequence-f0", "promo-sequence-release-f0", "different"],
  ["promo-sequence-f90", "promo-sequence-release-f90", "different"],
  ["intro-open-f0", "intro-open-f36", "different"],
  ["intro-open-f36", "intro-open-f81", "different"],
  ["intro-open-f81", "intro-open-f150", "same"],
  ["intro-open-ident-f0", "intro-open-ident-f36", "different"],
  ["intro-open-ident-f36", "intro-open-ident-f81", "different"],
  ["intro-open-ident-f81", "intro-open-ident-f150", "same"],
  ["intro-open-f0", "intro-open-ident-f0", "different"],
  ["intro-open-f81", "intro-open-ident-f81", "different"],
];

/** 3D frames. Compared by pixel difference, not by sha256. */
export const pixelJobs: StillJob[] = [
  {id: "space-onelongtake", frame: 0, name: "space-onelongtake-f0"},
  {id: "space-onelongtake", frame: 10, name: "space-onelongtake-f10"},
  {id: "space-onelongtake", frame: 11, name: "space-onelongtake-f11"},
  {id: "space-onelongtake", frame: 100, name: "space-onelongtake-f100"},
  {id: "space-onelongtake", frame: 200, name: "space-onelongtake-f200"},
  {id: "space-onelongtake", frame: 230, name: "space-onelongtake-f230"},
];

/**
 * Mean absolute difference per RGB channel, on a 0–255 scale.
 * Calibrated in docs/gates/space-onelongtake.md after the PerspectiveCamera
 * and Environment change. Same-frame re-render was 0. The smallest intentional
 * pose change was 2.095. Adjacent frames were 0.0681.
 */
export const pixelLimits = {
  referenceMax: 1.5,
  sameMax: 0.2,
  continuousMax: 1,
  movedMin: 1.5,
} as const;

export const pixelRelations: [string, string, "same" | "continuous" | "moved"][] =
  [
    ["space-onelongtake-f200", "space-onelongtake-f230", "same"],
    ["space-onelongtake-f10", "space-onelongtake-f11", "continuous"],
    ["space-onelongtake-f0", "space-onelongtake-f10", "moved"],
    ["space-onelongtake-f0", "space-onelongtake-f100", "moved"],
    ["space-onelongtake-f100", "space-onelongtake-f200", "moved"],
  ];

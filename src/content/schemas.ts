import {z} from "zod";
import {cardEnd, clipAttachesMedia, isReservedSrc} from "./cut.ts";
import {FPS, HEIGHT, WIDTH} from "./timing.ts";

const emphasisOnce = (title: string, emphasis: string) => {
  if (emphasis.length >= title.length) {
    return false;
  }
  return title.split(emphasis).length === 2;
};

const editorialFields = {
  eyebrow: z.string().min(1).max(24),
  index: z.string().min(1).max(4).optional(),
  title: z.string().min(2).max(8),
  emphasis: z.string().min(1).max(4),
  gloss: z.string().min(1).max(22),
};

export const titleLockSchema = z
  .object(editorialFields)
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type TitleLockProps = z.infer<typeof titleLockSchema>;

export const chapterBumperSchema = z
  .object({
    ...editorialFields,
    index: z.string().min(1).max(4),
  })
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type ChapterBumperProps = z.infer<typeof chapterBumperSchema>;

export const landscapeLessonSchema = z
  .object({
    bumper: chapterBumperSchema,
    lesson: z.object({
      eyebrow: z.string().min(1).max(24),
      index: z.string().min(1).max(4),
      title: z.string().min(2).max(8),
      emphasis: z.string().min(1).max(4),
      gloss: z.string().min(1).max(22),
      points: z.array(z.string().min(1).max(18)).min(1).max(3),
    }),
  })
  .refine((value) => emphasisOnce(value.lesson.title, value.lesson.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["lesson", "emphasis"],
  });

export type LandscapeLessonProps = z.infer<typeof landscapeLessonSchema>;

export const portraitExplainSchema = landscapeLessonSchema;

export type PortraitExplainProps = LandscapeLessonProps;

const indexedEditorial = {
  ...editorialFields,
  index: z.string().min(1).max(4),
};

export const methodCardsSchema = z
  .object({
    ...indexedEditorial,
    points: z.array(z.string().min(1).max(18)).min(1).max(3),
  })
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type MethodCardsProps = z.infer<typeof methodCardsSchema>;

export const dataCompareSchema = z
  .object({
    ...indexedEditorial,
    source: z.string().min(4).max(40),
    rows: z
      .array(
        z.object({
          label: z.string().min(1).max(8),
          value: z.number().int().positive(),
        }),
      )
      .min(2)
      .max(3),
  })
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  })
  .refine((value) => value.source.includes("出处"), {
    message: "source must put 出处 on screen",
    path: ["source"],
  });

export type DataCompareProps = z.infer<typeof dataCompareSchema>;

export const hookQuestionSchema = z
  .object(indexedEditorial)
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  })
  .refine((value) => value.title.split("？").length === 2, {
    message: "hook title must contain exactly one fullwidth question mark",
    path: ["title"],
  });

export type HookQuestionProps = z.infer<typeof hookQuestionSchema>;

export const captionLayerSchema = z.object({
  text: z.string().min(1).max(22),
});

export type CaptionLayerProps = z.infer<typeof captionLayerSchema>;

export const spaceOnelongtakeSchema = z
  .object({
    ...indexedEditorial,
    points: z.array(z.string().min(1).max(18)).min(1).max(3),
    caption: z.string().min(1).max(22),
  })
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type SpaceOnelongtakeProps = z.infer<typeof spaceOnelongtakeSchema>;

export const promoRhythmSchema = z.enum(["features", "release"]);

export type PromoRhythm = z.infer<typeof promoRhythmSchema>;

export const promoSequenceSchema = z
  .object({
    ...indexedEditorial,
    rhythm: promoRhythmSchema,
    points: z.array(z.string().min(1).max(18)).min(1).max(3),
  })
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type PromoSequenceProps = z.infer<typeof promoSequenceSchema>;

export const introOpenKindSchema = z.enum(["cold", "ident"]);

export type IntroOpenKind = z.infer<typeof introOpenKindSchema>;

export const introOpenSchema = z
  .object({
    eyebrow: editorialFields.eyebrow,
    title: editorialFields.title,
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss,
    open: introOpenKindSchema,
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type IntroOpenProps = z.infer<typeof introOpenSchema>;

export const uiWalkSchema = z.enum(["overlay", "segment", "steps"]);

export type UiWalk = z.infer<typeof uiWalkSchema>;

export const uiFeatureWalkSchema = z
  .object({
    ...indexedEditorial,
    walk: uiWalkSchema,
    points: z.array(z.string().min(1).max(18)).min(1).max(3),
  })
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type UiFeatureWalkProps = z.infer<typeof uiFeatureWalkSchema>;

export const typewriterRevealSchema = z.enum(["type", "scramble"]);

export type TypewriterRevealName = z.infer<typeof typewriterRevealSchema>;

export const typewriterUnitSchema = z.enum(["char", "word"]);

export const typewriterLineSchema = z
  .object({
    eyebrow: editorialFields.eyebrow,
    title: editorialFields.title,
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss,
    reveal: typewriterRevealSchema,
    unit: typewriterUnitSchema.optional(),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type TypewriterLineContent = z.infer<typeof typewriterLineSchema>;

export const maskWipeSchema = z.enum(["mask", "shape"]);

export type MaskWipeName = z.infer<typeof maskWipeSchema>;

export const maskRevealSchema = z
  .object({
    eyebrow: editorialFields.eyebrow,
    line: z.string().min(2).max(8),
    emphasis: editorialFields.emphasis,
    wipe: maskWipeSchema,
  })
  .strict()
  .refine((value) => emphasisOnce(value.line, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the line",
    path: ["emphasis"],
  });

export type MaskRevealContent = z.infer<typeof maskRevealSchema>;

export const motionPresetSchema = z.enum(["anticipate", "follow", "overshoot"]);

export type MotionPresetName = z.infer<typeof motionPresetSchema>;

export const motionPresetsSchema = z
  .object({
    eyebrow: editorialFields.eyebrow,
    line: z.string().min(2).max(8),
    emphasis: editorialFields.emphasis,
    preset: motionPresetSchema,
  })
  .strict()
  .refine((value) => emphasisOnce(value.line, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the line",
    path: ["emphasis"],
  });

export type MotionPresetsContent = z.infer<typeof motionPresetsSchema>;

export const ambientLoopSchema = z
  .object({
    eyebrow: editorialFields.eyebrow,
    line: z.string().min(2).max(8),
    emphasis: editorialFields.emphasis,
  })
  .strict()
  .refine((value) => emphasisOnce(value.line, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the line",
    path: ["emphasis"],
  });

export type AmbientLoopContent = z.infer<typeof ambientLoopSchema>;

const diagramLabel = z
  .string()
  .min(1)
  .max(8)
  .refine((value) => !/[0-9０-９]/.test(value), {
    message: "diagram copy must not carry an unsourced digit",
  });

export const diagramKindSchema = z.enum(["flow", "matrix", "venn"]);

export type DiagramKind = z.infer<typeof diagramKindSchema>;

/**
 * One shape for all three diagrams.
 * Remotion merges input props onto defaultProps, so a key that exists only on
 * one variant would survive into the others. The picture reads `diagram` and
 * ignores the groups that variant does not draw.
 */
export const diagramExplainSchema = z
  .object({
    ...indexedEditorial,
    diagram: diagramKindSchema,
    steps: z.tuple([diagramLabel, diagramLabel, diagramLabel]),
    cols: z.tuple([diagramLabel, diagramLabel]),
    rows: z.tuple([diagramLabel, diagramLabel]),
    cells: z.tuple([diagramLabel, diagramLabel, diagramLabel, diagramLabel]),
    left: diagramLabel,
    right: diagramLabel,
    overlap: diagramLabel,
  })
  .strict()
  .superRefine((value, ctx) => {
    if (!emphasisOnce(value.title, value.emphasis)) {
      ctx.addIssue({
        code: "custom",
        path: ["emphasis"],
        message: "emphasis must appear once and must be shorter than the title",
      });
    }
    if (
      /[0-9０-９]/.test(value.title) ||
      /[0-9０-９]/.test(value.gloss) ||
      /[0-9０-９]/.test(value.eyebrow)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["title"],
        message: "diagram copy must not carry an unsourced digit",
      });
    }
  });

export type DiagramExplainProps = z.infer<typeof diagramExplainSchema>;

const noCountDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const countCopy = {
  message: "count copy must not carry an unsourced digit",
} as const;

/**
 * One sourced count. The integer is `from` then `to`.
 * Every other string on screen is forbidden from carrying a second figure.
 * A ring or a percent mark is not this component.
 */
export const countUpSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noCountDigit, countCopy),
    title: editorialFields.title.refine(noCountDigit, countCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noCountDigit, countCopy),
    label: z.string().min(1).max(8).refine(noCountDigit, countCopy),
    source: z.string().min(4).max(40),
    from: z.number().int().min(-9999).max(9999),
    to: z.number().int().min(-9999).max(9999),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  })
  .refine((value) => value.source.includes("出处"), {
    message: "source must put 出处 on screen",
    path: ["source"],
  })
  .refine((value) => noCountDigit(value.source), {
    message: "source must not carry another number",
    path: ["source"],
  })
  .refine((value) => value.from !== value.to, {
    message: "from and to must differ",
    path: ["to"],
  });

export type CountUpContent = z.infer<typeof countUpSchema>;

const noRingDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const ringCopy = {
  message: "ring copy must not carry an unsourced digit",
} as const;

/**
 * One sourced ring. The arc fills to `percent`.
 * Every other string on screen is forbidden from carrying a second figure.
 * A calendar, a formula, a bar, or a second percent is not this component.
 */
export const ringPercentSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noRingDigit, ringCopy),
    title: editorialFields.title.refine(noRingDigit, ringCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noRingDigit, ringCopy),
    source: z.string().min(4).max(40),
    percent: z.number().int().min(1).max(100),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  })
  .refine((value) => value.source.includes("出处"), {
    message: "source must put 出处 on screen",
    path: ["source"],
  })
  .refine((value) => noRingDigit(value.source), {
    message: "source must not carry another number",
    path: ["source"],
  });

export type RingPercentContent = z.infer<typeof ringPercentSchema>;

const noCalendarDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const calendarCopy = {
  message: "calendar copy must not carry an unsourced digit",
} as const;

/**
 * One sourced month grid. `days` are the only dates drawn in the cells.
 * Every other string on screen is forbidden from carrying a second figure.
 * A formula, a ring, an event list, or a fourth day is not this component.
 */
export const calendarGridSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noCalendarDigit, calendarCopy),
    title: editorialFields.title.refine(noCalendarDigit, calendarCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noCalendarDigit, calendarCopy),
    source: z.string().min(4).max(24),
    year: z.number().int().min(1).max(9999),
    month: z.number().int().min(1).max(12),
    days: z.array(z.number().int().min(1).max(31)).min(1).max(3),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  })
  .refine((value) => value.source.includes("出处"), {
    message: "source must put 出处 on screen",
    path: ["source"],
  })
  .refine((value) => noCalendarDigit(value.source), {
    message: "source must not carry another number",
    path: ["source"],
  })
  .refine(
    (value) => {
      const length = new Date(Date.UTC(value.year, value.month, 0)).getUTCDate();
      return value.days.every((day, index) => {
        const previous = index === 0 ? 0 : value.days[index - 1];
        return (
          previous !== undefined &&
          day > previous &&
          day <= length
        );
      });
    },
    {
      message: "days must be strictly increasing and inside the month",
      path: ["days"],
    },
  );

export type CalendarGridContent = z.infer<typeof calendarGridSchema>;

const noFormulaDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const formulaCopy = {
  message: "formula copy must not carry an unsourced digit",
} as const;

const formulaTermSchema = z
  .object({
    label: z.string().min(1).max(4).refine(noFormulaDigit, formulaCopy),
    value: z.number().int().min(1).max(9999),
  })
  .strict();

/**
 * One sourced addition. `terms` are the only addends drawn.
 * The total is their sum, so a separate total field is not this component.
 * Every other string on screen is forbidden from carrying a second figure.
 * A ring, a calendar, a count, or a fourth term is not this component.
 */
export const formulaStackSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noFormulaDigit, formulaCopy),
    title: editorialFields.title.refine(noFormulaDigit, formulaCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noFormulaDigit, formulaCopy),
    source: z.string().min(4).max(40),
    result: z.string().min(1).max(4).refine(noFormulaDigit, formulaCopy),
    terms: z.array(formulaTermSchema).min(2).max(3),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  })
  .refine((value) => value.source.includes("出处"), {
    message: "source must put 出处 on screen",
    path: ["source"],
  })
  .refine((value) => noFormulaDigit(value.source), {
    message: "source must not carry another number",
    path: ["source"],
  })
  .refine(
    (value) => {
      const labels = value.terms.map((term) => term.label);
      return new Set(labels).size === labels.length && !labels.includes(value.result);
    },
    {
      message: "labels must be unique and must differ from the result",
      path: ["terms"],
    },
  );

export type FormulaStackContent = z.infer<typeof formulaStackSchema>;

const noPlanarDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const planarCopy = {
  message: "planar copy must not carry a digit",
} as const;

/**
 * One planar camera. Copy only: the pose lives in the motion clock.
 * A 3D scene flag, a chapter index, or a digit on screen is not this component.
 */
export const planarCameraSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noPlanarDigit, planarCopy),
    title: editorialFields.title.refine(noPlanarDigit, planarCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noPlanarDigit, planarCopy),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type PlanarCameraContent = z.infer<typeof planarCameraSchema>;

const noIconDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const iconCopy = {
  message: "icon copy must not carry a digit",
} as const;

const iconLabel = z.string().min(1).max(4).refine(noIconDigit, iconCopy);

/**
 * One icon stagger. Exactly three short labels.
 * The marks are drawn by the component. A logo, a light-up variant,
 * or a fourth mark is not this component.
 */
export const iconStaggerSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noIconDigit, iconCopy),
    title: editorialFields.title.refine(noIconDigit, iconCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noIconDigit, iconCopy),
    items: z.tuple([
      z.object({label: iconLabel}).strict(),
      z.object({label: iconLabel}).strict(),
      z.object({label: iconLabel}).strict(),
    ]),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type IconStaggerContent = z.infer<typeof iconStaggerSchema>;

const noScrollDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const scrollCopy = {
  message: "page copy must not carry a digit",
} as const;

const scrollPoint = z.string().min(1).max(18).refine(noScrollDigit, scrollCopy);

/**
 * One page scroll. Exactly three points move through one fixed window.
 * A camera path, a device frame, a hover, or a fourth point is not this template.
 * The index is metadata. The sentences themselves carry no digits.
 */
export const pageScrollSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noScrollDigit, scrollCopy),
    index: z.string().min(1).max(4),
    title: editorialFields.title.refine(noScrollDigit, scrollCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noScrollDigit, scrollCopy),
    points: z.tuple([scrollPoint, scrollPoint, scrollPoint]),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type PageScrollProps = z.infer<typeof pageScrollSchema>;

const noReelDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const reelCopy = {
  message: "scroll camera copy must not carry a digit",
} as const;

const reelStation = z.string().min(1).max(18).refine(noReelDigit, reelCopy);

/**
 * One long-scroll camera. Exactly three stations sit on the scroll.
 * A fixed window, a device frame, a planar push, or a fourth station is not this template.
 * The index is metadata. The sentences themselves carry no digits.
 */
export const scrollCameraSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noReelDigit, reelCopy),
    index: z.string().min(1).max(4),
    title: editorialFields.title.refine(noReelDigit, reelCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noReelDigit, reelCopy),
    stations: z.tuple([reelStation, reelStation, reelStation]),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type ScrollCameraProps = z.infer<typeof scrollCameraSchema>;

const noDeviceDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const deviceCopy = {
  message: "device copy must not carry a digit",
} as const;

const devicePoint = z.string().min(1).max(18).refine(noDeviceDigit, deviceCopy);

/**
 * One device bezel. The screen holds the existing overlay walk, three points.
 * A phone, a laptop, a radius, a perspective, or a second walk is not this component.
 * The index is metadata. The sentences themselves carry no digits.
 */
export const deviceFrameSchema = z
  .object({
    eyebrow: editorialFields.eyebrow.refine(noDeviceDigit, deviceCopy),
    index: z.string().min(1).max(4),
    title: editorialFields.title.refine(noDeviceDigit, deviceCopy),
    emphasis: editorialFields.emphasis,
    gloss: editorialFields.gloss.refine(noDeviceDigit, deviceCopy),
    points: z.tuple([devicePoint, devicePoint, devicePoint]),
  })
  .strict()
  .refine((value) => emphasisOnce(value.title, value.emphasis), {
    message: "emphasis must appear once and must be shorter than the title",
    path: ["emphasis"],
  });

export type DeviceFrameContent = z.infer<typeof deviceFrameSchema>;

export const cardTemplateIdSchema = z.enum([
  "title-lock",
  "landscape-lesson",
  "method-cards",
  "data-compare",
  "HookQuestionLockup",
]);

export type CardTemplateId = z.infer<typeof cardTemplateIdSchema>;

const cardPropsSchema = {
  "title-lock": titleLockSchema,
  "landscape-lesson": landscapeLessonSchema,
  "method-cards": methodCardsSchema,
  "data-compare": dataCompareSchema,
  HookQuestionLockup: hookQuestionSchema,
} as const;

export const trackNameSchema = z.enum([
  "voice",
  "picture",
  "cards",
  "captions",
  "music",
]);

export type TrackName = z.infer<typeof trackNameSchema>;

export const clipSchema = z.object({
  src: z.string().min(1),
  from: z.number().int().nonnegative(),
  durationInFrames: z.number().int().positive(),
  trimBefore: z.number().int().nonnegative(),
  playbackRate: z.number().positive(),
  track: trackNameSchema,
  templateId: z.string().min(1).optional(),
  props: z.record(z.string(), z.unknown()).optional(),
});

export type TimelineClip = z.infer<typeof clipSchema>;

export const timelineSchema = z
  .object({
    version: z.literal(1),
    fps: z.number().positive(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    mode: z.enum(["hard-cut", "long-take"]),
    tracks: z.object({
      voice: z.array(clipSchema),
      picture: z.array(clipSchema),
      cards: z.array(clipSchema),
      captions: z.array(clipSchema),
      music: z.array(clipSchema),
    }),
  })
  .superRefine((timeline, ctx) => {
    const tracks = Object.keys(timeline.tracks) as TrackName[];
    for (const track of tracks) {
      timeline.tracks[track].forEach((clip, index) => {
        if (clip.track !== track) {
          ctx.addIssue({
            code: "custom",
            path: ["tracks", track, index, "track"],
            message: "clip.track must match the track it is placed on",
          });
        }
      });
    }
  });

export type Timeline = z.infer<typeof timelineSchema>;

const issue = (
  ctx: z.RefinementCtx,
  path: (string | number)[],
  message: string,
) => {
  ctx.addIssue({code: "custom", path, message});
};

const rejectOverlap = (
  clips: readonly TimelineClip[],
  track: TrackName,
  ctx: z.RefinementCtx,
) => {
  const ordered = [...clips].sort((left, right) => left.from - right.from);
  for (let index = 1; index < ordered.length; index += 1) {
    const prev = ordered[index - 1];
    if (prev.from + prev.durationInFrames > ordered[index].from) {
      issue(ctx, ["tracks", track, index, "from"], "clips on this track overlap");
    }
  }
};

export const oralCutSchema = timelineSchema.superRefine((timeline, ctx) => {
  if (timeline.mode !== "hard-cut") {
    issue(ctx, ["mode"], "oral-timeline only hard-cuts");
  }
  if (timeline.fps !== FPS || timeline.width !== WIDTH || timeline.height !== HEIGHT) {
    issue(ctx, ["width"], "oral-timeline is 1920x1080 at 30fps");
  }
  if (timeline.tracks.picture.length > 0) {
    issue(
      ctx,
      ["tracks", "picture"],
      "picture footage is not attached; hang templates on cards",
    );
  }

  const cards = timeline.tracks.cards;
  if (cards.length > 0) {
    const ordered = [...cards].sort((left, right) => left.from - right.from);
    if (ordered[0].from !== 0) {
      issue(ctx, ["tracks", "cards", 0, "from"], "cards must start at frame 0");
    }
    for (let index = 1; index < ordered.length; index += 1) {
      const prev = ordered[index - 1];
      const boundary = prev.from + prev.durationInFrames;
      if (ordered[index].from !== boundary) {
        issue(
          ctx,
          ["tracks", "cards", cards.indexOf(ordered[index]), "from"],
          "cards must hard-cut with no gap or overlap",
        );
      }
    }
  }

  cards.forEach((clip, index) => {
    if (clip.playbackRate !== 1) {
      issue(
        ctx,
        ["tracks", "cards", index, "playbackRate"],
        "template clips stay at playbackRate 1",
      );
    }
    if (clipAttachesMedia(clip)) {
      issue(
        ctx,
        ["tracks", "cards", index, "props"],
        "cards do not attach media files",
      );
    }
    const id = cardTemplateIdSchema.safeParse(clip.templateId);
    if (!id.success) {
      issue(
        ctx,
        ["tracks", "cards", index, "templateId"],
        "cards templateId must be a full-frame template",
      );
      return;
    }
    if (!cardPropsSchema[id.data].safeParse(clip.props).success) {
      issue(
        ctx,
        ["tracks", "cards", index, "props"],
        "card props do not match the template",
      );
    }
  });

  const end = cardEnd(cards);
  if (cards.length === 0 && timeline.tracks.captions.length > 0) {
    issue(ctx, ["tracks", "captions"], "captions need a card to sit under");
  }
  timeline.tracks.captions.forEach((clip, index) => {
    if (clip.playbackRate !== 1) {
      issue(
        ctx,
        ["tracks", "captions", index, "playbackRate"],
        "caption clips stay at playbackRate 1",
      );
    }
    if (clipAttachesMedia(clip)) {
      issue(
        ctx,
        ["tracks", "captions", index, "props"],
        "captions are text, not an attached media file",
      );
    }
    if (clip.templateId && clip.templateId !== "CaptionLayer") {
      issue(
        ctx,
        ["tracks", "captions", index, "templateId"],
        "caption templateId must be CaptionLayer",
      );
    }
    if (!captionLayerSchema.safeParse(clip.props).success) {
      issue(
        ctx,
        ["tracks", "captions", index, "props"],
        "caption props need one text line",
      );
    }
    if (clip.from + clip.durationInFrames > end) {
      issue(
        ctx,
        ["tracks", "captions", index, "durationInFrames"],
        "caption must end with the cards",
      );
    }
  });
  rejectOverlap(timeline.tracks.captions, "captions", ctx);

  for (const track of ["voice", "music"] as const) {
    timeline.tracks[track].forEach((clip, index) => {
      if (clip.templateId) {
        issue(
          ctx,
          ["tracks", track, index, "templateId"],
          "voice and music do not take a template",
        );
      }
      if (clipAttachesMedia(clip) && isReservedSrc(clip.src)) {
        issue(
          ctx,
          ["tracks", track, index, "src"],
          "attachMedia needs the user's own file, not a template id",
        );
      }
    });
    rejectOverlap(timeline.tracks[track], track, ctx);
  }
});

export type OralCut = z.infer<typeof oralCutSchema>;

import {z} from "zod";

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

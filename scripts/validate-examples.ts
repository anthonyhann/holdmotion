import {readFileSync, readdirSync, statSync} from "node:fs";
import path from "node:path";
import {cardEnd, clipAttachesMedia} from "../src/content/cut.ts";
import {
  captionLayerDefaults,
  chapterBumperDefaults,
  dataCompareDefaults,
  emptyTimeline,
  hookQuestionDefaults,
  landscapeLessonDefaults,
  methodCardsDefaults,
  oralTimelineDefaults,
  introOpenDefaults,
  introOpenIdentDefaults,
  uiFeatureWalkDefaults,
  uiFeatureWalkSegmentDefaults,
  uiFeatureWalkStepsDefaults,
  typewriterDefaults,
  typewriterScrambleDefaults,
  maskRevealDefaults,
  maskShapeDefaults,
  motionPresetsDefaults,
  motionPresetsFollowDefaults,
  motionPresetsOvershootDefaults,
  ambientLoopDefaults,
  countUpDefaults,
  ringPercentDefaults,
  calendarGridDefaults,
  formulaStackDefaults,
  planarCameraDefaults,
  iconStaggerDefaults,
  pageScrollDefaults,
  scrollCameraDefaults,
  deviceFrameDefaults,
  diagramExplainDefaults,
  diagramExplainMatrixDefaults,
  diagramExplainVennDefaults,
  portraitExplainDefaults,
  promoSequenceDefaults,
  promoSequenceReleaseDefaults,
  spaceOnelongtakeDefaults,
  titleLockDefaults,
  typeLockupDefaults,
} from "../src/content/defaults.ts";
import {
  captionLayerSchema,
  dataCompareSchema,
  hookQuestionSchema,
  introOpenSchema,
  uiFeatureWalkSchema,
  typewriterLineSchema,
  maskRevealSchema,
  motionPresetsSchema,
  ambientLoopSchema,
  countUpSchema,
  ringPercentSchema,
  calendarGridSchema,
  formulaStackSchema,
  planarCameraSchema,
  iconStaggerSchema,
  pageScrollSchema,
  scrollCameraSchema,
  deviceFrameSchema,
  diagramExplainSchema,
  landscapeLessonSchema,
  methodCardsSchema,
  oralCutSchema,
  portraitExplainSchema,
  promoSequenceSchema,
  spaceOnelongtakeSchema,
  timelineSchema,
  titleLockSchema,
} from "../src/content/schemas.ts";
import {ORAL_TIMELINE_FRAMES} from "../src/content/timing.ts";
import {tokens} from "../src/tokens.ts";

const root = process.cwd();
const examples = path.join(root, "skills/holdmotion/assets/examples");

const readJson = (file: string) =>
  JSON.parse(readFileSync(file, "utf8")) as unknown;

const assertEqual = (actual: unknown, expected: unknown, label: string) => {
  const left = JSON.stringify(actual);
  const right = JSON.stringify(expected);
  if (left !== right) {
    throw new Error(`${label} does not match the defaults in src/content/defaults.ts`);
  }
};

const assertPass = (result: {success: boolean}, label: string) => {
  if (!result.success) {
    throw new Error(`${label} should pass schema validation`);
  }
};

const assertFail = (result: {success: boolean}, label: string) => {
  if (result.success) {
    throw new Error(`${label} should fail schema validation`);
  }
};

const bannedInPicture = ["#F4F1EA", "#f4f1ea", "AI 生成", "AI generated", "AI-generated", "二维码"];

const walk = (dir: string): string[] => {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      found.push(...walk(full));
    } else if (/\.(tsx|ts|json|css)$/.test(entry)) {
      found.push(full);
    }
  }
  return found;
};

assertEqual(
  readJson(path.join(examples, "type-lockup.json")),
  typeLockupDefaults,
  "type-lockup.json",
);
assertEqual(
  readJson(path.join(examples, "title-lock.json")),
  titleLockDefaults,
  "title-lock.json",
);
assertEqual(
  readJson(path.join(examples, "chapter-bumper.json")),
  chapterBumperDefaults,
  "chapter-bumper.json",
);
assertEqual(
  readJson(path.join(examples, "landscape-lesson.json")),
  landscapeLessonDefaults,
  "landscape-lesson.json",
);
assertEqual(
  readJson(path.join(examples, "oral-timeline.empty.json")),
  emptyTimeline,
  "oral-timeline.empty.json",
);
assertEqual(
  readJson(path.join(examples, "portrait-explain.json")),
  portraitExplainDefaults,
  "portrait-explain.json",
);
assertEqual(
  readJson(path.join(examples, "method-cards.json")),
  methodCardsDefaults,
  "method-cards.json",
);
assertEqual(
  readJson(path.join(examples, "data-compare.json")),
  dataCompareDefaults,
  "data-compare.json",
);
assertEqual(
  readJson(path.join(examples, "hook-question.json")),
  hookQuestionDefaults,
  "hook-question.json",
);
assertEqual(
  readJson(path.join(examples, "caption-layer.json")),
  captionLayerDefaults,
  "caption-layer.json",
);
assertEqual(
  readJson(path.join(examples, "oral-timeline.json")),
  oralTimelineDefaults,
  "oral-timeline.json",
);
assertEqual(
  readJson(path.join(examples, "space-onelongtake.json")),
  spaceOnelongtakeDefaults,
  "space-onelongtake.json",
);
assertEqual(
  readJson(path.join(examples, "promo-sequence.json")),
  promoSequenceDefaults,
  "promo-sequence.json",
);
assertEqual(
  readJson(path.join(examples, "promo-sequence-release.json")),
  promoSequenceReleaseDefaults,
  "promo-sequence-release.json",
);
assertEqual(
  readJson(path.join(examples, "intro-open.json")),
  introOpenDefaults,
  "intro-open.json",
);
assertEqual(
  readJson(path.join(examples, "intro-open-ident.json")),
  introOpenIdentDefaults,
  "intro-open-ident.json",
);
assertEqual(
  readJson(path.join(examples, "ui-feature-walk.json")),
  uiFeatureWalkDefaults,
  "ui-feature-walk.json",
);
assertEqual(
  readJson(path.join(examples, "ui-feature-walk-segment.json")),
  uiFeatureWalkSegmentDefaults,
  "ui-feature-walk-segment.json",
);
assertEqual(
  readJson(path.join(examples, "ui-feature-walk-steps.json")),
  uiFeatureWalkStepsDefaults,
  "ui-feature-walk-steps.json",
);
assertEqual(
  readJson(path.join(examples, "typewriter.json")),
  typewriterDefaults,
  "typewriter.json",
);
assertEqual(
  readJson(path.join(examples, "typewriter-scramble.json")),
  typewriterScrambleDefaults,
  "typewriter-scramble.json",
);
assertEqual(
  readJson(path.join(examples, "mask-reveal.json")),
  maskRevealDefaults,
  "mask-reveal.json",
);
assertEqual(
  readJson(path.join(examples, "mask-shape.json")),
  maskShapeDefaults,
  "mask-shape.json",
);
assertEqual(
  readJson(path.join(examples, "presets.json")),
  motionPresetsDefaults,
  "presets.json",
);
assertEqual(
  readJson(path.join(examples, "presets-follow.json")),
  motionPresetsFollowDefaults,
  "presets-follow.json",
);
assertEqual(
  readJson(path.join(examples, "presets-overshoot.json")),
  motionPresetsOvershootDefaults,
  "presets-overshoot.json",
);
assertEqual(
  readJson(path.join(examples, "ambient-loop.json")),
  ambientLoopDefaults,
  "ambient-loop.json",
);
assertEqual(
  readJson(path.join(examples, "count-up.json")),
  countUpDefaults,
  "count-up.json",
);
assertEqual(
  readJson(path.join(examples, "ring-percent.json")),
  ringPercentDefaults,
  "ring-percent.json",
);
assertEqual(
  readJson(path.join(examples, "calendar-grid.json")),
  calendarGridDefaults,
  "calendar-grid.json",
);
assertEqual(
  readJson(path.join(examples, "formula-stack.json")),
  formulaStackDefaults,
  "formula-stack.json",
);
assertEqual(
  readJson(path.join(examples, "planar-camera.json")),
  planarCameraDefaults,
  "planar-camera.json",
);
assertEqual(
  readJson(path.join(examples, "icon-stagger.json")),
  iconStaggerDefaults,
  "icon-stagger.json",
);
assertEqual(
  readJson(path.join(examples, "page-scroll.json")),
  pageScrollDefaults,
  "page-scroll.json",
);
assertEqual(
  readJson(path.join(examples, "scroll-camera.json")),
  scrollCameraDefaults,
  "scroll-camera.json",
);
assertEqual(
  readJson(path.join(examples, "device-frame.json")),
  deviceFrameDefaults,
  "device-frame.json",
);
assertEqual(
  readJson(path.join(examples, "diagram-explain.json")),
  diagramExplainDefaults,
  "diagram-explain.json",
);
assertEqual(
  readJson(path.join(examples, "diagram-explain-matrix.json")),
  diagramExplainMatrixDefaults,
  "diagram-explain-matrix.json",
);
assertEqual(
  readJson(path.join(examples, "diagram-explain-venn.json")),
  diagramExplainVennDefaults,
  "diagram-explain-venn.json",
);

assertPass(titleLockSchema.safeParse(typeLockupDefaults), "type lockup defaults");
assertPass(titleLockSchema.safeParse(titleLockDefaults), "title lock defaults");
assertPass(
  landscapeLessonSchema.safeParse(landscapeLessonDefaults),
  "landscape lesson defaults",
);
assertPass(timelineSchema.safeParse(emptyTimeline), "empty timeline");
assertPass(oralCutSchema.safeParse(emptyTimeline), "empty timeline as oral cut");
assertPass(
  portraitExplainSchema.safeParse(portraitExplainDefaults),
  "portrait explain defaults",
);
assertPass(methodCardsSchema.safeParse(methodCardsDefaults), "method cards defaults");
assertPass(dataCompareSchema.safeParse(dataCompareDefaults), "data compare defaults");
assertPass(
  hookQuestionSchema.safeParse(hookQuestionDefaults),
  "hook question defaults",
);
assertPass(
  captionLayerSchema.safeParse(captionLayerDefaults),
  "caption layer defaults",
);
assertPass(oralCutSchema.safeParse(oralTimelineDefaults), "oral timeline defaults");
assertPass(
  spaceOnelongtakeSchema.safeParse(spaceOnelongtakeDefaults),
  "space onelongtake defaults",
);
assertPass(
  promoSequenceSchema.safeParse(promoSequenceDefaults),
  "promo sequence defaults",
);
assertPass(
  promoSequenceSchema.safeParse(promoSequenceReleaseDefaults),
  "promo sequence release defaults",
);
assertPass(introOpenSchema.safeParse(introOpenDefaults), "intro open defaults");
assertPass(
  introOpenSchema.safeParse(introOpenIdentDefaults),
  "intro open ident defaults",
);
assertPass(
  uiFeatureWalkSchema.safeParse(uiFeatureWalkDefaults),
  "ui feature walk defaults",
);
assertPass(
  uiFeatureWalkSchema.safeParse(uiFeatureWalkSegmentDefaults),
  "ui feature walk segment defaults",
);
assertPass(
  uiFeatureWalkSchema.safeParse(uiFeatureWalkStepsDefaults),
  "ui feature walk steps defaults",
);
assertPass(typewriterLineSchema.safeParse(typewriterDefaults), "typewriter defaults");
assertPass(
  typewriterLineSchema.safeParse(typewriterScrambleDefaults),
  "typewriter scramble defaults",
);
assertPass(maskRevealSchema.safeParse(maskRevealDefaults), "mask reveal defaults");
assertPass(maskRevealSchema.safeParse(maskShapeDefaults), "mask shape defaults");
assertPass(
  motionPresetsSchema.safeParse(motionPresetsDefaults),
  "motion presets defaults",
);
assertPass(
  motionPresetsSchema.safeParse(motionPresetsFollowDefaults),
  "motion presets follow defaults",
);
assertPass(
  motionPresetsSchema.safeParse(motionPresetsOvershootDefaults),
  "motion presets overshoot defaults",
);
assertPass(ambientLoopSchema.safeParse(ambientLoopDefaults), "ambient loop defaults");
assertPass(countUpSchema.safeParse(countUpDefaults), "count up defaults");
assertPass(ringPercentSchema.safeParse(ringPercentDefaults), "ring percent defaults");
assertPass(
  planarCameraSchema.safeParse(planarCameraDefaults),
  "planar camera defaults",
);
assertPass(
  iconStaggerSchema.safeParse(iconStaggerDefaults),
  "icon stagger defaults",
);
assertPass(pageScrollSchema.safeParse(pageScrollDefaults), "page scroll defaults");
assertPass(
  scrollCameraSchema.safeParse(scrollCameraDefaults),
  "scroll camera defaults",
);
assertPass(
  diagramExplainSchema.safeParse(diagramExplainDefaults),
  "diagram explain defaults",
);
assertPass(
  diagramExplainSchema.safeParse(diagramExplainMatrixDefaults),
  "diagram explain matrix defaults",
);
assertPass(
  diagramExplainSchema.safeParse(diagramExplainVennDefaults),
  "diagram explain venn defaults",
);
assertPass(timelineSchema.safeParse(oralTimelineDefaults), "oral timeline as timeline");

if (cardEnd(oralTimelineDefaults.tracks.cards) !== ORAL_TIMELINE_FRAMES) {
  throw new Error("oral timeline duration does not match ORAL_TIMELINE_FRAMES");
}
if (
  oralTimelineDefaults.tracks.voice.length !== 0 ||
  oralTimelineDefaults.tracks.music.length !== 0 ||
  oralTimelineDefaults.tracks.picture.length !== 0
) {
  throw new Error("shipped oral cut must not bundle voice, music, or picture");
}
for (const clip of [
  ...oralTimelineDefaults.tracks.cards,
  ...oralTimelineDefaults.tracks.captions,
]) {
  if (clipAttachesMedia(clip)) {
    throw new Error("shipped oral cut must not set attachMedia");
  }
}
if (
  dataCompareDefaults.rows[0]?.value !== tokens.type.eyebrow ||
  dataCompareDefaults.rows[1]?.value !== tokens.type.gloss ||
  dataCompareDefaults.rows[2]?.value !== tokens.type.hero
) {
  throw new Error("data-compare rows drifted from the type ramp");
}
if (
  countUpDefaults.from !== tokens.type.eyebrow ||
  countUpDefaults.to !== tokens.type.hero
) {
  throw new Error("count-up endpoints drifted from the type ramp");
}
const insetTotal = tokens.safe.top + tokens.safe.bottom;
if (
  (tokens.safe.bottom * 100) % insetTotal !== 0 ||
  ringPercentDefaults.percent !== (tokens.safe.bottom * 100) / insetTotal
) {
  throw new Error("ring percent drifted from the safe insets");
}
if (
  calendarGridDefaults.year !== 2026 ||
  calendarGridDefaults.month !== 12 ||
  calendarGridDefaults.days.length !== 2 ||
  calendarGridDefaults.days[0] !== 2 ||
  calendarGridDefaults.days[1] !== 3
) {
  throw new Error("calendar days drifted from the gate header dates");
}
if (
  formulaStackDefaults.terms.length !== 2 ||
  formulaStackDefaults.terms[0]?.value !== tokens.safe.top ||
  formulaStackDefaults.terms[1]?.value !== tokens.safe.bottom ||
  formulaStackDefaults.terms[0]?.value + formulaStackDefaults.terms[1]?.value !==
    tokens.safe.top + tokens.safe.bottom
) {
  throw new Error("formula terms drifted from the safe insets");
}

const fixtures = path.join(examples, "fixtures");
assertFail(
  titleLockSchema.safeParse(readJson(path.join(fixtures, "emphasis-missing.json"))),
  "emphasis-missing",
);
assertFail(
  titleLockSchema.safeParse(readJson(path.join(fixtures, "emphasis-twice.json"))),
  "emphasis-twice",
);
assertFail(
  landscapeLessonSchema.safeParse(readJson(path.join(fixtures, "too-many-points.json"))),
  "too-many-points",
);
assertFail(
  timelineSchema.safeParse(readJson(path.join(fixtures, "clip-wrong-track.json"))),
  "clip-wrong-track",
);
assertFail(
  dataCompareSchema.safeParse(readJson(path.join(fixtures, "data-no-source.json"))),
  "data-no-source",
);
assertFail(
  hookQuestionSchema.safeParse(readJson(path.join(fixtures, "hook-not-question.json"))),
  "hook-not-question",
);
assertFail(
  methodCardsSchema.safeParse(readJson(path.join(fixtures, "method-too-many.json"))),
  "method-too-many",
);
assertFail(
  captionLayerSchema.safeParse(readJson(path.join(fixtures, "caption-empty.json"))),
  "caption-empty",
);
assertFail(
  promoSequenceSchema.safeParse(readJson(path.join(fixtures, "promo-too-many.json"))),
  "promo-too-many",
);
assertFail(
  introOpenSchema.safeParse(readJson(path.join(fixtures, "intro-with-index.json"))),
  "intro-with-index",
);
assertFail(
  uiFeatureWalkSchema.safeParse(readJson(path.join(fixtures, "ui-too-many.json"))),
  "ui-too-many",
);
assertFail(
  uiFeatureWalkSchema.safeParse(readJson(path.join(fixtures, "ui-device.json"))),
  "ui-device",
);
assertFail(
  typewriterLineSchema.safeParse(readJson(path.join(fixtures, "typewriter-with-index.json"))),
  "typewriter-with-index",
);
assertFail(
  maskRevealSchema.safeParse(readJson(path.join(fixtures, "mask-with-index.json"))),
  "mask-with-index",
);
assertFail(
  maskRevealSchema.safeParse(readJson(path.join(fixtures, "mask-liquid.json"))),
  "mask-liquid",
);
assertFail(
  motionPresetsSchema.safeParse(readJson(path.join(fixtures, "presets-with-index.json"))),
  "presets-with-index",
);
assertFail(
  motionPresetsSchema.safeParse(readJson(path.join(fixtures, "presets-bounce.json"))),
  "presets-bounce",
);
assertFail(
  ambientLoopSchema.safeParse(readJson(path.join(fixtures, "ambient-with-index.json"))),
  "ambient-with-index",
);
assertFail(
  ambientLoopSchema.safeParse(readJson(path.join(fixtures, "ambient-color.json"))),
  "ambient-color",
);
assertFail(
  diagramExplainSchema.safeParse(readJson(path.join(fixtures, "diagram-bars.json"))),
  "diagram-bars",
);
assertFail(
  diagramExplainSchema.safeParse(readJson(path.join(fixtures, "diagram-four-steps.json"))),
  "diagram-four-steps",
);
assertFail(
  diagramExplainSchema.safeParse(readJson(path.join(fixtures, "diagram-digit.json"))),
  "diagram-digit",
);
assertFail(
  countUpSchema.safeParse(readJson(path.join(fixtures, "count-no-source.json"))),
  "count-no-source",
);
assertFail(
  countUpSchema.safeParse(readJson(path.join(fixtures, "count-digit.json"))),
  "count-digit",
);
assertFail(
  countUpSchema.safeParse(readJson(path.join(fixtures, "count-with-index.json"))),
  "count-with-index",
);
assertFail(
  countUpSchema.safeParse(readJson(path.join(fixtures, "count-ring.json"))),
  "count-ring",
);
assertFail(
  ringPercentSchema.safeParse(readJson(path.join(fixtures, "ring-no-source.json"))),
  "ring-no-source",
);
assertFail(
  ringPercentSchema.safeParse(readJson(path.join(fixtures, "ring-digit.json"))),
  "ring-digit",
);
assertFail(
  ringPercentSchema.safeParse(readJson(path.join(fixtures, "ring-with-index.json"))),
  "ring-with-index",
);
assertFail(
  ringPercentSchema.safeParse(readJson(path.join(fixtures, "ring-calendar.json"))),
  "ring-calendar",
);
assertFail(
  ringPercentSchema.safeParse(readJson(path.join(fixtures, "ring-formula.json"))),
  "ring-formula",
);
assertFail(
  ringPercentSchema.safeParse(readJson(path.join(fixtures, "ring-bar.json"))),
  "ring-bar",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-no-source.json"))),
  "calendar-no-source",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-digit.json"))),
  "calendar-digit",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-with-index.json"))),
  "calendar-with-index",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-formula.json"))),
  "calendar-formula",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-ring.json"))),
  "calendar-ring",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-events.json"))),
  "calendar-events",
);
assertFail(
  calendarGridSchema.safeParse(readJson(path.join(fixtures, "calendar-four.json"))),
  "calendar-four",
);
assertPass(calendarGridSchema.safeParse(calendarGridDefaults), "calendar grid defaults");
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-no-source.json"))),
  "formula-no-source",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-digit.json"))),
  "formula-digit",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-with-index.json"))),
  "formula-with-index",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-calendar.json"))),
  "formula-calendar",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-ring.json"))),
  "formula-ring",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-count.json"))),
  "formula-count",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-one.json"))),
  "formula-one",
);
assertFail(
  formulaStackSchema.safeParse(readJson(path.join(fixtures, "formula-four.json"))),
  "formula-four",
);
assertPass(formulaStackSchema.safeParse(formulaStackDefaults), "formula stack defaults");
assertFail(
  planarCameraSchema.safeParse(readJson(path.join(fixtures, "planar-with-index.json"))),
  "planar-with-index",
);
assertFail(
  planarCameraSchema.safeParse(readJson(path.join(fixtures, "planar-scene.json"))),
  "planar-scene",
);
assertFail(
  planarCameraSchema.safeParse(readJson(path.join(fixtures, "planar-digit.json"))),
  "planar-digit",
);
assertFail(
  iconStaggerSchema.safeParse(readJson(path.join(fixtures, "icons-with-index.json"))),
  "icons-with-index",
);
assertFail(
  iconStaggerSchema.safeParse(readJson(path.join(fixtures, "icons-logo.json"))),
  "icons-logo",
);
assertFail(
  iconStaggerSchema.safeParse(readJson(path.join(fixtures, "icons-digit.json"))),
  "icons-digit",
);
assertFail(
  iconStaggerSchema.safeParse(readJson(path.join(fixtures, "icons-light.json"))),
  "icons-light",
);
assertFail(
  iconStaggerSchema.safeParse(readJson(path.join(fixtures, "icons-four.json"))),
  "icons-four",
);
assertFail(
  pageScrollSchema.safeParse(readJson(path.join(fixtures, "page-four.json"))),
  "page-four",
);
assertFail(
  pageScrollSchema.safeParse(readJson(path.join(fixtures, "page-camera.json"))),
  "page-camera",
);
assertFail(
  pageScrollSchema.safeParse(readJson(path.join(fixtures, "page-device.json"))),
  "page-device",
);
assertFail(
  pageScrollSchema.safeParse(readJson(path.join(fixtures, "page-digit.json"))),
  "page-digit",
);
assertFail(
  pageScrollSchema.safeParse(readJson(path.join(fixtures, "page-hover.json"))),
  "page-hover",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-four.json"))),
  "scrollcam-four",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-device.json"))),
  "scrollcam-device",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-window.json"))),
  "scrollcam-window",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-digit.json"))),
  "scrollcam-digit",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-planar.json"))),
  "scrollcam-planar",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-hover.json"))),
  "scrollcam-hover",
);
assertFail(
  scrollCameraSchema.safeParse(readJson(path.join(fixtures, "scrollcam-page.json"))),
  "scrollcam-page",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-phone.json"))),
  "device-phone",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-laptop.json"))),
  "device-laptop",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-perspective.json"))),
  "device-perspective",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-radius.json"))),
  "device-radius",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-walk.json"))),
  "device-walk",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-four.json"))),
  "device-four",
);
assertFail(
  deviceFrameSchema.safeParse(readJson(path.join(fixtures, "device-digit.json"))),
  "device-digit",
);
assertPass(
  deviceFrameSchema.safeParse(deviceFrameDefaults),
  "device-frame defaults",
);
assertPass(
  timelineSchema.safeParse(readJson(path.join(fixtures, "oral-long-take.json"))),
  "oral-long-take still matches the timeline contract",
);
assertFail(
  oralCutSchema.safeParse(readJson(path.join(fixtures, "oral-long-take.json"))),
  "oral-long-take",
);
assertPass(
  timelineSchema.safeParse(readJson(path.join(fixtures, "oral-picture.json"))),
  "oral-picture still matches the timeline contract",
);
assertFail(
  oralCutSchema.safeParse(readJson(path.join(fixtures, "oral-picture.json"))),
  "oral-picture",
);
assertPass(
  timelineSchema.safeParse(readJson(path.join(fixtures, "oral-gap.json"))),
  "oral-gap still matches the timeline contract",
);
assertFail(
  oralCutSchema.safeParse(readJson(path.join(fixtures, "oral-gap.json"))),
  "oral-gap",
);

const paper = "#F4F1EA";
for (const value of Object.values(tokens.color)) {
  if (value.toUpperCase() === paper) {
    throw new Error(`token ${value} is the banned paper ground`);
  }
}

for (const file of [...walk(path.join(root, "src")), ...walk(examples)]) {
  const source = readFileSync(file, "utf8");
  for (const phrase of bannedInPicture) {
    if (source.includes(phrase)) {
      throw new Error(`${path.relative(root, file)} contains banned copy: ${phrase}`);
    }
  }
}

console.log("examples, schemas, and picture copy passed");

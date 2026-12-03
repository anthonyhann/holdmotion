import {Composition} from "remotion";
import {ChapterBumper} from "./components/ChapterBumper";
import {SafeFrame} from "./components/SafeFrame";
import {
  captionLayerDefaults,
  chapterBumperDefaults,
  dataCompareDefaults,
  hookQuestionDefaults,
  landscapeLessonDefaults,
  methodCardsDefaults,
  oralTimelineDefaults,
  portraitExplainDefaults,
  introOpenDefaults,
  promoSequenceDefaults,
  uiFeatureWalkDefaults,
  typewriterDefaults,
  maskRevealDefaults,
  motionPresetsDefaults,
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
  spaceOnelongtakeDefaults,
  titleLockDefaults,
  typeLockupDefaults,
} from "./content/defaults";
import {
  captionLayerSchema,
  chapterBumperSchema,
  dataCompareSchema,
  hookQuestionSchema,
  landscapeLessonSchema,
  methodCardsSchema,
  oralCutSchema,
  portraitExplainSchema,
  introOpenSchema,
  promoSequenceSchema,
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
  spaceOnelongtakeSchema,
  titleLockSchema,
  type ChapterBumperProps,
} from "./content/schemas";
import {
  CAPTION_LAYER_FRAMES,
  CHAPTER_BUMPER_FRAMES,
  DATA_COMPARE_FRAMES,
  FPS,
  HEIGHT,
  HOOK_QUESTION_FRAMES,
  LANDSCAPE_LESSON_FRAMES,
  METHOD_CARDS_FRAMES,
  ORAL_TIMELINE_FRAMES,
  PORTRAIT_EXPLAIN_FRAMES,
  PORTRAIT_HEIGHT,
  PORTRAIT_WIDTH,
  INTRO_OPEN_FRAMES,
  PROMO_SEQUENCE_FRAMES,
  UI_FEATURE_WALK_FRAMES,
  TYPEWRITER_FRAMES,
  MASK_REVEAL_FRAMES,
  MOTION_PRESETS_FRAMES,
  AMBIENT_LOOP_FRAMES,
  COUNT_UP_FRAMES,
  RING_PERCENT_FRAMES,
  CALENDAR_GRID_FRAMES,
  FORMULA_STACK_FRAMES,
  PLANAR_CAMERA_FRAMES,
  ICON_STAGGER_FRAMES,
  PAGE_SCROLL_FRAMES,
  SCROLL_CAMERA_FRAMES,
  DEVICE_FRAME_FRAMES,
  DIAGRAM_EXPLAIN_FRAMES,
  SAFE_FRAME_FRAMES,
  SPACE_ONELONGTAKE_FRAMES,
  TITLE_LOCK_FRAMES,
  TYPE_LOCKUP_FRAMES,
  WIDTH,
} from "./content/timing";
import {CaptionLayerPreview} from "./previews/CaptionLayerPreview";
import {SafeFramePreview} from "./previews/SafeFramePreview";
import {TypewriterLinePreview} from "./previews/TypewriterLinePreview";
import {MaskRevealPreview} from "./previews/MaskRevealPreview";
import {MotionPresetsPreview} from "./previews/MotionPresetsPreview";
import {AmbientLoopPreview} from "./previews/AmbientLoopPreview";
import {CountUpPreview} from "./previews/CountUpPreview";
import {RingPercentPreview} from "./previews/RingPercentPreview";
import {CalendarGridPreview} from "./previews/CalendarGridPreview";
import {FormulaStackPreview} from "./previews/FormulaStackPreview";
import {PlanarCameraPreview} from "./previews/PlanarCameraPreview";
import {IconStaggerPreview} from "./previews/IconStaggerPreview";
import {DeviceFramePreview} from "./previews/DeviceFramePreview";
import {PageScroll} from "./templates/page-scroll/PageScroll";
import {ScrollCamera} from "./templates/scroll-camera/ScrollCamera";
import {DataCompare} from "./templates/data-compare/DataCompare";
import {DiagramExplain} from "./templates/diagram-explain/DiagramExplain";
import {HookQuestion} from "./templates/hook-question/HookQuestion";
import {LandscapeLesson} from "./templates/landscape-lesson/LandscapeLesson";
import {MethodCards} from "./templates/method-cards/MethodCards";
import {
  calculateOralMetadata,
  OralTimeline,
} from "./templates/oral-timeline/OralTimeline";
import {PortraitExplain} from "./templates/portrait-explain/PortraitExplain";
import {IntroOpen} from "./templates/intro-open/IntroOpen";
import {PromoSequence} from "./templates/promo-sequence/PromoSequence";
import {UiFeatureWalk} from "./templates/ui-feature-walk/UiFeatureWalk";
import {SpaceOnelongtake} from "./templates/space-onelongtake/SpaceOnelongtake";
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
      <Composition
        id="portrait-explain"
        component={PortraitExplain}
        schema={portraitExplainSchema}
        defaultProps={portraitExplainDefaults}
        durationInFrames={PORTRAIT_EXPLAIN_FRAMES}
        fps={FPS}
        width={PORTRAIT_WIDTH}
        height={PORTRAIT_HEIGHT}
      />
      <Composition
        id="method-cards"
        component={MethodCards}
        schema={methodCardsSchema}
        defaultProps={methodCardsDefaults}
        durationInFrames={METHOD_CARDS_FRAMES}
        {...frame}
      />
      <Composition
        id="data-compare"
        component={DataCompare}
        schema={dataCompareSchema}
        defaultProps={dataCompareDefaults}
        durationInFrames={DATA_COMPARE_FRAMES}
        {...frame}
      />
      <Composition
        id="HookQuestionLockup"
        component={HookQuestion}
        schema={hookQuestionSchema}
        defaultProps={hookQuestionDefaults}
        durationInFrames={HOOK_QUESTION_FRAMES}
        {...frame}
      />
      <Composition
        id="CaptionLayer"
        component={CaptionLayerPreview}
        schema={captionLayerSchema}
        defaultProps={captionLayerDefaults}
        durationInFrames={CAPTION_LAYER_FRAMES}
        {...frame}
      />
      <Composition
        id="oral-timeline"
        component={OralTimeline}
        schema={oralCutSchema}
        defaultProps={oralTimelineDefaults}
        calculateMetadata={calculateOralMetadata}
        durationInFrames={ORAL_TIMELINE_FRAMES}
        {...frame}
      />
      <Composition
        id="space-onelongtake"
        component={SpaceOnelongtake}
        schema={spaceOnelongtakeSchema}
        defaultProps={spaceOnelongtakeDefaults}
        durationInFrames={SPACE_ONELONGTAKE_FRAMES}
        {...frame}
      />
      <Composition
        id="promo-sequence"
        component={PromoSequence}
        schema={promoSequenceSchema}
        defaultProps={promoSequenceDefaults}
        durationInFrames={PROMO_SEQUENCE_FRAMES}
        {...frame}
      />
      <Composition
        id="intro-open"
        component={IntroOpen}
        schema={introOpenSchema}
        defaultProps={introOpenDefaults}
        durationInFrames={INTRO_OPEN_FRAMES}
        {...frame}
      />
      <Composition
        id="ui-feature-walk"
        component={UiFeatureWalk}
        schema={uiFeatureWalkSchema}
        defaultProps={uiFeatureWalkDefaults}
        durationInFrames={UI_FEATURE_WALK_FRAMES}
        {...frame}
      />
      <Composition
        id="TypewriterLine"
        component={TypewriterLinePreview}
        schema={typewriterLineSchema}
        defaultProps={typewriterDefaults}
        durationInFrames={TYPEWRITER_FRAMES}
        {...frame}
      />
      <Composition
        id="MaskReveal"
        component={MaskRevealPreview}
        schema={maskRevealSchema}
        defaultProps={maskRevealDefaults}
        durationInFrames={MASK_REVEAL_FRAMES}
        {...frame}
      />
      <Composition
        id="MotionPresets"
        component={MotionPresetsPreview}
        schema={motionPresetsSchema}
        defaultProps={motionPresetsDefaults}
        durationInFrames={MOTION_PRESETS_FRAMES}
        {...frame}
      />
      <Composition
        id="AmbientLoop"
        component={AmbientLoopPreview}
        schema={ambientLoopSchema}
        defaultProps={ambientLoopDefaults}
        durationInFrames={AMBIENT_LOOP_FRAMES}
        {...frame}
      />
      <Composition
        id="diagram-explain"
        component={DiagramExplain}
        schema={diagramExplainSchema}
        defaultProps={diagramExplainDefaults}
        durationInFrames={DIAGRAM_EXPLAIN_FRAMES}
        {...frame}
      />
      <Composition
        id="CountUp"
        component={CountUpPreview}
        schema={countUpSchema}
        defaultProps={countUpDefaults}
        durationInFrames={COUNT_UP_FRAMES}
        {...frame}
      />
      <Composition
        id="RingPercent"
        component={RingPercentPreview}
        schema={ringPercentSchema}
        defaultProps={ringPercentDefaults}
        durationInFrames={RING_PERCENT_FRAMES}
        {...frame}
      />
      <Composition
        id="CalendarGrid"
        component={CalendarGridPreview}
        schema={calendarGridSchema}
        defaultProps={calendarGridDefaults}
        durationInFrames={CALENDAR_GRID_FRAMES}
        {...frame}
      />
      <Composition
        id="FormulaStack"
        component={FormulaStackPreview}
        schema={formulaStackSchema}
        defaultProps={formulaStackDefaults}
        durationInFrames={FORMULA_STACK_FRAMES}
        {...frame}
      />
      <Composition
        id="PlanarCamera"
        component={PlanarCameraPreview}
        schema={planarCameraSchema}
        defaultProps={planarCameraDefaults}
        durationInFrames={PLANAR_CAMERA_FRAMES}
        {...frame}
      />
      <Composition
        id="IconStagger"
        component={IconStaggerPreview}
        schema={iconStaggerSchema}
        defaultProps={iconStaggerDefaults}
        durationInFrames={ICON_STAGGER_FRAMES}
        {...frame}
      />
      <Composition
        id="page-scroll"
        component={PageScroll}
        schema={pageScrollSchema}
        defaultProps={pageScrollDefaults}
        durationInFrames={PAGE_SCROLL_FRAMES}
        {...frame}
      />
      <Composition
        id="scroll-camera"
        component={ScrollCamera}
        schema={scrollCameraSchema}
        defaultProps={scrollCameraDefaults}
        durationInFrames={SCROLL_CAMERA_FRAMES}
        {...frame}
      />
      <Composition
        id="DeviceFrame"
        component={DeviceFramePreview}
        schema={deviceFrameSchema}
        defaultProps={deviceFrameDefaults}
        durationInFrames={DEVICE_FRAME_FRAMES}
        {...frame}
      />
    </>
  );
};

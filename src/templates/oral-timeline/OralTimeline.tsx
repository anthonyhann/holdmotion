import {AbsoluteFill, Audio, Sequence} from "remotion";
import type {CalculateMetadataFunction} from "remotion";
import {CaptionLayer} from "../../components/CaptionLayer";
import {cardEnd, clipAttachesMedia} from "../../content/cut";
import {
  captionLayerSchema,
  dataCompareSchema,
  hookQuestionSchema,
  landscapeLessonSchema,
  methodCardsSchema,
  titleLockSchema,
  type OralCut,
  type TimelineClip,
} from "../../content/schemas";
import {tokens} from "../../tokens";
import {DataCompare} from "../data-compare/DataCompare";
import {HookQuestion} from "../hook-question/HookQuestion";
import {LandscapeLesson} from "../landscape-lesson/LandscapeLesson";
import {MethodCards} from "../method-cards/MethodCards";
import {TitleLock} from "../title-lock/TitleLock";

const renderCard = (clip: TimelineClip) => {
  switch (clip.templateId) {
    case "title-lock":
      return <TitleLock {...titleLockSchema.parse(clip.props)} />;
    case "landscape-lesson":
      return <LandscapeLesson {...landscapeLessonSchema.parse(clip.props)} />;
    case "method-cards":
      return <MethodCards {...methodCardsSchema.parse(clip.props)} />;
    case "data-compare":
      return <DataCompare {...dataCompareSchema.parse(clip.props)} />;
    case "HookQuestionLockup":
      return <HookQuestion {...hookQuestionSchema.parse(clip.props)} />;
    default:
      throw new Error(
        `oral-timeline cannot render template ${clip.templateId ?? "(missing)"}`,
      );
  }
};

const renderCaption = (clip: TimelineClip) => {
  const props = captionLayerSchema.parse(clip.props);
  return <CaptionLayer {...props} />;
};

/**
 * Hard-cut cards, optional caption lines, optional audio.
 * Audio mounts only when a clip sets props.attachMedia. No file is shipped.
 */
export const OralTimeline = (timeline: OralCut) => {
  const media = [...timeline.tracks.voice, ...timeline.tracks.music];
  return (
    <AbsoluteFill style={{backgroundColor: tokens.color.field}}>
      {timeline.tracks.cards.map((clip) => (
        <Sequence
          key={`card-${clip.from}-${clip.templateId}`}
          name={clip.templateId}
          from={clip.from}
          durationInFrames={clip.durationInFrames}
          trimBefore={clip.trimBefore}
          playbackRate={clip.playbackRate}
          premountFor={0}
        >
          {renderCard(clip)}
        </Sequence>
      ))}
      {timeline.tracks.captions.map((clip) => (
        <Sequence
          key={`caption-${clip.from}`}
          name="CaptionLayer"
          from={clip.from}
          durationInFrames={clip.durationInFrames}
          premountFor={0}
        >
          {renderCaption(clip)}
        </Sequence>
      ))}
      {media.map((clip) =>
        clipAttachesMedia(clip) ? (
          <Sequence
            key={`media-${clip.track}-${clip.from}`}
            name={clip.track}
            from={clip.from}
            durationInFrames={clip.durationInFrames}
            premountFor={0}
          >
            <Audio
              src={clip.src}
              trimBefore={clip.trimBefore}
              playbackRate={clip.playbackRate}
            />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};

export const calculateOralMetadata: CalculateMetadataFunction<OralCut> = ({
  props,
}) => {
  return {
    durationInFrames: cardEnd(props.tracks.cards),
  };
};

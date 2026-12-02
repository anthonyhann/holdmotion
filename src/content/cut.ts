/** Empty hard cut holds a blank field. It is not a finished oral film. */
export const EMPTY_CUT_FRAMES = 30;

export const cardEnd = (
  cards: readonly {from: number; durationInFrames: number}[],
) => {
  if (cards.length === 0) {
    return EMPTY_CUT_FRAMES;
  }
  return cards.reduce(
    (max, clip) => Math.max(max, clip.from + clip.durationInFrames),
    0,
  );
};

/** True only when the caller opts in. The shipped examples never do. */
export const clipAttachesMedia = (clip: {props?: Record<string, unknown>}) =>
  clip.props?.attachMedia === true;

/** Logical ids for templates and inline captions. They are not media files. */
export const isReservedSrc = (src: string) =>
  src.startsWith("template:") || src.startsWith("inline:");

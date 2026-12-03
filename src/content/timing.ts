export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SAFE_FRAME_FRAMES = 60;
export const TYPE_LOCKUP_FRAMES = 120;
export const CHAPTER_BUMPER_FRAMES = 90;
export const TITLE_LOCK_FRAMES = 150;

/** Bumper holds, then a hard cut into the lesson. No dissolve. */
export const BUMPER_FRAMES = 75;
export const LESSON_FRAMES = 165;
export const LANDSCAPE_LESSON_FRAMES = BUMPER_FRAMES + LESSON_FRAMES;

/** Vertical explain uses the same hard cut. The frame itself is 1080×1920. */
export const PORTRAIT_WIDTH = 1080;
export const PORTRAIT_HEIGHT = 1920;
export const PORTRAIT_EXPLAIN_FRAMES = LANDSCAPE_LESSON_FRAMES;

export const METHOD_CARDS_FRAMES = 150;
export const DATA_COMPARE_FRAMES = 150;
export const HOOK_QUESTION_FRAMES = 120;
export const CAPTION_LAYER_FRAMES = 60;

/** Oral hard cut: title holds, then cards. No voice file is attached. */
export const ORAL_CARD_A_FRAMES = 90;
export const ORAL_CARD_B_FRAMES = 150;
export const ORAL_TIMELINE_FRAMES = ORAL_CARD_A_FRAMES + ORAL_CARD_B_FRAMES;

/** One continuous camera. It holds from frame 180 through frame 240. */
export const SPACE_ONELONGTAKE_FRAMES = 240;

/** Promo beats settle by frame 90. The tail through 180 is a hold. */
export const PROMO_SEQUENCE_FRAMES = 180;

/** Black open until frame 36. The title lock is home by frame 81. The tail holds. */
export const INTRO_OPEN_FRAMES = 180;

/** Walk beats settle by frame 90. The tail through 180 is a hold. */
export const UI_FEATURE_WALK_FRAMES = 180;

/** Typewriter proof. The last line is home well before frame 180. */
export const TYPEWRITER_FRAMES = 180;

/** Mask proof. The wipe is open at frame 48. The tail through 180 is a hold. */
export const MASK_REVEAL_FRAMES = 180;

/** Preset proof. Every preset rests at frame 54. The tail through 180 is a hold. */
export const MOTION_PRESETS_FRAMES = 180;

/**
 * Two periods of phase-drift. Frame 90 is the seam, the same phase as frame 0.
 * A later frame at another phase is not a hold.
 */
export const AMBIENT_LOOP_FRAMES = 180;

/**
 * Diagram beats. Flow rests at frame 90, the matrix at frame 120, the Venn at frame 48.
 * The tail through 180 is a hold.
 */
export const DIAGRAM_EXPLAIN_FRAMES = 180;

/** Count settles at frame 48. The tail through 180 is a hold. */
export const COUNT_UP_FRAMES = 180;

/** Ring fills by frame 48. The tail through 180 is a hold. */
export const RING_PERCENT_FRAMES = 180;

/** Calendar marks settle by frame 60 when two days are shown. The tail holds. */
export const CALENDAR_GRID_FRAMES = 180;

/** Formula terms settle by frame 60 when two addends are shown. The tail holds. */
export const FORMULA_STACK_FRAMES = 180;

/** Planar camera settles at frame 48. The tail through 180 is a hold. */
export const PLANAR_CAMERA_FRAMES = 180;

/** Icon pops settle by frame 90. The tail through 180 is a hold. */
export const ICON_STAGGER_FRAMES = 180;

/** Page scroll settles by frame 90. The tail through 180 is a hold. */
export const PAGE_SCROLL_FRAMES = 180;

/** Scroll camera settles by frame 90. The tail through 180 is a hold. */
export const SCROLL_CAMERA_FRAMES = 180;

/** Device frame holds the overlay walk. The walk settles by frame 90. */
export const DEVICE_FRAME_FRAMES = 180;

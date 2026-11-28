// src/constants/index.ts
// App-wide constants

/** AsyncStorage key namespace */
export const STORAGE_NAMESPACE = '@TripJournal';

/** Maximum photo size quality (0-1) */
export const PHOTO_QUALITY = 0.8;

/** Photo aspect ratio for consistent display */
export const PHOTO_ASPECT: [number, number] = [16, 9];

/** Maximum number of tags per trip */
export const MAX_TAGS = 8;

/** Maximum title length */
export const MAX_TITLE_LENGTH = 100;

/** Maximum notes length */
export const MAX_NOTES_LENGTH = 2000;

/** Default notification hour (8 PM) */
export const DEFAULT_REMINDER_HOUR = 20;

/** Default notification minute */
export const DEFAULT_REMINDER_MINUTE = 0;

/** Minimum tap target size (px) per iOS HIG */
export const MIN_TAP_TARGET = 44;

/** Animation durations in ms */
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

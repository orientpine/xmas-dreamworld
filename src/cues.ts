/** Seconds at which each part of the ending begins, one after another; the carol is arranged to the same table. */
export const CUES = { stars: 0, lit: 6, wave: 13.7, writing: 23, fireworks: 40, aurora: 63.5, gifts: 73, ride: 85.5, moon: 130.5, end: 145 } as const;

/** One four-beat bar of the sleigh song. */
export const BAR = (CUES.moon - CUES.ride) / 32;

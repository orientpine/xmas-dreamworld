/** One three-beat bar of the carol. */
export const BAR = 1.9;
/** The first of three verses, 24 bars each; every scene begins on a phrase of the song. */
export const SONG = 6.1;
const phrase = (n: number) => SONG + n * 4 * BAR;
/** Seconds at which each part of the ending begins, one after another. */
export const CUES = {
  stars: 0, lit: SONG, wave: phrase(1), writing: phrase(2), fireworks: phrase(4), aurora: phrase(7), gifts: phrase(8),
  landing: phrase(9) - 0.6, boarding: phrase(10) - 2.8, ride: phrase(10), moon: phrase(16), end: phrase(18) + 1.2,
};

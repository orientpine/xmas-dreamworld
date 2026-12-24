/** One three-beat bar of the carol. */
export const BAR = 1.9;
/** The first of three verses, the second of them a phrase shorter; every scene begins on a phrase of the song. */
export const SONG = 6.1;
const phrase = (n: number) => SONG + n * 4 * BAR;
/** Seconds at which each part of the ending begins, one after another. */
export const CUES = {
  stars: 0, lit: SONG, wave: phrase(1), writing: phrase(2), fireworks: phrase(4), gifts: phrase(7),
  landing: phrase(8) - 0.6, boarding: phrase(9) - 2.8, ride: phrase(9), moon: phrase(15), end: phrase(17) + 1.2,
};

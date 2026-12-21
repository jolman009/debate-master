/** A rectangle or point given as fractions (0 to 1) of the screenshot. */
export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export type Scene = {
  id: string;
  /**
   * title = big text card, brand = logo reveal, shot = app screenshot,
   * list = animated checklist, end = call-to-action card.
   */
  kind: "title" | "brand" | "shot" | "list" | "end";
  section: string;
  seconds: number;
  headline: string;
  eyebrow?: string;
  /** Part of the headline to underline in gold. */
  emphasis?: string;
  sub?: string;
  items?: string[];
  url?: string;
  /** Screenshot file name inside public/shots. */
  shot?: string;
  label?: string;
  /** Area the camera zooms towards and outlines. */
  focus?: Rect;
  callout?: string;
  /** Where the pointer clicks. */
  click?: Point;
  /** Narration, one caption per sentence. */
  voice: string[];
  /** Length of the narration clip in seconds, written by `npm run captions`. */
  voiceSeconds?: number;
  /** Optional spelling for text-to-speech when it differs from the caption. */
  say?: string;
};

export type Script = {
  id: string;
  title: string;
  width: number;
  height: number;
  fps: number;
  /** Narration clips are public/audio/<audioPrefix>-<scene id>.mp3 */
  audioPrefix: string;
  scenes: Scene[];
};

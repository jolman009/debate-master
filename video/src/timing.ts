import type { Scene, Script } from "./types";

export type Cue = { start: number; end: number; text: string };
export type TimedScene = { scene: Scene; start: number; end: number };

/** Narration starts this long after its scene begins. */
export const VOICE_LEAD = 0.35;
/** Without a measured clip length, captions stop this long before the scene ends. */
const TAIL = 0.45;

export const totalSeconds = (script: Script): number =>
  script.scenes.reduce((sum, s) => sum + s.seconds, 0);

export const timeScenes = (script: Script): TimedScene[] => {
  let t = 0;
  return script.scenes.map((scene) => {
    const start = t;
    t += scene.seconds;
    return { scene, start, end: t };
  });
};

const words = (text: string) => text.trim().split(/\s+/).length;

/**
 * One caption per narration sentence. Sentences share their scene's time
 * in proportion to their length, so longer lines stay on screen longer.
 * The video's burned-in captions and the .srt files both come from here.
 */
export const captionCues = (script: Script): Cue[] => {
  const cues: Cue[] = [];
  for (const { scene, start, end } of timeScenes(script)) {
    // With a narration clip, captions follow its measured length.
    const span = scene.voiceSeconds ?? end - start - VOICE_LEAD - TAIL;
    const weights = scene.voice.map((v) => words(v) + 1);
    const total = weights.reduce((a, b) => a + b, 0);
    let t = start + VOICE_LEAD;
    scene.voice.forEach((text, i) => {
      const len = (span * weights[i]) / total;
      const last = i === scene.voice.length - 1;
      // The last caption lingers briefly so it can be finished.
      cues.push({ start: t, end: last ? Math.min(end - 0.05, t + len + 0.6) : t + len, text });
      t += len;
    });
  }
  return cues;
};

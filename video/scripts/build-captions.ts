/**
 * Writes the caption and narration files from the scene scripts, so they
 * always match what the video shows:
 *
 *   captions/<id>.srt             upload alongside the video
 *   captions/<id>-voiceover.txt   paste into a text-to-speech tool or read aloud
 *
 * It also measures any narration clips in public/audio and saves each
 * clip's length back into the script as `voiceSeconds`, which keeps the
 * captions in step with the voice.
 *
 * Run with: npm run captions
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { captionCues, timeScenes, totalSeconds, VOICE_LEAD } from "../src/timing";
import type { Script } from "../src/types";

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "captions");
mkdirSync(outDir, { recursive: true });

const clipSeconds = (file: string): number | undefined => {
  if (!existsSync(file)) return undefined;
  const out = execFileSync(
    "npx",
    ["remotion", "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file],
    { cwd: root, encoding: "utf8" },
  );
  const seconds = Number(out.trim().split("\n").pop());
  return Number.isFinite(seconds) ? Math.round(seconds * 100) / 100 : undefined;
};

const stamp = (t: number) => {
  const ms = Math.round(t * 1000);
  const pad = (n: number, len = 2) => String(n).padStart(len, "0");
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
};

/** Break a caption into lines of at most 42 characters, the usual subtitle limit. */
const wrap = (text: string) => {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= 42) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.join("\n");
};

for (const name of ["main", "social"]) {
  const file = path.join(root, "src", "data", `${name}.json`);
  const script = JSON.parse(readFileSync(file, "utf8")) as Script;

  for (const scene of script.scenes) {
    const seconds = clipSeconds(path.join(root, "public", "audio", `${script.audioPrefix}-${scene.id}.mp3`));
    if (seconds === undefined) delete scene.voiceSeconds;
    else {
      scene.voiceSeconds = seconds;
      if (VOICE_LEAD + seconds > scene.seconds) {
        console.warn(`! ${script.id}/${scene.id}: narration (${seconds}s) is longer than the scene (${scene.seconds}s)`);
      }
    }
  }
  writeFileSync(file, JSON.stringify(script, null, 2) + "\n");

  const srt = captionCues(script)
    .map((cue, i) => `${i + 1}\n${stamp(cue.start)} --> ${stamp(cue.end)}\n${wrap(cue.text)}\n`)
    .join("\n");
  writeFileSync(path.join(outDir, `${script.id}.srt`), srt);

  const voiceover = timeScenes(script)
    .map(({ scene, start }) => `[${stamp(start).slice(3, 8)}] ${scene.say ?? scene.voice.join(" ")}`)
    .join("\n\n");
  writeFileSync(path.join(outDir, `${script.id}-voiceover.txt`), voiceover + "\n");

  console.log(`${script.id}: ${totalSeconds(script).toFixed(1)}s, ${script.scenes.length} scenes`);
}

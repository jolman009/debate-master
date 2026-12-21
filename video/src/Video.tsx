import { getStaticFiles } from "@remotion/studio";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions } from "./components/Captions";
import { Background, ProgressBar } from "./components/Chrome";
import { BrandScene, EndScene, ListScene, ShotScene, TitleScene } from "./components/Scenes";
import { VOICE_LEAD, captionCues, timeScenes } from "./timing";
import type { Script } from "./types";

const sceneComponents = {
  title: TitleScene,
  brand: BrandScene,
  shot: ShotScene,
  list: ListScene,
  end: EndScene,
};

export const Video = ({ script }: { script: Script }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const portrait = height > width;

  // Anything in the public folder is picked up automatically: screenshots,
  // narration clips and an optional music bed. Missing files are skipped.
  const files = new Set(getStaticFiles().map((f) => f.name));
  const cues = captionCues(script);

  return (
    <AbsoluteFill>
      <Background />

      {timeScenes(script).map(({ scene, start, end }) => {
        const Component = sceneComponents[scene.kind];
        const from = Math.round(start * fps);
        const voice = `audio/${script.audioPrefix}-${scene.id}.mp3`;
        return (
          <Sequence key={scene.id} name={scene.id} from={from} durationInFrames={Math.round(end * fps) - from}>
            <Component scene={scene} portrait={portrait} hasShot={files.has(`shots/${scene.shot}`)} />
            {files.has(voice) ? (
              <Sequence from={Math.round(VOICE_LEAD * fps)} layout="none">
                <Audio src={staticFile(voice)} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}

      {files.has("audio/music.mp3") ? <Audio src={staticFile("audio/music.mp3")} volume={0.1} loop /> : null}

      <Captions cues={cues} portrait={portrait} />
      <ProgressBar progress={frame / durationInFrames} top={portrait} />
    </AbsoluteFill>
  );
};

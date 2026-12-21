import { Composition } from "remotion";
import "./fonts";
import { Video } from "./Video";
import mainScript from "./data/main.json";
import socialScript from "./data/social.json";
import { totalSeconds } from "./timing";
import type { Script } from "./types";

const scripts = [mainScript, socialScript] as Script[];

export const Root = () => (
  <>
    {scripts.map((script) => (
      <Composition
        key={script.id}
        id={script.id}
        component={Video}
        width={script.width}
        height={script.height}
        fps={script.fps}
        durationInFrames={Math.round(totalSeconds(script) * script.fps)}
        defaultProps={{ script }}
      />
    ))}
  </>
);

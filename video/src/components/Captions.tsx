import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Cue } from "../timing";
import { theme } from "../theme";

/**
 * Burned-in captions. White text on a near-solid navy plate gives a
 * contrast ratio above 15:1, well past the 4.5:1 accessibility minimum.
 */
export const Captions = ({ cues, portrait }: { cues: Cue[]; portrait: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        // Portrait keeps clear of the app buttons social platforms draw
        // over the bottom of vertical video.
        bottom: portrait ? 350 : 34,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: portrait ? 940 : 1500,
          textAlign: "center",
          fontFamily: theme.ui,
          fontWeight: 600,
          fontSize: portrait ? 46 : 38,
          lineHeight: 1.25,
          color: theme.text,
          backgroundColor: "rgba(10,10,26,0.94)",
          border: "2px solid rgba(255,255,255,0.22)",
          borderRadius: 14,
          padding: portrait ? "18px 30px" : "12px 28px",
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};

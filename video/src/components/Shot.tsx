import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Scene } from "../types";
import { theme } from "../theme";

// Screenshots are captured at 1440x900 (16:10). Everything inside the
// "layer" is positioned on this base size, then the camera scales it.
const LW = 1280;
const LH = 800;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

type Props = {
  scene: Scene;
  /** Visible window size in pixels. */
  width: number;
  height: number;
  /** False when the screenshot file is not in public/shots yet. */
  hasShot: boolean;
  /** Portrait cut: start close in and drift, no pointer or callout. */
  simple?: boolean;
};

export const Shot = ({ scene, width, height, hasShot, simple = false }: Props) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames: d } = useVideoConfig();
  const focus = scene.focus ?? { x: 0, y: 0, w: 1, h: 1 };

  // Camera: from the whole screen to the focus area.
  const cover = Math.max(width / LW, height / LH);
  const fit = Math.min(width / (focus.w * LW), height / (focus.h * LH)) * 0.86;
  const zoomed = clamp(fit, cover, cover * (simple ? 1.9 : 1.45));
  const p = simple
    ? interpolate(frame, [0, d], [0.75, 1], { extrapolateRight: "clamp" })
    : interpolate(frame, [d * 0.16, d * 0.16 + 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });
  const s = lerp(cover, zoomed, p);
  const cx = lerp(0.5, focus.x + focus.w / 2, p) * LW;
  const cy = lerp(0.5, focus.y + focus.h / 2, p) * LH;
  const tx = clamp(width / 2 - cx * s, width - LW * s, 0);
  const ty = clamp(height / 2 - cy * s, height - LH * s, 0);

  // Outline and callout arrive once the camera has settled.
  const ringIn = spring({ frame: frame - (d * 0.16 + 22), fps, config: { damping: 200 } });
  const pulse = 1 + Math.sin(frame / 7) * 0.15;
  const calloutIn = spring({ frame: frame - (d * 0.16 + 34), fps, config: { damping: 200 } });
  const calloutBelow = focus.y + focus.h < 0.78;

  // Pointer glides in, then clicks.
  const click = scene.click;
  const clickFrame = Math.round(d * 0.7);
  const move = interpolate(frame, [clickFrame - 24, clickFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ripple = interpolate(frame, [clickFrame, clickFrame + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const press = frame >= clickFrame && frame < clickFrame + 5 ? 0.85 : 1;

  return (
    <div style={{ width, height, overflow: "hidden", position: "relative", backgroundColor: theme.surface }}>
      <div
        style={{
          position: "absolute",
          width: LW,
          height: LH,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
        }}
      >
        {hasShot && scene.shot ? (
          <Img
            src={staticFile(`shots/${scene.shot}`)}
            style={{ width: LW, height: LH, objectFit: "cover", objectPosition: "top center" }}
          />
        ) : (
          <MissingShot file={scene.shot ?? ""} headline={scene.headline} />
        )}

        {!simple ? (
          <div
            style={{
              position: "absolute",
              left: focus.x * LW,
              top: focus.y * LH,
              width: focus.w * LW,
              height: focus.h * LH,
              borderRadius: 14,
              border: `4px solid ${theme.accent}`,
              boxShadow: `0 0 0 ${6 * pulse}px rgba(251,191,36,0.28)`,
              opacity: ringIn,
              transform: `scale(${lerp(1.06, 1, ringIn)})`,
            }}
          />
        ) : null}

        {!simple && scene.callout ? (
          <div
            style={{
              position: "absolute",
              left: focus.x * LW,
              width: focus.w * LW,
              top: calloutBelow ? (focus.y + focus.h) * LH + 14 : undefined,
              bottom: calloutBelow ? undefined : (1 - focus.y) * LH + 14,
              display: "flex",
              justifyContent: "center",
              opacity: calloutIn,
              transform: `translateY(${lerp(calloutBelow ? -10 : 10, 0, calloutIn)}px)`,
            }}
          >
            <div
              style={{
                fontFamily: theme.ui,
                fontWeight: 700,
                fontSize: 22,
                color: theme.onAccent,
                backgroundColor: theme.accent,
                borderRadius: 10,
                padding: "8px 16px",
                whiteSpace: "nowrap",
                boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
              }}
            >
              {scene.callout}
            </div>
          </div>
        ) : null}

        {!simple && click ? (
          <>
            <div
              style={{
                position: "absolute",
                left: click.x * LW - 30,
                top: click.y * LH - 30,
                width: 60,
                height: 60,
                borderRadius: 30,
                border: `4px solid ${theme.text}`,
                opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
                transform: `scale(${0.3 + ripple})`,
              }}
            />
            <svg
              width={34}
              height={34}
              viewBox="0 0 24 24"
              style={{
                position: "absolute",
                left: lerp(click.x * LW + 150, click.x * LW, move),
                top: lerp(click.y * LH + 110, click.y * LH, move),
                opacity: interpolate(frame, [clickFrame - 24, clickFrame - 16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${press})`,
                transformOrigin: "0 0",
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.6))",
              }}
            >
              <path d="M3 2l7 19 2.6-7.4L20 11z" fill="#fff" stroke="#0A0A1A" strokeWidth={1.5} strokeLinejoin="round" />
            </svg>
          </>
        ) : null}
      </div>
    </div>
  );
};

/** Stand-in drawn until the real screenshot is added to public/shots. */
const MissingShot = ({ file, headline }: { file: string; headline: string }) => (
  <div
    style={{
      width: LW,
      height: LH,
      boxSizing: "border-box",
      border: `4px dashed ${theme.border}`,
      backgroundColor: theme.surface,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 14,
      fontFamily: theme.ui,
      color: theme.muted,
    }}
  >
    <div style={{ fontSize: 26, letterSpacing: 3, fontWeight: 600 }}>SCREENSHOT NEEDED</div>
    <div style={{ fontSize: 44, fontWeight: 700, color: theme.text }}>public/shots/{file}</div>
    <div style={{ fontSize: 26 }}>{headline}</div>
  </div>
);

/** Browser-style window that holds the screenshot in the 16:9 video. */
export const BrowserFrame = ({ width, children }: { width: number; children: React.ReactNode }) => (
  <div
    style={{
      width,
      borderRadius: 16,
      overflow: "hidden",
      border: `2px solid ${theme.border}`,
      boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
      backgroundColor: theme.surfaceRaised,
    }}
  >
    <div style={{ height: 44, display: "flex", alignItems: "center", gap: 9, padding: "0 18px" }}>
      {["#EF4444", "#FBBF24", "#22C55E"].map((c) => (
        <div key={c} style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: c }} />
      ))}
      <div
        style={{
          marginLeft: 18,
          flex: 1,
          maxWidth: 520,
          height: 26,
          borderRadius: 13,
          backgroundColor: theme.bg,
          color: theme.muted,
          fontFamily: theme.ui,
          fontSize: 15,
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
        }}
      >
        debate-master-psi.vercel.app
      </div>
    </div>
    {children}
  </div>
);

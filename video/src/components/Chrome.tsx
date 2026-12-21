import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { theme } from "../theme";

/** Navy stage with two soft glows that drift slowly. */
export const Background = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 4;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        backgroundImage: [
          `radial-gradient(60% 50% at ${82 + drift}% 8%, rgba(251,191,36,0.13), transparent 70%)`,
          `radial-gradient(55% 55% at ${10 - drift}% 100%, rgba(79,70,229,0.16), transparent 70%)`,
        ].join(","),
      }}
    />
  );
};

export const Logo = ({ size, wordmark = true }: { size: number; wordmark?: boolean }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.3 }}>
    <Img src={staticFile("brand/debate-master-crest-dark.png")} style={{ height: size, width: "auto" }} />
    {wordmark ? (
      <div
        style={{
          fontFamily: theme.ui,
          fontWeight: 700,
          fontSize: size * 0.6,
          color: theme.text,
          letterSpacing: -0.5,
        }}
      >
        Debate<span style={{ color: theme.accent }}>Master</span>
      </div>
    ) : null}
  </div>
);

/** Small gold-outlined tag, used for step and section labels. */
export const Chip = ({ children, size = 22 }: { children: string; size?: number }) => (
  <div
    style={{
      fontFamily: theme.ui,
      fontWeight: 600,
      fontSize: size,
      letterSpacing: size * 0.08,
      color: theme.accent,
      border: `2px solid ${theme.accent}`,
      borderRadius: 999,
      padding: `${size * 0.35}px ${size * 0.8}px`,
      whiteSpace: "nowrap",
      backgroundColor: "rgba(251,191,36,0.08)",
    }}
  >
    {children}
  </div>
);

/** Thin bar showing how far through the video we are. */
export const ProgressBar = ({ progress, top }: { progress: number; top: boolean }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      height: 8,
      [top ? "top" : "bottom"]: 0,
      backgroundColor: "rgba(255,255,255,0.12)",
    }}
  >
    <div style={{ width: `${progress * 100}%`, height: "100%", backgroundColor: theme.accent }} />
  </div>
);

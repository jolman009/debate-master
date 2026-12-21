import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Scene } from "../types";
import { theme } from "../theme";
import { Chip, Logo } from "./Chrome";
import { BrowserFrame, Shot } from "./Shot";

type SceneProps = { scene: Scene; portrait: boolean; hasShot: boolean };

/** Every scene fades in from, and back out to, the navy stage. */
const useFade = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  return interpolate(frame, [0, 10, d - 8, d], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

const useRise = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return { opacity: v, transform: `translateY(${(1 - v) * 28}px)` };
};

const Eyebrow = ({ text, portrait }: { text: string; portrait: boolean }) => (
  <div
    style={{
      fontFamily: theme.ui,
      fontWeight: 600,
      fontSize: portrait ? 34 : 30,
      letterSpacing: 5,
      color: theme.accent,
      ...useRise(0),
    }}
  >
    {text}
  </div>
);

/** Headline revealed one word at a time; `emphasis` words turn gold with an underline. */
const Headline = ({ scene, size, delay = 6 }: { scene: Scene; size: number; delay?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = scene.headline.split(" ");
  const emphasis = (scene.emphasis ?? "").split(" ").filter(Boolean);
  // Match whole words, ignoring punctuation such as a trailing question mark.
  const bare = (w: string | undefined) => (w ?? "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
  const start = emphasis.length
    ? words.findIndex((_, i) => emphasis.every((e, j) => bare(words[i + j]) === bare(e)))
    : -1;
  return (
    <div
      style={{
        fontFamily: theme.editorial,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1.08,
        color: theme.text,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: size * 0.26,
      }}
    >
      {words.map((word, i) => {
        const v = spring({ frame: frame - delay - i * 4, fps, config: { damping: 200 } });
        const gold = start >= 0 && i >= start && i < start + emphasis.length;
        const line = spring({ frame: frame - delay - words.length * 4 - 6, fps, config: { damping: 200 } });
        return (
          <span
            key={i}
            style={{
              position: "relative",
              opacity: v,
              transform: `translateY(${(1 - v) * size * 0.3}px)`,
              color: gold ? theme.accent : theme.text,
            }}
          >
            {word}
            {gold ? (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: -size * 0.02,
                  height: size * 0.06,
                  borderRadius: size,
                  backgroundColor: theme.accent,
                  transform: `scaleX(${line})`,
                  transformOrigin: "left",
                }}
              />
            ) : null}
          </span>
        );
      })}
    </div>
  );
};

const Centered = ({ children, portrait }: { children: React.ReactNode; portrait: boolean }) => (
  <AbsoluteFill
    style={{
      opacity: useFade(),
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      gap: portrait ? 44 : 36,
      padding: portrait ? "0 70px 260px" : "0 200px 90px",
    }}
  >
    {children}
  </AbsoluteFill>
);

export const TitleScene = ({ scene, portrait }: SceneProps) => (
  <Centered portrait={portrait}>
    {scene.eyebrow ? <Eyebrow text={scene.eyebrow} portrait={portrait} /> : null}
    <Headline scene={scene} size={portrait ? 118 : 124} />
  </Centered>
);

export const BrandScene = ({ scene, portrait }: SceneProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  const sub = useRise(26);
  return (
    <Centered portrait={portrait}>
      <div style={{ transform: `scale(${pop})` }}>
        <Logo size={portrait ? 200 : 230} wordmark={false} />
      </div>
      <Headline scene={scene} size={portrait ? 96 : 104} delay={10} />
      {scene.sub ? (
        <div style={{ fontFamily: theme.ui, fontSize: portrait ? 42 : 40, color: theme.muted, ...sub }}>
          {scene.sub}
        </div>
      ) : null}
    </Centered>
  );
};

const Check = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={12} fill={theme.accent} />
    <path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke={theme.onAccent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ListItem = ({ text, index, portrait }: { text: string; index: number; portrait: boolean }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 22,
      fontFamily: theme.ui,
      fontWeight: 600,
      fontSize: portrait ? 50 : 46,
      color: theme.text,
      backgroundColor: theme.surface,
      border: `2px solid ${theme.border}`,
      borderRadius: 18,
      padding: "24px 34px",
      width: portrait ? 820 : 620,
      boxSizing: "border-box",
      ...useRise(34 + index * 16),
    }}
  >
    <Check size={portrait ? 50 : 46} />
    {text}
  </div>
);

export const ListScene = ({ scene, portrait }: SceneProps) => (
  <Centered portrait={portrait}>
    {scene.eyebrow ? <Eyebrow text={scene.eyebrow} portrait={portrait} /> : null}
    <Headline scene={scene} size={portrait ? 88 : 84} />
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, maxWidth: 1320, marginTop: 14 }}>
      {(scene.items ?? []).map((item, i) => (
        <ListItem key={item} text={item} index={i} portrait={portrait} />
      ))}
    </div>
  </Centered>
);

export const EndScene = ({ scene, portrait }: SceneProps) => {
  const frame = useCurrentFrame();
  // The end card stays fully visible to the last frame so the address can be read.
  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const button = useRise(30);
  const sub = useRise(44);
  const glow = 14 + Math.sin(frame / 9) * 8;
  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: portrait ? 50 : 40,
        padding: portrait ? "0 60px 260px" : "0 200px 90px",
      }}
    >
      <Logo size={portrait ? 110 : 100} />
      <Headline scene={scene} size={portrait ? 104 : 112} delay={8} />
      {scene.url ? (
        <div
          style={{
            fontFamily: theme.ui,
            fontWeight: 700,
            fontSize: portrait ? 50 : 54,
            color: theme.onAccent,
            backgroundColor: theme.accent,
            borderRadius: 20,
            padding: portrait ? "26px 40px" : "24px 52px",
            boxShadow: `0 0 0 ${glow}px rgba(251,191,36,0.22)`,
            ...button,
          }}
        >
          {scene.url}
        </div>
      ) : null}
      {scene.sub ? (
        <div style={{ fontFamily: theme.ui, fontSize: portrait ? 40 : 36, color: theme.muted, marginTop: 10, ...sub }}>
          {scene.sub}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const ShotScene = ({ scene, portrait, hasShot }: SceneProps) => {
  const fade = useFade();
  const head = useRise(4);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lift = spring({ frame, fps, config: { damping: 200 } });

  if (portrait) {
    return (
      <AbsoluteFill style={{ opacity: fade, alignItems: "center", padding: "210px 60px 0", gap: 40 }}>
        <Logo size={64} />
        {scene.label ? <Chip size={28}>{scene.label}</Chip> : null}
        <div style={{ minHeight: 230, display: "flex", alignItems: "center" }}>
          <Headline scene={scene} size={92} delay={4} />
        </div>
        <div
          style={{
            borderRadius: 28,
            overflow: "hidden",
            border: `3px solid ${theme.border}`,
            boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
            transform: `translateY(${(1 - lift) * 60}px)`,
          }}
        >
          <Shot scene={scene} width={960} height={680} hasShot={hasShot} simple />
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <div
        style={{
          position: "absolute",
          top: 22,
          left: 60,
          right: 60,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Logo size={46} />
        {scene.label ? <Chip>{scene.label}</Chip> : null}
      </div>
      <div
        style={{
          position: "absolute",
          top: 22,
          left: 0,
          right: 0,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: theme.editorial,
          fontWeight: 600,
          fontSize: 42,
          color: theme.text,
          ...head,
        }}
      >
        {scene.headline}
      </div>
      <div
        style={{
          position: "absolute",
          top: 98,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${(1 - lift) * 40}px)`,
        }}
      >
        <BrowserFrame width={1264}>
          <Shot scene={scene} width={1264} height={790} hasShot={hasShot} />
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};

/**
 * The two-minute "Your First Debate" walkthrough. The file is built by the
 * Remotion project in /video (see docs/ONBOARDING_VIDEO.md). Captions are
 * burned into the picture, so no separate caption track is needed.
 *
 * `preload="none"` keeps the 4 MB file from downloading until someone
 * presses play; the poster image is shown until then.
 */
export function OnboardingVideo({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <video
        controls
        playsInline
        preload="none"
        poster="/videos/onboarding-poster.jpg"
        aria-label="Debate Master walkthrough: your first debate in two minutes, with captions"
        className="aspect-video w-full rounded-lg border border-stage-border bg-black"
      >
        <source src="/videos/onboarding.mp4" type="video/mp4" />
        Your browser can&apos;t play this video.{" "}
        <a href="/videos/onboarding.mp4">Download the walkthrough</a>.
      </video>
      <figcaption className="mt-3 text-sm text-stage-muted">
        2 minutes, captioned. Sample debate content shown.
      </figcaption>
    </figure>
  );
}

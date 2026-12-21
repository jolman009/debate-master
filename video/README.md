# Debate Master onboarding video (Remotion)

Renders two videos from one set of components:

| Composition | Size | Length | Output |
|---|---|---|---|
| `Onboarding` | 1920 × 1080 (16:9) | 1 min 46 s | `out/debate-master-onboarding.mp4` |
| `OnboardingSocial` | 1080 × 1920 (9:16) | 30 s | `out/debate-master-onboarding-social.mp4` |

The full script, shot list and design notes are in
[`docs/ONBOARDING_VIDEO.md`](../docs/ONBOARDING_VIDEO.md).

This folder is its own small project with its own `package.json`. It does not affect
the Next.js app.

## Quick start

Needs Node.js 20 or newer.

```bash
cd video
```

```bash
npm install
```

```bash
npm run studio
```

`studio` opens a preview in your browser where you can scrub through both videos.

```bash
npm run render
```

`render` rebuilds the captions, then writes both MP4 files to `out/`. The first run
downloads a small browser that Remotion uses for rendering.

## Screenshots

The 11 screenshots in `public/shots/` are the app's real screens, run locally with
made-up sample debates. To retake them after the app's design changes, use three
terminals, starting from the repository root.

Terminal 1, the sample backend:

```bash
node video/scripts/shots/fake-backend.mjs
```

Terminal 2, the app pointed at it (PowerShell users: set these as `$env:NAME="value"` first):

```bash
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54399 NEXT_PUBLIC_SUPABASE_ANON_KEY=sample GEMINI_API_KEY=sample STRIPE_SECRET_KEY=sk_test_sample STRIPE_PRICE_ID=price_sample npx next dev -p 3211
```

Terminal 3, the capture:

```bash
node video/scripts/shots/capture.cjs
```

The two `STRIPE_` values are placeholders that make the app show the free plan, which is
what a new user sees. The sample debate text and scores live in
`scripts/shots/sample-data.mjs`. If a scene shows a "SCREENSHOT NEEDED" panel, its file
is missing from `public/shots/`.

## Music (optional)

Save a licensed track as `public/audio/music.mp3`. It is looped quietly under the
narration.

## Changing the video

| To change | Edit |
|---|---|
| Wording, scene order, scene length | `src/data/main.json` or `src/data/social.json` |
| Where the camera zooms and the pointer clicks | `focus` and `click` in the same files (fractions of the screenshot, 0 to 1) |
| Colours and fonts | `src/theme.ts` |
| Layouts and animation | `src/components/` |
| Narration | Replace `public/audio/<main or social>-<scene id>.mp3`, then run `npm run captions` |

Each scene has a `kind`:

- `title`: big text card
- `brand`: logo reveal
- `shot`: app screenshot with zoom, outline, callout and pointer
- `list`: animated checklist
- `end`: call-to-action card

`voice` is the narration, one caption per sentence. `say` is an optional spelling for
text-to-speech when it should differ from the caption, such as a web address.

## Captions

```bash
npm run captions
```

This measures every narration clip, stores its length in the script as `voiceSeconds`,
and writes:

- `captions/Onboarding.srt` and `captions/OnboardingSocial.srt`
- `captions/*-voiceover.txt`, the narration as plain text

It warns if a narration clip is longer than its scene. The burned-in captions and the
`.srt` files use the same timing code (`src/timing.ts`), so they always agree.

## Licence note

Remotion is free for individuals and for companies of up to three people. Larger
companies need a company licence from remotion.dev.

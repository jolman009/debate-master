# Onboarding video: how to recreate it

> **Newer version:** a two-minute animated video and a 30-second social cut now live in
> [`video/`](../../video/README.md), with the script in
> [`docs/ONBOARDING_VIDEO.md`](../../docs/ONBOARDING_VIDEO.md). This folder is the
> older still-image recipe, kept for reference.

This folder keeps the recipe for **"Debate Master – Your First Debate"**, a 3.5-minute
narrated walkthrough of the web app for new users. The recipe is the narration, the
scene list and the build scripts. The working files (screenshots, voice clips,
per-scene videos and the final `.mp4`) are left out of git on purpose: they are large
and are rebuilt every time.

The last render was made on **October 8, 2026** and is now out of date. See
[What's stale](#whats-stale-as-of-december-2026) below.

## What's here

| File | Purpose |
|---|---|
| `scenes.json` | The script: one entry per scene, with the screenshot, on-screen title, label, short cue and the narration (`voice`). **Edit this first.** |
| `narrate.ps1` | Turns each scene's `voice` text into `voice-NN.wav` using Windows' built-in "Microsoft Zira Desktop" voice. |
| `render_video.py` | Builds a 1920×1080 frame per scene (screenshot on the right, title and cue on the left, progress bar), burns in captions, then joins everything into the final video with chapters and a subtitle track. |

The scripts are kept exactly as they were used. They read and write files **in their
own folder**, so run them from a copy inside `output/`, which git ignores (see below).

## Requirements

- Windows (for `narrate.ps1` and the Segoe UI font)
- Python 3 with Pillow (`pip install pillow`)
- ffmpeg on the PATH
- A test account on the deployed app (don't record a real user's account)

## Steps

1. **Make a working folder.** It is git-ignored, so the large files stay out of the repo.

   ```powershell
   New-Item -ItemType Directory -Force output/onboarding-video
   Copy-Item scripts/onboarding-video/* output/onboarding-video/
   ```

2. **Update the script.** In `output/onboarding-video/scenes.json`, change scenes to
   match the current app: add, remove or reorder them and rewrite `voice`, `title` and
   `cue`. Copy the final `scenes.json` back into `scripts/onboarding-video/` so the
   repo keeps the latest version.

3. **Capture screenshots.** Take one screenshot per scene at **1440×900** from the
   deployed web app, saved under the `image` filename the scene names (for example
   `01-sign-in.png`). The original set was captured with the Playwright CLI. Optional
   `crop: [left, top, right, bottom]` (in pixels) zooms in on part of the screenshot.

4. **Record the narration.**

   ```powershell
   cd output/onboarding-video
   powershell -ExecutionPolicy Bypass -File narrate.ps1
   ```

5. **Render.**

   ```powershell
   python render_video.py
   ```

   This writes `debate-master-onboarding.mp4`, the full subtitle file
   `debate-master-onboarding.srt`, the thumbnail `debate-master-onboarding-poster.jpg`,
   and a regenerated `tutorial-script.md` with timestamps.

6. **Update the date.** `render_video.py` hard-codes "Captured October 8, 2026" in the
   video metadata and in `tutorial-script.md`. Change both before rendering.

## Scenes in the October 2026 version

| # | Scene | Screenshot |
|---|---|---|
| 0 | Welcome | `00-welcome.png` |
| 1 | Sign in | `01-sign-in.png` |
| 2 | My Debates (practice hub) | `02-dashboard.png` |
| 3 | Choose a format and side | `03-format.png` |
| 4 | Choose a motion | `04-motion.png` |
| 5 | Pick an AI opponent | `05-opponent.png` |
| 6 | Customize format (difficulty, rounds, cross-exam) | `06-settings.png` |
| 7 | Review and step onstage | `07-review.png` |
| 8 | Opening argument | `09-argument.png` |
| 9 | Rebuttal | `10-rebuttal.png` |
| 10 | Cross-examination | `11-cross-exam.png` |
| 11 | Closing | `12-closing.png` |
| 12 | Get Feedback | `13-get-feedback.png` |
| 13 | Feedback and scores | `14-feedback.png` |
| 14 | Transcript | `15-transcript.png` |
| 15 | Debate library | `16-library.png` |

## What's stale as of December 2026

Every screen in the video has changed since October 8. Before re-recording, check each
scene against the live app:

- **Sign in.** The login form was reworked.
- **Home and navigation** (scenes 2 and 15). The home page, header, app navigation and
  footer have all changed, and the logo is new.
- **Debate setup** (scenes 3–7). The setup wizard changed.
- **Debate stage** (scenes 8–11). The stage, live stage, argument input and progress
  indicator were all updated.
- **Feedback** (scenes 12–13). The feedback panel grew substantially and now links into
  practice.
- **Transcript** (scene 14). The transcript overlay changed.

The current video doesn't cover these newer features. Consider adding them:

- Practice cycles and targeted drills (`/practice`), reached from the feedback screen
- Profile page
- Premium and pricing, including Google Play purchases on Android
- Leaderboard

The original video showed the web app only. It did not show Android screens or
installing from Google Play.

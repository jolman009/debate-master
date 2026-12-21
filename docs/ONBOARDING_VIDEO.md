# Debate Master onboarding video package

Everything needed to produce **"Debate Master: Your First Debate"** (16:9, 1 min 46 s)
and its 30-second vertical cut for social media.

- **Video code:** [`video/`](../video/README.md), a Remotion (React) project that renders both videos.
- **Script source of truth:** `video/src/data/main.json` and `video/src/data/social.json`.
  The tables, narration and captions below are generated from those two files. Edit the
  JSON, then run `npm run captions` in `video/`.
- **Narration:** 22 ElevenLabs clips, already in `video/public/audio/`.
- **Screenshots:** all 11 are in `video/public/shots/`. They show the real app screens,
  run locally with made-up sample debates (section 4).

Items marked **[CONFIRM]** could not be checked from the code alone.

## App details (confirmed from the code)

| | |
|---|---|
| **Core purpose** | Structured, turn-based debate practice against an AI persona, followed by AI coaching. |
| **Key features** | Motion catalogue or your own motion · Pro or Con · 6 AI opponents with different styles · Opening, Rebuttal, optional Cross-Exam, Closing · Feedback with an overall score out of 10, four skill scores, a strongest moment and a priority improvement · My Debates history with score changes · Friend debates by invite link · Leaderboard · Premium plan |
| **Sign-in** | Email and password. New accounts get a confirmation email before first sign-in **[CONFIRM this is switched on in production]**. Signed-out visitors who select "Start a debate" are sent to sign-in, then on to setup. |
| **Main screens** | Home · Sign in · Set Up Your Debate (Format, Motion, Opponent, Review) · Debate stage · Feedback · My Debates · Pricing · Profile · Leaderboard |
| **Unique selling point** | The coaching is tied to your own debate: it names your strongest moment and one priority to improve. |
| **Not in the app** | Timed rounds. There is no timer, so the video never mentions one. |
| **Left out on purpose** | Targeted practice drills and downloadable coaching notes are Premium-only, and drills sit behind a rollout switch. A first-time free user may not see them. |

## 1. Storyline outline

| Part | Time | What happens |
|---|---|---|
| **Hook** | 0:00–0:06 | A relatable problem: losing an argument you should have won. |
| **Meet Debate Master** | 0:06–0:19.1 | Name, one-line promise, and the loop: you argue, it argues back, it coaches you. |
| **First debate** | 0:19.1–1:18.7 | Create an account, choose format and side, pick a motion, pick an opponent, review, open, rebut and close, get feedback. |
| **Benefits and progress** | 1:18.7–1:36.9 | Debates are saved and scores can be compared; four skills are scored; free to start. |
| **Call to action** | 1:36.9–1:46 | "Start your first debate at debate-master-psi.vercel.app". |

Each scene lasts as long as its narration plus about a second of breathing room, so the
sections land a little earlier than the times in the original brief. The total stays
inside the 90 to 120 second target.

## 2. Scene-by-scene script (16:9)

| # | Time | On-screen visuals | Voiceover | On-screen text | Animation |
|---|---|---|---|---|---|
| 1 | 0:00.0–0:06.0 (6s) | Full-screen text on the navy stage. | Ever lose an argument you knew you should have won? Strong arguments take practice. | SOUND FAMILIAR?<br>Struggling to build strong arguments? | Words rise in one at a time; the key phrase turns gold and gets an underline. Fade to navy. |
| 2 | 0:06.0–0:12.1 (6.1s) | Logo on the navy stage. | Meet Debate Master. It's structured debate practice against an AI opponent. | Meet Debate Master<br>Structured debate practice against an AI opponent | Logo pops in with a small bounce; headline rises word by word; tagline fades up. |
| 3 | 0:12.1–0:19.1 (7s) | Screenshot `01-home.png` in a browser window. | You argue. It argues back. Then it coaches you. Select Start a debate. | Argue. Get challenged. Get coached.<br>Select Start a debate<br>HOW IT WORKS | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 4 | 0:19.1–0:24.8 (5.7s) | Screenshot `02-sign-in.png` in a browser window. | First, create your free account. Confirm your email, then sign in. | Create your free account<br>New here? Choose "Need an account? Create one"<br>GET STARTED | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 5 | 0:24.8–0:33.9 (9.1s) | Screenshot `03-format.png` in a browser window. | Choose AI Persona to practice on your own. Then pick your side. Pro argues for the motion. Con argues against it. | Choose AI Persona, then pick your side<br>Pro argues for the motion. Con argues against it.<br>STEP 1 OF 4 · FORMAT | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 6 | 0:33.9–0:41.2 (7.3s) | Screenshot `04-motion.png` in a browser window. | Next, pick your motion. That's the statement you will debate. Choose one from the list, or write your own. | Pick your motion<br>A motion is the statement you will debate<br>STEP 2 OF 4 · MOTION | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 7 | 0:41.2–0:47.0 (5.8s) | Screenshot `05-opponent.png` in a browser window. | Now choose your AI opponent. Each of the six has a different debating style. | Choose your AI opponent<br>Six personas. Six debating styles.<br>STEP 3 OF 4 · OPPONENT | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 8 | 0:47.0–0:52.2 (5.2s) | Screenshot `06-review.png` in a browser window. | Check your choices. Then select Step Onto the Stage. | Check your choices and begin<br>Select Step Onto the Stage<br>STEP 4 OF 4 · REVIEW | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 9 | 0:52.2–0:58.9 (6.7s) | Screenshot `07-opening.png` in a browser window. | You speak first. Type your opening argument and submit it. Your opponent answers right away. | Make your opening case<br>Type your argument, then submit<br>THE DEBATE · OPENING | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 10 | 0:58.9–1:06.5 (7.6s) | Screenshot `08-rebuttal.png` in a browser window. | Next, answer their strongest points. Then close your case. The progress bar shows where you are. | Answer their strongest points<br>The progress bar shows your current phase<br>THE DEBATE · REBUTTAL | Window slides up; camera zooms to the outlined area; gold callout appears. |
| 11 | 1:06.5–1:10.7 (4.2s) | Screenshot `09-get-feedback.png` in a browser window. | When you finish, select Get Feedback. | Finish, then ask for feedback<br>Select Get Feedback<br>THE DEBATE · FINISH | Window slides up; camera zooms to the outlined area; gold callout appears; pointer glides in and clicks. |
| 12 | 1:10.7–1:18.7 (8s) | Screenshot `10-feedback.png` in a browser window. | Your AI coach gives you a score out of ten. You also see your strongest moment, and one priority to improve. | See your scores and coaching<br>Strongest moment + one priority improvement<br>AI COACH · FEEDBACK | Window slides up; camera zooms to the outlined area; gold callout appears. |
| 13 | 1:18.7–1:25.8 (7.1s) | Screenshot `11-my-debates.png` in a browser window. | Every debate is saved in My Debates. Reopen any of them, and watch your scores change over time. | Every debate is saved<br>Compare your scores from one debate to the next<br>YOUR PROGRESS · MY DEBATES | Window slides up; camera zooms to the outlined area; gold callout appears. |
| 14 | 1:25.8–1:32.8 (7s) | Four skill cards in a grid. | Each debate builds four skills. Argument, evidence, rebuttal, and rhetoric. | WHAT YOU PRACTICE<br>Four skills, scored every time<br>Argument Strength · Evidence Usage · Rebuttal Quality · Rhetorical Skill | Items slide up one after another, each with a gold tick. |
| 15 | 1:32.8–1:36.9 (4.1s) | Full-screen text on the navy stage. | It's free to start, with three debates every month. | FREE TO START<br>3 debates every month, free | Words rise in one at a time; the key phrase turns gold and gets an underline. Fade to navy. |
| 16 | 1:36.9–1:46.0 (9.1s) | End card with logo and web address. | Ready to make your case? Start your first debate at debate-master-psi.vercel.app. | Start your first debate<br>Free to start · 3 debates every month<br>debate-master-psi.vercel.app | Logo, headline, then the address button rises with a slow gold pulse. Holds to the last frame. |

Every scene fades in from the navy stage and back out. A gold progress bar runs along
the bottom edge for the whole video. Captions are burned in for every narrated line.

## 3. Full voiceover script

Voice: ElevenLabs "Mason - Bright, Clear, Educator", model `eleven_v4`, one clip per scene.
To re-record with another voice or a human narrator, save each clip as
`video/public/audio/main-<scene id>.mp3` and run `npm run captions`.

> Ever lose an argument you knew you should have won? Strong arguments take practice.
>
> Meet Debate Master. It's structured debate practice against an AI opponent.
>
> You argue. It argues back. Then it coaches you. Select Start a debate.
>
> First, create your free account. Confirm your email, then sign in.
>
> Choose AI Persona to practice on your own. Then pick your side. Pro argues for the motion. Con argues against it.
>
> Next, pick your motion. That's the statement you will debate. Choose one from the list, or write your own.
>
> Now choose your AI opponent. Each of the six has a different debating style.
>
> Check your choices. Then select Step Onto the Stage.
>
> You speak first. Type your opening argument and submit it. Your opponent answers right away.
>
> Next, answer their strongest points. Then close your case. The progress bar shows where you are.
>
> When you finish, select Get Feedback.
>
> Your AI coach gives you a score out of ten. You also see your strongest moment, and one priority to improve.
>
> Every debate is saved in My Debates. Reopen any of them, and watch your scores change over time.
>
> Each debate builds four skills. Argument, evidence, rebuttal, and rhetoric.
>
> It's free to start, with three debates every month.
>
> Ready to make your case? Start your first debate at debate-master-psi.vercel.app.

A text-to-speech version with the web address spelled out for the voice is in
`video/captions/Onboarding-voiceover.txt`.

## 4. Shot list and screen-recording checklist

The video uses still screenshots; the zooms, pointer and callouts are added in code.

**How the current screenshots were made.** The app's own pages were run locally against
a small stand-in backend that serves one sample user and five made-up debates
(`video/scripts/shots/`). The screens are the real interface; the debate text, scores
and account are sample content. Nothing was read from or written to the live site.
All shots are dark theme, 1440 × 900 at double resolution, on the free plan.

| # | File | Screen | What it shows |
|---|---|---|---|
| 1 | `01-home.png` | Home page, signed out | Headline and the **Start a debate** button |
| 2 | `02-sign-in.png` | Sign in | Empty form with **Need an account? Create one** |
| 3 | `03-format.png` | Setup, step 1 Format | **AI Persona** and **Pro** selected |
| 4 | `04-motion.png` | Setup, step 2 Motion | Catalogue with **AI Regulation** selected |
| 5 | `05-opponent.png` | Setup, step 3 Opponent | Six personas, **The Logician** selected |
| 6 | `06-review.png` | Setup, step 4 Review | Choices and **Step Onto the Stage** |
| 7 | `07-opening.png` | Debate stage, Opening | An opening argument typed, not yet submitted |
| 8 | `08-rebuttal.png` | Debate stage, Rebuttal | Both opening statements and the progress indicator |
| 9 | `09-get-feedback.png` | Debate stage, finished | Closing statements and **Get Feedback** |
| 10 | `10-feedback.png` | Feedback | Score out of 10, Coaching Notes, Strongest moment, Priority improvement |
| 11 | `11-my-debates.png` | My Debates | Progress summary and two finished debates |

**To retake them** after the app's design changes, follow "Screenshots" in
[`video/README.md`](../video/README.md). To change what the sample debate says, edit
`video/scripts/shots/sample-data.mjs`.

**To use shots from the live site instead**, capture each screen in Chrome at
1440 × 900 with a device pixel ratio of 2, dark theme, signed in to a test account,
and save over the files above. Then check each scene's `focus` and `click` values in
`video/src/data/main.json`: they are fractions of the screenshot, where `x` and `y` are
the top-left corner and `w` and `h` the size.

**Differences from a live first debate [CONFIRM]**

- The Review screenshot shows cross-examination switched on, which is the app's default.
  The debate screenshots show a debate without it, and the narration does not cover it.
- The sample account is on the free plan, so the feedback screen shows the "Free
  Overview" label and locked Premium extras, as a new user would see them.

## 5. Design guidance

Taken from the app's dark theme (`src/app/globals.css`) and brand sheet (`docs/BRAND_ASSETS.md`).

| Role | Colour | Use |
|---|---|---|
| Stage navy | `#0A0A1A` | Background |
| Surface | `#131328` | Cards and the browser window |
| Raised surface | `#1E1E3A` | Window title bar |
| Border | `#646484` | Card outlines |
| Amber gold | `#FBBF24` | Accents, outlines, callouts, buttons |
| On-gold text | `#1C1917` | Text on gold |
| White | `#FFFFFF` | Headlines and captions |
| Muted | `#CBD5E1` | Secondary text |
| Pro green / Con red | `#22C55E` / `#EF4444` | Only where the app itself uses them |

- **Fonts:** Newsreader 600 for headlines, Inter 400/600/700 for everything else. Both are
  the app's own typefaces and are bundled with the video project.
- **Icons:** simple rounded line icons with a 2–2.5 px stroke, gold or white. No emoji.
- **Logo:** the cream-and-gold crest (`public/brand/debate-master-crest-dark.png`) with the
  "Debate**Master**" wordmark, "Master" in gold.
- **Motion:** gentle rises and fades of about a third of a second. One camera move per
  scene. No spins or bounces except the logo's first appearance.
- **Music:** light and confident, around 100–110 BPM. Soft piano or plucked synth with
  minimal percussion, no vocals. Keep it roughly 18–20 dB under the voice. No music is
  included; drop a licensed track at `video/public/audio/music.mp3` and it is mixed in
  automatically at low volume.

**Accessibility**

- Every narrated line is burned in as a caption, and matching `.srt` files are provided.
- Caption and headline text is white on navy, a contrast ratio above 15:1. Gold on navy
  is above 10:1.
- Nothing depends on sound: each step also has an on-screen headline, a label and a callout.
- Nothing depends on colour alone: focus areas have an outline and a text callout.
- Captions are at least 38 px at 1080p. The vertical cut keeps text out of the top and
  bottom areas that social apps cover with their own buttons.
- No flashing; all movement is slow.

## 6. Production

Built with Remotion as chosen. See [`video/README.md`](../video/README.md) for commands.
Remotion is free for individuals and for companies of up to three people; larger
companies need a paid licence.

The older still-image recipe in `scripts/onboarding-video/` is left as it was.

## 7. Social cut-down (9:16, 30 seconds)

The hook lands in the first three seconds. It reuses three of the screenshots above.

| # | Time | On-screen visuals | Voiceover | On-screen text | Animation |
|---|---|---|---|---|---|
| 1 | 0:00.0–0:03.0 (3s) | Full-screen text on the navy stage. | Losing arguments you should win? | BE HONEST<br>Losing arguments you should win? | Words rise in one at a time; the key phrase turns gold and gets an underline. Fade to navy. |
| 2 | 0:03.0–0:08.0 (5s) | Screenshot `05-opponent.png`, cropped to the key area. | Practice against an AI opponent with Debate Master. | Practice against an AI opponent<br>DEBATE MASTER | Card slides up; slow push-in on the screenshot. |
| 3 | 0:08.0–0:12.5 (4.5s) | Screenshot `04-motion.png`, cropped to the key area. | Pick a motion. Pick a side. | Pick a motion. Pick a side.<br>STEP 1 | Card slides up; slow push-in on the screenshot. |
| 4 | 0:12.5–0:18.0 (5.5s) | Screenshot `08-rebuttal.png`, cropped to the key area. | Make your case. It argues back. | Make your case. It argues back.<br>STEP 2 | Card slides up; slow push-in on the screenshot. |
| 5 | 0:18.0–0:23.5 (5.5s) | Screenshot `10-feedback.png`, cropped to the key area. | Then get a score, and coaching on what to fix. | Get scored. Get coached.<br>STEP 3 | Card slides up; slow push-in on the screenshot. |
| 6 | 0:23.5–0:30.0 (6.5s) | End card with logo and web address. | Three free debates a month. Start at debate-master-psi.vercel.app. | 3 free debates a month<br>Start your first debate today<br>debate-master-psi.vercel.app | Logo, headline, then the address button rises with a slow gold pulse. Holds to the last frame. |

Suggested post caption: "Losing arguments you should win? Practice against an AI opponent
and get coached on what to fix. 3 free debates a month: debate-master-psi.vercel.app"

## 8. Captions

- `video/captions/Onboarding.srt` for the 16:9 video
- `video/captions/OnboardingSocial.srt` for the 30-second cut

Both are regenerated by `npm run captions`, timed from the length of each narration clip.

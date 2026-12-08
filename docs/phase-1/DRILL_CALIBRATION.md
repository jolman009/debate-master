# Drill calibration (G1-4) — rater guide and procedure

This checks whether the practice coach scores answers the way two careful humans would.
The 54 answers and all ratings are **held out**: they stay in restricted project storage,
never in Git, and are never used to tune the coach prompt.

## For each rater

You get a copy of `rater-sheet.csv`. Open it in Google Sheets, Excel or Numbers. Each row is
one learner answer to a practice task. Read the **Scenario** and **Instructions** first, then
the **Answer**, and fill three columns:

- **Status:** `valid` if there is enough relevant writing to judge the skill. Use
  `insufficient` if there isn't, for example a blank, an off-topic answer, a question back to
  the teacher, or a few words that don't attempt the task. A weak attempt is still `valid`; it
  just gets a low score.
- **Score:** a whole number from 1 to 10, judged on **one skill only** (below). Leave it blank
  when the status is `insufficient`. Never use a middle score because you are unsure.
- **Note:** optional, one line on why. It helps when you two compare.

Rules:
1. Rate on your own. Don't discuss answers or look at each other's sheet until both are done.
2. Don't use an AI tool to help rate.
3. Judge only the text. Don't reward invented facts or studies; the scenarios are fictional.
4. Spelling, grammar and length don't count unless they make the reasoning unclear.
5. "Level" tells you what was asked (beginner tasks ask for less). Score how well the answer
   does the skill, using the same scale at every level.

Plan about two hours. Take breaks.

### The skill for each drill

**Answer the counterargument** scores *rebuttal quality*:
- 1–3: ignores or misrepresents the opposing case
- 4–6: answers a claim but misses its strongest reason
- 7–8: answers the strongest reason with a supported counterargument
- 9–10: directly compares both cases and explains which decisive objection remains

A fair concession can make a rebuttal stronger.

**Explain the warrant** scores *argument strength*:
- 1–3: asserts the claim without a connecting warrant
- 4–6: gives a warrant but leaves assumptions or causal links unexplained
- 7–8: connects claim and evidence and addresses the key assumptions
- 9–10: tests alternatives and explains whether the causal case survives them

Correctly explaining that the evidence does *not* support the claim is a strong answer.

**Repair the claim** scores *evidence use*:
- 1–3: unsupported assertions or irrelevant examples
- 4–6: relevant evidence with an incomplete connection to the claim
- 7–8: explains how the evidence supports the revised claim and acknowledges limits
- 9–10: weighs the evidence and calibrates the claim to its strength

Just adding "might" or "may" is not a repair.

## Procedure (operator)

All paths are in restricted storage. Only the rater sheet goes to raters; don't open
`worksheet.json` before rating, because it holds the design labels.

```sh
# G1-4.1: build the set (already done for the Nov 2026 set)
npx --yes tsx scripts/build-drill-calibration.mts responses.json <dir>

# G1-4.2: merge both completed sheets; identical ratings are adopted,
# the rest go to <dir>/adjudication.csv for the two raters to agree together
npx --yes tsx scripts/score-drill-calibration.mts merge <dir>/worksheet.json raterA.csv raterB.csv <nameA> <nameB>
npx --yes tsx scripts/score-drill-calibration.mts adjudicate <dir>/worksheet.json <dir>/adjudication.csv

# G1-4.3: score with the production coach on one fixed model, then check the gate
GEMINI_API_KEY=... npx --yes tsx scripts/score-drill-calibration.mts ai <dir>/worksheet.json
node scripts/calibrate-drills.mjs <dir>/worksheet.json
```

The proposed gate is that at least 80% of valid scores are within one point of the agreed
rating, **for each drill type**, with at least one `insufficient` case per type. Meeting it is
evidence, not approval: G1-4.4 still reviews disagreements by level and quality band.

## Limitations of the Nov 2026 set

- The answers were drafted by an AI assistant to cover the 3 × 3 × 3 × 2 design. They are not
  real learner writing, and an AI coach may agree more easily with AI-written text.
- Each drill type uses one fictional scenario, the same one the app uses for reassessment.
  Drills built from a learner's own debate transcript are not covered.
- The raters are the product owner and one other person, not trained debate coaches.
- 54 items (18 per drill type) can show large problems but not small differences.

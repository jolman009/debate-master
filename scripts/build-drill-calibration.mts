/**
 * G1-4.1: build the 54-item held-out drill calibration set from a restricted responses file.
 * Exercises are the production reassessment exercises (hypothetical scenario, no transcript),
 * built from the same templates and difficulty instructions the app uses.
 *
 * Outputs (keep them outside Git; they are held out from prompt tuning):
 *   <outDir>/worksheet.json   master file in scripts/calibrate-drills.mjs format, with design labels
 *   <outDir>/rater-sheet.csv  blind sheet for each rater: no design labels, no AI output, shuffled
 *
 *   npx --yes tsx scripts/build-drill-calibration.mts <responses.json> <outDir> [model]
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { DRILL_TEMPLATES, DIFFICULTY_INSTRUCTIONS, FAMILY_ORDER, LEARNING_PROMPT_VERSION, type DrillExercise } from "../src/lib/learning/drill-templates";

const [responsesPath, outDir, model = "gemini-3.5-flash"] = process.argv.slice(2);
if (!responsesPath || !outDir) throw new Error("Usage: build-drill-calibration.mts <responses.json> <outDir> [model]");
const RUBRIC_VERSION = "debate-anchors-1";
const difficulties = ["beginner", "intermediate", "advanced"] as const;
const qualities = ["low", "medium", "high"] as const;
const labels = { counterargument: "Answer the counterargument", warrant: "Explain the warrant", repair: "Repair the claim" };
const responses = JSON.parse(readFileSync(responsesPath, "utf8"));

const rows = [];
for (const family of FAMILY_ORDER) for (const difficulty of difficulties) {
  const t = DRILL_TEMPLATES[family];
  const exercise: DrillExercise = {
    family, templateVersion: t.version, title: `Reassessment: ${t.title}`, competency: t.competency, difficulty,
    instructions: `Apply the same skill without coaching hints. ${DIFFICULTY_INSTRUCTIONS[family][difficulty]}`,
    context: t.retest, references: [], checks: t.checks, rubricVersion: RUBRIC_VERSION,
    promptVersion: LEARNING_PROMPT_VERSION, model, kind: "reassessment",
  };
  for (const quality of qualities) {
    const texts: string[] = responses[family]?.[difficulty]?.[quality];
    if (!Array.isArray(texts) || texts.length !== 2 || texts.some(x => typeof x !== "string" || !x.trim())) throw new Error(`Need two responses for ${family}/${difficulty}/${quality}`);
    texts.forEach((response, i) => rows.push({ id: `${family}-${difficulty}-${quality}-${i + 1}`, family, difficulty, quality, heldOut: true,
      response, exercise, raterA: null, raterB: null, adjudicated: null, ai: null, provenance: null }));
  }
}
// Deterministic shuffle so both raters see the same order and family blocks are mixed.
let seed = 20261128;
const rand = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const order = rows.map((_, i) => i);
for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
order.forEach((rowIndex, position) => { (rows[rowIndex] as { item?: string }).item = `Q${String(position + 1).padStart(2, "0")}`; });

const csv = (v: string) => `"${v.replace(/"/g, '""')}"`;
const sheet = [["Item", "Drill", "Level", "Scenario", "Instructions", "Answer", "Status (valid or insufficient)", "Score (1-10, blank if insufficient)", "Note (optional)"].map(csv).join(",")];
for (const i of order) {
  const r = rows[i] as typeof rows[number] & { item: string };
  sheet.push([r.item, labels[r.family as keyof typeof labels], r.difficulty, r.exercise.context, r.exercise.instructions, r.response, "", "", ""].map(csv).join(","));
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "worksheet.json"), JSON.stringify(rows, null, 2) + "\n");
writeFileSync(join(outDir, "rater-sheet.csv"), sheet.join("\n") + "\n");
console.log(JSON.stringify({ items: rows.length, outDir, model, templateVersions: FAMILY_ORDER.map(f => DRILL_TEMPLATES[f].version), promptVersion: LEARNING_PROMPT_VERSION }));

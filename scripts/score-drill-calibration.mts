/**
 * G1-4.2/G1-4.3 helpers for the held-out drill calibration worksheet (keep all files outside Git).
 *
 *   merge      <worksheet.json> <raterA.csv> <raterB.csv> <raterA-name> <raterB-name>
 *              Reads both completed rater sheets. Identical ratings become the adjudicated rating;
 *              every other item is written to adjudication.csv (next to the worksheet) for the raters
 *              to agree a final rating together. No AI output is shown.
 *   adjudicate <worksheet.json> <adjudication.csv>
 *              Reads the agreed ratings back in.
 *   ai         <worksheet.json>
 *              Scores every item with the production coach prompt and parser on one fixed model
 *              (no fallback, so provenance stays fixed) and records provenance. Needs GEMINI_API_KEY.
 *
 * Then: node scripts/calibrate-drills.mjs <worksheet.json>
 *
 *   npx --yes tsx scripts/score-drill-calibration.mts <command> ...
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { GoogleGenAI } from "@google/genai";
import { assessmentPrompt, assessmentSystem, parseTargetedAssessment } from "../src/lib/learning/assessment";

type Rating = { id?: string; status: "valid" | "insufficient"; score: number | null; note?: string };
type Row = { id: string; item: string; family: string; difficulty: string; response: string; exercise: Parameters<typeof assessmentSystem>[0];
  raterA: Rating | null; raterB: Rating | null; adjudicated: (Rating & { method?: string }) | null; ai: Rating | null; provenance: Record<string, unknown> | null };

function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"' && text[i + 1] === '"') { field += '"'; i++; } else if (c === '"') quoted = false; else field += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(field); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(v => v.trim()));
}
const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
function readRatings(path: string, statusCol: number, scoreCol: number, noteCol: number) {
  const [, ...body] = parseCsv(readFileSync(path, "utf8").replace(/^﻿/, ""));
  const out = new Map<string, Rating>(), problems: string[] = [];
  for (const r of body) {
    const item = r[0]?.trim(), status = r[statusCol]?.trim().toLowerCase(), raw = r[scoreCol]?.trim() ?? "";
    const score = raw === "" ? null : Number(raw);
    if (status === "insufficient" && score === null) out.set(item, { status, score: null, note: r[noteCol]?.trim() || undefined });
    else if (status === "valid" && Number.isInteger(score) && score! >= 1 && score! <= 10) out.set(item, { status, score, note: r[noteCol]?.trim() || undefined });
    else problems.push(item || "(blank item)");
  }
  if (problems.length) throw new Error(`${path}: fix status/score on ${problems.join(", ")} (valid needs a whole number 1-10; insufficient needs a blank score)`);
  return out;
}
const same = (a: Rating, b: Rating) => a.status === b.status && a.score === b.score;
const [command, worksheetPath, ...rest] = process.argv.slice(2);
if (!command || !worksheetPath) throw new Error("Usage: score-drill-calibration.mts merge|adjudicate|ai <worksheet.json> ...");
const rows: Row[] = JSON.parse(readFileSync(worksheetPath, "utf8"));
const save = () => writeFileSync(worksheetPath, JSON.stringify(rows, null, 2) + "\n");

if (command === "merge") {
  const [aPath, bPath, aName, bName] = rest;
  if (!aPath || !bPath || !aName || !bName || aName === bName) throw new Error("merge needs two sheets and two different rater names");
  const a = readRatings(aPath, 6, 7, 8), b = readRatings(bPath, 6, 7, 8);
  const missing = rows.filter(r => !a.has(r.item) || !b.has(r.item)).map(r => r.item);
  if (missing.length) throw new Error(`Missing ratings for ${missing.join(", ")}`);
  const disagreements: Row[] = [];
  for (const r of rows) {
    r.raterA = { id: aName, ...a.get(r.item)! }; r.raterB = { id: bName, ...b.get(r.item)! };
    if (same(r.raterA, r.raterB)) r.adjudicated = { status: r.raterA.status, score: r.raterA.score, method: "identical" };
    else { r.adjudicated = null; disagreements.push(r); }
  }
  const out = join(dirname(worksheetPath), "adjudication.csv");
  const head = ["Item", "Drill", "Level", "Scenario", "Instructions", "Answer", `${aName} status`, `${aName} score`, `${bName} status`, `${bName} score`,
    "Agreed status (valid or insufficient)", "Agreed score (1-10, blank if insufficient)", "Reason for the agreed rating"];
  writeFileSync(out, [head.map(csv).join(","), ...disagreements.sort((x, y) => x.item.localeCompare(y.item)).map(r => [r.item, r.family, r.difficulty, r.exercise.context, r.exercise.instructions, r.response,
    r.raterA!.status, r.raterA!.score, r.raterB!.status, r.raterB!.score, "", "", ""].map(csv).join(","))].join("\n") + "\n");
  save();
  const close = rows.filter(r => r.raterA!.status === "valid" && r.raterB!.status === "valid" && Math.abs(r.raterA!.score! - r.raterB!.score!) <= 1).length;
  console.log(JSON.stringify({ items: rows.length, identical: rows.length - disagreements.length, toAdjudicate: disagreements.length,
    bothValidWithinOne: close, statusDisagreements: rows.filter(r => r.raterA!.status !== r.raterB!.status).length, adjudicationSheet: out }, null, 2));
} else if (command === "adjudicate") {
  const agreed = readRatings(rest[0], 10, 11, 12);
  for (const r of rows) if (!r.adjudicated) {
    const g = agreed.get(r.item);
    if (!g) throw new Error(`No agreed rating for ${r.item}`);
    if (!g.note) throw new Error(`Give a reason for the agreed rating on ${r.item}`);
    r.adjudicated = { ...g, method: "discussed" };
  }
  save();
  console.log(JSON.stringify({ adjudicated: rows.filter(r => r.adjudicated).length, of: rows.length }));
} else if (command === "ai") {
  if (!process.env.GEMINI_API_KEY) throw new Error("Set GEMINI_API_KEY");
  const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const failures: string[] = [];
  for (const r of rows) {
    if (r.ai) continue;
    const model = r.exercise.model;
    let text: string | undefined;
    for (let attempt = 1; attempt <= 4 && text === undefined; attempt++) {
      try {
        const result = await client.models.generateContent({ model, contents: [{ role: "user", parts: [{ text: assessmentPrompt(r.exercise, r.response) }] }],
          config: { systemInstruction: assessmentSystem(r.exercise), responseMimeType: "application/json", maxOutputTokens: 2500, httpOptions: { timeout: 35000 } } });
        text = result.text ?? "";
      } catch (error) {
        const status = (error as { status?: number }).status;
        if (attempt === 4 || !(status === 429 || (status && status >= 500))) { failures.push(`${r.item}:${status ?? "error"}`); break; }
        await new Promise(res => setTimeout(res, 2000 * 2 ** attempt));
      }
    }
    if (text === undefined) continue;
    const parsed = parseTargetedAssessment(text, r.response);
    if (!parsed) { failures.push(`${r.item}:invalid`); continue; }
    r.ai = { status: parsed.status, score: parsed.score };
    r.provenance = { model, rubricVersion: r.exercise.rubricVersion, promptVersion: r.exercise.promptVersion, templateVersion: r.exercise.templateVersion,
      difficulty: r.exercise.difficulty, sessionFormat: r.exercise.kind, evaluatedAt: new Date().toISOString() };
    save();
  }
  console.log(JSON.stringify({ scored: rows.filter(r => r.ai).length, of: rows.length, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
} else throw new Error(`Unknown command ${command}`);

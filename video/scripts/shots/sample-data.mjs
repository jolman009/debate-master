// Sample content shown in the onboarding video's screenshots. It is made
// up for the demo: no real user's debates or scores appear on screen.

export const USER_ID = "00000000-0000-4000-8000-000000000001";

const config = {
  topic: "AI Regulation",
  motion: "This house believes that artificial intelligence development should be heavily regulated by governments.",
  userSide: "pro",
  personaId: "the-logician",
  difficulty: "beginner",
  rebuttalCycles: 1,
  crossExamEnabled: false,
  mode: "ai",
};

const lines = {
  opening_user:
    "AI systems now help decide who gets a loan, a job interview or a medical referral. When those systems fail, people are harmed and nobody is clearly responsible. Firm rules fix that: they set safety tests before release, and they tell builders exactly what standard they have to meet.",
  opening_ai:
    "Your case assumes that rules written today will fit systems built tomorrow. Regulation is slow and the technology is not. Heavy rules would lock in today's large companies, who can afford compliance, while smaller builders are shut out. You have named a harm, but not shown that heavy regulation is the remedy.",
  rebuttal_user_1:
    "Aviation and medicine show that fast-moving fields can be regulated without freezing them. The rules I am defending are tied to risk, not company size: a tool that screens job applicants should pass an independent bias audit, and a hobby project should not. That answers the lock-in worry directly.",
  rebuttal_ai_1:
    "Aviation rules followed decades of accidents with clear causes. With AI we often cannot say why a system failed, so an audit may certify the wrong thing. You still owe an account of who audits the auditors, and what it costs a small team to pass.",
  closing_user:
    "Both sides agree the harms are real. The question is who carries the risk. Without rules it is the person denied the loan. With risk-based rules it is the company that chose to deploy. Imperfect audits can be improved; missing accountability cannot.",
  closing_ai:
    "My opponent has moved from heavy regulation to risk-based rules, which is a narrower claim than the motion. I accept accountability matters. I maintain that the motion as written promises more certainty than regulators can deliver.",
};

const turnsUpTo = (debateId, stages) =>
  stages.map((stage, i) => ({
    id: `${debateId.slice(0, 24)}${String(i + 1).padStart(12, "0")}`,
    debate_id: debateId,
    stage,
    role: stage.endsWith("_ai") || stage.includes("_ai_") ? "ai" : "user",
    content: lines[stage],
    created_at: new Date(Date.UTC(2026, 11, 18, 15, i * 3)).toISOString(),
    author_id: null,
  }));

const assessment = (evaluatedAt) => ({
  status: "valid",
  rubricVersion: "debate-anchors-1",
  promptVersion: "coach-4",
  model: "sample",
  sessionFormat: "ai-1r",
  difficulty: "beginner",
  evaluatedAt,
  latencyMs: 0,
  inputTokens: null,
  outputTokens: null,
});

const feedback = (id, scores, evaluatedAt) => {
  const turns = turnsUpTo(id, Object.keys(lines));
  const cite = (i, excerpt) => [{ turnId: turns[i].id, stage: turns[i].stage, speakerRole: turns[i].role, excerpt }];
  return {
    version: 2,
    assessment: assessment(evaluatedAt),
    overallScore: scores[0],
    summary:
      "A clear, well-organised case. You defined the harm early and answered the lock-in objection with a concrete rule. Your evidence was mostly by analogy, which left the audit question open.",
    strongestMoment: {
      title: "Turning the lock-in objection around",
      detail: "You tied the rules to risk rather than company size, which answered the strongest point against you with a specific example.",
      evidence: cite(2, "The rules I am defending are tied to risk, not company size"),
    },
    priorityImprovement: {
      title: "Support analogies with direct evidence",
      detail: "Aviation and medicine are comparisons, not proof. Add one concrete example of an AI audit that caught a real problem.",
      evidence: cite(2, "Aviation and medicine show that fast-moving fields can be regulated"),
    },
    rubric: {
      argumentStrength: { score: scores[1], rationale: "Claims are linked to reasons, and the key assumption about accountability is stated.", evidence: cite(0, "nobody is clearly responsible") },
      evidenceUsage: { score: scores[2], rationale: "Relevant comparisons, but no direct example from AI itself.", evidence: cite(2, "Aviation and medicine") },
      rebuttalQuality: { score: scores[3], rationale: "You answered the lock-in point directly, but left the auditing question open.", evidence: cite(3, "who audits the auditors") },
      rhetoricalSkill: { score: scores[4], rationale: "Clear structure and a memorable closing contrast.", evidence: cite(4, "Imperfect audits can be improved; missing accountability cannot.") },
    },
    practiceRecommendation: {
      focus: "Backing claims with direct evidence",
      motion: "This house would require independent audits of hiring algorithms",
      difficulty: "beginner",
      rationale: "A narrower motion makes it easier to practise citing specific examples.",
    },
    strengths: ["Clear structure", "Direct answer to the strongest objection"],
    improvements: ["Use direct evidence, not only analogies", "Address the cost of compliance"],
  };
};

const debate = (n, stage, turnStages, fb, when) => {
  const id = `00000000-0000-4000-8000-0000000001${String(n).padStart(2, "0")}`;
  return {
    id,
    user_id: USER_ID,
    config: n === 5 ? { ...config, topic: "Universal Basic Income", motion: "This house believes that governments should implement a universal basic income", personaId: "the-consequentialist" } : config,
    current_stage: stage,
    feedback: fb ? feedback(id, fb, when) : null,
    judge_result: null,
    share_token: null,
    invite_token: null,
    archived_at: null,
    created_at: when,
    updated_at: when,
    turns: turnsUpTo(id, turnStages),
  };
};

const all = Object.keys(lines);

/** One debate per screen the video shows. */
export const debates = {
  opening: debate(1, "opening_user", [], null, "2026-12-18T15:00:00Z"),
  rebuttal: debate(2, "rebuttal_user_1", all.slice(0, 2), null, "2026-12-18T15:06:00Z"),
  finished: debate(3, "feedback", all, null, "2026-12-18T15:18:00Z"),
  scored: debate(4, "complete", all, [7, 7, 6, 7, 8], "2026-12-18T15:20:00Z"),
  earlier: debate(5, "complete", all, [5, 6, 4, 5, 6], "2026-12-11T18:30:00Z"),
};

/** What the My Debates page lists, newest first. */
export const dashboard = [debates.scored, debates.earlier];

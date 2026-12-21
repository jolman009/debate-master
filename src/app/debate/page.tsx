import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { getPersonas } from "@/lib/debate/content";
import { FALLBACK_PERSONA } from "@/lib/debate/personas";
import { DebateCard, DebateSummary } from "@/components/debate/debate-card";
import { OnboardingVideo } from "@/components/marketing/onboarding-video";
import { ProgressSummary } from "@/components/debate/progress-summary";

export const metadata = {
  title: "My Debates · Debate Master",
};

export default async function DebatesDashboard() {
  const supabase = await createServerClient();

  // RLS scopes this to the signed-in user's own debates.
  const [{ data }, personas] = await Promise.all([
    supabase
      .from("debates")
      .select("id, config, current_stage, feedback, updated_at")
      .is("archived_at", null)
      .order("updated_at", { ascending: false }),
    getPersonas(),
  ]);

  const debates = (data ?? []) as DebateSummary[];
  const personaMap = new Map(personas.map((p) => [p.id, p]));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-stage-text">
            My Debates
          </h1>
          <p className="mt-0.5 text-sm text-stage-muted">
            {debates.length} {debates.length === 1 ? "debate" : "debates"}
          </p>
        </div>
        <Link href="/debate/new" className="btn-primary px-5 py-2.5">
          New Debate
        </Link>
      </div>

      {debates.length === 0 ? (
        <div className="border-y border-stage-border py-14 text-center">
          <p className="text-stage-muted">
            You haven&apos;t started any debates yet.
          </p>
          <Link
            href="/debate/new"
            className="btn-primary mt-4 inline-block px-5 py-2.5"
          >
            Start your first debate
          </Link>
          <OnboardingVideo className="mx-auto mt-10 max-w-2xl text-left" />
        </div>
      ) : (
        <>
          <ProgressSummary debates={debates} />
          <div className="border-y border-stage-border">
            {debates.map((debate) => (
              <DebateCard
                key={debate.id}
                debate={debate}
                persona={personaMap.get(debate.config.personaId) ?? FALLBACK_PERSONA}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

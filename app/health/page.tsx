import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "Health" };

const STATUS_URL =
  process.env.STATUS_API_URL || "https://www.githubstatus.com/api/v2/status.json";

type Result =
  | { ok: true; source: string; status: string; updatedAt: string; ms: number }
  | { ok: false };

async function checkHealth(): Promise<Result> {
  const start = performance.now();
  try {
    const res = await fetch(STATUS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Status API returned ${res.status}`);
    const { page, status } = await res.json();
    const fields = [page.name, status.description, page.updated_at];
    if (!fields.every((field) => typeof field === "string" && field !== "")) {
      throw new Error("Status API answered in a format this page cannot read");
    }
    return {
      ok: true,
      source: page.name,
      status: status.description,
      updatedAt: page.updated_at,
      ms: Math.round(performance.now() - start),
    };
  } catch (error) {
    console.error("Health check failed", error);
    return { ok: false };
  }
}

async function HealthResult() {
  await connection(); // Run on every request, not once at build time.
  const result = await checkHealth();

  return (
    <>
      {result.ok ? (
        <>
          <h2 className="font-semibold text-accent">Data fetch is working</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
            <dt className="text-muted">Source</dt>
            <dd>{result.source} status API</dd>
            <dt className="text-muted">Reported status</dt>
            <dd>{result.status}</dd>
            <dt className="text-muted">Source last updated</dt>
            <dd>{result.updatedAt}</dd>
            <dt className="text-muted">Response time</dt>
            <dd>{result.ms} ms</dd>
          </dl>
        </>
      ) : (
        <>
          <h2 className="font-semibold text-danger">Data fetch failed</h2>
          <p className="mt-2 text-muted">
            The app is running, but the status API did not give a usable answer. Reload to try again.
          </p>
        </>
      )}
    </>
  );
}

export default function HealthPage() {
  return (
    <PageShell
      title="Health"
      intro="This page is rendered on the server. It fetches a public status API on every visit."
    >
      <section className="rounded-card border border-border bg-surface p-5">
        <Suspense fallback={<p className="text-muted">Checking the status API…</p>}>
          <HealthResult />
        </Suspense>
      </section>
    </PageShell>
  );
}

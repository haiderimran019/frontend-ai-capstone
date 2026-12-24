import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { StatusBadge } from "@/components/status-badge";
import { routes } from "@/lib/routes";

export default function HomePage() {
  return (
    <PageShell
      title="A simple AI chat app"
      intro="The goal: ask questions, get streamed answers, and come back to past conversations. The chat is not built yet. Each card says what works today."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {routes.slice(1).map(({ href, label, summary, ready }) => (
          <li key={href}>
            <Link
              href={href}
              className="block h-full rounded-card border border-border bg-surface p-5 hover:border-accent"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold">{label}</h2>
                <StatusBadge ready={ready} />
              </div>
              <p className="mt-1 text-muted">{summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

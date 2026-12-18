import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { routes } from "@/lib/routes";

export default function HomePage() {
  return (
    <PageShell
      title="A simple AI chat app"
      intro="Ask questions, get streamed answers, and come back to past conversations. This is the app skeleton: the screens are in place and the features come next."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {routes.slice(1).map(({ href, label, summary }) => (
          <li key={href}>
            <Link
              href={href}
              className="block h-full rounded-card border border-border bg-surface p-5 hover:border-accent"
            >
              <h2 className="font-semibold">{label}</h2>
              <p className="mt-1 text-muted">{summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

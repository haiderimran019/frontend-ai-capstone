import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { StatusBadge } from "@/components/status-badge";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "About" };

const HOW_IT_WORKS = [
  "Pages are built on the server and sent as ready HTML. The navigation is the only part written as a Client Component, because it highlights the current page.",
  "The health page fetches a public status API each time you open it. This proves that the live app can reach another service.",
  "One list in the code names every screen. The navigation, the home page and the list above all read it.",
];

const LIMITS = [
  "The chat is not built, so you cannot send a message.",
  "No AI model is connected.",
  "Nothing is saved. There are no accounts, conversations or settings.",
];

export default function AboutPage() {
  return (
    <PageShell
      title="About"
      intro="A FlyRank Frontend AI Engineering capstone by Haider Imran, built with Next.js, TypeScript and Tailwind CSS."
    >
      <div className="space-y-6">
        <Section title="What works today">
          <ul className="mt-3 divide-y divide-border">
            {routes.map(({ href, label, summary, ready }) => (
              <li key={href} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <Link href={href} className="font-medium underline underline-offset-4 hover:text-accent">
                    {label}
                  </Link>
                  <p className="text-sm text-muted">{summary}</p>
                </div>
                <StatusBadge ready={ready} />
              </li>
            ))}
          </ul>
        </Section>
        <Section title="How the app works">
          <TextList items={HOW_IT_WORKS} />
        </Section>
        <Section title="Known limits">
          <TextList items={LIMITS} />
        </Section>
      </div>
    </PageShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-card border border-border bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

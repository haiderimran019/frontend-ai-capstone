import type { ReactNode } from "react";

type Props = { title: string; intro: string; children?: ReactNode };

export function PageShell({ title, intro, children }: Props) {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted">{intro}</p>
      <div className="mt-8">{children}</div>
    </>
  );
}

export function Planned({ items }: { items: string[] }) {
  return (
    <section className="rounded-card border border-border bg-surface p-5">
      <h2 className="font-semibold">Planned for this screen</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

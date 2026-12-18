import type { Metadata } from "next";
import { PageShell, Planned } from "@/components/page-shell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell title="About" intro="A FlyRank Frontend AI Engineering capstone by Haider Imran, built with Next.js, TypeScript and Tailwind CSS.">
      <Planned items={["How the app works", "What I learned", "Known limits"]} />
    </PageShell>
  );
}

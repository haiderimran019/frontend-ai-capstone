import type { Metadata } from "next";
import { PageShell, Planned } from "@/components/page-shell";

export const metadata: Metadata = { title: "History" };

export default function HistoryPage() {
  return (
    <PageShell title="History" intro="Find and reopen past conversations.">
      <Planned items={["List of saved conversations", "Search by title", "Rename and delete"]} />
    </PageShell>
  );
}

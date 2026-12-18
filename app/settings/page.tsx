import type { Metadata } from "next";
import { PageShell, Planned } from "@/components/page-shell";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <PageShell title="Settings" intro="Choose how the assistant replies.">
      <Planned items={["Reply length and tone", "Clear saved conversations"]} />
    </PageShell>
  );
}

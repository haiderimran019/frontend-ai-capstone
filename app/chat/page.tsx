import type { Metadata } from "next";
import { PageShell, Planned } from "@/components/page-shell";

export const metadata: Metadata = { title: "Chat" };

export default function ChatPage() {
  return (
    <PageShell title="Chat" intro="Ask a question and watch the answer stream in.">
      <Planned items={["Message list with streamed replies", "Text box with send and stop buttons", "Loading, empty and error states"]} />
    </PageShell>
  );
}

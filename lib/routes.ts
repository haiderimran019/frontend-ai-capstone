// Every screen in SPEC.md. The navigation and home page both read this list.
export const routes = [
  { href: "/", label: "Home", summary: "Start here." },
  { href: "/chat", label: "Chat", summary: "Ask a question and watch the answer stream in." },
  { href: "/history", label: "History", summary: "Find and reopen past conversations." },
  { href: "/settings", label: "Settings", summary: "Choose how the assistant replies." },
  { href: "/about", label: "About", summary: "What this project is and how it is built." },
  { href: "/health", label: "Health", summary: "Live check that the app can fetch data." },
] as const;

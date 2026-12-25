// Every screen in SPEC.md. The navigation, home page and about page all read this list.
// Set `ready` to true when a screen does what its summary says.
export const routes = [
  { href: "/", label: "Home", summary: "Start here.", ready: true },
  { href: "/chat", label: "Chat", summary: "Ask a question and watch the answer stream in.", ready: false },
  { href: "/history", label: "History", summary: "Find and reopen past conversations.", ready: false },
  { href: "/settings", label: "Settings", summary: "Choose how the assistant replies.", ready: false },
  { href: "/about", label: "About", summary: "What this project is and how it is built.", ready: true },
  { href: "/health", label: "Health", summary: "Live check that the app can fetch data.", ready: true },
] as const;

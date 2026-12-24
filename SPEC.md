# Spec: AI chat app

A chat app where a user asks a question, sees the answer stream in, and can return to past conversations.

| Screen | Route | Purpose |
| --- | --- | --- |
| Home | `/` | Explain the app and link to each screen |
| Chat | `/chat` | Send messages and read streamed replies |
| History | `/history` | Find, reopen, rename and delete conversations |
| Settings | `/settings` | Set reply style and clear saved data |
| About | `/about` | Explain the project and its limits |
| Health | `/health` | Show live fetched data to prove the deployment works |

Status: every screen is routed. Home, About and Health have working content. Chat, History and Settings are placeholders. The `ready` flags in `lib/routes.ts` show the same status in the app.

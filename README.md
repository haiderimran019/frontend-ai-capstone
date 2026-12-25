# AI Chat Capstone

The start of an AI chat app, where you will ask a question and watch the answer appear as it is written. It is my capstone project for the FlyRank Frontend AI Engineering internship.

**Status: in progress.** The screens, navigation and deployment work. The chat itself is not built yet.

Live site: [frontend-ai-capstone-bay.vercel.app](https://frontend-ai-capstone-bay.vercel.app)

![Home page with a card for each screen, marked Working or Planned](docs/screenshot.png)

## What you can do

- Open every planned screen: Chat, History, Settings, About and Health.
- See which screens work and which are only planned, on the home page and the About page.
- Open `/health` to watch the app fetch live data from a public status API.
- Use it on a phone, in light or dark mode.

The Chat, History and Settings pages only list what is planned for them. [SPEC.md](SPEC.md) has the full plan.

## How it works

The app uses Next.js (App Router), TypeScript and Tailwind CSS. Vercel hosts it.

- `app/` has one folder per screen. Pages are Server Components, so they are built on the server.
- `components/` holds the shared parts. Only the navigation is a Client Component, because it highlights the current page.
- `lib/routes.ts` lists every screen and says if it is ready. The navigation, home page and About page all read this list.
- `app/globals.css` holds the colours for light and dark mode.

The health page checks that the reply has the fields it needs. If the API is slow, down or sends something else, the page says the fetch failed.

## Run it

You need Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No keys are needed. To check the code:

```bash
npm run lint
npm run build
```

To use a different status API, copy `.env.example` to `.env.local` and change `STATUS_API_URL`. Keep real keys in `.env.local` or in Vercel, never in Git.

## Limits

- You cannot send a message, and no AI model is connected.
- Nothing is saved. There are no accounts or conversations.
- There are no automated tests yet, only lint, type checks and the build.
- The build downloads the Geist font from Google, so it needs the internet.

## Licence

[MIT](LICENSE)

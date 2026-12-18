# AI Chat Capstone

My Frontend AI Engineering capstone for the FlyRank AI internship. It is a streaming AI chat app.

**Status:** skeleton. Every screen in [SPEC.md](./SPEC.md) has a route; the chat itself is not built yet.

## Stack

Next.js (App Router), TypeScript and Tailwind CSS, deployed on Vercel. Pages are Server Components. Only the navigation is a Client Component, because it highlights the current page.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs without any keys. `.env.example` lists the variable names; real values go in `.env.local` or Vercel, never in Git.

## Deployment

Vercel builds a preview for every pushed branch and deploys `main` to production. `/health` shows live fetched data.

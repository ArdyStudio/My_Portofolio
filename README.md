# Ardy Andhika Haydar — AI-Native Portfolio

Neo-Cyber minimalist personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Vercel AI SDK**.

## Quick start

```bash
npm install
cp .env.example .env.local
# Add your OpenAI API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | Required for the AI chat widget (`/api/chat`, Edge runtime) |
| `NEXT_PUBLIC_SITE_URL` | **Recommended in production** — canonical URL for Open Graph (e.g. `https://your-domain.vercel.app`) |

## Project structure

```
src/
├── app/              # App Router, layout, API route
├── components/       # Navbar, Hero, About, Projects, Contact, AI chat
├── hooks/            # Scroll navbar, typing effect
├── lib/              # Data, AI system prompt
└── types/
public/               # Images (synced from Componen_Foto)
```

## Features

- Glassmorphism floating navbar with scroll shrink and sliding cyan underline
- Hero with profile photo glow and CTA
- About bento grid
- Full-card project links (5 projects)
- Social contact row with tooltips
- Streaming AI assistant (FAB + glass chat panel)

## Assets

Source assets live in `Componen_Foto/`. Production copies are in `public/`.

## Deploy

Deploy to [Vercel](https://vercel.com) and set `OPENAI_API_KEY` and `NEXT_PUBLIC_SITE_URL` in project environment variables.

Ensure `public/` contains all portfolio images (copy from `Componen_Foto/` if needed).

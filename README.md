# AI Code Reviewer

An intelligent code review tool powered by Google Gemini. Paste any code snippet, get instant analysis with scored feedback across security, performance, quality, and more — streamed in real time ([click here to see](https://ai-code-reviewer-nhr4j39wj-saidbeks-projects-f428b9cd.vercel.app/)).

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-black)
![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-4-black?logo=vercel)
![Gemini](https://img.shields.io/badge/Google_Gemini-API-4285F4?logo=google)

<!-- ![License](https://img.shields.io/badge/license-MIT-blue) -->

---

## Features

- **Streamed AI review** — responses stream token-by-token via Vercel AI SDK, no waiting for the full response
- **Scored analysis** — each review includes scores across multiple dimensions (security, performance, code quality, readability, best practices)
- **Multi-language support** — works with JavaScript, TypeScript, Python, Go, Rust, and more
- **Sample snippets** — built-in code samples to try the reviewer instantly
- **Dual-panel layout** — editor and review side by side on desktop, tab-switched on mobile
- **Dark mode** — full light/dark support via shadcn theming

---

## Tech stack

| Layer         | Technology                                                                                                |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| Framework     | [Next.js 16](https://nextjs.org/blog/next-16) (App Router, Turbopack)                                     |
| UI components | [shadcn/ui](https://ui.shadcn.com)                                                                        |
| AI streaming  | [Vercel AI SDK](https://sdk.vercel.ai) + [`@ai-sdk/google`](https://www.npmjs.com/package/@ai-sdk/google) |
| Model         | Google Gemini                                                                                             |
| Styling       | Tailwind CSS v4                                                                                           |
| Deployment    | [Vercel](https://vercel.com)                                                                              |

---

## Getting started

### Prerequisites

- Node.js 20+
- A [Google Gemini API key](https://aistudio.google.com/app/apikey) (free tier available)

### Installation

```bash
git clone https://github.com/saidbek-ai/AI-code-reviewer.git
cd ai-code-reviewer
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

```env
GOOGLE_GENERATIVE_AI_API_KEY=AIza...
```

> Never prefix this with `NEXT_PUBLIC_` — it must stay server-side only.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
├── app/
│   ├── api/
│   │   └── review/
│   │       └── route.ts        # Streaming API route (Vercel AI SDK)
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── editor-panel.tsx        # Code input with language selector
│   ├── review-panel.tsx        # Streamed markdown output + scores
│   ├── scores-panel.tsx        # Score breakdown UI
│   └── sample-selector.tsx     # Built-in code samples
├── lib/
│   └── prompts.ts              # System prompt for the AI reviewer
└── .env.local                  # API keys (not committed)
```

---

## How it works

1. User pastes code into the editor and selects a language
2. On submit, the code is sent to `/api/review` — a Next.js Route Handler
3. The route calls Gemini via Vercel AI SDK's `streamText`, which streams the response back
4. The `ReviewPanel` consumes the stream using the AI SDK's `useCompletion` hook, rendering markdown incrementally
5. Once complete, a scoring pass extracts dimension scores and renders the `ScoresPanel`

---

## API route

```ts
// app/api/review/route.ts
import { streamText } from "ai"
import { google } from "@ai-sdk/google"

export async function POST(req: Request) {
  const { code, language } = await req.json()

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: REVIEW_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Review this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``,
      },
    ],
  })

  return result.toDataStreamResponse()
}
```

---

## Deploying to Vercel

### Option 1 — GitHub integration (recommended)

1. Push the repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository
3. Add `GOOGLE_GENERATIVE_AI_API_KEY` under **Environment Variables**
4. Click **Deploy**

Every push to `main` deploys automatically. PRs get their own preview URL.

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## Configuration

### Switching Gemini models

Edit `app/api/review/route.ts` and swap the model string:

```ts
model: google("gemini-2.5-pro")       // more powerful, higher quality
model: google("gemini-2.5-flash")     // faster, cost-efficient (default)
model: google("gemini-2.0-flash-lite") // fastest, lowest cost
```

### Customising the review prompt

Edit `lib/prompts.ts`. The system prompt controls which dimensions are scored and how the output is structured. The model responds best when the prompt specifies exact score ranges (e.g. 0–10) and a consistent markdown format for the `ScoresPanel` to parse.

---

## Common gotchas

**TypeScript errors fail the build.** Next.js 16 runs `next build` with type-checking on by default. Fix errors locally or temporarily add to `next.config.ts`:

```ts
const nextConfig = {
  typescript: { ignoreBuildErrors: true }, // remove once fixed
  eslint: { ignoreDuringBuilds: true },
}
export default nextConfig
```

**`proxy.ts` instead of `middleware.ts`.** Next.js 16 replaces `middleware.ts` with `proxy.ts` for network-boundary logic. If you're upgrading from Next.js 15, rename the file and update the export accordingly.

**`GOOGLE_GENERATIVE_AI_API_KEY` changes need a redeploy.** Environment variables are read at build time for server-side Route Handlers. Changing them in the Vercel dashboard requires triggering a new deployment.

---

<!-- ## License

MIT -->

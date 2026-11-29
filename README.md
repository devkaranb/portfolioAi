# Karan Bastola Portfolio

Single-page React portfolio with a Vercel Node.js chat function powered by Gemini.

## Local setup

1. Install Node.js 20+ and Vercel CLI (`npm install --global vercel`).
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env.local` and set `LLM_API_KEY` to a Gemini API key.
4. Start the frontend: `npm run dev` (opens Vite, usually at `http://localhost:5173`).
5. To test `/api/chat`, run `vercel dev` and use the URL it prints (usually `http://localhost:3000`).

## Environment
- `LLM_PROVIDER=gemini`
- `LLM_API_KEY` — required; keep private and never expose in client code.
- `LLM_MODEL=gemini-3.5-flash-lite` — optional model override.

## Commands

- `npm run dev` — start Vite frontend.
- `npm run build` — create the production build in `dist/`.
- `npm run preview` — preview the production build.
- `vercel dev` — run the site and serverless API locally.

## Deploy to Vercel

1. Import this repository in Vercel and keep the detected Vite settings.
2. Add `LLM_PROVIDER`, `LLM_API_KEY`, and optionally `LLM_MODEL` in Project Settings → Environment Variables.
3. Deploy; check the homepage, `/Karan_Resume.pdf`, and `/api/chat` on the deployed URL.

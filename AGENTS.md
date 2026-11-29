# AGENTS.md — Rules for the coding agent

You are building a personal portfolio website for **Karan Bastola** (Backend Engineer).
Read this file first, then `docs/PROJECT_SPEC.md`, then `docs/RESUME_KNOWLEDGE.md`.

## Hard rules

1. **Stack:** Node.js + React only. Vite + React frontend, one Vercel serverless function (Node) for the AI chat. Tailwind CSS for styling.
2. **Don't over-engineer.** No Redux, no router library (single page with anchor sections), no TypeScript migration games, no monorepo, no database, no auth, no CMS, no RAG/vector store. The resume is small and goes straight into the system prompt.
3. **Only necessary code changes.** Touch only the files the current task needs. No drive-by refactors, no renaming, no reformatting untouched files, no extra dependencies unless truly needed. Before adding a package, ask: can this be done in ~10 lines without it?
4. **Mobile first.** Design at 360px width first, then scale up. Tap targets >= 44px. No horizontal scroll at any width. Test at 360, 390, 768, 1280.
5. **Test everything before saying "done".** See "Verification" below. Never claim something works without having run it.
6. **No test scripts / test files.** This is a portfolio. Do not add Jest, Vitest, Cypress, Playwright configs or `*.test.*` files. Verify manually by running the app.
7. **Modern, not generic.** No stock "Hi, I'm X" + three-card template look. Follow the design direction in `docs/PROJECT_SPEC.md`.
8. **Never invent facts about Karan.** Every claim on the site and every chat answer must come from `docs/RESUME_KNOWLEDGE.md`. No made-up metrics, companies, numbers, or projects.
9. **Secrets** live only in environment variables (`.env.local`, Vercel dashboard). Never commit keys. Never expose them to the browser.

## Working style

- Work in small steps: build one section, run it, check it, then move on.
- Keep components small and in plain `.jsx` files. Prefer simple props and local `useState`.
- Keep the code readable for a junior dev. Short comments only where logic is non-obvious.
- If something in the spec is ambiguous, pick the simplest option and note it in the final summary.

## Verification (required before every "done")

Run all of these and fix problems yourself:

- `npm run build` finishes with no errors or warnings that matter.
- `npm run dev` starts, and the page loads with no console errors.
- Check the page in a mobile viewport (360px and 390px) and a desktop viewport (1280px). Confirm: no horizontal scroll, text readable, buttons tappable, nothing overlapping.
- Run the API locally (`vercel dev`) and hit `/api/chat` with a real request (curl). Check these cases:
  - A normal resume question returns a correct, short answer.
  - An off-topic question (e.g. "write me a poem") is politely declined.
  - A question whose answer is not in the resume gets "I don't have that information" style reply, not a guess.
  - Empty or oversized input returns a clean error, not a crash.
- Voice flow: mic button starts listening, transcript fills in, answer returns, and is spoken aloud. Also confirm the fallback works when speech recognition is unsupported (text input only, no broken UI).
- Report what you tested and the results in your final message. Be honest about anything you could not test.

## Definition of done

Site builds, runs locally, passes the checks above, deploys to Vercel free tier with only env vars needed, and `README.md` has a short setup + deploy section (under 30 lines).

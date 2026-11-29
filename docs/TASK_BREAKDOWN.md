# Portfolio Development Task Breakdown

This plan follows `AGENTS.md`, `docs/PROJECT_SPEC.md`, and `docs/RESUME_KNOWLEDGE.md`. Complete tasks in order. After every task, run its checks and fix any failures before moving on.

## Completion tracking

- A task stays **in progress** until its implementation checks have been run and the user has tested the result.
- Mark the task **done** only after the user confirms their testing is complete.
- When a task is implemented but awaiting user testing, leave it unchecked and note that status below.

## Task status

- [x] Task 1 — Scaffold and verify the app
- [x] Task 2 — Resume data and static portfolio sections
- [x] Task 3 — Visual design, responsive navigation, and motion
- [x] Task 4 — Chat API and environment setup
- [x] Task 5 — Text chat interface
- [x] Task 6 — Voice input and spoken answers
- [x] Task 7 — SEO, accessibility, and final UI pass
- [x] Task 8 — README, production build, and end-to-end acceptance
- [x] Task 9 — Add avatar image throughout the portfolio

## Rules for every task

- Use the project requirements and resume as the source of truth. Do not invent facts about Karan.
- Keep the requested stack: React + Vite, JavaScript/JSX, Tailwind, and one Vercel Node function for chat.
- Keep the project simple and mobile-first. Do not add test files or unrequested dependencies.
- Run the commands from the project root: `D:\projects\Portfolio 2.0`.
- For browser checks, start the dev server with `npm run dev`, then open `http://localhost:5173/`. Use browser developer tools to set viewport widths.
- Check the uploaded PDF at `public/Karan_Resume.pdf`; the download URL in the running Vite app should be `http://localhost:5173/Karan_Resume.pdf`.
- Report checks honestly. If an external service or API key is unavailable, state what could not be verified.

## Reusable implementation prompt

> Implement only the task described below in this portfolio project. First read `AGENTS.md`, `docs/PROJECT_SPEC.md`, and `docs/RESUME_KNOWLEDGE.md` (in that order). Follow the existing project patterns, preserve unrelated work, and do not invent facts. Keep changes limited to the files needed for this task. After implementing it, run every listed test/check, fix issues caused by your changes, and report files changed, commands/results, browser URLs and viewports checked, and any remaining blockers. Do not claim a check passed unless you ran it.

---

## Task 1 — Scaffold and verify the app `[x] Done`

**Prompt**

> Set up the Vite + React JavaScript application with Tailwind CSS, following the required flat folder structure and dependency limits. Add only the configuration and starter files needed to run the project. Do not build portfolio sections yet.

**Files/scope**

- `package.json` and lockfile
- Vite/Tailwind configuration
- `index.html`
- `src/main.jsx`, `src/App.jsx`, `src/index.css`

**Test after completion**

1. From the project root, run `npm install`.
2. Run `npm run build`; resolve build errors before proceeding.
3. Run `npm run dev` and open `http://localhost:5173/`.
4. Confirm the page renders and the browser console has no errors.
5. Check widths **360px, 390px, 768px, and 1280px**. Confirm no horizontal scrolling.

**Done when:** the starter page builds and runs locally, with Tailwind available.

**Completion note:** Build and local page rendering were verified. User confirmed checking responsive widths.

---

## Task 2 — Resume data and static portfolio sections `[x] Done`

**Prompt**

> Create `src/data/resume.js` as the single source of truth for public portfolio content, then implement the static sections in the specified order: Hero, About, Skills, Experience, Projects, Education, and Contact. Use only facts from `docs/RESUME_KNOWLEDGE.md`. Keep the phone number in data but do not render it. Mark WebPulse as in development and describe its features only as planned scope. Add working anchor navigation and a download link to `/Karan_Resume.pdf`.

**Files/scope**

- `src/data/resume.js`
- Static components under `src/components/`
- `src/App.jsx`, `src/index.css`
- Only adjust other files if required to wire these sections.

**Test after completion**

1. Run `npm run build`.
2. Run `npm run dev`, open `http://localhost:5173/`, and check each section by scrolling.
3. Navigate directly to `http://localhost:5173/#about`, `/#skills`, `/#experience`, `/#projects`, `/#education`, and `/#contact`; confirm each target is reachable and not hidden behind the nav.
4. Open `http://localhost:5173/Karan_Resume.pdf`; confirm the PDF loads. Return to the page and test the “Download Resume” button.
5. At **360px, 390px, 768px, and 1280px**, check layout, text readability, no horizontal overflow, and buttons/links.
6. Confirm the public page does not display the phone number and labels WebPulse “In development”.

**Done when:** all required static content renders from the resume data and the PDF download works.

**Completion note:** Build, local page rendering, and the resume PDF URL were verified. User confirmed checking responsive widths.

---

## Task 3 — Visual design, responsive navigation, and motion `[x] Done`

**Prompt**

> Polish the portfolio to match the design direction in `docs/PROJECT_SPEC.md`: dark theme, one consistent accent, restrained bento/card styling, clear typography, sticky translucent navigation, mobile menu, subtle motion, and reduced-motion support. Keep the existing content and facts unchanged. Do not add animation if it causes noticeable mobile performance or usability issues.

**Files/scope**

- `src/components/Nav.jsx`
- Relevant static components and `src/index.css`
- Add `framer-motion` only if used for a small, meaningful effect.

**Test after completion**

1. Run `npm run build`.
2. Open `http://localhost:5173/`; scroll through every section and confirm the sticky nav works.
3. At **360px and 390px**, open/close the mobile menu and follow each anchor link. Confirm no overlap or horizontal scrolling.
4. At **768px and 1280px**, confirm navigation and card layout scale cleanly.
5. Enable “Reduce motion” in the OS/browser accessibility settings and reload; confirm motion is reduced or removed.
6. Check browser console for errors and click/tap all navigation and CTA controls.

**Done when:** the design is responsive, usable, and respects reduced-motion preferences.

**Completion note:** Production build succeeded. Updated the visual palette to deep green-black with a lime accent and subtle grid. The orb is hidden on mobile. Browser checks at 360px, 390px, 768px, and 1280px found no horizontal overflow; verified staggered hero entrance, scroll reveals, and that reduced-motion mode keeps content visible. User confirmed Task 3 is done.

---

## Task 4 — Chat API and environment setup `[x] Done`

**Prompt**

> Implement `POST /api/chat` as the single Vercel Node serverless function. Use the resume knowledge in the system prompt and support Gemini with plain `fetch`. Validate the request shape, last user message, maximum eight messages, and 500-character message limit. Add a simple per-IP rate limit, a roughly 15-second upstream timeout, short output limit, same-origin protection, and clear JSON errors. Keep the API key server-side. Add `.env.example` with variable names and safe placeholders only.

**Files/scope**

- `api/chat.js`
- `.env.example`
- Any narrowly required Vercel configuration.

**Test after completion**

1. Configure a valid local `LLM_API_KEY` in `.env.local` (never commit it).
2. Start the Vercel local server with `vercel dev`; use the port printed by Vercel, commonly `http://localhost:3000`.
3. Send a valid request to `http://localhost:3000/api/chat` with `curl.exe` or an HTTP client. Ask “What is Karan's experience?” and check for a concise, resume-grounded answer.
4. Ask “Write me a poem”; confirm it politely declines and redirects to Karan-related topics.
5. Ask for a fact explicitly marked unavailable in `docs/RESUME_KNOWLEDGE.md`; confirm it does not guess and suggests contacting Karan.
6. Send malformed JSON, no messages, an empty/invalid final message, more than eight messages, and a message over 500 characters; confirm clean 400-class JSON errors and no crash.
7. Send a cross-origin request; confirm it is rejected.
8. If feasible, make repeated requests to confirm rate limiting and simulate an upstream timeout or invalid key to confirm a friendly error.
9. Run `npm run build`.

Example PowerShell request (replace the port if Vercel reports a different one):

```powershell
curl.exe -i -X POST http://localhost:3000/api/chat `
  -H "Content-Type: application/json" `
  -d '{"messages":[{"role":"user","content":"What experience does Karan have?"}]}'
```

**Done when:** valid requests return grounded replies and invalid/unavailable requests return explicit errors without exposing secrets.

**Implementation checks:** `node --check api/chat.js` and `npm run build` succeeded. Local `vercel dev` tests with the configured server-side Gemini key returned a resume-grounded experience answer, politely declined an off-topic poem request, and did not guess an unavailable fact. Empty and overlong messages returned clear HTTP 400 JSON errors. The initially selected Gemini model timed out; switching the default to `gemini-3.5-flash-lite` resolved live generation. Direct handler checks also passed for method/origin/content-type checks, malformed messages, missing API key, mocked Gemini success/payload, provider rate-limit response, timeout response, and the 15-requests-per-minute IP limit. The user confirmed the live chat tests are working.

---

## Task 5 — Text chat interface `[x] Done`

**Prompt**

> Build the text-chat portion of `VoiceChat.jsx` and connect it to `/api/chat`. Add the floating chat launcher, mobile bottom sheet, compact desktop panel, message list, text input, suggested questions, loading/error states, and a six-message in-memory conversation history. Do not add voice behavior in this task. Ensure keyboard and screen-reader access.

**Files/scope**

- `src/components/VoiceChat.jsx`
- `src/App.jsx`
- Related styles only.

**Test after completion**

1. Run `vercel dev` with valid environment variables and open the site using its printed local URL.
2. Open and close the chat from the floating button on every section; confirm it does not block page navigation.
3. Ask a resume question using the text input; confirm the user message and API answer appear.
4. Click each suggested-question chip and confirm it submits the question.
5. Test a failed API response or stop the local API; confirm a clear error appears and the page remains usable.
6. At **360px and 390px**, verify the panel fits the viewport and the input/send controls remain reachable. At **768px and 1280px**, confirm the desktop panel is compact and does not cover key content.
7. Use keyboard-only navigation to open, type, submit, and close the panel. Check console errors.
8. Run `npm run build`.

**Done when:** text chat works end-to-end and has a usable mobile/desktop layout.

**Implementation checks:** `npm run build` succeeded. Verified the launcher and chat panel at 360px, 390px, 768px, and 1280px with no horizontal overflow; tested a live resume question through `/api/chat`, the connection-error message, Escape-to-close and focus restoration, and keyboard focus wrapping. Voice input and spoken answers are intentionally not included in this task. The user confirmed Task 5 testing is complete.

---

## Task 6 — Voice input and spoken answers `[x] Done`

**Prompt**

> Add browser speech recognition and speech synthesis to the existing chat UI. Use `en-IN` for recognition. Show listening, thinking, speaking, and idle states; show a stop-speaking control; stop audio when the panel closes or the user starts speaking again. Hide the mic and show a small explanation when speech recognition is unsupported. Handle microphone denial with a friendly message. Keep text chat available in every browser.

**Files/scope**

- `src/components/VoiceChat.jsx`
- Related styles only.

**Test after completion**

1. Open the site in a browser with Web Speech API support, grant microphone permission, and open the chat.
2. Tap the mic; say a resume question. Confirm the transcript appears, an answer returns, and speech synthesis reads it aloud when enabled.
3. Toggle “Speak answers” off; confirm answers are not spoken.
4. Start speaking while a previous answer is being read, and close the panel during speech; confirm speech stops.
5. Deny microphone access; confirm a friendly error appears and text input still works.
6. Test in a browser without speech recognition if available; confirm the mic is hidden, the fallback note is visible, and text chat works.
7. Check at **360px, 390px, and 1280px** and run `npm run build`.

**Done when:** supported browsers complete the voice flow and unsupported/denied cases preserve working text chat.

**Implementation checks:** `npm run build` succeeded. In the browser, simulated `en-IN` speech recognition produced a real chat answer, speech synthesis started and stopped on request, and simulated microphone denial showed a friendly error. Simulated an unsupported recognition browser and confirmed its mic control is hidden while the explanatory note and text chat work. The user confirmed Task 6 testing is complete.

---

## Task 7 — SEO, accessibility, and final UI pass `[x] Done`

**Prompt**

> Add the required document title, description, Open Graph metadata, `lang="en"`, and a simple initials SVG favicon. Review semantic structure, keyboard focus, contrast, icon button labels, image/font loading, and reduced-motion behavior. Fix issues found without changing resume facts or adding unnecessary dependencies.

**Files/scope**

- `index.html`
- Favicon asset under `public/`
- Relevant components/styles only.

**Test after completion**

1. Run `npm run build`.
2. Open `http://localhost:5173/` and inspect page title, metadata, favicon, and document language.
3. Run an accessibility/Lighthouse audit if the tools are available; record actual scores and address clear issues.
4. Keyboard-test navigation, menu, chat, form, and close/stop controls.
5. Recheck **360px, 390px, 768px, and 1280px** for horizontal scrolling, clipping, overlap, and readable text.
6. Check browser console and verify there is no unintended auto-playing audio.

**Done when:** metadata and accessibility basics are in place and the final UI checks pass.

**Implementation checks:** `npm run build` succeeded. Verified `lang="en"`, title, description, Open Graph title/description/type, and the SVG favicon (HTTP 200). Added a keyboard-visible skip link, ensured navigation icon spans are hidden from assistive technology, and confirmed one page-level `h1`, named controls, reduced-motion behavior, and loaded Manrope/DM Mono fonts. Primary text, muted text, and accent colors each exceed WCAG AA contrast against the page background. At 360px, 390px, 768px, and 1280px, the page has no horizontal overflow. The user confirmed Task 7 testing is complete.

---

## Task 8 — README, production build, and end-to-end acceptance `[x] Done`

**Prompt**

> Add a concise `README.md` (under 30 lines) with local setup, environment variables, development commands, and Vercel deployment instructions. Then perform the required end-to-end verification for build, website, API, responsive layout, PDF download, and voice fallback. Do not claim deployment succeeded unless it was actually deployed and checked.

**Files/scope**

- `README.md`
- Fix only issues revealed by the required checks.

**Test after completion**

1. Run `npm run build` and record the result.
2. Run `npm run dev`; open the page and check **360px, 390px, 768px, and 1280px**.
3. Run `vercel dev`; test the normal resume question, off-topic question, unavailable fact, empty/malformed input, and oversized input against `/api/chat`.
4. Verify `http://localhost:5173/Karan_Resume.pdf` (or the matching Vercel dev origin) opens the uploaded PDF.
5. Verify the voice flow in a supported browser and the text-only fallback when speech recognition is unsupported.
6. Confirm README has fewer than 30 lines and contains no API secrets.
7. If deploying, add secrets only in Vercel environment settings, deploy, then check the production homepage, PDF download, and `/api/chat`.

**Done when:** all required local checks are reported accurately, documentation is ready, and any deployment claims are verified against the deployed URL.

**Implementation checks:** Added `README.md` and verified it is 29 lines with no API-key-like strings. `npm run build` succeeded; `npm run dev` served the portfolio at `http://localhost:5173/`. Checked the page and chat layout at 360px, 390px, 768px, and 1280px with no horizontal overflow. Through `vercel dev` at `http://localhost:3000`, live API tests returned a resume-grounded experience answer, politely declined an off-topic request, and responded "I don't have that information" for an unavailable fact; empty, malformed, and over-500-character requests returned HTTP 400 JSON errors. The resume PDF returned HTTP 200 (`application/pdf`, 123031 bytes) from both local URLs. Simulated speech recognition unsupported and confirmed the mic is hidden, the fallback note appears, and typed chat still gets a live answer. No Vercel production deployment was performed. The user confirmed Task 8 local testing is complete.

---

## Task 9 — Add avatar image throughout the portfolio `[x] Done`

**Prompt**

> Use the supplied `public/avatar.jpg` as Karan's avatar in the portfolio where appropriate. Preserve the existing visual style, accessibility, and responsive behavior.

**Files/scope**

- `src/components/Hero.jsx`
- `src/components/Nav.jsx`
- `src/components/VoiceChat.jsx`
- Related styles only.

**Test after completion**

1. Run `npm run build`.
2. Open `http://localhost:5173/` and confirm the avatar loads in the hero and navigation.
3. Open the chat and confirm the avatar appears in its welcome and assistant messages.
4. Check at **360px, 390px, 768px, and 1280px** for cropping, overlap, and horizontal scrolling.
5. Confirm avatar alternatives are accessible and decorative repeated avatars are ignored by screen readers.

**Done when:** the provided image is used consistently, loads correctly, and the responsive layout remains usable.

**Implementation checks:** After the user reported the mobile avatar layout was not responsive, changed the mobile hero portrait to a larger centered rounded-square treatment with the full avatar image visible instead of cropping it into the desktop circle. After feedback that desktop text felt too close to the avatar, added responsive grid gutters and removed the overlapping "BACKEND / SYSTEMS" label. Verified loaded image dimensions and no horizontal overflow at 360px, 390px, 600px, 768px, 900px, 1024px, 1100px, and 1280px; confirmed the chat avatar and decorative alt text remain correct. `npm run build` succeeded. The user confirmed the avatar layouts are satisfactory.

---

## Task 10 — Violet/cyan portfolio and AI agent redesign `[ ] In progress`

**Prompt**

> Apply the supplied UI redesign to the portfolio: introduce the violet/cyan dark visual system, floating navigation, scroll progress and reveals, refreshed page sections, and responsive AI agent dock/panel with a state-driven orb. Keep the change UI-only: preserve all resume facts, API request/response behavior, speech recognition/synthesis logic, six-message history, URLs, deployment configuration, and dependencies. Keep keyboard and screen-reader access, mobile layouts, and reduced-motion behavior intact.

**Files/scope**

- `index.html`, `src/App.jsx`, `src/index.css`
- Affected components under `src/components/`
- This task entry only; do not change API/data/config or add dependencies.

**Test after completion**

1. Run `npm run build`.
2. Run `npm run dev`, open `http://localhost:5173/`, check **360px, 390px, 768px, 1024px, 1280px, and 1536px**, and confirm no horizontal overflow or overlapping content.
3. Open and close the AI agent from the dock, hero CTA, and navigation; check mobile full-screen and desktop dialog layouts, keyboard Escape/focus return, and body-scroll lock.
4. Verify text questions, suggested questions, errors/retry, six-message history, voice input, spoken answers/stop, and unsupported speech-recognition fallback without changing `/api/chat` behavior.
5. Check reduced-motion mode and keyboard-visible focus; confirm the page has no browser console errors.

**Done when:** the UI redesign passes the implementation checks and the user confirms their own testing. Do not mark this task done before user confirmation.

**Implementation checks (in progress):** `npm run build` succeeded. The Vite page loaded at `http://localhost:5173/`; checked 360px, 390px, 768px, 1024px, 1280px, and 1536px with no horizontal overflow. Verified the dock opens the mobile full-screen panel, Escape closes it, body scrolling is restored, and focus returns to the launcher. Local API and speech-device checks remain unverified in this pass.

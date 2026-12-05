# Portfolio Redesign Spec: "Aurora Glass" (GitHub-inspired)

> **For the AI coding agent.** Read this whole file, then apply this design to the existing portfolio website in this repository.
> The full reference implementation (CSS, HTML, JS) is in section 10. Treat it as the source of truth for visuals and motion.

---

## 0. Mission

Re-skin the existing portfolio so it matches the reference design: a modern, animated, GitHub-flavoured look for a software engineer, with an **agentic voice-style AI assistant in a bottom-right popup** instead of a traditional chat window.

### Hard constraints (do not break)
1. **Do NOT change functionality.** Keep all routes, data fetching, forms, API calls, auth, analytics, SEO tags, and the existing AI chat logic exactly as they work today.
2. **Do NOT delete or rewrite existing content** (name, bio, projects, links, skills, images, copy). Move it into the new components. Placeholders in the reference ("Your Name", "project-one", etc.) must be replaced with the real content already in the repo.
3. Keep the existing framework, build tooling and folder conventions. Do not migrate frameworks.
4. Keep it accessible: visible focus states, semantic landmarks, `aria-live` on the AI caption, `prefers-reduced-motion` support.
5. External scripts and libraries are not needed. The reference uses only CSS and vanilla JS plus Google Fonts.
6. Mobile first. Nothing may cause horizontal scrolling at 360px width.

---

## 1. Design principles

- **Look:** GitHub palette (dark `#0d1117`, light `#f6f8fa`), with blue, purple, green and pink accents and a blue to purple to pink gradient for emphasis.
- **Surfaces:** translucent "glass" cards (`backdrop-filter: blur`), 1px subtle borders, 16px radius, soft shadows.
- **Background:** fixed layer with three blurred drifting colour blobs plus a faint grid that fades out toward the bottom.
- **Typography:** Space Grotesk for text, JetBrains Mono for labels, code, tags and eyebrows. Tight letter-spacing on headings (`-0.025em` to `-0.035em`).
- **Motion:** purposeful and smooth, using `cubic-bezier(.2,.8,.2,1)`. Everything animated must respect `prefers-reduced-motion`.
- **Themes:** automatic dark/light via `prefers-color-scheme`, plus a manual toggle that sets `data-theme="light|dark"` on `<html>`.

---

## 2. Design tokens

Defined in the reference CSS under `/* 1) TOKENS */`. Use these variables everywhere. **Never hard-code colours.**

| Token | Purpose |
|---|---|
| `--bg`, `--surface`, `--surface-2`, `--border` | Page, glass card, solid card, hairlines |
| `--fg`, `--muted` | Text, secondary text |
| `--blue`, `--purple`, `--green`, `--pink` | Accents (links, state colours, success, highlight) |
| `--grad` | Brand gradient (blue to purple to pink) |
| `--font`, `--mono` | Font stacks |
| `--r`, `--ease`, `--shadow`, `--grid` | Radius, easing, elevation, background grid |

---

## 3. Component catalogue

| Class | What it is | Notes |
|---|---|---|
| `.bg` + `.blob` + `.progress` | Fixed aurora background and scroll progress bar | One instance, placed first in `<body>` |
| `.nav` | Floating pill navigation, sticky, glass | On mobile the logo hides and links become swipeable |
| `.btn`, `.btn.primary`, `.btn.sm` | Buttons | Primary has an animated gradient |
| `.pill` + `.live` | Status badge with pulsing dot | "Open to opportunities" |
| `.card` | Glass card with cursor spotlight and 3D tilt | Needs the pointer JS; tilt only for `pointerType==='mouse'` |
| `.tag` | Small mono label | Under project cards |
| `.bento` + `.w2/.w3/.w4` | 6-column bento grid, auto-fit on mobile | Project cards go here |
| `.graph` | Contribution-style grid, animated | Decorative. Keep it or replace with real data |
| `.stack` + `.skill` + `.meter` + `.chipset` | Tech stack: static grid of category cards | Bars animate on reveal. **No marquee or scrolling** |
| `.about` + `.photo` + `.frame` + `.pic` + `.float` | About section with portrait | Rotating gradient border, floating badges |
| `.reveal` / `.reveal.in` | Scroll-reveal utility | Toggled by IntersectionObserver |
| `.fab`, `.scrim`, `.popup`, `.agent*` | AI assistant launcher and popup | See section 6 |

---

## 4. Page structure (top to bottom)

1. **Background layer + progress bar**
2. **Floating nav:** About, Work, Activity, Stack, Ask AI + theme toggle
3. **Hero:** status pill, headline with word-by-word rise animation and a gradient word, lead paragraph, two CTAs, typing line, animated stat counters
4. **About:** portrait (`.frame`) on the left, bio, highlight chips and CTAs on the right
5. **Work:** bento grid of project cards plus the contribution graph card
6. **Stack:** four category cards (Languages with animated bars, then chip groups)
7. **Footer**
8. **AI launcher + popup** (outside `<main>`, fixed position)

### Mapping rule
For each section in the **existing** site, find its closest match above and move the real content in. If the site has sections not listed here (Experience, Education, Blog, Contact, Testimonials), build them from the same primitives: `.eyebrow` + `h2` + `.sub`, then `.card` / `.bento` / `.chipset`, wrapped in `.reveal`. Do not invent a new visual language.

---

## 5. Motion catalogue

| Effect | Implementation |
|---|---|
| Headline words rise | `.word > span` with `rise` keyframes and `--d` stagger |
| Gradient text shimmer | `.grad-text` + `shine` keyframes |
| Typing line | JS loop in the reference |
| Counters | `[data-n]` easing counter in JS |
| Scroll reveal | `IntersectionObserver` adds `.in` to `.reveal` |
| Card spotlight and tilt | `pointermove` sets `--mx/--my` and a perspective transform |
| Skill bars | `.meter i` width transitions when parent has `.in` |
| Graph cells | `pop` keyframes with `--c` stagger |
| Background | `drift` keyframes on blobs |
| Float badges | `bob` keyframes |
| Rotating border | `@property --a` and `rot` keyframes (**keep the @property rule**) |
| Orb | `morph` and `spin` keyframes, speed changes per state |

All of these are disabled by the `prefers-reduced-motion` block. Keep it.

---

## 6. AI assistant: popup spec

Replace the existing chat UI **visually only**. The chat logic stays.

### Layout
- Floating launcher `.fab` at bottom-right ("Ask my AI" with a mini morphing orb).
- Click opens `.popup`:
  - **Desktop:** floating panel, 420px wide, grows from the corner.
  - **Mobile (max-width 640px):** bottom sheet, full width, with `.scrim` backdrop. Tap the scrim, press the X, or press Esc to close.
- Any element with `data-open-agent` opens it. Use this for existing "Chat with AI" buttons or links.

### State machine
The attribute `data-state` on `.agent` drives everything:

| State | When | Look |
|---|---|---|
| `idle` | Waiting | Blue orb, slow breathing |
| `listening` | User speaking or typing | Green, ripples, waveform, user text in grey caption |
| `thinking` | Request in flight or tool calls running | Purple/pink, fast spin, tool-step rows with spinners then ticks |
| `speaking` | Reply streaming | Blue/pink, ripples, waveform, reply appears word by word |

### JS API (exposed by the reference code)
```js
agentUI.setState('idle'|'listening'|'thinking'|'speaking')
agentUI.setCaption(text, isUser)
const done = agentUI.addStep('label'); done()   // spinner row to green tick
agentUI.open(); agentUI.close()
document.addEventListener('agent:submit', e => e.detail.text)
```

### Wiring to the existing chat (the important part)
1. **Find the existing chat's send/receive function** (the code that posts the user message and receives the reply). Do not change its request or response handling.
2. **Delete the demo logic** in the reference (`kb`, `pick()` and the body of `run()`).
3. Write a small adapter `run(text)` that:
   - calls `agentUI.setState('listening')` and `agentUI.setCaption('"' + text + '"', true)` briefly,
   - calls `agentUI.setState('thinking')`,
   - calls the **existing** send function,
   - for each tool/function call the existing agent reports, calls `agentUI.addStep(label)` and later its `done()`,
   - on the first reply token calls `agentUI.setState('speaking')`, then `agentUI.setCaption(accumulatedReply)` as tokens arrive (if not streaming, reveal word by word),
   - finally `agentUI.setState('idle')` **in a `finally` block**, so it never gets stuck.
4. Route the chips, orb click and text input all through this one `run(text)`.
5. Show a friendly caption on failure. Never leave the orb in `thinking`.
6. If the existing chat has conversation history, keep using its history mechanism.
7. Optional: real voice via `SpeechRecognition` (listening) and `speechSynthesis` (speaking), guarded by feature detection and with the text input as fallback.

**Security:** never put API keys in client code. If the current setup already calls a backend route, keep calling it.

---

## 7. Responsive rules

- Breakpoints used: `640px` (phone), `820px` (about section stacks), `900px` (bento becomes 6 columns).
- Use `min(100%, 260px)` inside `minmax()` for auto-fit grids so they never overflow.
- Inputs must be `font-size:16px` on mobile to avoid iOS zoom.
- Disable hover transforms with `@media (hover:none)`.
- Respect safe areas: `env(safe-area-inset-top/bottom)`.
- Footer has extra bottom padding so the launcher never covers content.

---

## 8. Implementation procedure

1. **Audit:** list the repo's framework, entry files, global CSS, components, assets, and where the chat lives. Write a short plan before editing.
2. **Fonts and tokens:** add the Google Fonts link and the token block (`:root` plus dark/light variants) to the global stylesheet.
3. **Global CSS:** add the base, component, motion and mobile CSS from section 10. In a component framework, split into logical files or CSS modules, but keep class names and values identical.
4. **Background and nav:** add the `.bg`, `.progress` and `.nav` elements once in the root layout.
5. **Sections:** restyle each section per section 4, keeping real content and links.
6. **Portrait:** use the existing profile image in `.pic img`. Keep the initials fallback.
7. **Shared JS:** port theme toggle, scroll progress, typing line, counters, reveal observer and card spotlight (reference script). In React, put these in a `useEffect` or small hooks and clean up listeners.
8. **AI popup:** add `.fab`, `.scrim`, `.popup`, wire per section 6, remove the old chat UI from the page only after the new one works.
9. **Verify** against section 9.

### Framework notes
- **Plain HTML:** paste CSS into the stylesheet, markup into pages, JS into the main script.
- **React / Vite:** convert class to `className`, and `style="--d:1"` to `style={{'--d':1}}`. Render the agent state as `data-state={state}`.
- **Next.js:** put the popup and effects in client components (`"use client"`). Mount the background, nav and popup once in the root layout.
- Do not introduce Tailwind or a UI kit. Use the CSS as written.

---

## 9. Acceptance checklist

- [ ] Existing functionality unchanged (forms, routes, data, analytics, SEO)
- [ ] All original content preserved and shown in the new design
- [ ] Dark and light themes both look right; toggle works
- [ ] No horizontal scroll at 360px, 768px, 1280px
- [ ] Tech stack is a static grid (no marquee or auto-scroll)
- [ ] AI popup opens and closes via launcher, X, scrim (mobile) and Esc
- [ ] AI popup uses the **existing** chat logic and shows all four states; orb never gets stuck
- [ ] Reduced-motion users see no looping animations
- [ ] Lighthouse accessibility score not lower than before
- [ ] No API keys or secrets added to client code
- [ ] Console free of errors

---

## 10. Reference implementation

Everything below is the complete working reference. Replace placeholders ("Your Name", "project-one", `your-photo.jpg`, skill percentages) with real content from the repo.

### 10.1 CSS (design system)

````css
/* ===== DESIGN SYSTEM v2 · Aurora Glass (GitHub-inspired) ===== */
/* 1) TOKENS */
:root{
  --bg:#f6f8fa;--surface:rgba(255,255,255,.7);--surface-2:#fff;--border:rgba(31,35,40,.12);
  --fg:#1f2328;--muted:#59636e;
  --blue:#0969da;--purple:#8250df;--green:#1a7f37;--pink:#bf3989;
  --grad:linear-gradient(120deg,var(--blue),var(--purple) 55%,var(--pink));
  --grid:rgba(31,35,40,.06);--shadow:0 10px 40px rgba(66,74,83,.14);
  --font:'Space Grotesk',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;
  --r:16px;--ease:cubic-bezier(.2,.8,.2,1);color-scheme:light;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#0d1117;--surface:rgba(22,27,34,.6);--surface-2:#161b22;--border:rgba(240,246,252,.1);
  --fg:#e6edf3;--muted:#8b949e;--blue:#2f81f7;--purple:#a371f7;--green:#3fb950;--pink:#f778ba;
  --grid:rgba(240,246,252,.045);--shadow:0 20px 60px rgba(1,4,9,.7);color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0d1117;--surface:rgba(22,27,34,.6);--surface-2:#161b22;--border:rgba(240,246,252,.1);
  --fg:#e6edf3;--muted:#8b949e;--blue:#2f81f7;--purple:#a371f7;--green:#3fb950;--pink:#f778ba;
  --grid:rgba(240,246,252,.045);--shadow:0 20px 60px rgba(1,4,9,.7);color-scheme:dark}

/* 2) BASE */
*,*::before,*::after{box-sizing:border-box}
:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
html{scroll-behavior:smooth;scroll-padding-top:80px}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 var(--font);-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
section{padding:72px 0}
.mono{font-family:var(--mono)}.muted{color:var(--muted)}
.grad-text{background:var(--grad);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
h1{font-size:clamp(40px,7vw,76px);line-height:1.04;letter-spacing:-.035em;margin:0;font-weight:700}
h2{font-size:clamp(26px,4vw,38px);letter-spacing:-.025em;margin:0 0 8px;font-weight:700}
.eyebrow{font:500 12px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--blue);margin-bottom:12px;display:block}
.sub{color:var(--muted);max-width:560px;margin:0 0 40px}

/* background: aurora + dot grid + progress */
.bg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.bg::after{content:"";position:absolute;inset:0;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse at 50% 0%,#000,transparent 75%)}
.blob{position:absolute;width:46vmax;height:46vmax;border-radius:50%;filter:blur(90px);opacity:.28;animation:drift 22s ease-in-out infinite alternate}
.b1{background:var(--blue);top:-18vmax;left:-10vmax}
.b2{background:var(--purple);top:10vmax;right:-14vmax;animation-delay:-7s}
.b3{background:var(--green);bottom:-22vmax;left:20vmax;opacity:.16;animation-delay:-13s}
.progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--grad);z-index:50}

/* 3) COMPONENTS */
.nav{position:sticky;top:12px;z-index:40;margin:12px auto 0;max-width:760px;width:calc(100% - 24px);display:flex;align-items:center;gap:16px;padding:8px 10px 8px 20px;background:var(--surface);backdrop-filter:blur(16px) saturate(1.4);border:1px solid var(--border);border-radius:999px;box-shadow:var(--shadow)}
.nav .logo{font:600 14px var(--mono)}.nav .logo b{color:var(--green)}
.nav nav{display:flex;gap:4px;margin-left:auto;overflow-x:auto}
.nav nav a{font-size:14px;color:var(--muted);padding:6px 12px;border-radius:999px;transition:.3s var(--ease);white-space:nowrap}
.nav nav a:hover{color:var(--fg);background:var(--border)}
.btn{position:relative;display:inline-flex;align-items:center;gap:8px;padding:12px 22px;font:600 15px var(--font);color:var(--fg);background:var(--surface-2);border:1px solid var(--border);border-radius:999px;cursor:pointer;transition:transform .3s var(--ease),box-shadow .3s}
.btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px var(--border)}
.btn.primary{color:#fff;border:0;background:var(--grad);background-size:200% auto;animation:shine 5s linear infinite;box-shadow:0 8px 28px color-mix(in srgb,var(--purple) 45%,transparent)}
.btn.sm{padding:7px 14px;font-size:14px}
.pill{display:inline-flex;align-items:center;gap:8px;font:500 13px var(--mono);padding:6px 14px;border:1px solid var(--border);border-radius:999px;background:var(--surface);backdrop-filter:blur(8px)}
.live{width:8px;height:8px;border-radius:50%;background:var(--green);animation:ping 2s infinite}

/* spotlight glass card (mouse-follow via --mx/--my) */
.card{position:relative;background:var(--surface);backdrop-filter:blur(14px);border:1px solid var(--border);border-radius:var(--r);padding:24px;overflow:hidden;transition:transform .4s var(--ease),border-color .3s;transform-style:preserve-3d}
.card::before{content:"";position:absolute;inset:0;background:radial-gradient(380px circle at var(--mx,50%) var(--my,0%),color-mix(in srgb,var(--blue) 22%,transparent),transparent 60%);opacity:0;transition:opacity .4s;pointer-events:none}
.card:hover::before{opacity:1}.card:hover{border-color:color-mix(in srgb,var(--blue) 55%,var(--border))}
.card h3{margin:0 0 6px;font-size:19px;letter-spacing:-.01em}
.tag{display:inline-block;font:500 12px var(--mono);padding:3px 10px;border-radius:999px;background:var(--border);color:var(--muted);margin:10px 6px 0 0}

/* hero */
.hero{padding:96px 0 56px;text-align:center}
.hero .pill{margin-bottom:28px}
.hero p.lead{font-size:clamp(17px,2.2vw,21px);color:var(--muted);max-width:620px;margin:24px auto 36px}
.hero .cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.word{display:inline-block;overflow:hidden;vertical-align:bottom}
.word>span{display:inline-block;transform:translateY(110%);animation:rise .9s var(--ease) forwards;animation-delay:calc(var(--d)*90ms + .2s)}
.type{font:500 15px var(--mono);color:var(--muted);margin-top:20px;min-height:24px}
.type::after{content:"▍";color:var(--blue);animation:blink 1s steps(2) infinite}
.stats{display:flex;justify-content:center;gap:clamp(20px,6vw,64px);margin-top:56px;flex-wrap:wrap}
.stats b{display:block;font-size:34px;letter-spacing:-.03em}.stats span{font-size:13px;color:var(--muted)}

/* bento grid */
.bento{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
@media(min-width:900px){.bento{grid-template-columns:repeat(6,1fr)}.bento .w3{grid-column:span 3}.bento .w2{grid-column:span 2}.bento .w4{grid-column:span 4}}
.graph{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,11px);gap:3px;overflow:hidden;margin-top:16px}
.graph i{width:11px;height:11px;border-radius:3px;background:var(--border);opacity:0;animation:pop .5s var(--ease) forwards;animation-delay:calc(var(--c)*20ms)}
.graph i[data-l="1"]{background:color-mix(in srgb,var(--green) 30%,transparent)}.graph i[data-l="2"]{background:color-mix(in srgb,var(--green) 55%,transparent)}
.graph i[data-l="3"]{background:color-mix(in srgb,var(--green) 80%,transparent)}.graph i[data-l="4"]{background:var(--green);box-shadow:0 0 8px var(--green)}

/* tech stack: static grid, no scrolling */
.stack{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.stack .k{font:500 12px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--purple)}
.skill{display:grid;grid-template-columns:1fr auto;gap:6px 12px;margin-top:16px;font-size:14px;font-weight:500}
.skill em{font:500 12px var(--mono);color:var(--muted);font-style:normal}
.meter{grid-column:1/-1;height:6px;border-radius:99px;background:var(--border);overflow:hidden}
.meter i{display:block;height:100%;width:0;border-radius:inherit;background:var(--grad);transition:width 1.3s var(--ease) .3s}
.in .meter i{width:var(--w)}
.chipset{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.chipset span{font:500 13px var(--mono);padding:6px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);transition:.3s var(--ease)}
.chipset span:hover{transform:translateY(-2px);border-color:var(--blue);color:var(--blue)}

.reveal{opacity:0;transform:translateY(28px) scale(.98);transition:opacity .8s var(--ease),transform .8s var(--ease);transition-delay:var(--rd,0s)}
.reveal.in{opacity:1;transform:none}

/* 4) MOTION */
@keyframes shine{to{background-position:200% center}}
@keyframes drift{to{transform:translate(8vmax,6vmax) scale(1.2)}}
@keyframes rise{to{transform:none}}
@keyframes blink{50%{opacity:0}}
@keyframes ping{70%{box-shadow:0 0 0 9px transparent}0%{box-shadow:0 0 0 0 var(--green)}}
@keyframes pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}
@keyframes scroll{to{transform:translateX(-50%)}}
@keyframes morph{0%,100%{border-radius:60% 40% 55% 45%/55% 45% 60% 40%}33%{border-radius:40% 60% 45% 55%/60% 40% 55% 45%}66%{border-radius:55% 45% 60% 40%/40% 60% 45% 55%}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes wave{0%,100%{transform:scaleY(.12)}50%{transform:scaleY(var(--amp,1))}}
@keyframes ring{0%{transform:scale(.85);opacity:.6}100%{transform:scale(2);opacity:0}}
@keyframes fadeup{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.reveal{opacity:1;transform:none}.word>span{transform:none}}

/* 5) AGENT UI — states via [data-state]: idle · listening · thinking · speaking */
.agent-shell{position:relative;border-radius:28px;padding:2px;background:conic-gradient(from var(--a,0deg),var(--blue),var(--purple),var(--pink),var(--green),var(--blue));animation:rot 6s linear infinite}
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes rot{to{--a:360deg}}
.agent{--tone:var(--blue);--tone2:var(--purple);position:relative;display:grid;gap:22px;justify-items:center;text-align:center;padding:44px 24px 32px;border-radius:26px;background:var(--bg);overflow:hidden}
.agent::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 55% at 50% 22%,color-mix(in srgb,var(--tone) 26%,transparent),transparent 70%);transition:background .6s}
.agent>*{position:relative}
.agent[data-state="listening"]{--tone:var(--green);--tone2:var(--blue)}
.agent[data-state="thinking"]{--tone:var(--purple);--tone2:var(--pink)}
.agent[data-state="speaking"]{--tone:var(--blue);--tone2:var(--pink)}
.orb-wrap{position:relative;width:170px;height:170px}
.ripple{position:absolute;inset:20px;border-radius:50%;border:2px solid var(--tone);opacity:0}
.agent:is([data-state="listening"],[data-state="speaking"]) .ripple{animation:ring 2.4s var(--ease) infinite}
.ripple:nth-child(2){animation-delay:.8s!important}.ripple:nth-child(3){animation-delay:1.6s!important}
.orb{position:absolute;inset:22px;border:0;padding:0;cursor:pointer;color:#fff;display:grid;place-items:center;
  background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.75),transparent 38%),conic-gradient(from 0deg,var(--tone),var(--tone2),var(--tone));
  box-shadow:0 0 60px color-mix(in srgb,var(--tone) 70%,transparent),inset 0 -14px 28px rgba(0,0,0,.28);
  animation:morph 9s ease-in-out infinite,spin 14s linear infinite;transition:box-shadow .5s}
.orb svg{width:34px;height:34px;animation:spin 14s linear infinite reverse;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}
.agent[data-state="listening"] .orb{animation-duration:3s,8s}
.agent[data-state="thinking"] .orb{animation-duration:1.6s,2.4s}
.agent[data-state="speaking"] .orb{animation-duration:2.2s,6s}
.orb:focus-visible{outline:2px solid var(--fg);outline-offset:6px}
.state{font:500 12px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--tone);display:inline-flex;gap:8px;align-items:center}
.state::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--tone);box-shadow:0 0 10px var(--tone)}
.wave{display:flex;gap:4px;align-items:center;height:48px}
.wave i{width:3px;height:100%;border-radius:3px;background:linear-gradient(var(--tone),var(--tone2));transform:scaleY(.12);opacity:.5;transition:opacity .4s}
.agent[data-state="listening"] .wave i{opacity:1;animation:wave .85s ease-in-out infinite;animation-delay:calc(var(--i)*-70ms);--amp:.8}
.agent[data-state="speaking"] .wave i{opacity:1;animation:wave .55s ease-in-out infinite;animation-delay:calc(var(--i)*-50ms)}
.agent[data-state="thinking"] .wave i{opacity:.9;animation:wave 1.5s ease-in-out infinite;animation-delay:calc(var(--i)*-110ms);--amp:.3}
.caption{min-height:60px;max-width:640px;font-size:clamp(18px,2.6vw,24px);font-weight:500;letter-spacing:-.01em;line-height:1.4}
.caption.you{color:var(--muted)}
.caption .w{opacity:0;display:inline-block;animation:fadeup .35s var(--ease) forwards}
.trace{width:100%;max-width:480px;display:grid;gap:8px;text-align:left;font:12.5px var(--mono)}
.trace:empty{display:none}
.step{display:flex;gap:10px;align-items:center;padding:9px 14px;border:1px solid var(--border);border-radius:12px;background:var(--surface);backdrop-filter:blur(8px);animation:fadeup .45s var(--ease)}
.step .ic{flex:none;width:14px;height:14px;border-radius:50%;border:2px solid var(--purple);border-top-color:transparent;animation:spin .8s linear infinite}
.step.ok .ic{animation:none;border:0;background:var(--green);display:grid;place-items:center}
.step.ok .ic::after{content:"✓";font-size:9px;color:#fff}
.step b{color:var(--purple);font-weight:500}
.chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.chip{font:500 14px var(--font);padding:8px 16px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--fg);cursor:pointer;transition:.3s var(--ease)}
.chip:hover:not(:disabled){transform:translateY(-3px);border-color:var(--blue);box-shadow:0 8px 20px color-mix(in srgb,var(--blue) 25%,transparent)}
.chip:disabled{opacity:.45;cursor:wait}
.cmd{display:flex;gap:8px;width:100%;max-width:480px;padding:6px;border:1px solid var(--border);border-radius:999px;background:var(--surface);transition:.3s}
.cmd:focus-within{border-color:var(--blue);box-shadow:0 0 0 4px color-mix(in srgb,var(--blue) 18%,transparent)}
.cmd input{flex:1;min-width:0;border:0;background:none;color:var(--fg);font:14px var(--mono);padding:0 14px;outline:0}
footer{padding:40px 0;text-align:center;color:var(--muted);font-size:14px}

/* ABOUT + PHOTO */
.about{display:grid;grid-template-columns:minmax(0,380px) 1fr;gap:64px;align-items:center}
.photo{position:relative;width:100%}
.photo::before{content:"";position:absolute;inset:8% -6% -6% 8%;background:var(--grad);filter:blur(50px);opacity:.35;border-radius:50%;animation:morph 10s ease-in-out infinite}
.frame{position:relative;padding:3px;aspect-ratio:4/5;border-radius:28px;background:conic-gradient(from var(--a),var(--blue),var(--purple),var(--pink),var(--green),var(--blue));animation:rot 6s linear infinite}
.pic{position:relative;width:100%;height:100%;border-radius:25px;overflow:hidden;background:var(--surface-2);display:grid;place-items:center}
.pic .ph{font:700 84px var(--mono);background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s var(--ease)}
.frame:hover img{transform:scale(1.06)}
.float{position:absolute;z-index:2;font:500 13px var(--mono);padding:8px 14px;border-radius:999px;background:var(--surface);backdrop-filter:blur(12px);border:1px solid var(--border);box-shadow:var(--shadow);animation:bob 5s ease-in-out infinite}
.f1{top:10%;right:-18px}.f2{bottom:22%;left:-18px;animation-delay:-1.6s}.f3{bottom:-14px;right:12%;animation-delay:-3.2s}
@keyframes bob{50%{transform:translateY(-10px)}}
@keyframes fabin{from{opacity:0;transform:translateY(30px) scale(.8)}to{opacity:1;transform:none}}

/* AI POPUP (floating launcher + panel) */
.fab{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;align-items:center;gap:10px;padding:8px 20px 8px 8px;border-radius:999px;border:1px solid var(--border);background:var(--surface);backdrop-filter:blur(16px);color:var(--fg);font:600 14px var(--font);cursor:pointer;box-shadow:var(--shadow);transition:transform .3s var(--ease),opacity .3s;animation:fabin .8s var(--ease) 1.2s backwards}
.fab:hover{transform:translateY(-3px)}
.fab.hide{opacity:0;pointer-events:none;transform:scale(.8)}
.fab .mini{width:42px;height:42px;display:block;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.7),transparent 40%),conic-gradient(var(--blue),var(--purple),var(--pink),var(--blue));box-shadow:0 0 24px color-mix(in srgb,var(--purple) 60%,transparent);animation:morph 6s ease-in-out infinite,spin 10s linear infinite}
.popup{position:fixed;z-index:70;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));width:min(420px,calc(100vw - 40px));transform-origin:bottom right;transform:translateY(24px) scale(.92);opacity:0;visibility:hidden;transition:transform .45s var(--ease),opacity .3s,visibility .45s;box-shadow:var(--shadow);border-radius:28px}
.popup.open{transform:none;opacity:1;visibility:visible}
.popup .agent{max-height:calc(100dvh - 44px);overflow-y:auto;padding:56px 20px 24px;gap:18px}
.popup .orb-wrap{width:140px;height:140px}.popup .orb{inset:18px}
.popup .caption{font-size:19px;min-height:52px}
.agent>.x{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--fg);cursor:pointer;font-size:15px;z-index:2;transition:.3s}
.agent>.x:hover{background:var(--border)}
.agent>.hd{position:absolute;top:22px;left:22px;font:500 12px var(--mono);color:var(--muted);display:flex;align-items:center;gap:8px}
.scrim{display:none}
@media(max-width:640px){
  .popup{left:0;right:0;bottom:0;width:100%;border-radius:28px 28px 0 0;transform:translateY(100%)}
  .popup .agent-shell{border-radius:28px 28px 0 0;padding-bottom:0}
  .popup .agent{border-radius:26px 26px 0 0;max-height:88dvh;padding-bottom:calc(24px + env(safe-area-inset-bottom,0px))}
  .scrim{display:block;position:fixed;inset:0;z-index:65;background:rgba(1,4,9,.55);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .3s}
  .scrim.open{opacity:1;pointer-events:auto}
  .fab{right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px))}
  .popup .chips{flex-direction:row}.popup .chip{width:auto;padding:9px 14px}
}
@media(max-width:820px){.about{grid-template-columns:1fr;gap:44px}.photo{justify-self:center;width:min(100%,320px)}.f1{right:-6px}.f2{left:-6px}.pic .ph{font-size:64px}}
footer{padding-bottom:100px}

/* 6) MOBILE */
@media(max-width:640px){
  .wrap{padding:0 16px}section{padding:48px 0}.sub{margin-bottom:28px}
  .blob{filter:blur(60px)}
  .nav{top:8px;padding:6px 6px 6px 10px;gap:6px}.nav .logo{display:none}
  .nav nav{flex:1;margin:0;gap:0;scrollbar-width:none}.nav nav::-webkit-scrollbar{display:none}
  .nav nav a{padding:7px 10px;font-size:13px}
  .hero{padding:56px 0 32px}.hero .pill{font-size:12px}
  .hero .cta .btn{flex:1 1 100%;justify-content:center}
  .stats{gap:20px 28px;margin-top:40px}.stats b{font-size:28px}
  .card{padding:20px}
  .graph i:nth-child(n+127){display:none}
  .agent{padding:32px 16px 24px;gap:18px}
  .orb-wrap{width:140px;height:140px}.orb{inset:18px}
  .wave{height:40px;gap:3px}
  .chips{flex-direction:column;width:100%}.chip{width:100%;padding:12px 16px}
  .cmd input{font-size:16px}
}
@media(hover:none){.card:hover{transform:none}.btn:hover,.chip:hover{transform:none}}
````

### 10.2 HTML (reference page body)

````html
<div class="progress" id="progress"></div>
<div class="bg"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div></div>

<div class="nav">
  <span class="logo mono"><b>~/</b>your-name</span>
  <nav><a href="#about">About</a><a href="#work">Work</a><a href="#activity">Activity</a><a href="#stack">Stack</a><a href="#" data-open-agent>Ask AI</a></nav>
  <button class="btn sm" id="theme" aria-label="Toggle theme">◐</button>
</div>

<main class="wrap">
  <div class="hero">
    <span class="pill"><span class="live"></span>Open to new opportunities</span>
    <h1>
      <span class="word"><span style="--d:0">I</span></span>
      <span class="word"><span style="--d:1">build</span></span>
      <span class="word"><span style="--d:2" class="grad-text">software</span></span><br>
      <span class="word"><span style="--d:3">people</span></span>
      <span class="word"><span style="--d:4">love.</span></span>
    </h1>
    <p class="lead">Software engineer crafting fast, reliable products — from APIs and distributed systems to delightful interfaces.</p>
    <div class="cta"><a class="btn primary" href="#work">Explore my work →</a><a class="btn" href="#" data-open-agent>Talk to my AI</a></div>
    <div class="type" id="type"></div>
    <div class="stats"><div><b data-n="5">0</b><span>Years building</span></div><div><b data-n="40">0</b><span>Repos shipped</span></div><div><b data-n="1200">0</b><span>Commits this year</span></div></div>
  </div>

  <section id="about">
    <div class="about">
      <div class="photo reveal">
        <div class="frame"><div class="pic"><span class="ph">YN</span><img src="your-photo.jpg" alt="Portrait of Your Name" onerror="this.style.display='none'"></div></div>
        <span class="float f1">⚡ Full-stack</span><span class="float f2">☕ Coffee → code</span><span class="float f3">🌍 Remote-friendly</span>
      </div>
      <div class="reveal" style="--rd:.12s">
        <span class="eyebrow">// about me</span>
        <h2>Hey, I’m <span class="grad-text">Your Name</span></h2>
        <p class="muted">I’m a software engineer who loves turning messy problems into simple, dependable products. I care about clean architecture, performance and the small details that make software feel good to use.</p>
        <p class="muted">Outside of work you’ll find me contributing to open source, learning new tools and sharing what I learn.</p>
        <div class="chipset"><span>5+ yrs experience</span><span>Open source</span><span>Mentor</span></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn primary" href="#work">See my work</a><a class="btn" href="#" data-open-agent>Ask my AI</a></div>
      </div>
    </div>
  </section>

  <section id="work">
    <span class="eyebrow">// selected work</span><h2>Things I’ve <span class="grad-text">shipped</span></h2>
    <p class="sub">A few pinned repositories — hover to feel the glow.</p>
    <div class="bento">
      <article class="card w4 reveal"><h3>project-one</h3><p class="muted">Flagship project description. What it does, who it’s for and the impact it had.</p><span class="tag">TypeScript</span><span class="tag">React</span><span class="tag">★ 128</span></article>
      <article class="card w2 reveal" style="--rd:.1s"><h3>project-two</h3><p class="muted">Concise description of this one.</p><span class="tag">Python</span><span class="tag">★ 86</span></article>
      <article class="card w2 reveal"><h3>project-three</h3><p class="muted">Short description of this project.</p><span class="tag">Go</span><span class="tag">★ 54</span></article>
      <article class="card w4 reveal" style="--rd:.1s" id="activity"><h3>Contribution activity</h3><p class="muted">Consistency beats intensity.</p><div class="graph" id="graph" aria-label="Contribution graph"></div></article>
    </div>
  </section>

  <section id="stack">
    <span class="eyebrow">// toolbox</span><h2>My <span class="grad-text">stack</span></h2><p class="sub">Tools I reach for every day.</p>
    <div class="stack">
      <article class="card reveal"><span class="k">Languages</span>
        <div class="skill"><span>TypeScript</span><em>92%</em><div class="meter"><i style="--w:92%"></i></div></div>
        <div class="skill"><span>Python</span><em>85%</em><div class="meter"><i style="--w:85%"></i></div></div>
        <div class="skill"><span>SQL</span><em>80%</em><div class="meter"><i style="--w:80%"></i></div></div>
        <div class="skill"><span>Go</span><em>72%</em><div class="meter"><i style="--w:72%"></i></div></div>
      </article>
      <article class="card reveal" style="--rd:.08s"><span class="k">Frontend</span><div class="chipset"><span>React</span><span>Next.js</span><span>Tailwind</span><span>Framer Motion</span><span>Vite</span></div></article>
      <article class="card reveal" style="--rd:.16s"><span class="k">Backend &amp; Data</span><div class="chipset"><span>Node.js</span><span>FastAPI</span><span>GraphQL</span><span>PostgreSQL</span><span>Redis</span></div></article>
      <article class="card reveal" style="--rd:.24s"><span class="k">DevOps &amp; Cloud</span><div class="chipset"><span>Docker</span><span>Kubernetes</span><span>AWS</span><span>CI/CD</span><span>Git</span></div></article>
    </div>
  </section>

</main>

<button class="fab" id="fab" aria-label="Open AI assistant"><span class="mini"></span>Ask my AI</button>
<div class="scrim" id="scrim"></div>
<div class="popup" id="popup" role="dialog" aria-label="AI assistant" aria-hidden="true">
  <div class="agent-shell"><div class="agent" id="agentBox" data-state="idle">
      <span class="hd"><span class="live"></span>AI agent</span>
      <button class="x" id="close" aria-label="Close">✕</button>
      <div class="orb-wrap"><span class="ripple"></span><span class="ripple"></span><span class="ripple"></span>
        <button class="orb" id="orb" aria-label="Tap to talk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></div>
      <div class="state" id="stateLabel">Idle · tap to talk</div>
      <div class="wave" id="wave" aria-hidden="true"></div>
      <div class="caption" id="caption" aria-live="polite">Hi! Ask me anything about my work.</div>
      <div class="trace" id="trace"></div>
      <div class="chips" id="chips"><button class="chip">What projects have you built?</button><button class="chip">What’s your tech stack?</button><button class="chip">Are you open to work?</button></div>
      <form class="cmd" onsubmit="return false"><input id="q" placeholder="or type a message…" autocomplete="off"><button class="btn sm primary" id="send" type="button">Send</button></form>
  </div></div>
</div>
<footer>Designed &amp; built by Your Name · © 2026</footer>
````

### 10.3 JavaScript (effects, agent state machine, popup)

````js
/* theme */
document.getElementById('theme').onclick=function(){var r=document.documentElement;r.setAttribute('data-theme',getComputedStyle(r).colorScheme==='dark'?'light':'dark')};
/* scroll progress */
addEventListener('scroll',function(){var h=document.documentElement;document.getElementById('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
/* typing */
(function(){var t=["TypeScript · Python · Go","clean architecture, fast shipping","open-source enthusiast"],el=document.getElementById('type'),i=0,j=0,d=false;
function tick(){var s=t[i];el.textContent=s.slice(0,j);if(!d&&j===s.length){d=true;return setTimeout(tick,1600)}if(d&&j===0){d=false;i=(i+1)%t.length}j+=d?-1:1;setTimeout(tick,d?28:65)}tick()})();
/* graph + marquee */
(function(){var s=7,h='';function r(){s=(s*9301+49297)%233280;return s/233280}
for(var c=0;c<34;c++)for(var d=0;d<7;d++){var v=r(),l=v<.3?0:v<.55?1:v<.78?2:v<.92?3:4;h+='<i data-l="'+l+'" style="--c:'+c+'"></i>'}
document.getElementById('graph').innerHTML=h})();
/* reveal + counters */
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(function(n){io.observe(n)});
document.querySelectorAll('[data-n]').forEach(function(el){var n=+el.dataset.n,t0=null;function f(t){t0=t0||t;var p=Math.min((t-t0)/1600,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p===1?'+':'');if(p<1)requestAnimationFrame(f)}setTimeout(function(){requestAnimationFrame(f)},700)});
/* spotlight + tilt */
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var b=c.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');c.style.transform='perspective(800px) rotateX('+((y/b.height-.5)*-5)+'deg) rotateY('+((x/b.width-.5)*5)+'deg)'});
c.addEventListener('pointerleave',function(){c.style.transform=''})});

/* ===== AGENT — integration hooks =====
   agentUI.setState('idle'|'listening'|'thinking'|'speaking'), agentUI.setCaption(text,isUser), agentUI.addStep(label)->done()
   document.addEventListener('agent:submit', e => yourChat(e.detail.text))  */
(function(){
var box=document.getElementById('agentBox'),lab=document.getElementById('stateLabel'),cap=document.getElementById('caption'),tr=document.getElementById('trace'),wave=document.getElementById('wave'),chips=document.querySelectorAll('.chip'),q=document.getElementById('q'),busy=false;
var names={idle:'Idle · tap to talk',listening:'Listening…',thinking:'Thinking…',speaking:'Speaking…'};
for(var k=0;k<32;k++){var b=document.createElement('i');b.style.setProperty('--i',k);wave.appendChild(b)}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function setState(s){box.dataset.state=s;lab.textContent=names[s]}
function setCaption(t,u){cap.className='caption'+(u?' you':'');cap.textContent=t}
function addStep(l){var d=document.createElement('div');d.className='step';d.innerHTML='<span class="ic"></span><span><b>tool</b> '+l+'</span>';tr.appendChild(d);return function(){d.classList.add('ok')}}
async function stream(t){cap.className='caption';cap.textContent='';var w=t.split(' ');for(var i=0;i<w.length;i++){var s=document.createElement('span');s.className='w';s.innerHTML=w[i]+'&nbsp;';cap.appendChild(s);await sleep(85)}}
var kb={p:['search_repos("pinned")','rank_by_stars()','I’ve shipped three highlighted projects — in TypeScript, Python and Go — with over two hundred stars combined.'],
s:['read_skills("stack.json")','summarize()','My core stack is TypeScript, Python and Go, with React, Node.js, Docker and PostgreSQL day to day.'],
w:['check_availability()','format_reply()','Yes — I’m open to new opportunities. The quickest way to reach me is through the contact links on this page.']};
function pick(t){t=t.toLowerCase();return /project|built|repo/.test(t)?kb.p:/stack|tech|skill|language/.test(t)?kb.s:/open|work|hire|available/.test(t)?kb.w:['understand_intent()','compose_reply()','Good question! Ask me about my projects, tech stack or availability.']}
async function run(text,spoken){if(busy)return;busy=true;chips.forEach(function(c){c.disabled=true});tr.innerHTML='';
document.dispatchEvent(new CustomEvent('agent:submit',{detail:{text:text}}));
setState('listening');setCaption('',true);
if(spoken){for(var i=1;i<=text.length;i++){setCaption('“'+text.slice(0,i)+'”',true);await sleep(30)}}else{setCaption('“'+text+'”',true);await sleep(700)}
await sleep(500);setState('thinking');var a=pick(text),d1=addStep(a[0]);await sleep(950);d1();var d2=addStep(a[1]);await sleep(850);d2();
setState('speaking');await stream(a[2]);await sleep(700);setState('idle');busy=false;chips.forEach(function(c){c.disabled=false})}
chips.forEach(function(c){c.onclick=function(){run(c.textContent,true)}});
document.getElementById('orb').onclick=function(){run('What projects have you built?',true)};
function send(){var v=q.value.trim();if(v){q.value='';run(v,false)}}
document.getElementById('send').onclick=send;q.addEventListener('keydown',function(e){if(e.key==='Enter')send()});
window.agentUI={setState:setState,setCaption:setCaption,addStep:addStep};
})();
/* popup open/close */
(function(){var p=document.getElementById('popup'),f=document.getElementById('fab'),s=document.getElementById('scrim');
function openAgent(){p.classList.add('open');s.classList.add('open');f.classList.add('hide');p.setAttribute('aria-hidden','false')}
function closeAgent(){p.classList.remove('open');s.classList.remove('open');f.classList.remove('hide');p.setAttribute('aria-hidden','true')}
f.onclick=openAgent;document.getElementById('close').onclick=closeAgent;s.onclick=closeAgent;
document.querySelectorAll('[data-open-agent]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openAgent()})});
addEventListener('keydown',function(e){if(e.key==='Escape')closeAgent()});
window.agentUI.open=openAgent;window.agentUI.close=closeAgent})();
````

### 10.4 Head requirements

````html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
````

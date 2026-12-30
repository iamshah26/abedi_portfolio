# CLAUDE.md — Ali Haider portfolio: "The Space Between"

Durable guidance for future sessions. Read this before changing anything. Deeper notes:
`docs/STORYBOARD.md` (camera keyframes), `docs/ART_DIRECTION.md` (decisions), `docs/CHECKLIST.md` (status).

## Who this is for
- **Syed Ali Haider Abedi**, public name **ALI HAIDER**. Lahore, Pakistan. Open to international remote roles.
- Positioning: **Frontend-focused Full-Stack Engineer · Product Builder · Co-Founder of Intevo** (Ali's decision, Dec 2026: clients must
  see he can build the whole product). Proof: Raahee, where he was the only engineer (Next.js, Supabase, Resend, Vercel),
  and TheXperto end to end. His ibex roles stay described as frontend. Python/FastAPI is not claimed: it is not his daily work.
- ~4 years of experience. Strongest: **Angular, TypeScript**, JavaScript, RxJS, NgRx, Signals, SignalR,
  responsive/enterprise frontend. Not primarily React, not an infra specialist or a 3D artist —
  the site's artistry is the showcase, not a job title.

## Truthfulness rules (non-negotiable)
- `src/data/profile.js` is the **single source of truth** for public copy. Every claim must trace to the
  resume (`public/Syed_Ali_Haider_Abedi_Resume.pdf`) or the live product sites. No invented metrics,
  testimonials or responsibilities. Older docs (`PORTFOLIO_CONTENT.md`, etc.) contain unverified claims —
  do not copy from them.
- **ibex: May 2023 — Oct 2026** (Analyst Software Engineer; confirmed by Ali in Dec 2026).
  Use past tense for ibex work. Ali is Co-Founder of Intevo (Sep 2025 — Present, per the resume).
- **Raahee** is a freelance project delivered **with the client** (resume wording), not Ali's own product.
- **Never publish the names of ibex products or their clients** (Ali asked, Dec 2026). Describe the work instead: "Agent
  Workspace", "Workforce Access Platform", "an electricity utility". Same for the internship projects at Voltro. Ali worked on the
  frontend of that platform (attendance; RFID, face recognition, Hikvision, turnstiles, used across Pakistan; told by Ali).
- The resume is a general, one-page CV (label: "PDF · 1 page"). Edit `resume/resume.html`, then run
  `node scripts/build-resume.mjs`. Keep one column, standard headings, "title, then date" lines and no icons: ATS parsers
  read the text layer in order. Certifications come from it
  and from Ali's LinkedIn, with pictures in `public/images/certificates/` (six links opened and checked in Dec 2026; the other two have no public link).
- AI-assisted development is described by naming **Claude Code**.
- **Intevo** = the company (product & technology engineering, theintevo.com). Ali is a **Co-Founder**.
  **Intevo Pulse** = an AI voice product of Intevo (intevopulse.ai, app., ops.). Separate case studies. Pulse is exhibit 01 and is
  named on the arrival screen and in the resume summary: it is what sets Ali apart (his decision, Dec 2026).
  Ali delivered Pulse's client app, Ops dashboard and product site; do NOT claim the AI/telephony/backend.
- Verified numbers only: 5,000+ agents on the workspace; utility analytics across millions of customers;
  Raahee 30 verified operators; TheXperto 20+ orders; supported 3–4 interns at Voltro.
- The Agent Workspace and Workforce Access Platform visuals are **labelled conceptual illustrations** (`conceptArt.js`).
- Portrait: `public/images/profile.jpeg` (real photograph supplied by Ali, white background, 810×1080),
  cropped to head and shoulders and lightly desaturated in Chapter 05 and the static page. The old
  `public/profile.png` (AI-generated) is no longer used.

## Copy rules (Ali, Dec 2026)
- Lead with what he has shipped, in plain confident sentences: "I turn ideas into live products."
- Do not show "The Space Between" as text on the site (he finds it odd); it stays only as the internal concept name.
- Do not write Lahore or Pakistan as his location on the site. "Remote", "worldwide" and UTC+5 are fine. The resume keeps the city.
- Resume summary: say "4+ years of experience" with no internship remark, and do not mention Claude Code there (it stays in Skills).
  "Forward-deployed" describes how he works with clients; it is not a job title he held.

## Links (verified from the resume PDF)
Email haiderabedi26@gmail.com · LinkedIn https://linkedin.com/in/syed-ali-haider-abedi-09a743233 ·
GitHub https://github.com/iamshah26 · Resume `/Syed_Ali_Haider_Abedi_Resume.pdf`.

## Stack
Vue 3.5 + Vite 7 (plain JS), Three.js 0.186, GSAP 3 + ScrollTrigger. No router library (hash routes),
no UI framework, no Lenis (native scroll + engine damping), no React. Puppeteer-core + local Chrome for verification.

## Creative concept
**THE SPACE BETWEEN — a portfolio by Ali Haider.** The signature object is **THE IMPOSSIBLE FOLD**: a ring of 140
slender gold blades (deep bronze at the spine, pale gold at the tips) whose direction turns once around the loop,
held on a thin line of light, with an empty centre. One form, one metal; do not add materials, holes or a core back.
Blades move in 28 groups of five ("plates" in the code). Narrative: the idea loosens, the visitor passes through an
opening iris of its blades, the blades become the gallery architecture, the sun sets over the hall, then they fly
ahead and re-assemble
above still water in golden daylight.

Chapters (progress): 01 Arrival 0–.18 · 02 Transformation + passage .18–.47 · 03 Selected Work .47–.755 ·
04 The Engineer .755–.85 · 05 The Person .85–.925 · 06 Final scene .925–1.

## Colour tokens (`src/styles/tokens.css`, mirrored in `src/experience/palette.js`)
Espresso #150E0A · Cocoa #2F1E14 · Ivory #F7EEDF · Champagne #D8C7AC · Gold #DDB15C · Amber #F0923A ·
Copper #8A4713 (accent text on light backgrounds only; gold and amber fail AA there).
~70% espresso/ivory, ~20% metal, ~10% accent. Gold fills **one** main button per view; elsewhere it is light,
metal edges and selected type. All text pairings meet WCAG AA. The engine keeps two old internal names:
`mats.porcelain`/`mats.obsidian` and the Director track `porcelain` (0 night → 1 day; read by verify.mjs).
Typography: Archivo (variable, stretched 125% for display), Instrument Serif italic for expressive accents,
Geist Mono for labels.

## Signature effects (five, chosen on purpose — do not add more for the sake of it)
1. **Portal zoom** — a skin of light in the iris (`portalMaterial`), FOV kick and radial streaks at .385–.468.
2. **Sunset scroll** — scroll position is the time of day: tracks `sunset`, `dusk`, `sun`.
3. **Ink reveal** — exhibit images bleed in (`exhibitImageMaterial`), case studies open and close through a
   flood of ink (`src/utils/ink.js`, `CaseStudy.vue`), images inside use `ui/InkImage.vue`.
4. **Liquid glass** — `.glass`, `.glass-light`, `.glass-pill` in `base.css`, SVG filter `#liquid` in `App.vue`.
5. **Pond ripple** — the finale floor turns to water; pointer and touch leave ripples (`pond`, `addRipple`).

Cost follows the tier through `<html data-glass>`: `full` (high tier, Chromium: refraction) · `blur` (medium) ·
`lite` (low, minimal, phones: solid tint, no backdrop filter). Zoom streaks need the grade pass (not on phones).
**Rules:** never put opacity, filter or will-change on an ancestor of a glass element (the blur dies); fade the
glass element itself. Keep the NaN guard in the bloom high-pass (one bad pixel blacked out whole frames). No
transmission materials: they redraw the scene, and removing them roughly doubled the high-tier frame rate.
`envMapIntensity` is ignored on `scene.environment`, so the blades get their own `envMap` in `Environment.update`.

## Architecture
```
src/App.vue                     mode (experience | static), hash routing, menu, case study orchestration
src/data/profile.js             all public copy (see truthfulness rules)
src/components/experience/      ExperienceStage (canvas, scroll track, loader, diagnostics), ChapterOverlays
src/components/                 CaseStudy, StaticPortfolio (accessible fallback), ui/ (header, menu, contact,
                                AtAGlance recruiter card, ClientOffer, RxMarbles operator diagram, InkImage)
src/utils/ink.js                canvas ink used by the case-study transition and InkImage
scripts/prerender-plugin.mjs    build-time crawlable pages /work/<id>/ + sitemap.xml + robots.txt from profile.js
src/experience/Experience.js    engine: renderer, composer, loop, resize, tiers, context loss, diagnostics
src/experience/director/        Director (ONE GSAP timeline, duration 1 == progress), keyframes, CameraRig,
                                ScrollController (ScrollTrigger + damping + flown jumps)
src/experience/world/           ImpossibleFold (+ foldGeometry), Environment (sky, fog, floor reflector,
                                lights, env maps, monoliths, dust, name wall), Gallery (+ exhibitFrame,
                                conceptArt), EngineerAtrium
src/experience/materials/       MaterialLibrary, shaders (seam, cone, floor, sky, dust, guide, image, stream, grade)
src/experience/core/            PerformanceManager (tiers), toneMapping (toe-free Khronos Neutral)
src/experience/navigation.js    chapter timing; no three.js import (keeps the static bundle light)
```

## Audience features (added after the recruiter/client review)
- Recruiter: header RESUME link (desktop), "At a glance" card in the menu, shareable `#/glance`.
- Client: "What we can build together" + "Start a project" prefilled mailto in the finale and static page.
- Proof of skill: interactive RxJS marble diagram (map/filter/debounceTime/switchMap with real semantics).
- Discoverability: prerendered case-study pages with canonical, OG image and JSON-LD; Person JSON-LD on /.
- Motion: pointer-following warm light (desktop, arrival), idle orbit after 6 s at the arrival, amber
  seam wipe on chapter change, clickable HUD chapter ticks, an ink flood into each case study,
  exhibit beams tinted with each project's accent.

## Animation rules
- **The Director owns every animated scene value.** Add a track to `TRACKS` in `Director.js`; never tween
  scene parameters elsewhere. Exceptions (UI-local): `rig.focus` (case-study dolly), `fold.ripple` (click).
- Everything is a pure function of progress (+ time for ambient breath), so reverse scrolling is exact.
- Camera keyframes live in `director/keyframes.js` with separate **desktop** and **mobile** sets (portrait
  when aspect < 0.9). Keep `docs/STORYBOARD.md` in sync. Use `scripts/frame-solver.mjs` to place landmarks
  on screen numerically before eyeballing.
- DOM overlays read the same damped progress (`ChapterOverlays.vue`), never their own ScrollTriggers.
- No scroll hijacking; native scroll with damping. Menu jumps are flown (`ScrollController.jump`).

## Desktop / mobile
- Tiers: high (bloom, grade, FXAA, shadows, reflector .5) → medium → low → minimal; mobile →
  mobileLow. Sustained low fps steps down (42 / 38 / 30 for high / medium / low), never up. Every desktop tier
  keeps the grade pass because FXAA lives there; without it the blades look jagged. `?quality=<tier>` locks a tier; feature overrides
  `&bloom=0&reflector=0.3&dpr=1` exist for diagnosis.
- Mobile: own camera path and FOV, stacked name wall, fewer segments, no bloom/shadows, CSS
  grain, larger tap targets, captions at the bottom.
- Do not use MSAA render targets with UnrealBloom (renders black on ANGLE/D3D11) — FXAA is used instead.

## Visual anti-patterns (do not regress)
SaaS hero + sections; repeated rectangular cards; icon/skill grids; stock spheres/tori; particle clouds;
wireframe ribbons; neon glow / bloom on everything; dashboard headers; clocks/coordinates; fake metrics;
looping background video; product branding in the opening; dead empty frames between chapters.

## Commands
```sh
npm install
npm run dev                      # http://localhost:5173  (add ?debug for the diagnostics panel)
npm run build && npm run preview
node scripts/verify.mjs <url> --part=desktop   # one independent part: desktop, mobile, routes, viewports
npm run verify                   # full browser suite (or node scripts/verify.mjs <url>) → artifacts/final/ (needs dev or preview server)
node scripts/shots.mjs out 1440 900 0,0.5,1 high     # quick frames for visual review
node scripts/record.mjs desktop 30                    # WebM of the real scroll sequence
node scripts/render-still.mjs                         # regenerates public/images/fold-still.webp
```
Headless Chrome on this machine reports `prefers-reduced-motion: reduce`; scripts emulate `no-preference`.
`window.__experience` (dev or `?debug`) exposes progress, camera, target, quaternion, fps, tier, draw calls.

## Status and next tasks
See `docs/CHECKLIST.md`. Known gaps: no Blender pipeline (all geometry procedural); KTX2/Draco unused
(no heavy assets yet); mobile verified in Chrome emulation only, not on a
physical phone.

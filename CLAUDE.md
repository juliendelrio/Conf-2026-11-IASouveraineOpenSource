# CLAUDE.md

Slides for the Capitole du Libre 2026 talk by Julien Del Rio.

## The talk

- **Title**: Une plateforme IA à la demande, 100 % souveraine, avec des outils open source : du GPU local au cloud français (renamed from « 100 % open source » in November 2026: open weights models are not open source, see issue #1; the Capitole du Libre programme may still show the old title)
- **When / where**: Saturday 14 November 2026, 15:00–15:55, room A202, Capitole du Libre, Toulouse
- **Length**: 40–45 min of content, the rest of the 55 min slot is kept for Q&A
- **Audience**: developers and sovereign-hosting experts
- **Language**: French (slide content in French; code, comments and commits in English)
- **Abstract**: https://capitoledulibre.org/programme/talk/LSBRQY/
- **Storyline**: an on-demand AI platform covering the whole chain, from local GPUs to large clouds, with a fully open source orchestration layer:
  - 3× RTX PRO 6000 running open-weights Qwen-family models served by **vLLM**
  - **LiteLLM** as the single OpenAI-compatible gateway
  - Self-hosted chat interfaces: **LibreChat** for end users (simpler), **Open WebUI** kept for the AI team (many options for testing)
  - Tiered routing: internal models first, then larger models hosted in France, US clouds only when needed (e.g. agentic development)
  - Architecture, pitfalls, and lessons learned from first trials in late 2025, then 4 months of POC and 2 months of production with early adopters
- **Narrative**: the talk tells a story; see `docs/storyline.md` for the arc, chapters and timing.

## Content rules

- **Generic lessons learned only**: the experience comes from the speaker's job, but never name or detail the company (no internal names, org details, business figures or identifiable use cases).
- **Glossary**: the talk opens with a short glossary of the six terms needed from the models chapter on, announced by a divider, one animated slide per term (weights, open weights, token, VRAM, quantization, MoE); the other terms are explained in one sentence where they first appear (definitions in `docs/contenu/lexique.md`). Whenever a slide uses a term the audience may not know, propose adding it to the glossary in `docs/contenu/lexique.md` instead of adding it silently.
- **Never delete content from the storyline**: when trimming, move sources, exact figures, full tables and field notes to the annex at the end of `docs/storyline.md`.
- The opening deliberately admits the talk was built with Claude's help; keep that tone light and honest. It is not a running gag: only the opening and one callback in the conclusion.
- Never invent the pitfalls or lessons learned: chapter content is filled in from the speaker's input, leave `_à compléter_` placeholders otherwise.

## Stack

- **Remotion** (pinned, exact version) for slides as animated React compositions, 1920×1080 @ 30 fps
- **Vite + React** web presenter (`@remotion/player`), deployed to **GitHub Pages** by `.github/workflows/deploy.yml` on push to `main`
- **PPTX backup** for offline use: `scripts/build-pptx.mjs` renders the last frame of each slide with `@remotion/renderer` and assembles them with `pptxgenjs`; an `animation` slide gets one image per step (each click pause, then the end state)

## Layout

- `docs/storyline.md` — narrative arc, chapter timing, glossary, annex (material kept for Q&A)
- `docs/questions.md` — the questions the audience is likely to ask, with the answer when known
- `docs/contenu/` — **the slide content, in Markdown**: one file per chapter (`00-ouverture.md` … `07-conclusion.md`) plus `lexique.md`; deck order = file order, then section order. Each slide has its fields, then `####` notes (progression, oral, compléments) ignored by the code. Syntax and slide types in `docs/contenu/README.md`. Edit texts there, never in the code; keep the `#### Progression` note in sync with `clics`
- `docs/contenu/editions/` — **editions**: the same talk given elsewhere, one file each holding only what changes (a slide with an existing id overrides its fields or is removed with `retirer : oui`, a new one is placed with `après : id`; the schedule keeps the deck's pace, so an edition with fewer slides is shorter). `devfest.md` is the DevFest Toulouse edition (19 November 2026, 12:00–12:45, room Agora, standing in for Julien Briault's talk; recording: https://www.youtube.com/watch?v=6li9EixDRbY). `aidd.md` is the AIDD (AI-Driven Dev community) edition (online live, 18 December 2026, 30 min then Q&A and on-demand demos, issue #33): it repeats the DevFest cuts by hand (an edition does not build on another), adds Qwen4-35B-A3B and drops the seven « Objectif, piège, leçon » slides. Selected by `?edition=devfest` (or `aidd`) in the browser or the « Édition » button of the speaker view and of the title slide (both windows reload on the first slide of the other edition), by the `REMOTION_EDITION` environment variable in Remotion Studio, and by `npm run check -- devfest` / `npm run pptx -- devfest` (see `src/edition.ts`, `src/content/edition.ts`); without it, everything is the Capitole du Libre deck
- `src/assets/` — images imported by the slides (`photos.ts` names them for the content), so they ship with every output
- `src/deck.ts` — the slide list (built from `docs/contenu/` by `src/content/`), shared by the presenter, the Remotion Studio and the PPTX
- `src/content/` — `parse.ts` reads the Markdown (`?raw` imports; the Remotion bundler gets the same through `remotion/webpack-override.mjs`), `render.tsx` maps each slide `type` to a template and computes durations and click pauses, `schedule.ts` gives each slide its planned start time (shown discreetly in the top-right corner, to compare with the speaker view's timer) by sharing each chapter's duration, written in its file title (`# 3. Le matériel (8 min 30)`), between its slides: 1 per slide plus ½ per click, a divider counts 0.15
- `src/slides/` — layouts that are not generic templates (title, confession, chapter divider, speed formula, speed ceilings, MoE, architecture, thanks), all fed by the content; `src/slides/scenes/` holds the motion-design scenes of the `animation` type (illustrations, never shown as tested), whose beats have their own lengths instead of the `ITEM_DELAY` grid
- `src/components/` — `SlideLayout`, `Badge` (tested / extrapolated), slide templates (`templates.tsx`: bullets, table, steps, cards, key figure, goal-pitfall-lesson, statement, glossary) and `fr()` for French typography
- `src/theme.ts` — dimensions, colors, fonts
- `src/web/` — browser presenter (keyboard navigation; on touch screens, tap the left half to go back and the right half to go forward, a mouse click always goes forward; `#n` hash = current slide, `f` = fullscreen, `d` = light/dark theme and `c` = navigation by click (default) or by slide (each slide complete, no animation inside, a fade between slides; an `animation` slide plays through on arrival instead, so its intermediate steps aren't lost), both also top-right buttons on the title slide only (hidden while a speaker view is open, which has the same buttons) and forced by `?theme=clair|sombre` / `?navigation=clic|slide`; arriving on a slide (load or `#n`) shows its state at once, without animation; `p` = speaker view in a second window (`?vue=orateur`: current slide, next click preview, `####` notes, timer), kept in sync with the audience window through a BroadcastChannel; light is the default and the only theme in Studio and the PPTX)
- `remotion/` — Remotion entry point (`registerRoot`) registering every slide as a composition
- `.agents/skills/` — Remotion Agent Skills (`npx remotion skills add` recreates the `.claude/skills` symlinks, which are git-ignored)

## Commands

- `npm run dev` — presenter in the browser
- `npm run studio` — Remotion Studio to design / preview slides
- `npm run check` — validates `docs/contenu/` and lists the slides with their clicks (also run by `build`, so a content error fails the deploy)
- `npm run build` — typecheck + content check + production build to `dist/`
- `npm run pptx` — offline backup deck in `out/slides.pptx` (stills in `out/stills/`)

## Conventions

- Each slide's `durationInFrames` is its entrance animation length; **the last frame must be the complete resting state** (it is what the PPTX shows and where the player stops).
- **Click steps**: a slide's body is split into groups entering `ITEM_DELAY` frames apart (`itemStart(i)` in `src/components/animation.ts`); `pauses: clicksBefore(...)` in `src/deck.ts` makes the presenter wait for a click before those groups. A group's own animation must fit within `ITEM_DELAY`. In the content, `clics : tous | aucun | 2, 3` chooses the pauses (elements numbered from 1).
- Animations must be driven by `useCurrentFrame()` / `interpolate()` / `spring()` only, never CSS transitions or timers, so renders are deterministic.
- Keep assets local (`public/`, `staticFile()`), no runtime CDN: the talk must work offline.
- After changing slides, check both outputs: `npm run build` and `npm run pptx` (then look at the stills).

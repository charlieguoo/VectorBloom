# NightOwl Lab

NightOwl Lab is a solo studio-grade toolkit for crafting personal side projects that feel spontaneous yet thoughtfully scoped. It turns a handful of seeds—domain, stack, and constraint—into fully imagined mini-project briefs, mimicking how I personally brainstorm new solo work in my evenings.

## Why NightOwl
- **Human:Driven**: Every idea strikes a balance between ambition and doable solo effort so it sounds like something a late-night developer would actually jot down.
- **Serendipity Engine**: Mixes genres (AI, tooling, web, infrastructure, and beyond) with environments (desktop, CLI, bot, smart device) to keep ideation fresh.
- **Documented Sparks**: Each generated brief includes goals, key features, a possible MVP flow, and notes about why it feels real.

## Built For
- Creative solo builders who want to warm up before coding.
- Writers sketching a personal dev diary with quick project plots.
- Engineers needing a pseudo-brief for portfolio flex.

## Roadmap
1. Ship a fast CLI that prints ranked project briefs from curated catalogs.
2. Let the generator tag each brief with difficulty, tech mix, and optional feels.
3. Provide export helpers (Markdown summary, paste-ready commit message).
4. Keep adding data packs so the generator never reuses the same niche twice.

NightOwl Lab will keep expanding over time with new idea families, human-like reasoning, and a confident CLI voice. Expect each commit to feel like a short nightly session—the project grows step by step rather than all at once.

## Quick Start
- Run `npm install` then `npm run build` to compile the TypeScript sources.
- Use `npx nightowl -n 3 --mode=summary` to print three briefs, or drop into `docs/usage.md` for the full option list.
- Refer to `samples/example-brief.md` for what a generated brief looks like when rendered as Markdown.

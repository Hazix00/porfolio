# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Bilingual (EN/FR) static portfolio for Hamza Taoussi — Senior Full-Stack Developer. Deployed to GitHub Pages from repo `Hazix00/porfolio` (note the repo-name typo; canonical URL is custom domain `https://hamza.taoussi.qd.je`). Migrated Dec 2026 from a single-file vanilla HTML/CSS/JS site to Next.js 15 App Router with static export.

## Commands

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build; static export lands in `out/`
- No test suite or lint config yet. CI (`.github/workflows/deploy.yml`) runs `npm ci && npm run build` on push to `master` and deploys `out/` via GitHub Actions; Pages source must be set to "GitHub Actions" in repo settings.

## Architecture

- **Routing / i18n:** `app/[lang]/` with `lang` ∈ {en, fr} → real URL routes `/en/...`, `/fr/...` (the old site swapped languages client-side; the Next version uses routes). Root `app/page.tsx` redirects to `/en/`. A tiny inline script in `app/[lang]/layout.tsx` sets `<html lang>`.
- **Dictionaries:** copy lives in `content/messages/en.json` and `content/messages/fr.json` as flat `"key.sub"` string keys (ported from the old `js/content.js`); `content/dictionaries.ts` re-exports them as `dictionaries = { en, fr }` plus `type Lang`. Values containing HTML (headings, hero title) are injected as raw HTML by the server components. Type as `Record<string, string>` when indexing with dynamic keys.
- **i18n routing:** App Router has no `i18n` next.config support under `output: "export"` (build error `Specified "i18n" cannot be used with "output: export"`, plus an unsupported-in-App-Router warning). Locale routing is the `app/[lang]/` segment + `generateStaticParams`; middleware-based locale detection can't run in a static export either.
- **Project data:** `content/projects.ts` — per-slug metadata (title, meta label, visual path, external href, tags, dict keys). Six slugs: `keeze`, `lizee`, `devis-home`, `kyc`, `dmp`, `metagis`. Detail pages prerender via `generateStaticParams` in `app/[lang]/projects/[slug]/page.tsx`.
- **Theme:** `data-theme` on `<html>` + localStorage `portfolio-theme`; inline script in `app/layout.tsx` applies it before paint (avoids FOUC); `components/ThemeToggle.tsx` toggles and keeps the `theme-color` meta in sync.
- **Components:** Header, ThemeToggle, LangSwitch, MobileMenu, Footer, CopyEmail, ProjectGrid — all take a `dict` prop and read copy from it; they contain no hardcoded strings except dates/company names in the experience timeline.
- **Assets:** `public/assets/` (copied from root `assets/`). Image folders follow the naming in README.md (`assets/<project>-img-N/...`).
- **Legacy single-page site:** root `index.html` + `css/` + `js/` are the old version, kept for reference until the Next site reaches parity, then deleted.
- **Copy source of truth:** `Senior_Full_Stack_Developer_Experience_Knowledge_Base_v24.md` — the experience/evidence bank. Project pages and experience sections should be written from it.

## Content rules

- No `---` horizontal rules or separators in site copy — the owner considers them an AI-generated tell.
- Don't invent metrics, outcomes, or ownership beyond what the knowledge-base MD records; it has explicit attribution notes (e.g. the Abba Technology project recovery was a team effort; the audit/history mechanism was learned from an earlier engineer and extended, not designed from scratch).
- Assignment periods marked `*` on project cards are approximate.

## basePath

`next.config.mjs` has `basePath: ""` — correct for the custom domain `hamza.taoussi.qd.je` (site at domain root, live since 2026-12-20). The old `hazix00.github.io/porfolio/` URL serves the same build but has no basePath, so deep links there 404; an inline script in `app/layout.tsx` redirects any `hazix00.github.io` visitor to the custom domain root (owner chose root redirect, not path-preserving). If the site ever moves back to a subpath, basePath must match the subpath.

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- Before answering architecture or codebase questions, read graphify-out/GRAPH_REPORT.md for god nodes and community structure
- If graphify-out/wiki/index.md exists, navigate it instead of reading raw files
- After modifying code files in this session, run `graphify update .` to keep the graph current (AST-only, no API cost)
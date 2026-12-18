# Hearth

**Five apps · One home** — Projects, Clients, Finance, Hiring and Sales unified in one Next.js app with a shared design system.

This repo is Part 2 of the assignment: take the five parts from Part 1 and make them feel like one product instead of five separate ones.

## The five parts

| Part | What it does | Route |
| --- | --- | --- |
| Projects | All project work across clients and brands, with search and status/priority/client filters | `/projects` |
| Clients | Every client, their brands, open work, and the last thing they said | `/clients` |
| Finance | Invoices, expenses, paid vs outstanding, per-client totals | `/finance` |
| Hiring | Roles, candidates and pipeline stages | `/hiring` |
| Sales | Leads and deals by stage and value | `/sales` |

The client brief page lives at `/clients/[slug]` (e.g. `/clients/sunrise-foods`).

## How the five parts fit together

- **One shell.** A single navbar holds the five parts plus the design system. Wherever you are, the same header tells you where you can go and which part is active.
- **One data model.** `src/lib/data.ts` is the single source of truth. Work items, clients, invoices, candidates, leads and communications are defined once and every part reads from the same records, so a client name or a project appears identically in Projects, Finance and the client page.
- **One design language.** All parts are built from the same tokens and the same 8 components, documented live at `/design-system`.
- **One home screen.** `/` answers "what needs my attention today" across all five parts: counts for waiting-on-us, waiting-on-client, overdue and due-today, plus a widget per part and a combined project table.
- **One role model.** "View as" in the navbar filters which parts appear. **Editor** sees only Projects and Clients; other roles see their own part plus Clients.

## Two screens built only from the system

1. **Home** (`/`) — the attention dashboard. Uses Card, StatusTag, Table, EmptyState and the type/spacing tokens only.
2. **Before the client call** (`/clients/[slug]`) — opens with *the last thing the client said* above the fold, then splits what is **waiting on the client** from what is **waiting on us**, then tabs for Projects, Finance, Hiring and Activity for that client.

## Design system

`/design-system` documents the system with live examples:

- **Colours** — semantic palette (background, surface, foreground, primary, secondary, muted, accent, border, success, warning, danger, info, waiting-on-us, waiting-on-client) with dark-mode variants.
- **Type scale** — h1–h4, body, small, caption, code.
- **Spacing** — 4px base scale.
- **Components** — Button, Input, Table row, Status tag, Card, Tabs, Empty state, Alert.

Tokens are defined in `src/app/globals.css` (Tailwind v4 `@theme`), components in `src/components/ui/`.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
```

The app is a fully static export (`output: "export"`), so `out/` can be served from any static host.

## Deployment

Deployed to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`). The workflow builds with `NEXT_PUBLIC_BASE_PATH=/hearth` and publishes `out/` whenever `main` changes.

Live: https://syedjunaidali1.github.io/hearth/

## Sample data

The data is anchored to **2026-11-20** (the dataset's "today"), so overdue/due-today states are stable and reproducible regardless of the real date. Client names, brands, work items and people come from the Part 1 dataset in `data/`.

## How AI tools were used

I used an AI coding agent (OpenCode) throughout:

- To scaffold the Next.js app and set up the Tailwind v4 token system.
- To generate the initial versions of the five part pages, the home dashboard and the client brief page from the Part 1 data.
- To iterate on the visual design after feedback ("UI and colours are awefull") — the final warm paper/ink palette and ember accent came out of that loop.
- To debug real runtime issues: invalid nested `<Link><a>`, static-export params for the client detail route, and a hydration error caused by `Button asChild`.
- To write this README.

All generated code was run, inspected in a browser and fixed by hand where it broke; the AI was a fast collaborator, not an authority.

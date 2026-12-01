# Portfolio Project — Documentation

> Last verified against the code: **2026-10-25**.
> **Live:** website `https://devaangini-portfolio.vercel.app` · API `https://portfolio-neon-six-56.vercel.app/api/…` (see [09](09-deployment-and-configuration.md)).
> Status labels used throughout: ✅ **Implemented** · 🟡 **Built, not yet confirmed at runtime** · 📝 **Planned / proposed** · ❓ **Unknown / needs verification**

## What this project is

The personal portfolio website of **Devaangini Mehta, Frontend Engineer**. It is also a deliberate *learning project*: the site is built end to end so that every layer — what you see in the browser, the server that answers requests, and the database that stores the content — is understood, not just copied.

## The three layers in one picture

```mermaid
flowchart LR
    U["Visitor's browser"] -->|"opens the site"| W["Web app<br/>(Angular, port 4200)"]
    W -->|"HTTP request, e.g. GET /api/skills"| A["API<br/>(Node + Express, port 3000)"]
    A -->|"query via Prisma"| DB[("Database<br/>PostgreSQL, port 5432")]
    DB -->|"rows"| A
    A -->|"JSON"| W
    W -->|"cards on screen"| U
```

- **Web app** (`web/`) — the pages and buttons. **Projects, Experience and Skills** fetch their content from the API; the **Contact form** sends messages to it. The hero, numbers and "What I do" are written directly in the page.
- **API** (`api/`) — receives requests, checks them, asks the database, and sends back JSON.
- **Database** — PostgreSQL. Five tables: `projects`, `experiences`, `skill_groups`, `skills`, `messages`.

### The one mental model to keep

> Think of the database as an Excel file with sheets.
> 1. **Filling the sheets** happens separately: with the seed script (`projects`, `experiences`, `skill_groups`, `skills`), or by visitors through the contact form (`messages`).
> 2. **Reading the sheets** happens on every page load: Angular → API → Prisma → PostgreSQL → back to Angular.

## Documentation pages

| # | Page | What it covers |
|---|------|----------------|
| 01 | [Project overview](01-project-overview.md) | What the site is, who it is for, what works today |
| 02 | [System architecture](02-system-architecture.md) | How the three layers fit together, responsibilities, errors |
| 03 | [Frontend](03-frontend-documentation.md) | Angular app: start-up, components, styles, animations, data features |
| 04 | [API](04-api-documentation.md) | Express server, request lifecycle, full endpoint reference |
| 05 | [Database](05-database-documentation.md) | Tables, the first relationship, migrations, seed, Prisma |
| 06 | [End-to-end data flow](06-end-to-end-data-flow.md) | Real features traced from click to database and back (reading **and** writing) |
| 07 | [Local setup](07-local-setup-and-development.md) | Installing and running everything on a new machine |
| 08 | [Testing and debugging](08-testing-and-debugging.md) | What tests exist, manual checks, debugging a broken request |
| 09 | [Deployment and configuration](09-deployment-and-configuration.md) | How the site runs on Vercel + Neon, what was changed, everyday operations |
| 10 | [Security and maintenance](10-security-and-maintenance.md) | Protections in place, risks, recommendations |
| 11 | [Glossary for beginners](11-glossary-for-beginners.md) | Every technical term, in plain English |
| 12 | [My questions (FAQ)](12-my-questions-faq.md) | The questions I asked while building it, with short answers ("front desk", Vitest, create-admin, two databases…) |
| 13 | [JWT login: my interview notes](13-jwt-login-notes.md) | The whole login flow (access + refresh token) on one page, in my own words. Read before an interview |
| 14 | [Backend API handbook](14-backend-api-handbook.md) | **Every API in one place**: reference with JSON examples, public vs admin, Postman testing guide, request lifecycle, database mapping, known gaps, interview Q&A |
| 15 | [Frontend handbook](15-frontend-handbook.md) | **The Angular app in one place**: how it starts, folders + decision guide, routing and lazy loading, API services (httpResource vs HttpClient), login flows (interceptor, guard), admin pages, signals, forms, Markdown safety, tests, interview Q&A |
| 16 | [Angular approaches playbook](16-angular-approaches.md) | **Every Angular approach that was new to me**, reusable in other projects: problem, old way, new way, why, watch-outs, copy-paste setup, interview line |
| 17 | [Demo script](17-demo-script.md) | **A 15–20 minute walkthrough** for a guide or interviewer: what to show in which order, what to say, likely questions with short answers, and where the details are |
| 18 | [Comments and reactions: design](18-comments-and-reactions-design.md) | **The design (RFC) for the next feature**: decisions, user stories, tables, API, screens, security and abuse, edge cases, build plan C1–C8 |
| 19 | [Admin content editor: design](19-admin-content-editor-design.md) | **The next feature**: editing Messages (read/unread + badge), Skills and Projects from the admin; drag-and-drop ordering (Angular CDK); the seed guard; build plan E1–E8 |

Diagrams: [system architecture](diagrams/system-architecture.md) · [frontend flow](diagrams/frontend-flow.md) · [API request flow](diagrams/api-request-flow.md) · [database relationships](diagrams/database-relationships.md)

## Suggested reading order

**New to programming?** 01 → 11 (glossary, keep it open) → 12 (my questions) → 02 → 06 → 03 → 04 → 05.

**Preparing a demo or interview?** PROJECT_MAP → 02 → 17 (demo script) → 15 → 14 → 13 → 16 (skim the "why") · keep 12 open.

**Developer joining the project?** 01 → 02 → 07 (get it running) → 06 → 04 → 05 → 03 → 08 → 10 → 09.

## Quick reference

```bash
# API (terminal 1)
cd api
npm install
npm run dev                 # http://localhost:3000
npm run seed                # (re)fill projects, experience + skills from CV data

# Web (terminal 2)
cd web
npm install
npm start                   # http://localhost:4200
npm test                    # unit tests (Vitest)

# Database tooling (in api/)
npx prisma migrate dev --name <change>   # change table structure
npx prisma generate         # ALWAYS run after a structure change (Prisma 7)
npx prisma studio           # browse/edit rows in the browser

# Production-style run of the API (in api/)
npm run build && npm run start:local
```

Full details: [07 — Local setup](07-local-setup-and-development.md).

## Documentation status (what is incomplete or unverified)

| Area | Status |
|------|--------|
| Projects list, single project, title search, paging, category chips | ✅ |
| Experience and Skills from the database (+ seed script) | ✅ confirmed by the owner |
| Contact form saving to the database (`POST /api/contact`) | ✅ confirmed by the owner (Postman + form) |
| "Light & Calm" redesign, animations, headshot | ✅ applied; latest animation set + code-style favicon 🟡 not yet confirmed |
| Deployment: Vercel (website + API) + Neon Postgres | ✅ live and confirmed by the owner (2026-10-25) |
| "My role" line and metrics on project cards | 📝 postponed |
| Email notification for new messages (Resend) | ✅ live and confirmed (2026-10-25) |
| Rate limiting on the contact form | ✅ code limit (per email + total) and a Vercel Firewall rule (per IP), on the website project since 2026-10-28 |
| Projects in the seed script | ✅ (2026-10-25) |
| "Chat on WhatsApp" button next to Send (opens WhatsApp with a pre-filled message) | 🟡 added 2026-10-26, check pending |
| Blog (admin login + posts) | 🚧 plan approved 2026-10-27. **Milestone 1 ✅** (routes + Home page, one address for website and API, API tests). **Milestone 2 ✅** (5 Blog tables, `create-admin` script, password hashing). **Milestone 3 ✅** (login, `requireAdmin` guard, Origin check), **switched to JWT on 4 Nov 2026** (access token 15 min + rotated refresh token 7 days, both in httpOnly cookies). **Milestone 4 ✅** (admin posts API: create, list, get, PATCH, publish/unpublish, soft delete; Zod rules). **Milestone 5 ✅** (public blog API: `/api/posts`, `/api/posts/:slug`, `/api/tags`; published only, drafts → 404; 48 API tests). **All blog APIs done.** Next: milestone 6, Angular admin | Next: milestone 4, admin blog API |

The working context for ongoing development lives in `../SESSION_CONTEXT.txt`.

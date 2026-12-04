# 19 — Admin Content Editor: Design

[← Docs home](README.md)

**Status:** 🚧 Building. E1 (seed guard) ✅ · E2 (Messages API + `read_at`) ✅ · E3 (Messages page + badge) written.

Editing the portfolio's **Messages, Skills and Projects** from the admin area, instead of the database or the seed script. Same process as the comments feature ([18](18-comments-and-reactions-design.md)): decisions → design → small steps.

---

## 1. The decisions

| # | Question | Decision | Why |
|---|---|---|---|
| 1 | Build order | **Messages → Skills → Projects** | easiest and most useful first; Skills teach one-to-many + reordering; Projects reuse it all |
| 2 | Messages | **A list + read / unread + a badge** ("Messages 2") | a recruiter's message never gets lost; reuses the Comments badge pattern |
| 3 | Deleting | **Projects: soft delete** (`deleted_at`) · **Skills: real delete** after the confirm dialog | a project is valuable content; a skill is one word |
| 4 | Changing the order | **Drag and drop (Angular CDK)** + small **↑ / ↓ buttons** | drag and drop is nicest; the buttons keep it usable by keyboard (WCAG 2.5.7: dragging needs an alternative) |
| 5 | Project images | **Paste an image URL** (as today) | uploads need file storage: a separate feature later |
| 6 | Seed safety | **The seed refuses to run unless the database is local** | once live data is edited in the admin, seeding Neon would wipe it |
| — | Approval for my own edits? | **No.** Instead: Zod validation, the leave-without-saving guard, soft delete, the confirm dialog | I'm the only editor and I'm logged in; approval protects against strangers (comments), not against myself |
| — | Hero, impact numbers, Expertise | **Stay in the Angular code** | they rarely change; a code change + push is fine |

---

## 2. Database changes
- `messages`: **`read_at DateTime?`**: empty = unread.
- `projects`: **`deleted_at DateTime?`**: soft delete; the public API hides deleted projects.
- `skill_groups`, `skills`: no change (`display_order` already exists).

Two small migrations (one in step E2, one in step E6).

---

## 3. API (all under `/api/admin`, so `checkOrigin` + `requireAdmin` protect it automatically)

**Messages**
| Method | Address | Does |
|---|---|---|
| GET | `/api/admin/messages?filter=all\|unread` | newest first + `counts: { unread, total }` (the badge) |
| POST | `/api/admin/messages/:id/read` · `/unread` | sets / clears `read_at` |

**Skills**
| Method | Address | Does |
|---|---|---|
| GET | `/api/admin/skill-groups` | all groups with their skills, in order |
| POST · PATCH · DELETE | `/api/admin/skill-groups[/:id]` | create / rename (+ "core") / delete a group (its skills go with it, after the dialog) |
| POST · PATCH · DELETE | `/api/admin/skill-groups/:groupId/skills[/:id]` | add / rename / delete a skill |
| PUT | `/api/admin/skill-groups/order` `{ ids: [3, 1, 2] }` | the new order of the groups |
| PUT | `/api/admin/skill-groups/:groupId/skills/order` `{ ids: [...] }` | the new order of a group's skills |

**Projects**
| Method | Address | Does |
|---|---|---|
| GET | `/api/admin/projects` | all (not deleted), in order |
| POST · PATCH · DELETE | `/api/admin/projects[/:id]` | create / edit (only changed fields) / soft delete |
| PUT | `/api/admin/projects/order` `{ ids: [...] }` | the new order |

**Reordering, the industry way:** the page sends the **whole new order** as a list of ids, and the API sets `display_order = 0, 1, 2…` for all of them **in one transaction**. It's simpler and safer than "move item 5 up one", and it can't leave two items with the same position.

**Validation (Zod):** names and titles required with length limits; URLs must be `https://`; the ids in an order list must be exactly the existing ones (no missing, no extra, no duplicates) → else 400.

---

## 4. Screens
```
Admin top bar:  Posts · Comments 1 · Messages 2 · Portfolio · View site
```
- **Messages** (`/admin/messages`): All / Unread tabs; each message: name, email (a `mailto:` link), date, the text; unread ones stand out; **Mark as read / unread**.
- **Portfolio → Skills** (`/admin/skills`): groups as cards; inside each, its skills as chips. **Drag** a group or a skill to move it (or ↑ / ↓); add, rename and delete inline; "core" toggle per group.
- **Portfolio → Projects** (`/admin/projects`): a list you can drag to reorder; **New project** / **Edit** opens a form (title, summary, description, category, image URL, live URL, repo URL) with a leave-without-saving guard; Delete asks first.

**🆕 New for me:** Angular **CDK DragDrop** (`cdkDropList`, `cdkDrag`, `moveItemInArray`): install with `npm install @angular/cdk` in `web/`.

---

## 5. Build plan
| Step | What |
|---|---|
| **E1** | the **seed guard** (local databases only) |
| **E2** | Messages API + the `read_at` migration |
| **E3** | Messages page + badge |
| **E4** | Skills API (groups, skills, order) |
| **E5** | Skills page with **drag and drop** |
| **E6** | Projects API + the `deleted_at` migration (the public list hides deleted ones) |
| **E7** | Projects page (form + drag and drop) |
| **E8** | go-live + docs |

Each step: I explain the flow → write the code → explain each file → you test → commit.

// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: admin-messages.routes.ts
// URL map for my INBOX, mounted at /api/admin/messages, so it sits BEHIND
// the guards of admin.routes.ts (requireAdmin) and routes.ts (checkOrigin).
// Flow: routes (THIS) → controller → service → Prisma → Postgres
// ──────────────────────────────────────────────────────────────────────

import { Router } from "express";
import { list, markRead, markUnread } from "./admin-messages.controller.js";

export const adminMessagesRouter = Router();

adminMessagesRouter.get("/", list); //                    GET  /api/admin/messages?filter=unread
adminMessagesRouter.post("/:id/read", markRead); //       POST /api/admin/messages/7/read   → 204
adminMessagesRouter.post("/:id/unread", markUnread); //   POST /api/admin/messages/7/unread → 204

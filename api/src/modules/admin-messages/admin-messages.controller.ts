// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: admin-messages.controller.ts
// HTTP layer for my INBOX (admin only; requireAdmin + checkOrigin run first).
//   GET  /api/admin/messages?filter=all|unread → { data, counts: { unread, total } }
//   POST /api/admin/messages/:id/read          → 204
//   POST /api/admin/messages/:id/unread        → 204
// Flow: routes → requireAdmin → controller (THIS) → service → Prisma
// ──────────────────────────────────────────────────────────────────────

import type { Request, Response } from "express";
import { checkBody } from "../../lib/validation.js";
import { listQuerySchema } from "./admin-messages.schema.js";
import { listMessages, setMessageRead } from "./admin-messages.service.js";

/** The :id from the URL as a positive whole number, or null. */
function readId(req: Request): number | null {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** GET /api/admin/messages?filter=all|unread */
export async function list(req: Request, res: Response) {
  const check = checkBody(listQuerySchema, req.query);
  if (!check.ok) {
    res.status(400).json({ error: "Please check the address.", fields: check.fields });
    return;
  }
  res.status(200).json(await listMessages(check.data.filter));
}

/** Shared by read and unread: 204 = done, nothing to send back. */
async function mark(req: Request, res: Response, read: boolean) {
  const id = readId(req);
  if (id === null) {
    res.status(400).json({ error: "id must be a positive whole number" });
    return;
  }
  const result = await setMessageRead(id, read);
  if (result.kind === "not-found") {
    res.status(404).json({ error: "Message not found." });
    return;
  }
  res.status(204).end();
}

export const markRead = (req: Request, res: Response) => mark(req, res, true);
export const markUnread = (req: Request, res: Response) => mark(req, res, false);

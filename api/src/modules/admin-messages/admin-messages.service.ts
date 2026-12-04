// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: admin-messages.service.ts
// Database layer for my INBOX (admin only): the contact form's messages,
// newest first, and "read / unread" (read_at empty = unread).
// The contact form itself (modules/contact) is unchanged: new messages
// simply arrive with read_at empty.
// Flow: routes → controller → service (THIS) → Prisma → Postgres
// ──────────────────────────────────────────────────────────────────────

import { prisma } from "../../db/prisma.js";

/** Safety cap for the list; paging can come later if ever needed. */
const MAX_MESSAGES = 200;

/**
 * The messages (all, or only unread), newest first, plus the counts
 * (counts.unread = the badge in the admin top bar).
 */
export async function listMessages(filter: "all" | "unread") {
  const [data, unread, total] = await prisma.$transaction([
    prisma.message.findMany({
      where: filter === "unread" ? { readAt: null } : {},
      orderBy: { createdAt: "desc" },
      take: MAX_MESSAGES,
      select: { id: true, name: true, email: true, message: true, createdAt: true, readAt: true },
    }),
    prisma.message.count({ where: { readAt: null } }),
    prisma.message.count(),
  ]);
  return { data, counts: { unread, total } };
}

/**
 * Mark a message as read (read_at = now) or unread (read_at = empty).
 * updateMany + count: one query that also tells me whether the message exists.
 */
export async function setMessageRead(id: number, read: boolean) {
  const { count } = await prisma.message.updateMany({ where: { id }, data: { readAt: read ? new Date() : null } });
  return count === 1 ? { kind: "ok" as const } : { kind: "not-found" as const };
}

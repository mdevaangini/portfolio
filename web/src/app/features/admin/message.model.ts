// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: message.model.ts
// TypeScript shapes of my INBOX API (/api/admin/messages): the contact
// form's messages, as the API sends them (see docs/19, section 3).
// Used by: admin-messages.service.ts, messages-page, the admin layout badge.
// ──────────────────────────────────────────────────────────────────────

/** The two tabs, and ?filter= in the URL. */
export type MessageFilter = 'all' | 'unread';

/** One contact message. Dates are ISO strings; readAt null = unread. */
export interface AdminMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  readAt: string | null;
}

/** GET /api/admin/messages?filter=… → the list + counts (counts.unread = the badge). */
export interface AdminMessageList {
  data: AdminMessage[];
  counts: { unread: number; total: number };
}

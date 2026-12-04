// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: admin-messages.schema.ts
// The rule (Zod) for which messages to list: ?filter=all (default) or unread.
// Used by: admin-messages.controller.ts
// ──────────────────────────────────────────────────────────────────────

import { z } from "zod";

export const listQuerySchema = z.object({
  filter: z.enum(["all", "unread"], { error: "filter must be all or unread." }).default("all"),
});

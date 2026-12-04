// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: tests/admin-messages.test.ts
// My inbox is admin-only: without a valid login → 401, nothing runs.
// Run: `npm test`.
// ──────────────────────────────────────────────────────────────────────

import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app.js";

describe("/api/admin/messages without logging in", () => {
  it("the inbox → 401", async () => {
    const res = await request(app).get("/api/admin/messages");
    expect(res.status).toBe(401);
  });

  it("marking a message as read → 401", async () => {
    const res = await request(app).post("/api/admin/messages/1/read");
    expect(res.status).toBe(401);
  });
});

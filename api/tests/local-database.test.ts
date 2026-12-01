// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: tests/local-database.test.ts
// The seed guard: only a database on this computer counts as "local".
// Run: `npm test`.
// ──────────────────────────────────────────────────────────────────────

import { describe, expect, it } from "vitest";
import { databaseHost, isLocalDatabase } from "../src/lib/local-database.js";

describe("isLocalDatabase", () => {
  it("accepts databases on this computer", () => {
    expect(isLocalDatabase("postgresql://me:secret@localhost:5432/portfolio")).toBe(true);
    expect(isLocalDatabase("postgresql://me:secret@127.0.0.1:5432/portfolio")).toBe(true);
  });

  it("refuses the live database (Neon) and anything unreadable", () => {
    expect(isLocalDatabase("postgresql://me:secret@ep-square-firefly.us-east-1.aws.neon.tech/neondb?sslmode=require")).toBe(false);
    expect(isLocalDatabase("not a url")).toBe(false);
  });

  it("the message shows only the host, never the password", () => {
    expect(databaseHost("postgresql://me:secret@ep-x.neon.tech/db")).toBe("ep-x.neon.tech");
  });
});

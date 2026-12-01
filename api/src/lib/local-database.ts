// ──────────────────────────────────────────────────────────────────────
// ABOUT THIS FILE: local-database.ts
// "Is this database on MY laptop?" — a safety check for scripts that
// DELETE data (the seed clears projects, experience and skills first).
// Once I edit live data in the admin, seeding the live database (Neon)
// would wipe my edits, so such scripts refuse anything that isn't local.
// Used by: prisma/seed.ts
// ──────────────────────────────────────────────────────────────────────

/** Host names that mean "this computer". */
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

/**
 * true only if the connection string points at this computer, e.g.
 *   postgresql://user:pass@localhost:5432/portfolio              → true
 *   postgresql://user:pass@ep-….neon.tech/neondb?sslmode=require → false
 * Anything that can't be read as an address → false (when unsure: refuse).
 */
export function isLocalDatabase(connectionString: string): boolean {
  try {
    return LOCAL_HOSTS.has(new URL(connectionString).hostname);
  } catch {
    return false;
  }
}

/** The host part only, for a helpful message (never the password). */
export function databaseHost(connectionString: string): string {
  try {
    return new URL(connectionString).hostname || "(unknown)";
  } catch {
    return "(unreadable address)";
  }
}

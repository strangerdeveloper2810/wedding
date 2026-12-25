-- Cloudflare D1 (SQLite) schema for wedding RSVP & Guestbook
-- Run locally:  npx wrangler d1 execute wedding-db --local --file=d1/schema.sql
-- Run remote:   npx wrangler d1 execute wedding-db --remote --file=d1/schema.sql

CREATE TABLE IF NOT EXISTS rsvp (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  guest_name TEXT NOT NULL CHECK (length(guest_name) BETWEEN 1 AND 100),
  attendance TEXT NOT NULL CHECK (attendance IN ('nha_gai', 'nha_trai', 'ca_hai', 'khong')),
  guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count BETWEEN 0 AND 20),
  message TEXT CHECK (message IS NULL OR length(message) <= 1000)
);

CREATE TABLE IF NOT EXISTS wishes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  message TEXT NOT NULL CHECK (length(message) BETWEEN 1 AND 1000)
);

CREATE INDEX IF NOT EXISTS idx_rsvp_created_at ON rsvp(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wishes_created_at ON wishes(created_at DESC);

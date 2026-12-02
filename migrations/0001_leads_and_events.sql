-- Oteo Dental · Cloudflare D1 schema
-- Apply with: npx wrangler d1 migrations apply oteo-dental --remote

-- Appointment and contact requests sent from the website forms.
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  kind TEXT NOT NULL CHECK (kind IN ('appointment', 'message')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  reason TEXT,
  preferred_time TEXT CHECK (preferred_time IS NULL OR preferred_time IN ('morning', 'afternoon', 'urgent')),
  message TEXT,
  lang TEXT NOT NULL CHECK (lang IN ('es', 'en')),
  page TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'booked', 'closed')),
  email_sent INTEGER NOT NULL DEFAULT 0 CHECK (email_sent IN (0, 1)),
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS leads_by_date ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_by_status ON leads (status, created_at DESC);

-- Anonymous conversion counters (no personal data, no identifiers): one row per
-- day, event type, page and traffic source.
CREATE TABLE IF NOT EXISTS events (
  day TEXT NOT NULL,
  type TEXT NOT NULL,
  page TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'direct',
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  PRIMARY KEY (day, type, page, source)
);
CREATE INDEX IF NOT EXISTS events_by_day ON events (day DESC);

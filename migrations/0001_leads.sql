CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'booked', 'done', 'closed')),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  zip TEXT NOT NULL,
  day TEXT NOT NULL DEFAULT '',
  slot TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  items TEXT NOT NULL,
  estimate TEXT NOT NULL,
  photo_keys TEXT NOT NULL DEFAULT '[]'
);
CREATE INDEX IF NOT EXISTS leads_status_created ON leads (status, created_at DESC);

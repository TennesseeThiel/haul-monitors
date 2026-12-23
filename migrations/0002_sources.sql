-- Where each job came from, and what it paid. Old requests keep an empty source.
ALTER TABLE leads ADD COLUMN via TEXT NOT NULL DEFAULT 'form';
ALTER TABLE leads ADD COLUMN source TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN campaign TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN ad TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN keyword TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN click_id TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN landing TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN paid INTEGER;
ALTER TABLE leads ADD COLUMN done_at TEXT;

-- One row each time a visitor taps our phone number. A tap is not proof of a call.
CREATE TABLE IF NOT EXISTS taps (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  page TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  campaign TEXT NOT NULL DEFAULT '',
  ad TEXT NOT NULL DEFAULT '',
  keyword TEXT NOT NULL DEFAULT '',
  click_id TEXT NOT NULL DEFAULT '',
  landing TEXT NOT NULL DEFAULT '',
  lead_id TEXT
);
CREATE INDEX IF NOT EXISTS taps_created ON taps (created_at DESC);

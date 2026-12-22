-- One row per piece, because a row can hold at most 2 MB. Data is base64 text.
CREATE TABLE IF NOT EXISTS photos (
  key TEXT NOT NULL,
  part INTEGER NOT NULL,
  type TEXT NOT NULL,
  data TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (key, part)
);

CREATE TABLE IF NOT EXISTS notes (
  id text PRIMARY KEY,
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 1000),
  sender_name text CHECK (sender_name IS NULL OR char_length(sender_name) <= 50),
  recipient_name text CHECK (recipient_name IS NULL OR char_length(recipient_name) <= 50),
  theme text NOT NULL,
  owl text NOT NULL,
  seal text NOT NULL DEFAULT 'crest',
  handwriting text NOT NULL DEFAULT 'quill',
  envelope text NOT NULL DEFAULT 'parchment',
  music text NOT NULL DEFAULT 'celesta',
  ornament text NOT NULL DEFAULT 'winged',
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);

ALTER TABLE notes ADD COLUMN IF NOT EXISTS seal text NOT NULL DEFAULT 'crest';
ALTER TABLE notes ADD COLUMN IF NOT EXISTS handwriting text NOT NULL DEFAULT 'quill';
ALTER TABLE notes ADD COLUMN IF NOT EXISTS envelope text NOT NULL DEFAULT 'parchment';
ALTER TABLE notes ADD COLUMN IF NOT EXISTS music text NOT NULL DEFAULT 'celesta';
ALTER TABLE notes ADD COLUMN IF NOT EXISTS ornament text NOT NULL DEFAULT 'winged';

CREATE INDEX IF NOT EXISTS notes_expires_at_idx ON notes (expires_at);

CREATE TABLE IF NOT EXISTS rate_limits (
  key text NOT NULL,
  window_start timestamptz NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (key, window_start)
);

CREATE INDEX IF NOT EXISTS rate_limits_window_idx ON rate_limits (window_start);

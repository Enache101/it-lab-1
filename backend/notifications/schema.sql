PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS connections (
 user_id TEXT PRIMARY KEY,
 chat_id TEXT UNIQUE,
 pending_chat TEXT UNIQUE,
 pending_until INTEGER,
 enabled INTEGER NOT NULL DEFAULT 0 CHECK(enabled IN (0,1)),
 generation INTEGER NOT NULL DEFAULT 0,
 updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS link_challenges (
 token_hash TEXT PRIMARY KEY,
 user_id TEXT NOT NULL UNIQUE,
 expires_at INTEGER NOT NULL,
 created_at INTEGER NOT NULL,
 FOREIGN KEY(user_id) REFERENCES connections(user_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS notifications (
 event_id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL,
 generation INTEGER NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('queued','sending','accepted','failed','cancelled','uncertain')),
 attempts INTEGER NOT NULL DEFAULT 0,
 next_at INTEGER NOT NULL,
 updated_at INTEGER NOT NULL,
 FOREIGN KEY(user_id) REFERENCES connections(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS notification_due ON notifications(state,next_at);

CREATE TABLE cms_owner (
  slot INTEGER PRIMARY KEY CHECK (slot = 1),
  user_id TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE editorial_versions (
  source_id TEXT NOT NULL,
  revision INTEGER NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('draft','review','published','archived')),
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by TEXT NOT NULL,
  PRIMARY KEY (source_id, revision)
);
--> statement-breakpoint
CREATE UNIQUE INDEX editorial_one_published ON editorial_versions (source_id) WHERE state = 'published';
--> statement-breakpoint
CREATE UNIQUE INDEX editorial_one_working ON editorial_versions (source_id) WHERE state IN ('draft','review');

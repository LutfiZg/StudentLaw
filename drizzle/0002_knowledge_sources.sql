CREATE TABLE knowledge_sources (
  source_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  release TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX knowledge_release_sort ON knowledge_sources (release,sort_order);
--> statement-breakpoint
CREATE TABLE knowledge_release (
  slot INTEGER PRIMARY KEY CHECK (slot=1),
  revision TEXT NOT NULL
);

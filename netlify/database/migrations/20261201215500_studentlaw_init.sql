CREATE TABLE IF NOT EXISTS cms_owner (
  slot INTEGER PRIMARY KEY CHECK (slot = 1),
  user_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS editorial_versions (
  source_id TEXT NOT NULL,
  revision INTEGER NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('draft', 'review', 'published', 'archived')),
  data TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by TEXT NOT NULL,
  PRIMARY KEY (source_id, revision)
);

CREATE UNIQUE INDEX IF NOT EXISTS editorial_one_published
  ON editorial_versions (source_id) WHERE state = 'published';

CREATE UNIQUE INDEX IF NOT EXISTS editorial_one_working
  ON editorial_versions (source_id) WHERE state IN ('draft', 'review');

CREATE TABLE IF NOT EXISTS ai_usage (
  actor TEXT NOT NULL,
  bucket BIGINT NOT NULL,
  attempts INTEGER NOT NULL,
  PRIMARY KEY (actor, bucket)
);

CREATE INDEX IF NOT EXISTS ai_usage_bucket ON ai_usage (bucket);

CREATE TABLE IF NOT EXISTS knowledge_sources (
  source_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  release TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS knowledge_release_sort ON knowledge_sources (release, sort_order);

CREATE TABLE IF NOT EXISTS knowledge_release (
  slot INTEGER PRIMARY KEY CHECK (slot = 1),
  revision TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cms_roles (
  email TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('editor', 'reviewer')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by TEXT NOT NULL
);

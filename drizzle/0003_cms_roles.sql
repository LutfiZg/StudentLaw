CREATE TABLE cms_roles (
  email TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('editor','reviewer')),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by TEXT NOT NULL
);

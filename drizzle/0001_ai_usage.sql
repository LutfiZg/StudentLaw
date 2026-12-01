CREATE TABLE ai_usage (
  actor TEXT NOT NULL,
  bucket INTEGER NOT NULL,
  attempts INTEGER NOT NULL,
  PRIMARY KEY(actor,bucket)
);
--> statement-breakpoint
CREATE INDEX ai_usage_bucket ON ai_usage (bucket);

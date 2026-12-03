import {official,mergeCatalogue} from '../public/catalogue.js';

const knowledgeRevision = 'studentlaw-2026-12-03-r8';

export async function readKnowledge(db,published = []) {
  if (!db) return {items:mergeCatalogue(official,published),origin:'bundle'};
  try {
    const state = await db.prepare('SELECT revision FROM knowledge_release WHERE slot=1').first();
    if (state?.revision !== knowledgeRevision) {
      await db.batch([
        ...official.map((record,index) => db.prepare(`INSERT INTO knowledge_sources (source_id, data, sort_order, release)
          VALUES (?,?,?,?) ON CONFLICT(source_id) DO UPDATE SET data=excluded.data, sort_order=excluded.sort_order, release=excluded.release`)
          .bind(record.id,JSON.stringify(record),index,knowledgeRevision)),
        db.prepare(`INSERT INTO knowledge_release (slot,revision) VALUES (1,?)
          ON CONFLICT(slot) DO UPDATE SET revision=excluded.revision`).bind(knowledgeRevision)
      ]);
    }
    const found = await db.prepare('SELECT data FROM knowledge_sources WHERE release=? ORDER BY sort_order').bind(knowledgeRevision).all();
    const curated = found.results.map(row => JSON.parse(row.data));
    if (!curated.length) return {items:mergeCatalogue(official,published),origin:'bundle'};
    return {items:mergeCatalogue(curated,published),origin:'database'};
  } catch {
    return {items:mergeCatalogue(official,published),origin:'bundle'};
  }
}

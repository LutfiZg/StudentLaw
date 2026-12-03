const resultStates = new Set(['answered','conditional','insufficient']);
const cleaned = (value,max) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const compactText = value => typeof value === 'string' && !/(?:https?:\/\/|mailto:)/i.test(value);
const boundedString = (value,max) => compactText(value) ? cleaned(value,max) : '';

function withIds(raw,lookup,limit = 4) {
  if (!Array.isArray(raw) || raw.length > limit || raw.some(id=>typeof id!=='string' || !lookup.has(id))) return null;
  return [...new Set(raw)];
}

// A cell can only quote evidence from its own publication. An unsupported
// cell is null, never a synthesized statement that the publication is silent.
function validateComparison(raw, lookup) {
  if (!raw || !Array.isArray(raw.source_ids) || raw.source_ids.length !== 2 ||
      raw.source_ids.some(id=>typeof id!=='string') || new Set(raw.source_ids).size !== 2 ||
      !Array.isArray(raw.rows) || raw.rows.length < 1 || raw.rows.length > 3) return null;
  const sourceIds = raw.source_ids;
  const rows = [];
  const covered = new Set();
  const labels = new Set();
  for (const row of raw.rows) {
    const aspect = boundedString(row?.aspect,75);
    const key = aspect.toLowerCase();
    if (!aspect || labels.has(key) || !Array.isArray(row?.cells) || row.cells.length !== 2) return null;
    labels.add(key);
    const cells = [];
    for (const [i,cell] of row.cells.entries()) {
      if (cell === null) { cells.push(null); continue; }
      const text = boundedString(cell?.text,240);
      const evidenceIds = withIds(cell?.evidence_ids,lookup,2);
      const id = sourceIds[i];
      if (!text || !evidenceIds?.length || evidenceIds.some(e=>lookup.get(e)?.sourceId!==id)) return null;
      cells.push({text,evidenceIds});
      covered.add(id);
    }
    if (!cells.some(Boolean)) return null;
    rows.push({aspect,cells});
  }
  if (covered.size!==2) return null;
  const suggested = raw.recommendation;
  const recommendationEvidence = withIds(suggested?.evidence_ids,lookup,2);
  const reason = boundedString(suggested?.reason,240);
  const id = suggested?.source_id;
  const recommendation = sourceIds.includes(id) && reason && recommendationEvidence?.length &&
    recommendationEvidence.every(ref=>lookup.get(ref)?.sourceId===id)
    ? {sourceId:id,reason,evidenceIds:recommendationEvidence} : null;
  return {sourceIds,rows,recommendation};
}

export function validateClaim(raw,evidence) {
  const state = raw?.status;
  if (!resultStates.has(state)) return null;
  const lookup = new Map(evidence.map(row=>[row.id,row]));
  const summary = {text:boundedString(raw.summary?.text,590),evidenceIds:withIds(raw.summary?.evidence_ids,lookup)};
  const missing = raw.missing_information;
  if (!summary.text || !summary.evidenceIds || !Array.isArray(missing) || missing.length > 4 ||
      !Array.isArray(raw.claims) || raw.claims.length > 4 || !Array.isArray(raw.requirements) || raw.requirements.length > 4) return null;
  if (state !== 'insufficient' && (!summary.evidenceIds.length || !raw.claims.length)) return null;
  const claims = raw.claims.map((row,index) => ({
    id:'klaim-' + (index+1),statement:boundedString(row?.statement,370),evidenceIds:withIds(row?.evidence_ids,lookup),
    scope:boundedString(row?.scope,130),limitation:boundedString(row?.limitation,240)
  }));
  const requirements = raw.requirements.map((row,index) => ({
    id:'syarat-' + (index+1),text:boundedString(row?.text,290),evidenceIds:withIds(row?.evidence_ids,lookup)
  }));
  if (claims.some(row=>!row.statement || !row.evidenceIds?.length) || requirements.some(row=>!row.text || !row.evidenceIds?.length)) return null;
  const cited = new Set([...summary.evidenceIds,...claims.flatMap(row=>row.evidenceIds),...requirements.flatMap(row=>row.evidenceIds)]);
  const known = [...cited].map(id=>lookup.get(id));
  const comparison = validateComparison(raw.comparison,lookup);
  if (comparison) {
    for (const row of comparison.rows) for (const cell of row.cells) for (const id of cell?.evidenceIds ?? []) cited.add(id);
    for (const id of comparison.recommendation?.evidenceIds ?? []) cited.add(id);
  }
  const provisional = known.some(row=>row.origin==='internet') && !known.some(row=>row.origin!=='internet');
  return {
    status:provisional && state === 'answered' ? 'conditional' : state,summary,claims,requirements,
    missingInformation:missing.map((value,index)=>({id:'belum-' + (index+1),description:boundedString(value,320)})).filter(row=>row.description),
    nextQuestion:boundedString(raw.confirmation_question,420),evidence:[...cited].map(id=>lookup.get(id)),comparison
  };
}

export function webEvidence(discovery) {
  return discovery.items.filter(item=>item.state==='ok' && !item.alreadyCurated).flatMap(item=>item.evidence.map(entry=>({
    ...entry,sourceId:item.id,title:item.title,scope:item.scope,published:item.published,effective:item.effective,
    period:item.period,authority:'internet',origin:'internet',url:item.url
  })));
}

export function composeClaim({analysis,origin,query,context,sourceIds,database,online,evidence,items,recipients,warning = ''}) {
  const byId = new Map([...items,...online.items].map(item=>[item.id,item]));
  const selected = [...new Set([...sourceIds,...evidence.map(row=>row.sourceId)])].map(id=>byId.get(id)).filter(Boolean);
  const compareSources = [...new Set([...sourceIds,...selected.map(item=>item.id)])]
    .filter(id=>byId.has(id) && byId.get(id).state !== 'inaccessible').slice(0,2);
  const citedSources = analysis.evidence;
  const comparedItems = (analysis.comparison?.sourceIds ?? []).map(id=>byId.get(id));
  const publicationKey = item => {
    try { const url = new URL(item.url); return (url.origin + url.pathname.replace(/\/$/,'') + url.search).toLowerCase(); }
    catch { return ''; }
  };
  let comparison = origin==='ai' && comparedItems.length===2 &&
      comparedItems.every(item=>item && (!item.state || item.state==='ok') && !item.historical) &&
      publicationKey(comparedItems[0]) && publicationKey(comparedItems[1]) && publicationKey(comparedItems[0])!==publicationKey(comparedItems[1])
    ? analysis.comparison : null;
  // For a question about a rule, a checked regulation is a sensible starting
  // point ahead of a same-scope FAQ. Don't infer a winner from recency alone.
  if (comparison && !comparison.recommendation && /\b(?:boleh|dilarang|persyaratan|ketentuan|dasar hukum|aturan)\b/i.test(query) &&
      !/\b(?:cara mengajukan|langkah pengajuan|prosedur pengajuan)\b/i.test(query)) {
    const index = comparedItems.findIndex(item=>item.authority==='regulation');
    if (index!==-1) {
      const rule = comparedItems[index], guide = comparedItems[1-index];
      const contextYear = (context.period || query.match(/\b20\d{2}\s*\/\s*20\d{2}\b/)?.[0] || '').match(/20\d{2}/)?.[0];
      const appliesByThen = rule.effective && rule.effective<=new Date().toISOString().slice(0,10) &&
        (!contextYear || rule.effective.slice(0,4)<=contextYear);
      const joint = comparison.rows.find(row=>row.cells[0] && row.cells[1]);
      if (guide.authority!=='regulation' && ['Panduan','Pengumuman'].includes(guide.category) &&
          rule.scope && guide.scope===rule.scope && appliesByThen && joint) {
        comparison = {...comparison,recommendation:{sourceId:rule.id,reason:'Buka ketentuan resmi lebih dahulu. Panduan bisa membantu memeriksa pelaksanaannya.',evidenceIds:joint.cells[index].evidenceIds}};
      }
    }
  }
  const answerEvidenceIds = new Set([...analysis.summary.evidenceIds,...analysis.claims.flatMap(row=>row.evidenceIds),...analysis.requirements.flatMap(row=>row.evidenceIds)]);
  return {
    schemaVersion:'2.2',origin,query,context,status:analysis.status,summary:analysis.summary,
    answer:analysis.summary.text,points:analysis.claims.map(row=>({text:row.statement,citations:row.evidenceIds})),
    uncertainty:analysis.missingInformation[0]?.description || '',nextQuestion:analysis.nextQuestion,
    claims:analysis.claims,requirements:analysis.requirements,missingInformation:analysis.missingInformation,
    evidence:citedSources,sources:selected.map(({id,title,url,scope,period,published,effective,version,sourceType,state,publisher,origin})=>({
      id,title,url,scope,period,published,effective,version,sourceType,state,publisher,origin:origin || database
    })),
    retrieval:{database:{origin:database,sourceCount:new Set(evidence.filter(row=>row.origin!=='internet').map(row=>row.sourceId)).size},internet:online,warning},
    kt1:{available:true,claimIds:analysis.claims.map(row=>row.id),evidenceIds:citedSources.map(row=>row.id).filter(id=>answerEvidenceIds.has(id))},
    kt2:{available:Boolean(comparison) || compareSources.length===2,sourceIds:comparison?.sourceIds ?? compareSources,comparison},
    kt3:{available:analysis.missingInformation.length>0 || Boolean(analysis.nextQuestion),recipientIds:recipients,
      missingInformationIds:analysis.missingInformation.map(row=>row.id),question:analysis.nextQuestion}
  };
}

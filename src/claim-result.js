const resultStates = new Set(['answered','conditional','insufficient']);
const cleaned = (value,max) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const compactText = value => typeof value === 'string' && !/(?:https?:\/\/|mailto:)/i.test(value);
const boundedString = (value,max) => compactText(value) ? cleaned(value,max) : '';

function withIds(raw,lookup,limit = 4) {
  if (!Array.isArray(raw) || raw.length > limit || raw.some(id=>typeof id!=='string' || !lookup.has(id))) return null;
  return [...new Set(raw)];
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
  const provisional = known.some(row=>row.origin==='internet') && !known.some(row=>row.origin!=='internet');
  return {
    status:provisional && state === 'answered' ? 'conditional' : state,summary,claims,requirements,
    missingInformation:missing.map((value,index)=>({id:'belum-' + (index+1),description:boundedString(value,320)})).filter(row=>row.description),
    nextQuestion:boundedString(raw.confirmation_question,420),evidence:known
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
  return {
    schemaVersion:'2.1',origin,query,context,status:analysis.status,summary:analysis.summary,
    answer:analysis.summary.text,points:analysis.claims.map(row=>({text:row.statement,citations:row.evidenceIds})),
    uncertainty:analysis.missingInformation[0]?.description || '',nextQuestion:analysis.nextQuestion,
    claims:analysis.claims,requirements:analysis.requirements,missingInformation:analysis.missingInformation,
    evidence:citedSources,sources:selected.map(({id,title,url,scope,period,published,effective,version,sourceType,state,publisher,origin})=>({
      id,title,url,scope,period,published,effective,version,sourceType,state,publisher,origin:origin || database
    })),
    retrieval:{database:{origin:database,sourceCount:new Set(evidence.filter(row=>row.origin!=='internet').map(row=>row.sourceId)).size},internet:online,warning},
    kt1:{available:true,claimIds:analysis.claims.map(row=>row.id),evidenceIds:citedSources.map(row=>row.id)},
    kt2:{available:compareSources.length===2,sourceIds:compareSources},
    kt3:{available:analysis.missingInformation.length>0 || Boolean(analysis.nextQuestion),recipientIds:recipients,
      missingInformationIds:analysis.missingInformation.map(row=>row.id),question:analysis.nextQuestion}
  };
}

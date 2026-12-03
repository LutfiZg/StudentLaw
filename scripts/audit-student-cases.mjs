import {readFile} from 'node:fs/promises';
import {findSources,official,selectEvidence,sourceEvidence} from '../public/catalogue.js';
import {claimDomain,sourcesForDomain} from '../public/law.js';

const input = new URL('../qa/student-cases.tsv',import.meta.url);
const tests = (await readFile(input,'utf8')).trim().split(/\r?\n/).map((line,index)=>{
  const [topic, expected, query, evidence = ''] = line.split('\t');
  return {id:String(index+1).padStart(3,'0'),topic,expected:expected==='-'?[]:expected.split('|'),query,evidence};
});
if(tests.length!==100 || new Set(tests.map(row=>row.query.toLowerCase())).size!==tests.length) throw Error('Expected exactly 100 unique scenarios');
const sourceMap=new Map(official.map(source=>[source.id,source]));
const missingIds=[...new Set(tests.flatMap(row=>row.expected))].filter(id=>!sourceMap.has(id));
const rows=tests.map(test=>{
  const domain=claimDomain('auto',test.query);
  const pool=sourcesForDomain(official,domain);
  const found=findSources(pool,test.query).slice(0,3).map(source=>source.id);
  const evidence=selectEvidence(pool,test.query);
  const topEvidence=evidence[0]?.id??'';
  const topEvidenceSource=evidence[0]?.sourceId??'';
  const indexed=test.expected.some(id=>sourceEvidence(sourceMap.get(id)??{}).length>0);
  const top1=test.expected.length ? test.expected.includes(found[0]) : !found.length && !evidence.length;
  const top3=test.expected.length ? found.some(id=>test.expected.includes(id)) : top1;
  const proofOk=!indexed || (test.evidence?topEvidence===test.evidence:test.expected.includes(topEvidenceSource));
  const pass=top1 && proofOk;
  return {...test,domain,found,topEvidence,topEvidenceSource,indexed,top1,top3,proofOk,pass};
});
const sum=(pred,subset=rows)=>subset.filter(pred).length;
const groups=Object.fromEntries([...new Set(rows.map(r=>r.topic))].map(topic=>{
  const list=rows.filter(r=>r.topic===topic);
  return [topic,{count:list.length,pass:sum(r=>r.pass,list),top1:sum(r=>r.top1,list)}];
}));
console.log(JSON.stringify({summary:{total:rows.length,pass:sum(r=>r.pass),top1:sum(r=>r.top1),top3:sum(r=>r.top3),evidenceEligible:sum(r=>r.indexed),evidencePass:sum(r=>r.indexed&&r.proofOk),negative:sum(r=>!r.expected.length),negativePass:sum(r=>!r.expected.length&&r.pass),groups,missingIds},rows},null,2));

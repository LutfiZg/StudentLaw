import {createServer} from 'node:http';
import {resolve,sep} from 'node:path';
import {mkdir,readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {createHandler} from '../src/worker.js';
import {assetTypes} from './mime.mjs';
import {sqliteBinding} from './sqlite.mjs';

const folder = resolve('.local');
await mkdir(folder,{recursive:true});
const fileEnv = {};
try {
  const rawEnv = await readFile(resolve('.env'),'utf8');
  for (const line of rawEnv.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0,eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1,-1);
    if (process.env[key] === undefined) fileEnv[key] = val;
  }
} catch {}
const rawDb = new DatabaseSync(resolve(folder,'studentlaw.sqlite'));
if (!rawDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='cms_owner'").get()) {
  rawDb.exec(await readFile('drizzle/0000_studentlaw.sql','utf8'));
}
if (!rawDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='ai_usage'").get()) {
  rawDb.exec(await readFile('drizzle/0001_ai_usage.sql','utf8'));
}
if (!rawDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='knowledge_sources'").get()) {
  rawDb.exec(await readFile('drizzle/0002_knowledge_sources.sql','utf8'));
}
if (!rawDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='cms_roles'").get()) {
  rawDb.exec(await readFile('drizzle/0003_cms_roles.sql','utf8'));
}
const root = resolve('public');
const handler = createHandler(async path => {
  const name = resolve(root, '.' + path);
  if (!name.startsWith(root + sep) || !assetTypes[name.split('.').at(-1)]) return null;
  try { return {type:assetTypes[name.split('.').at(-1)],body:await readFile(name)}; } catch { return null; }
});
const env = {...fileEnv,...process.env,DB:sqliteBinding(rawDb),CMS_OWNER_EMAIL:process.env.CMS_OWNER_EMAIL || fileEnv.CMS_OWNER_EMAIL || 'owner@example.test'};
const portIndex = process.argv.indexOf('--port');
const port = Number((portIndex >= 0 ? process.argv[portIndex + 1] : undefined) ?? process.env.PORT ?? 3000);

createServer(async (req,res) => {
  try {
    const origin = 'http://' + req.headers.host;
    const headers = new Headers(Object.entries(req.headers).filter(([,value]) => typeof value === 'string'));
    const body = ['GET','HEAD'].includes(req.method) ? undefined : req;
    const request = new Request(new URL(req.url,origin),{method:req.method,headers,body,duplex:body ? 'half' : undefined});
    const response = await handler.fetch(request,env);
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(500,{'Content-Type':'text/plain'});
    res.end('StudentLaw tidak dapat melayani permintaan ini.');
  }
}).listen(port,'0.0.0.0',() => console.log('StudentLaw tersedia pada port ' + port));

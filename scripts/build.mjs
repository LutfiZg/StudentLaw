import {mkdir,readdir,readFile,rm,writeFile} from 'node:fs/promises';
import {join,sep} from 'node:path';
import {assetTypes} from './mime.mjs';

const googleAuth = await readFile('src/google-auth.js','utf8');
const source = await readFile('src/worker.js','utf8');
const knowledge = await readFile('src/knowledge.js','utf8');
const internet = await readFile('src/internet.js','utf8');
const claimResult = await readFile('src/claim-result.js','utf8');
const sources = await readFile('public/sources.js','utf8');
const law = await readFile('public/law.js','utf8');
const catalogue = await readFile('public/catalogue.js','utf8');
const removeModuleSyntax = code => code.replace(/^import .+;\r?\n/gm, '').replace(/^export /gm,'');
const manifest = await readFile('.openai/hosting.json','utf8');
const resources = {};
for (const path of await readdir('public',{recursive:true})) {
  const type = assetTypes[path.split('.').at(-1)];
  if (!type) continue;
  resources['/' + path.split(sep).join('/')] = {type, data:(await readFile(join('public',path))).toString('base64')};
}
const bundled = [
  removeModuleSyntax(sources),
  removeModuleSyntax(law),
  removeModuleSyntax(catalogue),
  removeModuleSyntax(knowledge),
  removeModuleSyntax(internet),
  removeModuleSyntax(claimResult),
  removeModuleSyntax(googleAuth),
  removeModuleSyntax(source),
  'const files = ' + JSON.stringify(resources) + ';',
  'export default createHandler(path => { const file = files[path]; return file ? {type:file.type,body:Uint8Array.from(atob(file.data), c => c.charCodeAt(0))} : null; });'
].join('\n');
await rm('dist',{force:true,recursive:true});
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
await Promise.all([
  writeFile('dist/server/index.js',bundled),
  writeFile('dist/.openai/hosting.json',manifest)
]);

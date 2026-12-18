import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync,lstatSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,join,dirname,relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const repo = fileURLToPath(new URL('../',import.meta.url));
const read = p => readFileSync(p,'utf8');
const json = p => JSON.parse(read(p));
const marketplace = json(join(repo,'.agents/plugins/marketplace.json'));
const [entry] = marketplace.plugins;
const plugin = resolve(repo,entry.source.path);
const manifest = json(join(plugin,'.codex-plugin/plugin.json'));
assert.equal(entry.name,manifest.name);
assert.equal(entry.name,'pstack-codex');
assert.match(manifest.version,/^\d+\.\d+\.\d+$/);
const extension = manifest;
for (const path of [extension.onboardingSkill,extension.hooks,extension.interface.logo]) assert.ok(existsSync(join(plugin,path)),path);
const lock = json(join(repo,'UPSTREAM_SYNC.json'));
assert.match(lock.commit,/^[a-f0-9]{40}$/);
for(const [file,sha] of Object.entries(lock.files)){
  const path = join(plugin,file);
  assert.ok(lstatSync(path).isFile(),file);
  assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),sha,'Change scripts/adapt.mjs and resync instead of editing '+file);
}
for(const path of lock.replaced) assert.ok(existsSync(join(plugin,path)),path);
const skills = readdirSync(join(plugin,'skills')).filter(s=>existsSync(join(plugin,'skills',s,'SKILL.md')));
for (const name of [...lock.native,...lock.team,'poteto-mode','thermos','thermo-nuclear-review','thermo-nuclear-code-quality-review']) assert.ok(skills.includes(name),name);
for(const name of skills){
  const file = join(plugin,'skills',name,'SKILL.md');
  const header = read(file).match(/^---\nname: ([a-z0-9-]{1,64})\ndescription: (.+)\n---\n/);
  assert.equal(header?.[1],name,file);
  assert.ok(header[2].length<=1024,file);
}
const errors = [];
function check(file,local) {
  const text = read(file).replace(/^```[^]*?^```\s*$/gm,'');
  if(local) {
    const forbidden = /agent-transcripts\/|\.cursor\/rules|subagent_type|run_in_background|generalPurpose|cloud_base_branch|AskQuestion|claude-opus-|gemini-4-|\/loop\b|\.mdc\b|invoke_subagent|\.cursor\/settings|disable-model-invocation: true/;
    if(forbidden.test(text)) errors.push(file+' contains '+text.match(forbidden)[0]);
    for (const [,name] of text.matchAll(/\$pstack-codex:([a-z0-9-]+)/g)) if (!skills.includes(name)) errors.push(file+' names missing skill '+name);
  }
  for(const [,link] of text.matchAll(/\]\(([^()\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:/.test(link)) continue;
    const target = resolve(dirname(file),decodeURIComponent(link));
    if (relative(local?plugin:repo,target).startsWith('..') || !existsSync(target)) errors.push(relative(repo,file)+' -> '+link);
  }
}
function visit(folder,local) {
  for(const item of readdirSync(folder,{withFileTypes:true})) {
    const file=join(folder,item.name);
    assert.ok(!item.isSymbolicLink(),file);
    if(item.name==='node_modules') continue;
    if(item.isDirectory()) visit(file,local);
    else if(item.name.endsWith('.md') && !file.includes('/scripts/test/')) check(file,local);
  }
}
visit(plugin,true);
visit(join(repo,'docs'),false);
check(join(repo,'README.md'),false);
const playbooks=readdirSync(join(plugin,'skills/poteto-mode/playbooks')).filter(s=>s.endsWith('.md'));
const principles=skills.filter(n=>n.startsWith('principle-'));
assert.ok(playbooks.length>=22 && principles.length>=24);
assert.deepEqual(errors,[]);
console.log(skills.length,'skills,',playbooks.length,'playbooks,',principles.length,'principles and',Object.keys(lock.files).length,'upstream file hashes verified.');

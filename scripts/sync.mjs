import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, lstatSync, mkdirSync, unlinkSync, chmodSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { adapt, benny } from './adapt.mjs';

const repo = 'https://github.com/cursor/plugins.git';
const root = fileURLToPath(new URL('../plugins/pstack-codex/',import.meta.url));
const lock = join(root, '../../UPSTREAM_SYNC.json');
const prior = existsSync(lock) ? JSON.parse(readFileSync(lock)) : {files:{}};
const team = ['control-ui','control-cli','deslop','fix-ci','fix-merge-conflicts','get-pr-comments','make-pr-easy-to-review','what-did-i-get-done'];
const native = ['setup-pstack','make-bot-ui','origin-forge','remote-agent-dispatch','automate-goal'];
const replaced = ['skills/poteto-mode/scripts/worktree-audit.sh','skills/poteto-mode/playbooks/worktree-cleanup.md','automations/benny/README.md','automations/benny/FOR_AGENTS.md'];
const inputs = ['pstack','cursor-team-kit','thermos'];
const options = process.argv.slice(2);
const check = options.includes('--check');
const latest = options.includes('--latest');
const paths = options.filter(s=>!['--latest','--check'].includes(s));
if (paths.length>1 || paths[0]?.startsWith('-') || (latest && paths.length)) throw Error('Usage: npm run sync -- [CHECKOUT | --latest] [--check]');
const temp = paths.length ? null : mkdtempSync(join(tmpdir(),'pstack-source-'));
const source = temp || resolve(paths[0]);
const git = (...args) => execFileSync('git',args,{cwd:source,encoding:'utf8',maxBuffer:16e6}).trim();
const digest = data => createHash('sha256').update(data).digest('hex');
function file(path) {
  const full = resolve(root,path);
  if (!full.startsWith(root) || full === root) throw Error('Invalid output path '+path);
  for (let entry=full; entry!==resolve(root); entry=dirname(entry)) {
    if (existsSync(entry) && lstatSync(entry).isSymbolicLink()) throw Error('Unsafe symlink '+entry);
  }
  return full;
}
function agent(source) {
  const [,front,body] = source.split(/^---\s*$/m);
  const name = front.match(/name: (.+)/)[1];
  const description = name==='poteto-agent' ? 'Scoped implementation worker for poteto-mode.' : front.match(/description: (.+)/)[1].split(' Invoked via')[0];
  let brief = body.split('## Parent orchestration')[0].trim().replaceAll('Task subagent','Codex subagent').replaceAll('in the Thermos plugin','in this plugin').replaceAll('`/why`','`$why`');
  if (name==='poteto-agent') brief = brief.split('With no path')[0].trim().replace('every Task spawn','delegation').replace('/poteto-mode','$pstack-codex:poteto-mode')+' If the brief omits the path, request it from the coordinator. Read worker.md alongside the skill, then each principle you apply. Only edit your assigned scope. Return evidence and limitations.';
  return 'name = '+JSON.stringify(name)+'\ndescription = '+JSON.stringify(description)+'\ndeveloper_instructions = '+JSON.stringify(brief)+'\n';
}
function sync() {
  if (temp) {
    git('init','-q');
    git('remote','add','origin',repo);
    git('sparse-checkout','set',...inputs);
    git('fetch','--depth=1','--filter=blob:none','origin',latest ? 'main' : prior.commit);
    git('checkout','-q','--detach','FETCH_HEAD');
  }
  if (git('status','--porcelain','--',...inputs)) throw Error('Use a clean Cursor checkout');
  const commit = git('rev-parse','HEAD');
  const sources = git('ls-files','-z','--',...inputs).split('\0').filter(Boolean).sort();
  const names = new Set([...native,...team,...sources.filter(p=>/^(pstack|thermos)\/skills\/[^/]+\/SKILL.md$/.test(p)).map(p=>p.split('/')[2])]);
  const outputs = new Map();
  function add(path,data,executable=false) {
    if (outputs.has(path)) throw Error('Duplicate '+path);
    outputs.set(path,{data,executable});
  }
  const versions = {};
  for (const input of inputs) {
    versions[input] = JSON.parse(readFileSync(join(source,input,'.cursor-plugin/plugin.json'))).version;
    add(input==='pstack'?'LICENSE':'LICENSE-'+input,readFileSync(join(source,input,'LICENSE')));
  }
  for (const item of sources) {
    const [provider,kind,skill] = item.split('/');
    const path = item.slice(provider.length+1);
    if (provider==='cursor-team-kit' && (kind!=='skills'||!team.includes(skill))) continue;
    if (!['skills','agents'].includes(kind) && !(provider==='pstack' && ['assets','automations'].includes(kind))) continue;
    if ((kind==='skills' && native.includes(skill)) || replaced.includes(path)) continue;
    const input = join(source,item);
    const stat = lstatSync(input);
    if (!stat.isFile()) throw Error('Expected regular file '+item);
    const data = readFileSync(input);
    if (kind==='agents') {
      if (!path.endsWith('.md')) throw Error('Check agent format: '+item);
      add(path.replace(/\.md$/,'.toml'),agent(data.toString()));
    } else if (kind==='automations') add(path,benny(path,data.toString()));
    else if (path.endsWith('.md') && !path.includes('/scripts/')) {
      add(path,adapt(path,data.toString(),names));
      if (path.endsWith('/SKILL.md') && data.includes('disable-model-invocation: true')) {
        add('skills/'+skill+'/agents/openai.yaml','policy:\n  allow_implicit_invocation: false\n');
      }
    } else add(path,data,Boolean(stat.mode & 0o111));
  }
  for (const name of names) {
    if (!native.includes(name) && !outputs.has('skills/'+name+'/SKILL.md')) throw Error('Missing upstream skill '+name);
  }
  const files = {};
  const changes = [];
  for (const path of [...new Set([...outputs.keys(),...Object.keys(prior.files)])].sort()) {
    const full = file(path);
    const next = outputs.get(path);
    const exists = existsSync(full);
    const current = exists ? digest(readFileSync(full)) : undefined;
    if (next) files[path] = digest(next.data);
    if (current===files[path] && (!exists || Boolean(lstatSync(full).mode & 0o111)===next.executable)) continue;
    if (current!==prior.files[path] && current!==files[path]) throw Error('Local edit or collision at '+path+'. Move this change into the adapter before syncing.');
    changes.push({full,next});
  }
  const manifest = JSON.stringify({repo,commit,versions,native,replaced,team,files},null,2)+'\n';
  const drift = !existsSync(lock) || readFileSync(lock,'utf8')!==manifest;
  console.log(commit,versions,changes.length+' file changes, metadata '+(drift?'changed':'unchanged'));
  if (check) {
    if (changes.length || drift) process.exitCode=1;
    return;
  }
  for (const {full,next} of changes) {
    if (!next) { unlinkSync(full); continue; }
    mkdirSync(dirname(full),{recursive:true});
    writeFileSync(full,next.data);
    chmodSync(full,next.executable?0o755:0o644);
  }
  if (drift) writeFileSync(lock,manifest);
}
try { sync(); } finally { if (temp) rmSync(temp,{recursive:true,force:true}); }

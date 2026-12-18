import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {mkdtempSync,rmSync,mkdirSync,writeFileSync,readFileSync,readdirSync,existsSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {adapt} from '../scripts/adapt.mjs';

const plugin=fileURLToPath(new URL('../plugins/pstack-codex/',import.meta.url));
const tool=join(plugin,'bin/pstack.mjs');
function fixture(t) {
  const home=mkdtempSync(join(tmpdir(),'pstack-test-'));
  t.after(()=>rmSync(home,{force:true,recursive:true}));
  const cwd=join(home,'project with spaces');
  mkdirSync(cwd);
  const env={PATH:process.env.PATH,HOME:home,CODEX_HOME:home,GIT_CONFIG_NOSYSTEM:'1'};
  const run=(cmd,...args)=>execFileSync(cmd,args,{cwd,env,encoding:'utf8'}).trim();
  const git=(...a)=>run('git',...a);
  const call=(...a)=>JSON.parse(run(process.execPath,tool,...a));
  const fail=(...a)=>{
    const result=spawnSync(process.execPath,[tool,...a],{cwd,env,encoding:'utf8'});
    assert.equal(result.status,1);
    return result.stderr;
  };
  git('init','-q','-b','main');
  git('config','user.name','Test');
  git('config','user.email','tester@example.org');
  git('commit','-q','--allow-empty','-m','base');
  return {cwd,home,env,run,call,git,fail};
}

test('routes on exact URL hosts and never prints credentials', t=>{
  const {git,call}=fixture(t);
  git('remote','add','origin','https://person:secret@github.com/org/repo.git');
  git('remote','add','mirror','git@origin.cursor.com:org/repo.git');
  git('remote','add','other','https://github.com.invalid/org/repo');
  assert.deepEqual(call('forge'),{remote:'origin',forge:'github',repo:'org/repo'});
  assert.equal(call('forge','mirror').forge,'origin');
  assert.equal(call('forge','other').forge,'unknown');
  assert.equal(call('forge','absent').forge,'unknown');
  assert.ok(!JSON.stringify(call('doctor')).includes('secret'));
});
test('model setup inherits, layers personal and project overrides and preserves project data',t=>{
  const {home,cwd,call,fail}=fixture(t);
  const write=(file,roles)=>writeFileSync(file,JSON.stringify({version:1,roles}));
  write(join(home,'pstack.json'),{swarm:'test-model@low',verification:'verify@high'});
  const file=join(cwd,'.pstack/codex.json');
  assert.deepEqual(call('init').roles.arena,['inherit','inherit']);
  write(file,{swarm:'own',interrogate:['a','b']});
  const cfg=call('init');
  assert.equal(cfg.roles.verification,'verify@high');
  assert.equal(cfg.roles.swarm,'own');
  assert.deepEqual(call('doctor').roles.interrogate,['a','b']);
  write(file,{arena:['single']});
  assert.match(fail('models'),/Invalid model/);
  write(file,{unknown:'none'});
  assert.match(fail('doctor'),/Invalid model/);
});
test('named agents install twice, reject collisions before any write and remove only owned files',t=>{
  const {cwd,call,fail}=fixture(t);
  const dir=join(cwd,'.codex/agents');
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,'my-role.toml'),'private');
  const clash=join(dir,'pstack-verifier.toml');
  writeFileSync(clash,'mine');
  assert.match(fail('agents','install'),/Preserving/);
  assert.equal(readdirSync(dir).length,2);
  rmSync(clash);
  assert.equal(call('agents','install').changed.length,6);
  assert.equal(call('agents','install').changed.length,0);
  assert.equal(call('agents','remove').changed.length,6);
  assert.deepEqual(readdirSync(dir),['my-role.toml']);
});
test('project writers reject symlinked config directories',t=>{
  const {cwd,home,fail}=fixture(t);
  symlinkSync(home,join(cwd,'.codex'));
  symlinkSync(home,join(cwd,'.pstack'));
  assert.match(fail('agents','install'),/real directory/);
  assert.match(fail('init'),/real directory/);
  assert.ok(!existsSync(join(home,'codex.json')));
});
test('session hook emits fixed hints only for opted-in workspaces',t=>{
  const {cwd,env,call}=fixture(t);
  const hook=(fields={},extra={})=>execFileSync(process.execPath,[tool,'session'],{cwd,env:{...env,...extra},encoding:'utf8',input:JSON.stringify({cwd,...fields})}).trim();
  assert.equal(hook(),'');
  call('init');
  writeFileSync(join(cwd,'.pstack/resume.md'),'Never print this private text');
  const {additionalContext}=JSON.parse(hook()).hookSpecificOutput;
  assert.match(additionalContext,/resume.md/);
  assert.doesNotMatch(additionalContext,/private/);
  assert.equal(hook({agent_id:'child'}),'');
  assert.equal(hook({source:'fork'}),'');
  assert.equal(hook({},{PSTACK_SESSION_HOOK:'off'}),'');
});
test('cloud plan needs a clean published-branch candidate and an exact GitHub target',t=>{
  const {cwd,home,git,call,fail}=fixture(t);
  const file=join(home,'brief.txt');
  writeFileSync(file,'Prove an example');
  git('remote','add','origin','https://origin.cursor.com/foo/bar.git');
  git('remote','add','github','ssh://git@github.com/foo/bar.git');
  assert.match(fail('cloud','plan','test','origin',file),/GitHub/);
  const plan=call('cloud','plan','test','github',file);
  assert.equal(plan.head,git('rev-parse','HEAD'));
  assert.equal(plan.branch,'main');
  assert.ok(plan.prompt.includes(plan.head));
  writeFileSync(join(cwd,'untracked'),'work');
  assert.match(fail('cloud','submit','test','github',file),/Dirty/);
  assert.match(fail('cloud','apply','task_1'),/clean/);
  assert.match(fail('cloud','diff','--option'),/task ID/);
});
test('cloud submission fails closed on stale SHA and sends exactly one argument vector',t=>{
  const {home,env,git,run,fail}=fixture(t);
  const file=join(home,'brief.txt');
  const brief='Inspect $(echo unsafe) and "quoted" text';
  writeFileSync(file,brief);
  git('remote','add','github','git@github.com:example/app.git');
  const realGit=run('sh','-c','command -v git');
  const head=git('rev-parse','HEAD');
  const shim=(name,code)=>writeFileSync(join(home,name),'#!/bin/sh\n'+code+'\n',{mode:0o755});
  shim('git','if [ "$1" = ls-remote ]; then echo "$TIP refs/heads/main"; else exec "'+realGit+'" "$@"; fi');
  shim('codex','printf "%s\\0" "$@"');
  env.PATH=home+':'+env.PATH;
  env.TIP='old';
  assert.match(fail('cloud','submit','env','github',file),/does not match/);
  env.TIP=head;
  const result=run(process.execPath,tool,'cloud','submit','env','github',file).split('\0');
  assert.deepEqual(result.slice(0,6),['cloud','exec','--env','env','--branch','main']);
  assert.ok(result[6].endsWith(brief));
  assert.equal(result.length,8);
  for(const op of ['status','diff','apply']) assert.deepEqual(run(process.execPath,tool,'cloud',op,'task_1').split('\0'),['cloud',op,'task_1','']);
});
test('worktree audit preserves spaces and never removes untracked work',t=>{
  const {cwd,home,run,git}=fixture(t);
  const path=join(home,'second tree');
  git('worktree','add','-q','--detach',path,'HEAD');
  writeFileSync(join(path,'scratch'),'preserve');
  const rows=run('bash',join(plugin,'skills/poteto-mode/scripts/worktree-audit.sh'),'-b','main',cwd).split('\n');
  assert.equal(rows.length,3);
  assert.ok(rows.some(r=>r.includes('\tyes\tyes\t')));
  assert.equal(readFileSync(join(path,'scratch'),'utf8'),'preserve');
});
test('upstream decision log keeps untrusted cells in a single safe TSV row',t=>{
  const {cwd,run}=fixture(t);
  const file=join(cwd,'decisions.tsv');
  run('bash',join(plugin,'skills/show-me-your-work/scripts/log.sh'),file,'review','=1+1','a\tb','line\nbreak','pass');
  const rows=readFileSync(file,'utf8').trim().split('\n');
  assert.equal(rows.length,2);
  assert.deepEqual(rows[1].split('\t').slice(1),['review',"'=1+1",'a b','line break','pass']);
});
test('adapter distinguishes commands from paths and detects moved sections',()=>{
  assert.equal(adapt('skills/a/notes.md','Use /why and /tmp/why.',new Set(['why'])).trimEnd(),'Use $pstack-codex:why and /tmp/why.');
  assert.throws(()=>adapt('skills/poteto-mode/SKILL.md','Changed format',new Set()),/Upstream section moved/);
});

// Exercise the installed package through Codex. Never touch a real user's config.
import {execFileSync, spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {mkdtempSync, readFileSync, readdirSync, rmSync, existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../',import.meta.url));
const temp = mkdtempSync(join(tmpdir(),'pstack-smoke-'));
const project = join(temp,'test project');
mkdirSync(project);
const env = {HOME:temp,CODEX_HOME:temp,PATH:process.env.PATH,TMPDIR:temp};
const opts = {env, cwd:project, timeout:45000,encoding:'utf8'};
const cli = (...args)=>execFileSync('codex',args,opts);
const id = 'pstack-codex@arboris-pstack';
async function inventory() {
  const server = spawn('codex',['app-server'],{cwd:project,env,stdio:['pipe','pipe','ignore']});
  const pending = new Map();
  const lines = createInterface({input:server.stdout});
  lines.on('line',line=>{
    const msg = JSON.parse(line);
    if (pending.has(msg.id)) pending.get(msg.id)(msg);
  });
  function request(id,method,params) {
    return new Promise((resolve,reject)=>{
      const timer = setTimeout(()=>reject(Error('Timed out: '+method)),20000);
      pending.set(id, msg=>{
        clearTimeout(timer);
        pending.delete(id);
        if (msg.error) reject(Error(msg.error.message)); else resolve(msg.result);
      });
      server.stdin.write(JSON.stringify({id,method,params})+'\n');
    });
  }
  try {
    await request(0,'initialize',{clientInfo:{name:'pstack_validation',title:'pstack test',version:'1.0'}});
    server.stdin.write('{"method":"initialized"}\n');
    const {data:[entry]} = await request(1,'skills/list',{cwds:[project],forceReload:true});
    assert.deepEqual(entry.errors,[]);
    const skills = entry.skills.filter(s=>s.pluginId===id && s.enabled).map(s=>s.name).sort();
    const expected = readdirSync(join(root,'plugins/pstack-codex/skills')).filter(name=>existsSync(join(root,'plugins/pstack-codex/skills',name,'SKILL.md'))).map(name=>'pstack-codex:'+name).sort();
    assert.deepEqual(skills,expected);
    const {thread} = await request(2,'thread/start',{cwd:project,ephemeral:true,sandbox:'read-only',approvalPolicy:'never'});
    const {data:[hooks]} = await request(3,'hooks/list',{threadId:thread.id});
    assert.deepEqual(hooks.errors,[]);
    const found = hooks.hooks.filter(h=>h.pluginId===id && h.eventName==='sessionStart');
    assert.equal(found.length,1);
    console.log(skills.length,'enabled skills. Session hook discovered:',found[0].trustStatus);
  } finally {
    server.stdin.end();
    lines.close();
    server.kill();
  }
}
try {
  console.log(cli('--version').trim());
  const source = process.argv[2] || root;
  cli('plugin','marketplace','add',source,'--json');
  const plugin = JSON.parse(cli('plugin','add',id,'--json'));
  assert.equal(plugin.pluginId,id);
  const installed = plugin.installedPath;
  const pkg = JSON.parse(readFileSync(join(installed,'.codex-plugin/plugin.json')));
  assert.equal(pkg.version,plugin.version);
  execFileSync('git',['init','-q','-b','main'],opts);
  const bin = join(installed,'bin/pstack.mjs');
  const doctor = JSON.parse(execFileSync(process.execPath,[bin,'doctor'],opts));
  assert.equal(doctor.version,pkg.version);
  execFileSync(process.execPath,[bin,'init'],opts);
  const hook = JSON.parse(readFileSync(join(installed,'hooks/hooks.json'))).hooks.SessionStart[0].hooks[0];
  const result = JSON.parse(execFileSync('/bin/sh',['-c',hook.command],{...opts,env:{...env,PLUGIN_ROOT:installed},input:JSON.stringify({source:'startup',cwd:project})}));
  assert.equal(result.hookSpecificOutput.hookEventName,'SessionStart');
  await inventory();
  cli('plugin','remove',id);
  cli('plugin','marketplace','remove','arboris-pstack');
  console.log('Installed, exercised and removed',id,plugin.version);
} finally {
  rmSync(temp,{force:true,recursive:true});
}

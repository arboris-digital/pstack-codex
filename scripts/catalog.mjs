import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const repo = fileURLToPath(new URL('../',import.meta.url));
const dir = join(repo,'plugins/pstack-codex/skills');
const names = readdirSync(dir).filter(n=>existsSync(join(dir,n,'SKILL.md'))).sort();
const lines = ['# Skill catalog','','Use the full name in Codex, for example `$pstack-codex:poteto-mode`. The links open each installed workflow. The [field guide](../plugins/pstack-codex/guide.md) lists the 22 playbooks that run inside poteto mode.'];
for(const [name,group] of [['Workflows',names.filter(s=>!s.startsWith('principle-'))],['Engineering principles',names.filter(s=>s.startsWith('principle-'))]]){
  lines.push('','## '+name+' ('+group.length+')','','| Skill | Purpose |','| --- | --- |');
  for(const skill of group) {
    const source = readFileSync(join(dir,skill,'SKILL.md'),'utf8');
    const raw = source.match(/^description: (.+)$/m)[1];
    const description = raw.startsWith('"') ? JSON.parse(raw) : raw;
    const lead = description.split(/(?<=\.) (?:Use |Type |Apply |Trigger )/)[0].replaceAll('|','\\|');
    lines.push('| [`'+skill+'`](../plugins/pstack-codex/skills/'+skill+'/SKILL.md) | '+lead+' |');
  }
}
const target = join(repo,'docs/skills.md');
const content = lines.join('\n')+'\n';
if(process.argv.includes('--check')) assert.ok(readFileSync(target,'utf8')===content,'Run npm run catalog');
else writeFileSync(target,content);

// Maakt vaste audio voor alle Spaanse woorden, zinnen en dialogen met neurale stemmen uit Spanje.
// Gebruik: node tools/audio.mjs   (maakt alleen wat nog ontbreekt)
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { UNITS, ITEMS } from '../js/content.js';
import { audioKey } from '../js/hash.js';

const root = new URL('..', import.meta.url).pathname, dir = root + 'audio/';
mkdirSync(dir, { recursive: true });
const ELVIRA = 'es-ES-ElviraNeural', ALVARO = 'es-ES-AlvaroNeural';
const MEN = new Set(['Luis', 'Tom', 'Carlos']);
const clean = t => t.replace(/[«»]/g, '').replace(/\.\.\./g, ', ');

const want = new Map();   // key -> { key, text, voice }
const add = (text, voice, rate) => { const key = audioKey(text); if (!want.has(key)) want.set(key, { key, text: clean(text), voice, ...(rate ? { rate } : {}) }); };
for (const u of UNITS) for (const [who, es] of u.dialog?.lines || []) add(es, MEN.has(who) ? ALVARO : ELVIRA);
// Verhalen: afwisselend een mannen- en vrouwenstem per unit, op gewoon spreektempo.
for (const u of UNITS) for (const [es] of u.story?.lines || []) add(es, u.id % 2 ? ALVARO : ELVIRA, '+0%');
for (const i of Object.values(ITEMS)) add(i.type === 'c' ? i.full : i.es, ELVIRA);

for (const f of readdirSync(dir)) if (!f.endsWith('.mp3') && f !== 'index.json') rmSync(dir + f);   // oude stem opruimen
const todo = [...want.values()].filter(i => !existsSync(`${dir}${i.key}.mp3`));
let fails = [];
if (todo.length) {
  writeFileSync(dir + 'todo.json', JSON.stringify(todo));
  fails = JSON.parse(execFileSync(root + 'tools/.venv/bin/python', [root + 'tools/audio_edge.py'], { maxBuffer: 1e8 }).toString().trim().split('\n').pop());
  rmSync(dir + 'todo.json', { force: true });
}
const keys = [...want.keys()].filter(k => existsSync(`${dir}${k}.mp3`));
writeFileSync(dir + 'index.json', JSON.stringify({ voice: 'Elvira en Álvaro (Spanje)', ext: 'mp3', keys }));
console.log(`${todo.length - fails.length} nieuw gemaakt, ${fails.length} mislukt, ${keys.length} van ${want.size} aanwezig`);

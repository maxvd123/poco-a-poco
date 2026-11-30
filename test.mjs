import assert from 'node:assert/strict';
import { review, newCard, recall, interval, dayStart, DAY } from './js/fsrs.js';
import { gradeEs, gradeNl } from './js/grade.js';

// FSRS: controles uit het rapport
for (const S of [0.5, 3, 40]) assert.ok(Math.abs(recall(S, S) - 0.9) < 1e-9);
const now = new Date('2026-12-01T12:00:00').getTime();
let c = review(newCard(), 3, now);
assert.equal(c.S, 2.3065); assert.ok(Math.abs(c.D - 2.12) < 0.01, 'D ' + c.D);
assert.equal(c.due, dayStart(now) + 2 * DAY);
c = review(newCard(), 1, now); assert.equal(c.S, 0.212); assert.equal(c.D, 6.4133);
c = { ...newCard(), S: 30, D: 5, reps: 3, last: now - 30 * DAY };
review(c, 1, now); assert.ok(c.S <= 28.7 && c.S > 0, 'lapse S ' + c.S);
// intervallen groeien bij goed antwoorden
c = newCard(); let t = now, ivs = [];
for (let i = 0; i < 6; i++) { review(c, 3, t); ivs.push(interval(c.S)); t = c.due + 3600000; }
console.log('intervallen bij steeds goed:', ivs.join(', '));
assert.ok(ivs.every((v, i) => i === 0 || v > ivs[i - 1]));
// nacht hoort bij vorige dag
assert.equal(dayStart(new Date('2026-12-02T02:00:00').getTime()), dayStart(now));

// Nakijken
const lexicon = new Set(['hablo', 'habló', 'el', 'él', 'si', 'sí', 'casa', 'café']);
const g = (a, e, o = {}) => gradeEs(a, Array.isArray(e) ? e : [e], { lexicon, ...o });
assert.deepEqual(g('me llamo ana', 'Me llamo Ana.'), { ok: true, kind: 'exact' });
assert.equal(g('yo soy de holanda', 'Soy de Holanda.').kind, 'pronoun');
assert.equal(g('el cafe', 'el café').kind, 'accent');
assert.equal(g('Buenos dias', 'Buenos días.').kind, 'accent');
assert.deepEqual(g('si', 'sí'), { ok: false, code: 'ACCENT' });
assert.equal(g('la problema', 'el problema').code, 'GEN-ART');
assert.equal(g('soy cansado', 'estoy cansado').code, 'SER-ESTAR');
assert.equal(g('ella trabajas aquí', 'ella trabaja aquí').code, 'AGR-VERB');
assert.equal(g('las casas son bonito', 'las casas son bonitas').code, 'AGR-ADJ');
assert.equal(g('la roja casa', 'la casa roja').code, 'WORD-ORDER');
assert.equal(g('soy veinte años', 'tengo veinte años').code, 'TENER-STATE');
assert.equal(g('veo maría', 'veo a maría').code, 'PERS-A');
assert.equal(g('hay el banco', 'está el banco').code, 'HAY-ESTAR');
assert.equal(g('levanto a las siete', 'me levanto a las siete').code, 'REFL');
assert.equal(g('la biblioteka', 'la biblioteca').kind, 'typo');
assert.equal(g('trabajo', 'trabaja').ok, false);          // andere persoon is geen tikfout
assert.equal(g('gato', 'gata').ok, false);
assert.equal(g('es', 'está', { wrong: { es: 'SER-ESTAR' } }).code, 'SER-ESTAR');
assert.equal(g('completamente anders', 'la casa').code, 'OVERIG');
assert.equal(gradeNl('koffie', ['de koffie']).ok, true);
assert.equal(gradeNl('goedemorgn', ['goedemorgen']).kind, 'typo');
assert.equal(gradeNl('spreken', ['praten', 'spreken']).ok, true);
assert.equal(gradeNl('eten', ['drinken']).ok, false);
console.log('alle tests geslaagd');

// Lesstof: elke zin gebruikt alleen woorden die al geleerd zijn
const { UNITS, ITEMS, LESSONS, LEXICON, NAMES } = await import('./js/content.js');
const { conjugate, FORM2LEMMA, VERBS, lemmas } = await import('./js/verbs.js');
const { norm } = await import('./js/grade.js');
const known = new Set([...NAMES].map(n => n.toLowerCase())); let problems = 0;
for (const l of LESSONS) {
  const src = l.unit.lessons[l.idx];
  for (const [es] of src.w || []) { norm(es).split(' ').forEach(t => known.add(t)); if (VERBS.has(es.replace(/se$/, ''))) known.add(es.replace(/se$/, '')); if (/^[a-zñ]+(ar|er|ir)$/.test(es)) conjugate(es).forEach(f => known.add(f)); }
  for (const [tpl, ans, , opts] of src.c || []) { norm(tpl.replace('___', ans)).split(' ').forEach(t => known.add(t)); if (!opts.includes(ans)) { problems++; console.log('antwoord niet in keuzes:', tpl, ans); } }
  for (const [es, , o = {}] of src.s || []) for (const t of norm(es.replace(/[«»]/g, '')).split(' '))
    if (!known.has(t) && !(o.x || []).includes(t) && !known.has(FORM2LEMMA[t]) && !lemmas(t).some(v => known.has(v))) { problems++; console.log(`les ${l.key}: onbekend woord "${t}" in: ${es}`); }
  for (const [es, , o = {}] of src.s || []) (o.x || []).forEach(t => known.add(t));
}
const count = t => Object.values(ITEMS).filter(i => i.type === t).length;
console.log(`${UNITS.length} units, ${LESSONS.length} lessen, ${count('w')} woorden, ${count('s')} zinnen, ${count('c')} invuloefeningen; ${problems} problemen`);
assert.equal(problems, 0);

// Sessies: simuleer een leerling die 85% goed heeft, 30 dagen lang
const S = await import('./js/session.js');
const { blank } = await import('./js/store.js');
const st = blank(); let clock = new Date('2026-12-01T20:00:00').getTime(), asked = 0, kinds = {};
for (let day = 0; day < 30; day++) {
  for (let ses = 0; ses < 2; ses++) {
    const s = S.buildSession(st, clock, 'auto'); let guard = 0;
    while (s.queue.length && guard++ < 200) {
      const e = s.queue.shift(), q = S.makeQuestion(e, st, true);
      if (q.kind === 'intro') continue;
      kinds[q.kind + q.lang] = (kinds[q.kind + q.lang] || 0) + 1;
      assert.ok(q.answer, 'vraag zonder antwoord ' + e.cardId);
      if (q.kind === 'mc') assert.ok(q.options.includes(q.answer) && new Set(q.options).size === q.options.length, 'keuzes ' + e.cardId + ' ' + q.options);
      const right = Math.random() < 0.85;
      const given = right ? (q.kind === 'bank' ? q.answer : q.answer) : (q.kind === 'mc' ? q.options.find(o => o !== q.answer) : 'xxx');
      const res = S.check(q, given);
      assert.equal(res.ok, right, `nakijken ${e.cardId} "${given}" verwacht ${right}`);
      S.apply(st, q, res, 4000, clock); asked++; clock += 8000;
      if (!res.ok && e.retry < 2) s.queue.splice(Math.min(s.queue.length, 3), 0, { ...e, intro: false, retry: e.retry + 1 });
    }
    assert.ok(guard < 200, 'sessie eindigt niet');
    if (s.lesson) st.done.push(s.lesson.key);
  }
  clock += 86400000;
}
const cards = Object.values(st.cards);
console.log(`na 30 dagen: ${asked} vragen, ${st.done.length}/${LESSONS.length} lessen, ${cards.length} kaarten, ${S.dueCards(st, clock).length} verschuldigd, reeks ${S.streak(st, clock - 86400000)}`);
console.log('vraagsoorten:', JSON.stringify(kinds));
console.log('grammaticascores:', Object.entries(st.concepts).map(([k, v]) => `${k} ${v.theta.toFixed(2)} (${v.n})`).join(', '));
assert.ok(st.done.length >= 15);
console.log('alle tests geslaagd');

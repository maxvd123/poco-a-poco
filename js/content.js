// Bouwt uit de units één index van items, lessen en bekende woordvormen.
import a1a from './content/a1a.js';
import a1b from './content/a1b.js';
import a2 from './content/a2.js';
import b1 from './content/b1.js';
import b2 from './content/b2.js';
import xa1 from './content/extra-a1.js';
import xa2 from './content/extra-a2.js';
import xb1 from './content/extra-b1.js';
import xb2 from './content/extra-b2.js';
import { conjugate, forms, VERBS } from './verbs.js';
import { norm } from './grade.js';

export const UNITS = [...a1a, ...a1b, ...a2, ...b1, ...b2];
export const ITEMS = {};     // id -> item
export const LESSONS = [];   // { key, unit, idx, items: [id], bonus, src }
const EXTRA = { ...xa1, ...xa2, ...xb1, ...xb2 };   // extra woordlessen en een verhaal per unit
export const LEXICON = new Set();
export const NAMES = new Set(['Ana', 'Luis', 'Tom', 'María', 'Carlos', 'España', 'Países', 'Bajos', 'Madrid', 'Barcelona']);

const addLex = text => norm(text).split(' ').forEach(t => LEXICON.add(t));

// Woorden uit de kernlessen gaan voor: een extra woordles slaat een woord over dat ergens in de kern al voorkomt.
const CORE = new Set(UNITS.flatMap(u => u.lessons.flatMap(l => (l.w || []).map(w => 'w:' + w[0]))));

for (const unit of UNITS) {
  const extra = EXTRA[unit.id] || {};
  unit.story = extra.story || null;
  // Extra woordlessen komen na de gewone lessen van de unit en tellen niet mee voor het openen van de volgende unit.
  [...unit.lessons.map(l => [l, false]), ...(extra.words || []).map(l => [l, true])].forEach(([l, bonus], idx) => {
    const lesson = { key: `${unit.id}.${idx}`, unit, idx, items: [], bonus, src: l };
    const add = item => {
      if (bonus && (ITEMS[item.id] || CORE.has(item.id))) return false;
      if (ITEMS[item.id]) throw new Error('dubbel item: ' + item.id);
      ITEMS[item.id] = Object.assign(item, { unit: unit.id, lesson: lesson.key });
      lesson.items.push(item.id);
      return true;
    };
    for (const [es, nl, o = {}] of l.w || []) {
      if (!add({ id: 'w:' + es, type: 'w', es, nl, alt: o.alt || [], note: o.n || '', concepts: [] })) continue;
      addLex(es);
      const verb = es.replace(/se$/, ''); // levantarse -> levantar
      if (VERBS.has(verb)) Object.values(forms(verb)).flat().forEach(addLex);
      else if (/^[a-zñ]+(ar|er|ir)$/.test(es)) try { conjugate(es).forEach(addLex); } catch { /* geen werkwoord */ }
    }
    for (const [es, nl, o = {}] of l.s || []) {
      add({ id: 's:' + es, type: 's', es, nl, alt: o.alt || [], concepts: o.c ? [o.c] : [] });
      addLex(es);
    }
    for (const [tpl, answer, nl, opts, o = {}] of l.c || []) {
      add({ id: `c:${tpl}|${answer}`, type: 'c', tpl, es: answer, full: tpl.replace('___', answer), nl, opts, concepts: o.c ? [o.c] : [], wrong: o.wrong || {}, why: o.why || '' });
      opts.forEach(addLex);
    }
    LESSONS.push(lesson);
  });
}

// Kaarten per item: een woord heeft er twee (herkennen en produceren).
export const cardIds = item => item.type === 'w' ? [item.id + '#r', item.id + '#p'] : [item.id];
export const itemOf = cardId => ITEMS[cardId.replace(/#[rp]$/, '')];
export const maxStep = cardId => {
  const item = itemOf(cardId);
  if (item.type === 'w') return 2;
  if (item.type === 's') return 3;
  return item.tpl === '___' ? 0 : 1;
};

// Stelt een sessie samen, maakt vragen, kijkt na en werkt de voortgang bij.
import { ITEMS, LESSONS, LEXICON, NAMES, cardIds, itemOf, maxStep } from './content.js';
import { review, newCard, dayKey } from './fsrs.js';
import { gradeEs, gradeNl, norm, GRAMMAR } from './grade.js';

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle([...a]).slice(0, n);

const coreDone = (state, unit) => LESSONS.every(l => l.unit !== unit || l.bonus || state.done.includes(l.key));
export const unitOpen = (state, unit, units) => unit === units[0] || coreDone(state, units[units.indexOf(unit) - 1]);
export const unitDone = coreDone;
// De volgende les: de eerste niet-gedane les, extra woordlessen van een unit vóór de volgende unit.
export const nextLesson = state => LESSONS.find(l => !state.done.includes(l.key));
export const dueCards = (state, now) => {
  const due = Object.keys(state.cards).filter(id => itemOf(id) && state.cards[id].reps > 0 && state.cards[id].due <= now);
  return due.filter(id => !(id.endsWith('#r') && due.includes(id.slice(0, -1) + 'p')));
};
export const recentAccuracy = state => {
  const last = state.log.slice(-20);
  return last.length < 20 ? 1 : last.filter(e => e[4]).length / last.length;
};
export const weakestConcept = state => {
  const c = Object.entries(state.concepts).filter(([, v]) => v.n >= 3 && v.theta < 0).sort((a, b) => a[1].theta - b[1].theta)[0];
  return c ? c[0] : null;
};
const conceptCards = (state, code, skip, n) => Object.keys(state.cards)
  .filter(id => !skip.has(id) && itemOf(id) && itemOf(id).concepts.includes(code))
  .sort((a, b) => state.cards[b].lapses - state.cards[a].lapses).slice(0, n);

// mode: 'auto', 'review', 'weak' of { lesson: key } om een les opnieuw te oefenen
export function buildSession(state, now, mode = 'auto', opts = {}) {
  const s = build(state, now, mode, opts);
  if (opts.match) {
    // Paren koppelen: vijf woorden uit deze sessie, ongeveer halverwege.
    const seen = new Set(), words = [];
    for (const e of s.queue) { const i = itemOf(e.cardId); if (i.type === 'w' && !e.intro && !seen.has(i.nl) && !words.includes(i.id)) { seen.add(i.nl); words.push(i.id); } }
    if (words.length >= 4) s.queue.splice(Math.ceil(s.queue.length * 0.6), 0, { match: sample(words, 5), retry: 0 });
  }
  if (opts.speak) {
    // Spreekoefening: een paar zinnen en woorden uit deze sessie hardop, direct na de vraag erover.
    const ids = kind => [...new Set(s.queue.filter(e => !e.intro && !e.match && itemOf(e.cardId).type === kind).map(e => e.cardId))];
    for (const id of [...sample(ids('s'), 3), ...sample(ids('w').filter(i => i.endsWith('#p')), 2)]) {
      const at = s.queue.map(e => e.cardId).lastIndexOf(id);
      s.queue.splice(at + 1, 0, { cardId: id, speak: true, retry: 0 });
    }
  }
  return s;
}
function build(state, now, mode, opts) {
  const E = cardId => ({ cardId, retry: 0 });
  if (mode.lesson) {
    const ids = LESSONS.find(l => l.key === mode.lesson).items.flatMap(id => cardIds(ITEMS[id])).filter(id => state.cards[id] && !id.endsWith('#r'));
    return { queue: shuffle(ids).map(E), lesson: null, kind: 'Les herhalen' };
  }
  if (mode === 'weak') {
    const code = weakestConcept(state);
    const missed = Object.keys(state.cards).filter(id => itemOf(id) && state.cards[id].lapses > 0)
      .sort((a, b) => state.cards[b].lapses - state.cards[a].lapses);
    const ids = [...new Set([...(code ? conceptCards(state, code, new Set(), 8) : []), ...missed])].slice(0, 15);
    return { queue: shuffle(ids).map(E), lesson: null, kind: 'Zwakke punten', concept: code };
  }
  const due = shuffle(dueCards(state, now));
  const lesson = opts.lessonKey ? LESSONS.find(l => l.key === opts.lessonKey) : nextLesson(state);
  const withLesson = mode === 'auto' && lesson && (opts.lessonKey || (recentAccuracy(state) >= 0.75 && due.length <= 40));
  const reviews = due.slice(0, withLesson ? 8 : 20);
  const inQueue = new Set(reviews);

  // Extra oefening voor het zwakste grammaticaonderwerp, hooguit een kwart van de sessie.
  const code = weakestConcept(state);
  const extra = code ? conceptCards(state, code, inQueue, withLesson ? 2 : 5) : [];
  let queue = [...reviews, ...extra].map(E);

  if (!withLesson && queue.length < 8) {
    // Niets verschuldigd: oefen de kaarten die het zwakst in het geheugen zitten.
    const rest = Object.keys(state.cards).filter(id => itemOf(id) && !inQueue.has(id) && !extra.includes(id) && !id.endsWith('#r'))
      .sort((a, b) => state.cards[a].S - state.cards[b].S).slice(0, 12 - queue.length);
    queue = queue.concat(rest.map(E));
  }
  if (withLesson) {
    const items = lesson.items.map(id => ITEMS[id]);
    const words = items.filter(i => i.type === 'w'), fresh = [];
    for (let k = 0; k < words.length + 2; k++) {       // kennismaking, dan herkennen, dan produceren
      if (words[k]) fresh.push({ cardId: words[k].id + '#r', intro: true, retry: 0 });
      if (words[k - 1]) fresh.push(E(words[k - 1].id + '#r'));
      if (words[k - 2]) fresh.push(E(words[k - 2].id + '#p'));
    }
    items.filter(i => i.type === 'c').forEach(i => fresh.push(E(i.id)));
    // De helft van de zinnen begint meteen met zelf bouwen in het Spaans, zodat vrij vertalen snel volgt.
    items.filter(i => i.type === 's').forEach((i, n) => fresh.push({ cardId: i.id, retry: 0, start: n % 2 }));
    // Tot slot elk nieuw woord één keer zelf typen (met eerste letter als hulp).
    shuffle([...words]).forEach(w => fresh.push({ cardId: w.id + '#p', retry: 0, hold: true }));
    // Herhaling eerst als opwarmer, de rest verspreid tussen de nieuwe stof.
    const warm = queue.splice(0, 3), mixed = [];
    const gap = Math.max(3, Math.floor(fresh.length / (queue.length + 1)));
    fresh.forEach((e, i) => { mixed.push(e); if ((i + 1) % gap === 0 && queue.length) mixed.push(queue.shift()); });
    queue = [...warm, ...mixed, ...queue];
  }
  return { queue, lesson: withLesson ? lesson : null, kind: withLesson ? 'Nieuwe les' : 'Herhaling', concept: extra.length ? code : null };
}

const wordClass = es => /^(el|la|los|las) /.test(es) ? 'n' : /(ar|er|ir)$/.test(es) && !es.includes(' ') ? 'v' : 'x';
function distractors(item, field, state, n = 3) {
  const seen = new Set([item[field]]);
  const pool = Object.values(ITEMS).filter(i => i.type === 'w' && (i.unit === item.unit || state.cards[i.id + '#r']) &&
    !seen.has(i[field]) && seen.add(i[field]));
  const same = pool.filter(i => wordClass(i.es) === wordClass(item.es));
  const picked = sample(same, n);
  return [...picked, ...sample(pool.filter(i => !picked.includes(i)), n - picked.length)].map(i => i[field]);
}
const tokens = (text, lower) => text.replace(/[¿?¡!.,;:«»"]/g, ' ').trim().split(/\s+/)
  .map((t, i) => (i === 0 && lower && !NAMES.has(t)) ? t.toLowerCase() : t);
function bank(item, target, state) {
  const own = tokens(item[target], true);
  const others = Object.values(ITEMS).filter(i => i.type === 's' && i.id !== item.id && (i.unit === item.unit || state.cards[i.id]))
    .flatMap(i => tokens(i[target], true)).filter(t => !own.some(o => o.toLowerCase() === t.toLowerCase()));
  return shuffle([...own, ...sample([...new Set(others)], Math.min(4, Math.max(2, own.length - 1)))]);
}

// Maakt van een rij-item een vraag. hasAudio: of er een Spaanse stem is.
export function makeQuestion(entry, state, hasAudio = true) {
  if (entry.match) return { entry, kind: 'match', title: 'Koppel de paren', pairs: entry.match.map(id => ITEMS[id]), item: ITEMS[entry.match[0]], concepts: [] };
  const item = itemOf(entry.cardId), card = state.cards[entry.cardId] || newCard();
  const q = { entry, item, cardId: entry.cardId, isNew: card.reps === 0, concepts: item.concepts };
  if (entry.intro) return { ...q, kind: 'intro', say: item.es };
  if (entry.speak) return { ...q, kind: 'speak', lang: 'es', title: 'Zeg het hardop', show: item.es, say: item.es };
  let step = Math.min(Math.max(card.step, entry.start || 0), maxStep(entry.cardId));
  q.step = step;
  if (item.type === 'w') {
    if (entry.cardId.endsWith('#r')) {
      if (step === 1 && !hasAudio) step = 0;
      if (step < 2) return { ...q, kind: 'mc', mode: step ? 'listen' : 'read', title: step ? 'Wat hoor je?' : 'Wat betekent dit?', show: step ? null : item.es, say: item.es, lang: 'nl', options: shuffle([item.nl, ...distractors(item, 'nl', state)]), answer: item.nl };
      return { ...q, kind: 'type', lang: 'nl', title: 'Typ de betekenis', show: item.es, say: item.es, answer: item.nl };
    }
    if (step === 0) return { ...q, kind: 'mc', mode: 'read', title: 'Hoe zeg je dit in het Spaans?', show: item.nl, lang: 'es', options: shuffle([item.es, ...distractors(item, 'es', state)]), answer: item.es, sayAfter: item.es };
    return { ...q, kind: 'type', lang: 'es', title: 'Typ in het Spaans', show: item.nl, answer: item.es, sayAfter: item.es, hint: step === 1 ? item.es.replace(/^(el|la|los|las) /, '').replace(/^[¿¡]/, '')[0] + '…' : '' };
  }
  if (item.type === 's') {
    if (step === 3 && (!hasAudio || card.reps % 2)) step = 2;   // hoogste trede wisselt dictee en vertalen af
    if (step === 0) return { ...q, kind: 'bank', lang: 'nl', title: 'Wat betekent deze zin?', show: item.es, say: item.es, tiles: bank(item, 'nl', state), answer: item.nl };
    if (step === 1) return { ...q, kind: 'bank', lang: 'es', title: 'Bouw de zin in het Spaans', show: item.nl, tiles: bank(item, 'es', state), answer: item.es, sayAfter: item.es };
    if (step === 2) return { ...q, kind: 'type', lang: 'es', title: 'Vertaal naar het Spaans', show: item.nl, answer: item.es, sayAfter: item.es };
    return { ...q, kind: 'type', mode: 'listen', lang: 'es', title: 'Typ wat je hoort', show: null, say: item.es, answer: item.es, sub: item.nl };
  }
  const base = { ...q, lang: 'es', show: item.tpl, sub: item.nl, answer: item.es, sayAfter: item.full };
  if (step === 0) return { ...base, kind: 'mc', mode: 'read', title: 'Maak de Spaanse zin af', options: shuffle([...item.opts]) };
  return { ...base, kind: 'type', title: 'Maak de Spaanse zin af' };
}

// Kijkt een antwoord na. Geeft { ok, kind, code }.
export function check(q, given) {
  const item = q.item;
  if (q.lang === 'nl') {
    if (q.kind === 'type') return gradeNl(given, [item.nl, ...item.alt]);
    return norm(given) === norm(q.answer) ? { ok: true, kind: 'exact' } : { ok: false, code: 'OVERIG' };
  }
  const expected = item.type === 'w' ? [item.es] : [item.es, ...(item.alt || [])];
  const res = gradeEs(given, expected, { lexicon: LEXICON, wrong: item.wrong });
  if (!res.ok && res.code === 'OVERIG' && item.type === 'c' && item.concepts[0]) res.code = item.concepts[0];
  if (q.kind !== 'type' && res.ok && res.kind !== 'exact') return { ok: true, kind: 'exact' };
  return res;
}

const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

// Verwerkt een nagekeken antwoord in planner, grammaticascore, logboek en dagtelling.
export function apply(state, q, res, ms, now) {
  const id = q.cardId, card = state.cards[id] || (state.cards[id] = newCard());
  const typeKey = q.kind + (q.lang || '') + (q.item.type);
  const times = state.rt[typeKey] || (state.rt[typeKey] = []);
  let g = 3;
  if (!res.ok) g = 1;
  else if (res.kind === 'typo' || res.kind === 'accent') g = 2;
  else if (ms < 120000 && times.length >= 10) {
    const m = median(times);
    if (ms > 2 * m) g = 2;
    else if (ms < 0.6 * m && q.kind === 'type' && card.reps >= 2) g = 4;
  }
  if (q.hinted && g > 2) g = 2;   // woordhint gebruikt
  if (res.ok && ms < 120000) { times.push(ms); if (times.length > 30) times.shift(); }
  if (!q.entry.retry && !q.entry.hold) card.step = res.ok ? Math.min((q.step ?? card.step) + 1, maxStep(id)) : Math.max((q.step ?? card.step) - 1, 0);
  review(card, g, now);

  // Score per grammaticaonderwerp (Elo). Meerkeuze heeft een gokkans.
  const guess = q.kind === 'mc' ? 1 / q.options.length : 0;
  const bump = (code, ok) => {
    const c = state.concepts[code] || (state.concepts[code] = { theta: 0, n: 0 });
    const P = guess + (1 - guess) / (1 + Math.exp(-c.theta));
    const K = Math.max(0.1, 1 / (1 + 0.05 * c.n));
    c.theta += ok ? K * (1 - P) : -K * P;
    c.n++;
  };
  if (res.ok) q.concepts.forEach(c => bump(c, true));
  else if (GRAMMAR.has(res.code)) bump(res.code, false);
  if (res.code && res.code !== 'OVERIG') state.errs[res.code] = (state.errs[res.code] || 0) + 1;

  state.log.push([now, id, typeKey, g, res.ok ? 1 : 0, Math.round(ms), res.code || '']);
  const day = state.days[dayKey(now)] || (state.days[dayKey(now)] = { ms: 0, n: 0, ok: 0 });
  day.ms += Math.min(ms, 60000); day.n++; if (res.ok) day.ok++;
  return g;
}

// Dagreeks met één vrije dag per week.
export function streak(state, now) {
  let n = 0, free = 1, sinceFree = 0;
  for (let t = now, first = true; ; t -= 86400000, first = false) {
    const d = state.days[dayKey(t)];
    if (d && d.n > 0) n++;
    else if (first) { /* vandaag telt pas als het doel gehaald is */ }
    else if (free > 0 && n > 0) free--;
    else break;
    if (++sinceFree === 7) { free = 1; sinceFree = 0; }
    if (n > 3650) break;
  }
  return n;
}

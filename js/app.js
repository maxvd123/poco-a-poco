import { UNITS, ITEMS, LESSONS, itemOf } from './content.js';
import { load, save, blank } from './store.js';
import { buildSession, makeQuestion, check, apply, dueCards, nextLesson, recentAccuracy, weakestConcept, streak } from './session.js';
import { LABELS, GRAMMAR, norm, strip, lev } from './grade.js';
import { audioKey } from './hash.js';
import { ICONS } from './icons.js';
import { ask, cost, errorText, getKey, setKey, systemPrompt, FEEDBACK_SYSTEM, MODELS } from './call.js';
import { WORDICON } from './wordicons.js';
import { lemmas } from './verbs.js';
import { dayKey, dayStart, DAY } from './fsrs.js';

const app = document.getElementById('app');
let state = load();
let view = { name: 'home' };
let ses = null;

const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  say: svg('<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
  x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  check: svg('<path d="M5 12.500l4.500 4.500L19 7.500" stroke-width="3.200"/>'),
  star: svg('<path d="M12 3l2.700 5.600 6.100.800-4.500 4.300 1.100 6.100L12 16.900l-5.400 2.900 1.100-6.100L3.200 9.400l6.100-.800z" fill="currentColor" stroke="none"/>'),
  lock: svg('<rect x="5" y="11" width="14" height="10" rx="2.500" fill="currentColor" stroke="none"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  chat: svg('<path d="M4 5h16v11H10l-5 4v-4H4z" fill="currentColor" stroke-linejoin="round"/>'),
  phone: svg('<path d="M6.500 3.500h3l1.500 4.500-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4.500 1.500v3a2 2 0 0 1-2 2A15.500 15.500 0 0 1 4.500 5.500a2 2 0 0 1 2-2z" fill="currentColor" stroke-linejoin="round"/>'),
  flame: svg('<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" fill="currentColor" stroke="none"/>'),
  learn: svg('<path d="M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-3a3 3 0 0 0-3 3"/><path d="M14 19a2 2 0 0 1 2-2h4V5"/>'),
  chart: svg('<path d="M5 20V11M12 20V4M19 20v-6"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'),
};
// Lijnicoon bij een woord, als er een passend icoon voor is.
const wicon = es => ICONS[WORDICON[es]] ? `<svg class="wicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${ICONS[WORDICON[es]]}</svg>` : '';
const LOGO = `<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#F04860"/><g fill="#FFF6F4"><path d="M24 7c5 5 5 10 0 15-5-5-5-10 0-15zM24 41c-5-5-5-10 0-15 5 5 5 10 0 15zM7 24c5-5 10-5 15 0-5 5-10 5-15 0zM41 24c-5 5-10 5-15 0 5-5 10-5 15 0z"/></g><circle cx="24" cy="24" r="3.4" fill="#12B5A4"/></svg>`;

/* ---------- Spaanse stem ---------- */
const synth = window.speechSynthesis;
let voices = [];
const loadVoices = () => { voices = synth ? synth.getVoices().filter(v => /^es/i.test(v.lang)) : []; };
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', () => { loadVoices(); if (view.name === 'settings') render(); }); }
const isSpain = v => /^es[-_]ES/i.test(v.lang);
function voice() {
  return voices.find(v => v.name === state.settings.voice)
    || voices.find(v => isSpain(v) && /m[oó]nica|google|marisol|jorge/i.test(v.name))
    || voices.find(v => isSpain(v) && !/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name))
    || voices.find(isSpain) || voices[0];
}
let audioKeys = new Set(), audioExt = 'mp3', player = null;
fetch('audio/index.json', { cache: 'no-cache' }).then(r => r.json()).then(d => { audioKeys = new Set(d.keys); audioExt = d.ext || 'mp3'; }).catch(() => {});
const hasAudio = () => state.settings.sound && (audioKeys.size > 0 || !!voice());
function speak(text, done) {
  if (!state.settings.sound || !text) return done?.();
  synth?.cancel(); player?.pause();
  const key = audioKey(text);
  if (audioKeys.has(key)) {
    player = new Audio(`audio/${key}.${audioExt}`);
    player.playbackRate = Math.min(1.15, state.settings.rate / 0.9);
    player.onended = () => done?.();
    player.play().catch(() => tts(text, done));
    return;
  }
  tts(text, done);
}
function tts(text, done) {
  const v = voice();
  if (!v) return done?.();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, ''));
  u.voice = v; u.lang = v.lang.replace('_', '-'); u.rate = state.settings.rate;
  u.onend = () => done?.();
  synth.speak(u);
}

/* ---------- Geluidjes, mascotte, confetti ---------- */
let ac;
function tone(freqs, dur = 0.12, type = 'sine', gain = 0.14) {
  if (state.settings.sfx === false) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t = ac.currentTime;
    freqs.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(gain, t + i * dur);
      g.gain.exponentialRampToValueAtTime(0.001, t + (i + 1) * dur + 0.12);
      o.connect(g).connect(ac.destination); o.start(t + i * dur); o.stop(t + (i + 1) * dur + 0.15);
    });
  } catch { /* geen geluid beschikbaar */ }
}
const SFX = {
  ok: () => tone([660, 880]), bad: () => tone([233, 185], 0.16, 'triangle'), tap: () => tone([520], 0.05, 'sine', 0.06),
  combo: () => tone([784, 988, 1175], 0.09), win: () => tone([523, 659, 784, 1047, 1319], 0.13),
};
// Tigre, de mascotte: een eigen getekende tijger met een paar stemmingen. big = met lijf en staart.
function sol(mood = 'happy', big = false) {
  const ink = 'fill="none" stroke="#2B2340" stroke-width="3" stroke-linecap="round"';
  const ry = mood === 'sad' ? 5 : 6.5;
  const eyes = mood === 'party' ? `<path d="M37 57q7-9 14 0M69 57q7-9 14 0" ${ink} stroke-width="4"/>`
    : `<g class="eye"><ellipse cx="44" cy="55" rx="5.500" ry="${ry}" fill="#2B2340"/><ellipse cx="76" cy="55" rx="5.500" ry="${ry}" fill="#2B2340"/><circle cx="46" cy="52.500" r="1.800" fill="#fff"/><circle cx="78" cy="52.500" r="1.800" fill="#fff"/></g>`
      + (mood === 'sad' ? `<path d="M36 46l12-4M84 46l-12-4" ${ink}/>` : mood === 'think' ? `<path d="M69 44l13-4" ${ink}/>` : '');
  const mouth = mood === 'party' ? `<path d="M49 80q11 15 22 0z" fill="#C22F45"/><path d="M60 75v5" ${ink}/>`
    : mood === 'sad' ? `<path d="M60 75v5M51 88q9-8 18 0" ${ink}/>`
    : mood === 'think' ? `<path d="M60 75v5M53 85h14" ${ink}/>`
    : `<path d="M60 75v5M60 80q-6 7-12 1M60 80q6 7 12 1" ${ink}/>`;
  const head = `<g class="head"><g class="ear"><circle cx="27" cy="27" r="15" fill="#F5922F"/><circle cx="27" cy="28" r="7.500" fill="#FFD9B8"/></g>
    <g class="ear r"><circle cx="93" cy="27" r="15" fill="#F5922F"/><circle cx="93" cy="28" r="7.500" fill="#FFD9B8"/></g>
    <ellipse cx="60" cy="60" rx="45" ry="41" fill="#F5922F"/>
    <path d="M60 21v13M47 23l3 11M73 23l-3 11M17 54l11 3M17 67l11-1M103 54l-11 3M103 67l-11-1" fill="none" stroke="#3B2A2A" stroke-width="5.500" stroke-linecap="round"/>
    <ellipse cx="60" cy="78" rx="25" ry="18" fill="#FFF4E6"/><circle cx="30" cy="74" r="5" fill="#FF9AA8" opacity=".55"/><circle cx="90" cy="74" r="5" fill="#FF9AA8" opacity=".55"/>
    <path d="M53.500 67.500h13q1.500 0 .500 1.500l-6 6.500q-1 1-2 0l-6-6.500q-1-1.500 .500-1.500z" fill="#F04860"/>${eyes}${mouth}</g>`;
  if (!big) return `<svg class="sol ${mood}" viewBox="0 0 120 106">${head}</svg>`;
  return `<svg class="sol big ${mood}" viewBox="0 0 120 162"><g transform="translate(0,-12)"><path class="tail" d="M84 148q32 4 27-28" fill="none" stroke="#F5922F" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="60" cy="136" rx="30" ry="30" fill="#F5922F"/><ellipse cx="60" cy="143" rx="17" ry="20" fill="#FFF4E6"/>
    <path d="M32 128l9 2M31 141h9M88 128l-9 2M89 141h-9" fill="none" stroke="#3B2A2A" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="45" cy="165" rx="12" ry="7" fill="#F5922F"/><ellipse cx="75" cy="165" rx="12" ry="7" fill="#F5922F"/></g>${head}</svg>`;
}
const PRAISE = ['¡Muy bien!', '¡Genial!', '¡Olé!', '¡Perfecto!', '¡Eso es!', '¡Estupendo!', '¡Bravo!', '¡Fenomenal!'];
const confetti = () => `<div class="confetti">${Array.from({ length: 36 }, (_, i) =>
  `<i style="left:${Math.random() * 100}%;background:${['#D2502A', '#F0AC2B', '#2C4F8F', '#3F7D4B', '#EF8A6A'][i % 5]};animation-delay:${(Math.random() * 0.8).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.6).toFixed(2)}s"></i>`).join('')}</div>`;

/* ---------- Inspreken ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let micBlocked = false;   // de browser weigert de microfoon; toon dat in het scherm in plaats van een pop-up
let rec = null;
function listen() {
  if (rec) { rec.stop(); return; }
  const f = app.querySelector('.field'), btn = app.querySelector('.mic');
  if (!f || !SR) return;
  synth?.cancel();
  rec = new SR();
  rec.lang = ses.q.lang === 'es' ? 'es-ES' : 'nl-NL';
  rec.interimResults = true;
  rec.onresult = e => { f.value = [...e.results].map(r => r[0].transcript).join(' ').replace(/[.。]$/, ''); };
  rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') micBlocked = true; };
  rec.onend = () => { rec = null; btn?.classList.remove('on'); f.focus(); };
  btn?.classList.add('on');
  rec.start();
}

/* ---------- Uitspraak: opnemen, laten herkennen, terugluisteren ---------- */
const DIGITS = { 0: 'cero', 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez', 20: 'veinte' };
function scoreSpeech(target, alts) {
  const T = norm(target).split(' ').map(strip);
  let best = { hits: T.map(() => false), heard: alts[0] || '', n: -1 };
  for (const a of alts) {
    const H = norm(a).split(' ').map(w => strip(DIGITS[w] || w)), used = new Set();
    const hits = T.map(t => { const i = H.findIndex((w, k) => !used.has(k) && (w === t || (t.length >= 4 && lev(w, t) <= 1))); if (i < 0) return false; used.add(i); return true; });
    const n = hits.filter(Boolean).length;
    if (n > best.n) best = { hits, heard: a, n };
  }
  return { ...best, score: Math.max(0, best.n) / T.length, done: true };
}
async function record() {
  if (rec) { rec.stop(); return; }
  if (!SR) return;
  synth?.cancel(); player?.pause();
  const q = ses.q, chunks = []; let mr = null, stream = null, alts = [];
  // Op een telefoon kan de microfoon maar door één ding tegelijk gebruikt worden: daar alleen herkennen, niet ook opnemen.
  const mobile = /Android|iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!mobile) try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); mr = new MediaRecorder(stream); mr.ondataavailable = e => chunks.push(e.data); mr.start(); } catch { /* zonder opname verder */ }
  rec = new SR(); rec.lang = 'es-ES'; rec.maxAlternatives = 5; rec.interimResults = true;   // tussenresultaten bewaren, zodat vroeg stoppen niets weggooit
  rec.onresult = e => { const last = e.results[e.results.length - 1]; alts = [[...e.results].map(r => r[0].transcript).join(' '), ...[...last].map(a => a.transcript)]; };
  rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') micBlocked = true; };
  rec.onend = () => {
    rec = null;
    const fin = () => {
      stream?.getTracks().forEach(t => t.stop());
      if (ses?.q !== q) return;
      ses.sp = scoreSpeech(q.show, alts);
      ses.sp.url = chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })) : null;
      (state.speak = state.speak || []).push([now(), q.item.id, +ses.sp.score.toFixed(2)]);
      const day = state.days[dayKey(now())] || (state.days[dayKey(now())] = { ms: 0, n: 0, ok: 0 });
      day.ms += Math.min(performance.now() - ses.qt, 60000);
      save(state); render();
      if (ses.sp.score >= 0.8) SFX.ok(); else SFX.bad();
    };
    if (mr && mr.state !== 'inactive') { mr.onstop = fin; mr.stop(); } else fin();
  };
  ses.sp = { rec: true }; render();
  rec.start();
}
function speakView(bar) {
  const q = ses.q, item = q.item, sp = ses.sp || {};
  const words = q.show.split(' ').map((t, i) => `<span class="${sp.done ? (sp.hits[i] ? 'hit' : 'miss') : ''}">${h(t)}</span>`).join(' ');
  const pct = sp.done ? Math.round(sp.score * 100) : 0, good = pct >= 80;
  return `<div class="session">${bar}<span class="tag">Uitspraak</span><h2 class="qtitle">${h(q.title)}</h2>
    <div class="card speakcard"><button class="say" data-act="say" data-text="${h(q.say)}">${ICON.say}</button>
      <div><div class="es spk">${words}</div><div class="small soft">${h(item.nl)}</div></div></div>
    ${sp.done ? `<div class="spres">${micBlocked ? '<div class="tip">De microfoon is geblokkeerd. Sta hem toe via het slotje in de adresbalk.</div>' : ''}<p><b>${pct}%</b> verstaan${sp.heard ? `. Gehoord: <span class="es">«${h(sp.heard)}»</span>` : '. Ik hoorde niets; praat wat dichter bij de microfoon.'}</p>
        <div class="row" style="margin-top:12px">${sp.url ? '<button class="btn ghost" data-act="replay">Jouw opname</button>' : ''}<button class="btn ghost" data-act="say" data-text="${h(q.say)}">Voorbeeld</button><button class="btn ghost" data-act="again">Opnieuw</button></div></div>`
      : `<button class="micbig ${sp.rec ? 'on' : ''}" data-act="rec">${ICON.mic}</button>`}
    <div class="foot ${sp.done ? (good ? 'ok' : 'hint') : ''}"><div>${sp.done
      ? `<div class="fb"><div class="fbhead">${sol(good ? 'happy' : 'think')}<h3>${good ? ses.praise || '¡Muy bien!' : 'Nog een keer?'}</h3></div></div><button class="btn ${good ? 'ok' : ''}" data-act="next">Verder</button>`
      : '<button class="btn ghost" data-act="nospeak">Nu even niet praten</button>'}</div></div></div>`;
}

/* ---------- Woordhints: tik op een Spaans woord voor de betekenis ---------- */
let GLOSS = null;
function gloss(token) {
  if (!GLOSS) {
    GLOSS = {};
    for (const i of Object.values(ITEMS)) if (i.type === 'w') {
      const bare = norm(i.es).replace(/^(el|la|los|las|un|una) /, '');
      if (!bare.includes(' ') && !GLOSS[bare]) GLOSS[bare] = i.nl;
      if (!GLOSS[norm(i.es)]) GLOSS[norm(i.es)] = i.nl;
    }
  }
  const t = norm(token);
  if (GLOSS[t]) return GLOSS[t];
  for (const l of (lemmas(t) || [])) { const v = GLOSS[l] || GLOSS[l + 'se']; if (v) return `${v} (${l})`; }
  for (const alt of [t.replace(/es$/, ''), t.replace(/s$/, ''), t.replace(/as?$/, 'o'), t.replace(/os$/, 'o')]) if (alt !== t && GLOSS[alt]) return GLOSS[alt];
  return '';
}
const hintable = text => h(text).split(' ').map(w => `<span class="hw" data-act="hint" data-w="${w.replace(/[¿?¡!.,;:«»]/g, '')}">${w}</span>`).join(' ');

/* ---------- Paren koppelen ---------- */
function matchPick(side, i) {
  const m = ses.m, q = ses.q;
  if (m.done.includes(i) && side) { /* al gekoppeld */ return; }
  if (!m.pick || m.pick.side === side) { m.pick = { side, i }; m.wrong = null; if (side === 'es') speak(q.pairs[i].es); return render(); }
  if (m.pick.i === i) { m.done.push(i); m.left--; m.pick = null; SFX.ok(); speak(q.pairs[i].es); }
  else { m.wrong = [m.pick, { side, i }]; m.pick = null; m.miss++; SFX.bad(); }
  if (m.left === 0) { const day = state.days[dayKey(now())] || (state.days[dayKey(now())] = { ms: 0, n: 0, ok: 0 }); day.ms += Math.min(performance.now() - ses.qt, 60000); save(state); }
  render();
}
function matchView(bar) {
  const q = ses.q, m = ses.m;
  const col = side => m[side].map(i => {
    const cls = m.done.includes(i) ? 'good' : m.pick && m.pick.side === side && m.pick.i === i ? 'sel' : m.wrong && m.wrong.some(w => w.side === side && w.i === i) ? 'wrong' : '';
    return `<button class="opt mt ${side === 'es' ? 'es' : ''} ${cls}" data-act="mpick" data-side="${side}" data-i="${i}" ${m.done.includes(i) ? 'disabled' : ''}>${h(q.pairs[i][side])}</button>`;
  }).join('');
  return `<div class="session">${bar}<h2 class="qtitle">${h(q.title)}</h2><div class="match"><div class="opts">${col('es')}</div><div class="opts">${col('nl')}</div></div>
    ${m.left === 0 ? `<div class="foot ok"><div><div class="fb"><div class="fbhead">${sol(m.miss ? 'happy' : 'party')}<h3>${ses.praise || '¡Muy bien!'}</h3></div></div><button class="btn ok" data-act="next">Verder</button></div></div>` : ''}</div>`;
}

/* ---------- Bellen met Tigre ---------- */
let call = null;
const callModel = () => state.settings.callModel || 'claude-haiku-5-5';
function callContext() {
  const doneUnits = UNITS.filter(u => unitDone(u)), cur = UNITS.find(u => !unitDone(u)) || UNITS[UNITS.length - 1];
  const n = doneUnits.length, level = n >= 62 ? 'B2' : n >= 40 ? 'B1' : n >= 22 ? 'A2' : 'A1';
  const known = Object.entries(state.cards).filter(([id, c]) => id.endsWith('#p') && c.reps > 0 && itemOf(id)).sort((a, b) => b[1].last - a[1].last).slice(0, 900).map(([id]) => itemOf(id).es);
  return { level, units: n, cur, grammar: [...doneUnits.slice(-14), cur].map(u => u.goal).join('; '), words: known.join(', ') };
}
const scenarios = () => { const { cur } = callContext(); return [['Vrij gesprek', 'A free, friendly chat about the learner: how they are, their day, what they like.'], [cur.title, `Practise this goal from the unit the learner is working on: ${cur.goal}. Set up a small everyday situation around it and play your part.`], callContext().units >= 18 ? ['In een café', 'You are the waiter in a café in Madrid and the learner is the customer. Take the order, ask follow-up questions, and bring the bill at the end.'] : ['Kennismaken', 'You and the learner meet for the first time. Get to know each other with the simplest questions the learner can already answer.']]; };
// Welke woorden van de tijger heeft de leerling nog niet geoefend? Wordt per gesprek bewaard om de tijger te kunnen bijsturen.
const CALL_BASIC = new Set('y o de a en el la los las un una no sí que del al me te se lo le nos os mi tu su es'.split(' '));
function unknownWords(lines) {
  const known = new Set();
  for (const [id, c] of Object.entries(state.cards)) if (id.endsWith('#p') && c.reps > 0 && itemOf(id)) norm(itemOf(id).es).split(' ').forEach(t => known.add(t));
  const ok = t => CALL_BASIC.has(t) || known.has(t) || /^\d+$/.test(t) || (lemmas(t) || []).some(l => known.has(l) || known.has(l + 'se'))
    || [t.replace(/es$/, ''), t.replace(/s$/, ''), t.replace(/as?$/, 'o'), t.replace(/os$/, 'o')].some(v => known.has(v));
  return [...new Set(lines.flatMap(l => norm(l).split(' ')).filter(t => t && !ok(t)))];
}
const callText = c => [`Gesprek ${new Date(c.t).toLocaleString('nl-NL')} · ${c.scenario} · ${c.model} · niveau ${c.level}, ${c.units} units, ${c.known} woorden geoefend`,
  ...c.log.map(([who, t]) => `${who === 't' ? 'Tigre' : 'Ik'}: ${t}`),
  c.unknown.length ? `Niet geoefende woorden van Tigre: ${c.unknown.join(', ')}` : 'Tigre bleef binnen de geoefende woorden.',
  c.fb ? `Feedback: ${c.fb.goed || ''}${(c.fb.verbeteringen || []).map(v => `\n- ${v.jij} -> ${v.beter} (${v.waarom})`).join('')}${c.fb.tip ? `\nTip: ${c.fb.tip}` : ''}` : ''].join('\n');
async function callTurn() {
  call.status = 'denkt'; call.error = ''; render();
  try {
    const res = await ask({ model: call.model, system: call.system, messages: call.messages });
    if (!call || call.phase !== 'live') return;
    call.messages.push({ role: 'assistant', content: res.content });
    const [es, nl = ''] = res.text.split(/\s*NL:\s*/);   // regel 1 Spaans, regel 2 de vertaling
    call.log.push(['t', es.trim(), nl.trim()]); call.cost += cost(call.model, res.usage);
    call.status = 'praat'; render();
    tts(es.trim(), () => { if (call && call.phase === 'live') { call.status = ''; render(); if (SR) callHear(); } });
  } catch (e) { call.status = ''; call.error = errorText(e); render(); }
}
function callSay(text) {
  text = text.trim();
  if (!text || !call || call.phase !== 'live' || call.status === 'denkt') return;
  synth?.cancel(); rec?.stop();
  call.log.push(['u', text]); call.messages.push({ role: 'user', content: text });
  callTurn();
}
function callHear() {
  if (rec) { rec.stop(); return; }
  if (!SR || !call || call.phase !== 'live') return;
  synth?.cancel();
  let heard = '';
  rec = new SR(); rec.lang = 'es-ES'; rec.interimResults = true;
  rec.onresult = e => { heard = [...e.results].map(r => r[0].transcript).join(' '); const f = app.querySelector('.callfield'); if (f) f.value = heard; };
  rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { call.error = 'De microfoon is geblokkeerd.'; } };
  rec.onend = () => { rec = null; if (!call || call.phase !== 'live') return; if (heard.trim()) callSay(heard); else { call.status = ''; render(); } };
  call.status = 'luistert'; render();
  rec.start();
}
function callStart(i) {
  const ctx = callContext(), [name, brief] = scenarios()[i];
  call = { phase: 'live', level: ctx.level, units: ctx.units, model: callModel(), scenario: name, system: systemPrompt({ ...ctx, scenario: brief }), messages: [{ role: 'user', content: '(El estudiante contesta la llamada.)' }], log: [], cost: 0, status: '', error: '', t0: now() };
  callTurn();
}
async function callEnd() {
  synth?.cancel(); rec?.stop();
  const mine = call.log.filter(l => l[0] === 'u').length;
  if (!mine) { call = null; return render(); }
  call.phase = 'feedback'; call.fb = null; render();
  (state.calls = state.calls || []).push([call.t0, mine, call.model]);
  const day = state.days[dayKey(now())] || (state.days[dayKey(now())] = { ms: 0, n: 0, ok: 0 });
  day.ms += Math.min(now() - call.t0, 15 * 60000); day.n += mine; save(state);
  try {
    const transcript = call.log.map(([who, t]) => `${who === 't' ? 'Tigre' : 'Leerling'}: ${t}`).join('\n');
    const res = await ask({ model: call.model, system: FEEDBACK_SYSTEM, messages: [{ role: 'user', content: transcript }], maxTokens: 3000 });
    call.cost += cost(call.model, res.usage);
    const raw = res.text.slice(res.text.indexOf('{'), res.text.lastIndexOf('}') + 1);
    try { call.fb = JSON.parse(raw); } catch { call.fb = { goed: res.text, verbeteringen: [], tip: '' }; }
  } catch (e) { call.fb = { goed: '', verbeteringen: [], tip: '', error: errorText(e) }; }
  // Het hele gesprek bewaren (laatste 40), zodat het terug te lezen en te delen is.
  const tiger = call.log.filter(l => l[0] === 't').map(l => l[1]);
  (state.callLogs = state.callLogs || []).push({ t: call.t0, scenario: call.scenario, model: call.model, level: call.level, units: call.units,
    known: Object.entries(state.cards).filter(([id, c]) => id.endsWith('#p') && c.reps > 0).length, log: call.log, unknown: unknownWords(tiger), fb: call.fb, cost: +call.cost.toFixed(4) });
  state.callLogs = state.callLogs.slice(-40); save(state);
  if (call && call.phase === 'feedback') render();
}
function callView() {
  const logs = state.callLogs || [];
  if (!call && view.log != null && logs[view.log]) {
    const c = logs[view.log];
    return `<div class="page"><button class="back" data-act="call-list">${ICON.back}Bellen</button><h1>${h(c.scenario)}</h1><p class="soft small">${new Date(c.t).toLocaleString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })} · ${h(c.model.replace('claude-', ''))}</p>
      <div class="chat" style="margin-top:14px">${c.log.map(([who, t, nl]) => `<div class="bub ${who}"><span class="es">${h(t)}</span>${nl ? `<span class="bubnl">${h(nl)}</span>` : ''}</div>`).join('')}</div>
      <div class="card tipcard"><b>${c.unknown.length ? 'Niet geoefende woorden' : 'Binnen je woorden gebleven'}</b>${c.unknown.length ? `<p class="es">${h(c.unknown.join(', '))}</p>` : ''}</div>
      ${(c.fb && c.fb.verbeteringen || []).map(v => `<div class="card fix"><p class="soft small">${h(v.jij || '')}</p><p class="es better">${h(v.beter || '')}</p><p class="small">${h(v.waarom || '')}</p></div>`).join('')}
      <button class="btn" style="margin-top:16px" data-act="call-copy" data-i="${view.log}">${view.copied ? 'Gekopieerd' : 'Kopieer dit gesprek'}</button></div>`;
  }
  if (!call) {
    return `<div class="top"><div class="brand">${LOGO}<b>Bellen</b></div></div><div class="hero">${sol('happy', true)}
      ${getKey() ? scenarios().map(([name], i) => `<button class="btn ${i ? 'ghost' : ''}" data-act="call-start" data-i="${i}">${h(name)}</button>`).join('')
        : `<div class="herolabel">API-sleutel nodig</div><button class="btn" data-act="go" data-to="settings">Naar instellingen</button>`}</div>
      ${logs.length ? `<div class="sec">Eerdere gesprekken</div><div class="card"><div class="words">${logs.map((c, i) => `<button class="word" data-act="call-open" data-i="${i}"><span class="es" style="text-align:left">${h(c.scenario)}</span><span class="nl">${new Date(c.t).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' })}${c.unknown.length ? ` · ${c.unknown.length} onbekend` : ''}</span></button>`).reverse().join('')}</div>
        <button class="btn ghost" style="margin-top:14px" data-act="call-copy" data-i="all">${view.copied ? 'Gekopieerd' : 'Kopieer alle gesprekken'}</button></div>` : ''}${nav('call')}`;
  }
  if (call.phase === 'feedback') {
    const fb = call.fb;
    return `<div class="page"><div class="done-hero">${sol(fb ? 'happy' : 'think')}<h1>${fb ? 'Na het gesprek' : 'Even nakijken'}</h1></div>
      ${fb ? `${fb.error ? `<div class="card"><p>${h(fb.error)}</p></div>` : ''}${fb.goed ? `<div class="card"><p>${h(fb.goed)}</p></div>` : ''}
        ${(fb.verbeteringen || []).map(v => `<div class="card fix"><p class="soft small">${h(v.jij || '')}</p><p class="es better">${h(v.beter || '')}</p><p class="small">${h(v.waarom || '')}</p>
          <button class="say mini" data-act="say" data-text="${h(v.beter || '')}">${ICON.say}</button></div>`).join('')}
        ${fb.tip ? `<div class="card tipcard"><b>Tip</b><p>${h(fb.tip)}</p></div>` : ''}
        <p class="small soft" style="text-align:center;margin-top:12px">$${call.cost.toFixed(4)}</p>
        <div style="display:grid;gap:12px;margin-top:16px"><button class="btn" data-act="call-new">Nog een gesprek</button><button class="btn ghost" data-act="call-close">Klaar</button></div>` : ''}</div>`;
  }
  const st = call.status, lines = call.log.slice(-8);
  return `<div class="session callscreen"><div class="sbar"><b style="flex:1">${h(call.scenario)}</b><button class="dot ${call.nl ? 'next' : ''}" data-act="call-nl">NL</button><button class="hang" data-act="call-end" aria-label="Ophangen">${ICON.phone}</button></div>
    <div class="callhead">${sol(st === 'praat' ? 'party' : st === 'denkt' ? 'think' : 'happy')}<div class="callstatus">${st || '&nbsp;'}</div></div>
    <div class="chat">${lines.map(([who, t, nl]) => `<button class="bub ${who}" data-act="say" data-text="${h(t)}"><span class="es">${h(t)}</span>${call.nl && nl ? `<span class="bubnl">${h(nl)}</span>` : ''}</button>`).join('')}</div>
    ${call.error ? `<div class="tip">${h(call.error)}</div>` : ''}
    <div class="foot"><div><div class="inrow"><input class="field es callfield" enterkeyhint="send" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="es" placeholder="Spaans">
      ${SR ? `<button class="mic ${st === 'luistert' ? 'on' : ''}" data-act="call-mic" aria-label="Praten">${ICON.mic}</button>` : ''}
      <button class="mic send" data-act="call-send" aria-label="Versturen">${ICON.back}</button></div></div></div></div>`;
}

/* ---------- Hulpjes ---------- */
const now = () => Date.now();
const todayMs = () => (state.days[dayKey(now())] || { ms: 0 }).ms;
const fmtDate = ts => new Date(ts - 6 * 3600000).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
const go = (name, extra = {}) => { view = { name, ...extra }; render(); window.scrollTo(0, 0); };
const lessonsOf = unit => LESSONS.filter(l => l.unit === unit);
const unitDone = unit => lessonsOf(unit).every(l => l.bonus || state.done.includes(l.key));
const unitOpen = unit => unit === UNITS[0] || unitDone(UNITS[UNITS.indexOf(unit) - 1]);

/* ---------- Start ---------- */
const LEVELS = { 1: 'A1', 23: 'A2', 41: 'B1', 63: 'B2' };
function home() {
  const t = now(), due = dueCards(state, t).length, lesson = nextLesson(state);
  const hold = lesson && (recentAccuracy(state) < 0.75 || due > 40);
  const mins = Math.floor(todayMs() / 60000), goal = state.settings.goalMin;
  const hasWeak = Object.values(state.cards).some(c => c.lapses > 0);
  const resume = state.resume && state.resume.day === dayKey(t) && state.resume.queue.length;
  const label = resume ? 'Verder waar je was' : lesson && !hold ? `Les ${lesson.unit.id}.${lesson.idx + 1} · ${lesson.unit.title}` : (due || hold) ? `Herhaling · ${due}` : 'Extra oefenen';
  let k = 0;
  const units = UNITS.map(u => {
    const open = unitOpen(u), done = unitDone(u);
    const ban = `${LEVELS[u.id] ? `<div class="sec">Niveau ${LEVELS[u.id]}</div>` : ''}<button class="ban ${done ? 'done' : open ? '' : 'lock'}" data-act="unit" data-unit="${u.id}" ${open ? '' : 'disabled'}>
      <small>Unit ${u.id}</small><b>${h(u.title)}</b></button>`;
    if (!open) return ban;
    const node = (cls, act, attr, icon) => `<button class="node ${cls}" style="--x:${[0, 56, 0, -56][k++ % 4]}px" data-act="${act}" ${attr}>${icon}</button>`;
    const ls = lessonsOf(u), first = ls.find(l => !state.done.includes(l.key));   // per unit is de eerste niet-gedane les te starten
    const nodes = ls.map(l => {
      const d = state.done.includes(l.key), n = lesson && l.key === lesson.key && !hold, o = l === first;
      const extra = l.bonus && !ls[ls.indexOf(l) - 1].bonus ? node(state.dialogs.includes(u.id) ? 'done' : done ? 'talk' : 'lock', done ? 'dialog' : '', `data-unit="${u.id}" ${done ? '' : 'disabled'}`, ICON.chat) : '';
      return extra + node((d ? 'done' : n ? 'next' : o ? 'open' : 'lock') + (l.bonus ? ' bonus' : ''), d ? 'redo' : o ? 'startl' : '', `data-key="${l.key}" ${d || o ? '' : 'disabled'}`, d ? ICON.check : l.bonus ? '<span class="aa">Aa</span>' : o ? ICON.star : ICON.lock);
    }).join('') + (ls.some(l => l.bonus) ? '' : done ? node(state.dialogs.includes(u.id) ? 'done' : 'talk', 'dialog', `data-unit="${u.id}"`, ICON.chat) : '')
      + (u.story && done ? node((state.stories || []).includes(u.id) ? 'done' : 'talk', 'story', `data-unit="${u.id}"`, ICON.learn) : '');
    return `${ban}<div class="snake">${nodes}</div>`;
  }).join('');
  return `<div class="top"><div class="brand">${LOGO}<b>Poco a poco</b></div><span class="chip">${ICON.flame}${streak(state, t)}</span><span class="chip goal">${mins}/${goal} min</span></div>
    <div class="hero">${sol(hold ? 'think' : 'happy', true)}<div class="herolabel">${h(label)}</div>
      <button class="btn" data-act="start">${resume ? 'Verder' : 'Begin'}</button>
      ${(lesson && !hold && due) || hasWeak ? `<div class="row">
        ${lesson && !hold && due ? `<button class="btn ghost" data-act="review">Herhalen (${due})</button>` : ''}
        ${hasWeak ? `<button class="btn ghost" data-act="weak">Zwakke punten</button>` : ''}</div>` : ''}</div>
    ${units}${nav('home')}`;
}
const nav = on => `<nav class="nav"><div>
  <button class="${on === 'home' ? 'on' : ''}" data-act="go" data-to="home">${ICON.learn}Leren</button>
  <button class="${on === 'call' ? 'on' : ''}" data-act="go" data-to="call">${ICON.phone}Bellen</button>
  <button class="${on === 'stats' ? 'on' : ''}" data-act="go" data-to="stats">${ICON.chart}Inzicht</button>
  <button class="${on === 'settings' ? 'on' : ''}" data-act="go" data-to="settings">${ICON.gear}Instellingen</button></div></nav>`;

/* ---------- Sessie ---------- */
function startSession(mode, lessonKey) {
  // Een onderbroken sessie van dezelfde dag gaat verder waar je was.
  const r = state.resume;
  if (mode === 'auto' && !lessonKey && r && r.day === dayKey(now()) && r.queue.length) {
    ses = { ...r, queue: [...r.queue], lesson: LESSONS.find(l => l.key === r.lesson) || null, codes: { ...r.codes }, t0: now() };
    view = { name: 'session' };
    return nextQ();
  }
  const s = buildSession(state, now(), mode, { speak: !!SR && state.settings.speak !== false, match: true, lessonKey });
  if (!s.queue.length) return;
  ses = { ...s, total: s.queue.filter(e => !e.intro).length, cleared: 0, n: 0, ok: 0, codes: {}, newWords: 0, t0: now() };
  view = { name: 'session' };
  nextQ();
}
function nextQ() {
  if (!ses.queue.length) return finish();
  const entry = ses.queue.shift();
  state.resume = { day: dayKey(now()), queue: [entry, ...ses.queue], lesson: ses.lesson ? ses.lesson.key : null, kind: ses.kind, total: ses.total, cleared: ses.cleared, n: ses.n, ok: ses.ok, codes: ses.codes, newWords: ses.newWords, combo: ses.combo || 0 };
  save(state);
  rec?.stop();
  Object.assign(ses, { q: makeQuestion(entry, state, hasAudio()), phase: 'ask', sp: null, gloss: '', m: null, first: null, res: null, given: '', built: [], qt: performance.now() });
  const q = ses.q;
  if (q.kind === 'match') { const idx = q.pairs.map((_, i) => i), sh = a => a.sort(() => Math.random() - 0.5); ses.m = { es: sh([...idx]), nl: sh([...idx]), done: [], pick: null, wrong: null, left: q.pairs.length, miss: 0 }; }
  render(); window.scrollTo(0, 0);
  // Spreekvraag: eerst het voorbeeld, daarna gaat de microfoon vanzelf aan en stopt hij als je klaar bent.
  if (q.kind === 'speak') speak(q.say, () => { if (view.name === 'session' && ses && ses.q === q && !ses.sp) record(); });
  else if (q.say && (q.kind === 'intro' || q.mode === 'listen' || q.lang === 'nl')) speak(q.say);
  const f = app.querySelector('.field'); if (f) f.focus();
}
function submit(given) {
  const q = ses.q;
  if (ses.phase === 'fb' || !given.trim()) return;
  const res = check(q, given), ms = performance.now() - ses.qt;
  ses.given = given;
  // Bij een grammaticafout eerst zelf laten verbeteren; het eerste antwoord telt.
  if (!res.ok && !ses.first && q.kind === 'type' && GRAMMAR.has(res.code) && res.code !== 'ACCENT') {
    ses.first = { res, ms }; ses.phase = 'hint'; ses.res = res;
    render(); const f = app.querySelector('.field'); if (f) { f.value = given; f.focus(); }
    return;
  }
  const counted = ses.first ? ses.first.res : res;
  ses.pending = { q, counted, ms: ses.first ? ses.first.ms : ms };
  ses.combo = counted.ok ? (ses.combo || 0) + 1 : 0;
  ses.praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
  if (!counted.ok) SFX.bad(); else if ([5, 10, 15, 20].includes(ses.combo)) SFX.combo(); else SFX.ok();
  Object.assign(ses, { phase: 'fb', res, counted });
  render();
  speak(q.sayAfter || (q.lang === 'nl' ? '' : q.say));
}
// Verwerkt het nagekeken antwoord in de planning. Gebeurt bij Verder, zodat 'toch goed' nog kan.
function commit() {
  const p = ses && ses.pending;
  if (!p) return;
  ses.pending = null;
  const { q, counted, ms } = p;
  apply(state, q, counted, ms, now());
  save(state);
  ses.n++; if (counted.ok) ses.ok++;
  if (counted.code && counted.code !== 'OVERIG') ses.codes[counted.code] = (ses.codes[counted.code] || 0) + 1;
  if (q.isNew && q.cardId.endsWith('#p')) ses.newWords++;
  if (!counted.ok && q.entry.retry < 2) ses.queue.splice(Math.min(ses.queue.length, 3 + Math.floor(Math.random() * 3)), 0, { cardId: q.cardId, retry: q.entry.retry + 1 });
  else ses.cleared++;
}
function finish() {
  commit();
  delete state.resume;
  if (ses.lesson && !state.done.includes(ses.lesson.key)) state.done.push(ses.lesson.key);
  save(state);
  view = { name: 'done' }; render(); window.scrollTo(0, 0);
  SFX.win();
}

function sessionView() {
  const q = ses.q, item = q.item, fb = ses.phase === 'fb';
  const pct = ses.total ? (ses.cleared / ses.total) * 100 : 0;
  const bar = `<div class="sbar"><button class="x" data-act="quit" aria-label="Stoppen">${ICON.x}</button><div class="prog"><i style="width:${pct}%"></i></div></div>`;
  if (q.kind === 'intro') {
    return `<div class="session">${bar}<div class="card intro"><span class="tag">Nieuw</span>${wicon(item.es) ? `<div class="pic">${wicon(item.es)}</div>` : ''}
      <button class="say" style="margin:10px auto 0" data-act="say" data-text="${h(item.es)}">${ICON.say}</button>
      <div class="es big">${h(item.es)}</div><div class="nl">${h(item.nl)}</div>
      ${item.note ? `<div class="note">${h(item.note)}</div>` : ''}</div>
      <div class="foot"><div><button class="btn" data-act="next">Verder</button></div></div></div>`;
  }
  if (q.kind === 'speak') return speakView(bar);
  if (q.kind === 'match') return matchView(bar);
  const listen = q.mode === 'listen';
  const shown = !q.show ? '' : (item.type === 's' && q.lang === 'nl' && !fb) ? hintable(q.show) : h(q.show).replace('___', '<span class="blank"></span>');
  const prompt = listen
    ? `<button class="say big" data-act="say" data-text="${h(q.say)}">${ICON.say}</button>`
    : `<div class="prompt">${q.say ? `<button class="say" data-act="say" data-text="${h(q.say)}">${ICON.say}</button>` : ''}
        <div class="txt ${q.lang === 'nl' ? 'es' : ''}">${item.type === 'c' ? `${h(item.nl)}<div class="clz es">${shown}</div>` : shown}${ses.gloss ? `<div class="gloss">${h(ses.gloss)}</div>` : ''}</div></div>`;
  let body = '';
  if (q.kind === 'mc') {
    body = `<div class="opts">${q.options.map((o, i) => {
      const cls = fb ? (o === q.answer ? 'good' : o === ses.given ? 'wrong' : '') : '';
      return `<button class="opt ${q.lang === 'es' ? 'es' : ''} ${cls}" data-act="pick" data-i="${i}" ${fb ? 'disabled' : ''}><kbd>${i + 1}</kbd>${h(o)}</button>`;
    }).join('')}</div>`;
  } else if (q.kind === 'type') {
    const es = q.lang === 'es';
    const tip = ses.phase === 'hint' ? `<div class="tip"><b>Kijk nog eens: ${h(LABELS[ses.res.code][0].toLowerCase())}</b><br>${h(LABELS[ses.res.code][1])}</div>` : '';
    body = `${tip}<div class="inrow"><input enterkeyhint="done" class="field ${es ? 'es' : ''}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="${q.lang}"
        placeholder="${q.hint ? 'Begint met ' + h(q.hint) : es ? 'Spaans' : 'Nederlands'}" value="${h(ses.given)}" ${fb ? 'disabled' : ''}>
        ${SR && !fb ? `<button class="mic" data-act="mic" aria-label="Inspreken" title="Spreek je antwoord in">${ICON.mic}</button>` : ''}</div>
      ${es && !fb ? `<div class="keys">${[...'áéíóúñü¿¡'].map(c => `<button data-act="key" data-c="${c}" tabindex="-1">${c}</button>`).join('')}</div>` : ''}
      ${fb ? '' : '<button class="btn inlinecheck" data-act="check">Controleer</button>'}`;
  } else {
    body = `<div class="built">${ses.built.map((i, k) => `<button class="tile ${q.lang === 'es' ? 'es' : ''}" data-act="untile" data-k="${k}" ${fb ? 'disabled' : ''}>${h(q.tiles[i])}</button>`).join('')}</div>
      <div class="pool">${q.tiles.map((t, i) => `<button class="tile ${q.lang === 'es' ? 'es' : ''} ${ses.built.includes(i) ? 'used' : ''}" data-act="tile" data-i="${i}" ${fb ? 'disabled' : ''}>${h(t)}</button>`).join('')}</div>`;
  }
  return `<div class="session">${bar}
    ${q.entry.retry ? '<span class="tag retry">Nog een keer</span>' : q.isNew ? '<span class="tag">Nieuw</span>' : ''}
    <h2 class="qtitle">${h(q.title)}</h2>${prompt}${body}${footer()}</div>`;
}
function footer() {
  const q = ses.q, item = q.item, res = ses.res;
  if (ses.phase !== 'fb') return q.kind === 'bank' ? `<div class="foot"><div><button class="btn" data-act="check">Controleer</button></div></div>` : '';
  const model = item.type === 'c' ? item.full : q.lang === 'nl' ? item.nl : item.es;
  const other = item.type === 'c' || q.lang === 'nl' ? '' : item.nl;
  const code = ses.counted.code, label = code && LABELS[code];
  let head, lines = [];
  if (res.ok && !ses.first) {
    head = res.kind === 'typo' ? 'Goed, met een tikfout' : res.kind === 'accent' ? 'Goed, let op het accent' : ses.praise;
    if (ses.combo >= 5 && ses.combo % 5 === 0) head += ` · ${ses.combo} op rij`;
    if (res.kind !== 'exact' || q.kind === 'type') lines.push(`<div class="ans ${q.lang === 'es' ? 'es' : ''}">${h(model)}</div>`);
    if (res.kind === 'pronoun') lines.push(`<p>${h(LABELS['PRO-SUBJ'][1])}</p>`);
  } else {
    head = res.ok ? 'Goed verbeterd' : 'Het goede antwoord';
    lines.push(`<div class="ans ${q.lang === 'es' ? 'es' : ''}">${h(model)}</div>`);
    if (label && label[1] && code !== 'TYPO') lines.push(`<p><b>${h(label[0])}.</b> ${h(label[1])}</p>`);
    if (item.why) lines.push(`<p>${h(item.why)}</p>`);
  }
  if (other) lines.push(`<p class="soft">${h(other)}</p>`);
  if (item.note && item.type === 'w') lines.push(`<p class="soft">${h(item.note)}</p>`);
  const good = res.ok && !ses.first;
  return `<div class="foot ${good ? 'ok' : 'bad'}"><div><div class="fb"><div class="fbhead">${sol(good ? (ses.combo >= 5 && ses.combo % 5 === 0 ? 'party' : 'happy') : 'sad')}<h3>${head}</h3></div>${lines.join('')}</div>
    ${!good && !res.ok && item.type === 's' && q.lang === 'es' && q.kind === 'type' ? '<button class="btn ghost" style="margin-bottom:10px" data-act="override">Mijn antwoord was ook goed</button>' : ''}<button class="btn ${good ? 'ok' : 'bad'}" data-act="next">Verder</button></div></div>`;
}
function doneView() {
  const t = now(), acc = ses.n ? Math.round(ses.ok / ses.n * 100) : 100, n = streak(state, t);
  const codes = Object.entries(ses.codes).filter(([c]) => GRAMMAR.has(c)).sort((a, b) => b[1] - a[1]);
  const monday = dayStart(t) - ((new Date(t - 6 * 3600000).getDay() + 6) % 7) * DAY;
  const week = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map((d, i) => {
    const ts = monday + i * DAY, on = (state.days[dayKey(ts)] || {}).n > 0, today = dayKey(ts) === dayKey(t);
    return `<div><i class="${today ? 'now' : on ? 'on' : ''}">${on ? ICON.check : ''}</i>${d}</div>`;
  }).join('');
  return `<div class="page"><div class="done-hero">${sol('party')}<div class="bigno">${ICON.flame}${n}</div><h1>${n === 1 ? 'dag' : 'dagen'} op rij</h1></div>
    <div class="card"><div class="week">${week}</div></div>
    <div class="tiles" style="margin-top:12px"><div class="card stat"><b>${acc}%</b><span>goed</span></div><div class="card stat"><b>${ses.newWords}</b><span>nieuwe woorden</span></div></div>
    ${codes.length ? `<div class="sec">Nog oefenen</div><div class="card">${codes.map(([c, x]) => `<p style="margin:6px 0"><b>${h(LABELS[c][0])}</b> <span class="soft">${x}x</span></p>`).join('')}</div>` : ''}
    <div style="display:grid;gap:12px;margin-top:22px"><button class="btn" data-act="start">Nog een sessie</button><button class="btn ghost" data-act="go" data-to="home">Klaar</button></div></div>`;
}

/* ---------- Uitleg en dialoog ---------- */
function unitView() {
  const u = UNITS.find(x => x.id === view.unit);
  const words = lessonsOf(u).flatMap(l => l.items).map(id => ITEMS[id]).filter(i => i.type === 'w');
  return `<div class="page"><button class="back" data-act="go" data-to="home">${ICON.back}Leerpad</button>
    <h1>${h(u.title)}</h1><p class="soft">${h(u.goal)}</p>
    <div class="prose">${u.intro}</div>
    <div class="sec">Woorden in deze unit</div><div class="words">${words.map(w => `<div class="word">
      <button class="say mini" data-act="say" data-text="${h(w.es)}">${ICON.say}</button>${wicon(w.es)}<span class="es">${h(w.es)}</span><span class="nl">${h(w.nl)}</span></div>`).join('')}</div></div>`;
}
function dialogView() {
  const u = UNITS.find(x => x.id === view.unit), story = view.name === 'story', d = story ? u.story : u.dialog, a = view.answers || {};
  const lines = d.lines.map(l => l.length === 3 ? l : ['', ...l]);
  const allRight = d.q.every((q, i) => a[i] === q[2]);
  return `<div class="page"><button class="back" data-act="go" data-to="home">${ICON.back}Leerpad</button>
    <h1>${h(d.title)}</h1>
    <div style="margin:14px 0"><button class="dot link" data-act="playall">Speel alles af</button> <button class="dot" data-act="toggle-nl">${view.nl ? 'Verberg' : 'Toon'} vertaling</button></div>
    ${lines.map(([who, es, nl]) => `<div class="line">${who ? `<div class="who">${h(who[0])}</div>` : ''}
      <button class="bubble" data-act="say" data-text="${h(es)}"><div class="es">${h(es)}</div>${view.nl ? `<div class="nl">${h(nl)}</div>` : ''}</button></div>`).join('')}
    <div class="sec">Begrepen?</div>
    ${d.q.map(([q, opts, right], i) => `<p style="margin:14px 0 8px;font-weight:700">${h(q)}</p><div class="opts">${opts.map((o, k) =>
      `<button class="opt ${a[i] === k ? (k === right ? 'good' : 'wrong') : ''}" data-act="dq" data-i="${i}" data-k="${k}">${h(o)}</button>`).join('')}</div>`).join('')}
    ${allRight ? `<button class="btn" style="margin-top:22px" data-act="dialog-done">Klaar</button>` : ''}</div>`;
}

/* ---------- Inzicht ---------- */
function statsView() {
  const t = now(), cards = Object.entries(state.cards).filter(([id]) => itemOf(id));
  const prod = cards.filter(([id, c]) => id.endsWith('#p') && c.reps > 0);
  const solid = prod.filter(([, c]) => c.S >= 21).length;
  const totalWords = Object.values(ITEMS).filter(i => i.type === 'w').length;
  const totalMin = Math.round(Object.values(state.days).reduce((s, d) => s + d.ms, 0) / 60000);
  const concepts = Object.entries(state.concepts).filter(([c, v]) => LABELS[c] && v.n >= 2).sort((a, b) => a[1].theta - b[1].theta);
  const hard = cards.filter(([, c]) => c.lapses > 0).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 8);
  const days14 = Array.from({ length: 14 }, (_, i) => { const ts = t - (13 - i) * DAY; return { ts, m: Math.round((state.days[dayKey(ts)] || { ms: 0 }).ms / 60000) }; });
  const maxM = Math.max(state.settings.goalMin, ...days14.map(d => d.m));
  const ahead = Array.from({ length: 7 }, (_, i) => { const a = dayStart(t) + i * DAY; return cards.filter(([, c]) => c.reps > 0 && (i === 0 ? c.due < a + DAY : c.due >= a && c.due < a + DAY)).length; });
  const maxA = Math.max(1, ...ahead), wd = ts => new Date(ts - 6 * 3600000).toLocaleDateString('nl-NL', { weekday: 'narrow' });
  const weak = weakestConcept(state);
  return `<div class="top"><div class="brand">${LOGO}<b>Inzicht</b></div></div>
    <div class="tiles"><div class="card stat"><b>${prod.length}</b><span>van ${totalWords} woorden geleerd</span></div>
      <div class="card stat"><b>${solid}</b><span>zitten stevig</span></div>
      <div class="card stat"><b>${streak(state, t)}</b><span>dagen op rij</span></div>
      <div class="card stat"><b>${totalMin} min</b><span>in totaal geoefend</span></div></div>
    <p class="small soft" style="margin:12px 2px 0">${state.log.length} antwoorden opgeslagen${state.speak?.length ? `, ${state.speak.length} keer uitspraak geoefend` : ''}</p>
    <div class="sec">Grammatica: waar je staat</div><div class="card">
      ${concepts.length ? concepts.map(([c, v]) => { const p = Math.round(100 / (1 + Math.exp(-v.theta)));
        return `<div class="bar"><b>${h(LABELS[c][0])}</b><span class="small soft">${v.n} antwoorden</span><div class="track"><i class="${p < 45 ? 'low' : p < 65 ? 'mid' : ''}" style="width:${p}%"></i></div></div>`; }).join('')
        : '<p class="soft small">Nog geen gegevens</p>'}</div>
    <div class="sec">Lastigste woorden en zinnen</div><div class="card">${hard.length ? `<div class="words">${hard.map(([id, c]) => { const i = itemOf(id);
      return `<div class="word"><button class="say mini" data-act="say" data-text="${h(i.full || i.es)}">${ICON.say}</button><span class="es">${h(i.full || i.es)}</span><span class="nl">${c.lapses}x fout</span></div>`; }).join('')}</div>
      <button class="btn ghost" style="margin-top:14px" data-act="weak">Oefen deze</button>` : '<p class="soft small">Nog geen fouten</p>'}</div>
    <div class="sec">Minuten per dag, laatste twee weken</div><div class="card"><div class="cols">${days14.map(d =>
      `<div><i class="${d.m >= state.settings.goalMin ? 'goal' : ''}" style="height:${d.m / maxM * 80}%"></i>${wd(d.ts)}</div>`).join('')}</div></div>
    <div class="sec">Herhalingen de komende week</div><div class="card"><div class="cols">${ahead.map((n, i) =>
      `<div>${n || ''}<i style="height:${n / maxA * 70}%"></i>${wd(t + i * DAY)}</div>`).join('')}</div></div>${nav('stats')}`;
}

/* ---------- Instellingen ---------- */
function settingsView() {
  const s = state.settings, v = voice();
  return `<div class="top"><div class="brand">${LOGO}<b>Instellingen</b></div></div><div class="card">
    <div class="set"><span>Dagdoel</span><select data-set="goalMin">${[5, 10, 15, 20, 30].map(m => `<option value="${m}" ${s.goalMin === m ? 'selected' : ''}>${m} minuten</option>`).join('')}</select></div>
    <div class="set"><span>Geluid</span><select data-set="sound"><option value="1" ${s.sound ? 'selected' : ''}>Aan</option><option value="" ${s.sound ? '' : 'selected'}>Uit</option></select></div>
    <div class="set"><span>Geluidjes</span><select data-set="sfx"><option value="1" ${s.sfx !== false ? 'selected' : ''}>Aan</option><option value="" ${s.sfx === false ? 'selected' : ''}>Uit</option></select></div>
    ${SR ? `<div class="set"><span>Spreekoefeningen</span><select data-set="speak"><option value="1" ${s.speak !== false ? 'selected' : ''}>Aan</option><option value="" ${s.speak === false ? 'selected' : ''}>Uit</option></select></div>` : ''}
    <div class="set"><span>Spaanse stem</span><select data-set="voice">${voices.length ? voices.map(x => `<option value="${h(x.name)}" ${v === x ? 'selected' : ''}>${h(x.name)} (${h(x.lang)})</option>`).join('') : '<option>Geen Spaanse stem gevonden</option>'}</select></div>
    <div class="set"><span>Spreektempo</span><input type="range" min="0.6" max="1.1" step="0.05" value="${s.rate}" data-set="rate"></div>
    <button class="btn ghost" style="margin-top:14px" data-act="say" data-text="buenas noches">Test de stem</button></div>
    <div class="sec">Bellen met Tigre</div><div class="card">
      <div class="set"><span>API-sleutel${getKey() ? ' (opgeslagen)' : ''}</span><input type="password" class="keyfield" data-set="apikey" autocomplete="off" placeholder="sk-ant-..."></div>
      <div class="set"><span>Model</span><select data-set="callModel">${MODELS.map(([id, name]) => `<option value="${id}" ${callModel() === id ? 'selected' : ''}>${h(name)}</option>`).join('')}</select></div>
      ${getKey() ? '<button class="btn ghost" style="margin-top:14px" data-act="key-clear">Sleutel wissen</button>' : ''}</div>
    <div class="sec">Je voortgang</div><div class="card" style="display:grid;gap:12px">
      <button class="btn ghost" data-act="export">Reservekopie opslaan</button>
      <button class="btn ghost" data-act="import">Reservekopie terugzetten</button>
      <button class="btn ghost" data-act="reset" style="color:var(--bad)">${view.confirmReset ? 'Zeker weten? Tik nog een keer' : 'Alles wissen en opnieuw beginnen'}</button></div>${nav('settings')}`;
}

/* ---------- Tekenen en bediening ---------- */
const VIEWS = { home, session: sessionView, done: doneView, unit: unitView, dialog: dialogView, story: dialogView, call: callView, stats: statsView, settings: settingsView };
function render() { app.innerHTML = VIEWS[view.name](); }

const ACT = {
  go: el => go(el.dataset.to),
  start: () => startSession('auto'),
  review: () => startSession('review'),
  weak: () => startSession('weak'),
  redo: el => startSession({ lesson: el.dataset.key }),
  startl: el => startSession('auto', el.dataset.key),
  story: el => go('story', { unit: +el.dataset.unit, answers: {} }),
  unit: el => go('unit', { unit: +el.dataset.unit }),
  dialog: el => go('dialog', { unit: +el.dataset.unit, answers: {} }),
  say: el => speak(el.dataset.text),
  'key-clear': () => { setKey(''); render(); },
  'call-start': el => callStart(+el.dataset.i),
  'call-mic': () => callHear(),
  'call-open': el => go('call', { log: +el.dataset.i }),
  'call-list': () => go('call'),
  'call-copy': async el => { const logs = state.callLogs || [], text = el.dataset.i === 'all' ? logs.map(callText).join('\n\n---\n\n') : callText(logs[+el.dataset.i]);
    try { await navigator.clipboard.writeText(text); view.copied = true; } catch { view.copied = false; } render(); },
  'call-nl': () => { call.nl = !call.nl; render(); },
  'call-send': () => { const f = app.querySelector('.callfield'); if (f) callSay(f.value); },
  'call-end': () => callEnd(),
  'call-new': () => { call = null; render(); },
  'call-close': () => { call = null; go('home'); },
  mic: () => listen(),
  quit: () => { synth?.cancel(); player?.pause(); commit(); go('home'); },
  next: () => { if (ses.q.kind === 'speak' || ses.q.kind === 'match') ses.cleared++; commit(); nextQ(); },
  override: () => { if (!ses.pending) return; ses.pending.counted = ses.counted = ses.res = { ok: true, kind: 'exact' }; ses.first = null; ses.combo = (ses.combo || 0) + 1; SFX.ok(); render(); },
  hint: el => { ses.q.hinted = true; ses.gloss = el.dataset.w + ' = ' + (gloss(el.dataset.w) || '?'); render(); },
  mpick: el => matchPick(el.dataset.side, +el.dataset.i),
  rec: () => record(),
  replay: () => { player?.pause(); synth?.cancel(); player = new Audio(ses.sp.url); player.play(); },
  again: () => { ses.sp = null; render(); record(); },
  nospeak: () => { rec?.stop(); const n = ses.queue.filter(e => e.speak).length + 1; ses.queue = ses.queue.filter(e => !e.speak); ses.total -= n; nextQ(); },
  pick: el => submit(ses.q.options[+el.dataset.i]),
  check: () => submit(ses.q.kind === 'type' ? app.querySelector('.field').value : ses.built.map(i => ses.q.tiles[i]).join(' ')),
  key: el => { const f = app.querySelector('.field'), a = f.selectionStart, c = el.dataset.c; f.value = f.value.slice(0, a) + c + f.value.slice(f.selectionEnd); f.focus(); f.setSelectionRange(a + 1, a + 1); },
  tile: el => { SFX.tap(); ses.built.push(+el.dataset.i); if (ses.q.lang === 'es') speak(ses.q.tiles[+el.dataset.i]); render(); },
  untile: el => { ses.built.splice(+el.dataset.k, 1); render(); },
  'toggle-nl': () => { view.nl = !view.nl; render(); },
  playall: () => { const u = UNITS.find(x => x.id === view.unit), name = view.name, lines = (name === 'story' ? u.story : u.dialog).lines.map(l => l[l.length - 2]); const go = i => { if (i < lines.length && view.name === name) speak(lines[i], () => go(i + 1)); }; go(0); },
  dq: el => { view.answers[+el.dataset.i] = +el.dataset.k; render(); },
  'dialog-done': () => { const list = view.name === 'story' ? (state.stories = state.stories || []) : state.dialogs; if (!list.includes(view.unit)) list.push(view.unit); save(state); synth?.cancel(); player?.pause(); go('home'); },
  export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' })); a.download = `poco-a-poco-${dayKey(now())}.json`; a.click(); },
  import: () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/json'; i.onchange = async () => { try { const d = JSON.parse(await i.files[0].text()); if (!d.cards || !d.log) throw 0; state = Object.assign(blank(), d); save(state); go('home'); } catch { alert('Dit bestand is geen reservekopie van Poco a poco.'); } }; i.click(); },
  reset: () => { if (!view.confirmReset) { view.confirmReset = true; return render(); } state = blank(); save(state); go('home'); },
};
app.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el && !el.disabled && ACT[el.dataset.act]) ACT[el.dataset.act](el); });
app.addEventListener('change', e => {
  const k = e.target.dataset.set; if (!k) return;
  const v = e.target.value;
  if (k === 'apikey') { if (v.trim()) setKey(v); return render(); }   // de sleutel staat los van de voortgang en zit niet in de reservekopie
  state.settings[k] = k === 'goalMin' ? +v : k === 'rate' ? +v : ['sound', 'sfx', 'speak'].includes(k) ? !!v : v;
  save(state); render();
});
document.addEventListener('keydown', e => {
  if (view.name === 'call' && e.key === 'Enter' && e.target.classList?.contains('callfield')) { e.preventDefault(); return ACT['call-send'](); }
  if (view.name !== 'session') return;
  const q = ses.q;
  if (e.key === 'Enter') { e.preventDefault(); if (q.kind === 'speak') { if (ses.sp?.done) ACT.next(); } else if (q.kind === 'match') { if (ses.m.left === 0) ACT.next(); } else if (ses.phase === 'fb' || q.kind === 'intro') ACT.next(); else if (q.kind !== 'mc') ACT.check(); }
  else if (q.kind === 'mc' && ses.phase === 'ask' && e.target.tagName !== 'INPUT' && /^[1-9]$/.test(e.key) && q.options[e.key - 1]) submit(q.options[e.key - 1]);
});

navigator.storage?.persist?.(); // vraag de browser de voortgang niet zelf op te ruimen
// App naar de achtergrond of weggeveegd: verwerk een antwoord dat nog op Verder wachtte.
document.addEventListener('visibilitychange', () => { if (document.hidden) commit(); });
window.addEventListener('pagehide', () => commit());
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
render();
window.poco = { get ses() { return ses; }, get state() { return state; } }; // voor foutzoeken in de console

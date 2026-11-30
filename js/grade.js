// Nakijken van getypte antwoorden en labelen van de foutsoort.
import { FORM2LEMMA, FORMS, ALLFORMS } from './verbs.js';

export const norm = s => s.toLowerCase().replace(/[¿?¡!.,;:"“”()]/g, ' ').replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim();
export const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

export function lev(a, b) {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

export const LABELS = {
  'GEN-ART': ['Lidwoord en geslacht', 'Elk Spaans zelfstandig naamwoord is mannelijk (el, un) of vrouwelijk (la, una). Leer het lidwoord mee met het woord.'],
  'AGR-ADJ': ['Uitgang past niet', 'Een bijvoeglijk naamwoord krijgt het geslacht en getal van het woord waar het bij hoort: -o, -a, -os, -as.'],
  'AGR-VERB': ['Verkeerde persoon', 'De uitgang van het werkwoord zegt wie het doet. Kijk bij wie de zin hoort: yo, tú, él, nosotros, vosotros of ellos.'],
  'SER-ESTAR': ['Ser of estar', 'Ser zegt wat iets is (identiteit, herkomst, beroep, karakter). Estar zegt hoe of waar iets is (toestand, plaats).'],
  'HAY-ESTAR': ['Hay of está', 'Hay = er is, er zijn (iets onbepaalds: un, una, dos). Está/están = is/zijn op een plek (iets bepaalds: el, la, mi).'],
  'PRO-SUBJ': ['Onderwerp mag weg', 'In het Spaans laat je yo, tú enzovoort meestal weg; de uitgang zegt al wie het is.'],
  'PERS-A': ['Persoonlijke a', 'Voor een persoon als lijdend voorwerp komt a: Veo a María.'],
  'PREP': ['Voorzetsel', 'Voorzetsels vertaal je niet één op één. Leer ze mee met het werkwoord of de vaste verbinding.'],
  'POR-PARA': ['Por of para', 'Para = doel of bestemming. Por = oorzaak, ruil, duur of route.'],
  'WORD-ORDER': ['Woordvolgorde', 'De woorden kloppen, de volgorde niet. Let op: het bijvoeglijk naamwoord staat meestal achter het zelfstandig naamwoord.'],
  'LEX-SPLIT': ['Twee woorden voor één', 'Het Nederlands heeft hier één woord, het Spaans twee. Saber = iets weten of kunnen, conocer = iemand of een plek kennen.'],
  'GUSTAR': ['Gustar', 'Me gusta = het bevalt mij. Gusta bij enkelvoud of een werkwoord, gustan bij meervoud. De persoon is me, te, le, nos, os, les.'],
  'TENER-STATE': ['Tener in plaats van zijn', 'Leeftijd, honger, dorst, kou en warmte heb je in het Spaans: tengo 20 años, tengo hambre.'],
  'CONJ-STEM': ['Onregelmatige vorm', 'Dit werkwoord verandert van stam of heeft een eigen vorm. Die moet je apart onthouden.'],
  'OBJ-PRON': ['Plaats van lo/la', 'Lo, la, los, las staan vóór het vervoegde werkwoord: lo veo.'],
  'NEG': ['Ontkenning', 'No staat direct voor het werkwoord. Met nada, nadie, nunca erachter blijft no staan: no tengo nada.'],
  'REFL': ['Wederkerend werkwoord', 'Dit werkwoord heeft me, te, se, nos, os, se nodig: me levanto.'],
  'PRET': ['Vorm van de indefinido', 'Regelmatig: hablé, hablaste, habló, hablamos, hablasteis, hablaron en comí, comiste, comió, comimos, comisteis, comieron. Veel gebruikte werkwoorden hebben een eigen stam: tuve, hice, fui.'],
  'IMPF-INDEF': ['Imperfecto of indefinido', 'Imperfecto (hablaba, comía) beschrijft de achtergrond, een gewoonte of hoe iets was. Indefinido (hablé, comí) vertelt wat er op één moment gebeurde.'],
  'GERUND': ['Estar + gerundio', 'Wat nu bezig is: estar + -ando of -iendo. Estoy trabajando, está comiendo. Nooit met ser en nooit met de infinitief.'],
  'IMPER': ['Gebiedende wijs', 'Tú: de hij-vorm van het presens (habla, come). Vosotros: -r wordt -d (hablad). Usted: -ar krijgt -e, -er en -ir krijgen -a (hable, coma). Onregelmatig: di, haz, pon, sal, ven.'],
  'COMPAR': ['Vergelijken', 'Más ... que, menos ... que, tan ... como. Beter en slechter zijn mejor en peor, niet más bueno of más malo.'],
  'IND-OBJ': ['Le, les en se lo', 'Aan iemand is le of les, ook voor een vrouw. Bij twee voornaamwoorden komt eerst de persoon, dan het ding: me lo, te la. Le of les voor lo, la, los, las wordt se: se lo doy.'],
  'TU-USTED': ['Tú of usted', 'Usted (u) krijgt de werkwoordsvorm van él en ella, en su in plaats van tu. Ustedes krijgt de vorm van ellos.'],
  'REL': ['Betrekkelijk que', 'Die en dat midden in een zin is bijna altijd que, ook bij personen: la chica que trabaja aquí. Que mag nooit weg.'],
  'PAST-CHOICE': ['Welke verleden tijd', 'Hoy, esta semana, ya: pretérito perfecto (he comido). Ayer, el año pasado: indefinido (comí).'],
  'MUY-MUCHO': ['Muy of mucho', 'Muy staat voor een bijvoeglijk naamwoord of bijwoord (muy grande). Mucho hoort bij een zelfstandig naamwoord of werkwoord (mucho trabajo).'],
  'POSS': ['Bezittelijk voornaamwoord', 'Mi, tu, su, nuestro, vuestro richten zich naar wat je bezit: mis libros, nuestra casa.'],
  'DEMO': ['Este, ese, aquel', 'Este = deze hier, ese = die daar, aquel = die ver weg. Ze krijgen geslacht en getal van het woord.'],
  'NUM': ['Getallen', 'Getallen moet je vaak horen en zeggen. Let op uno, un, una en op de tientallen.'],
  'AUX': ['Hulpwerkwoord', 'De voltooide tijd maak je altijd met haber: he ido, has comido. Nooit met ser, estar of tener.'],
  'FRASE': ['Vaste uitdrukking', 'Dit is een vaste uitdrukking. Die leer je als geheel, niet woord voor woord.'],
  'FUT-COND': ['Futuro of condicional', 'Futuro (hablaré) zegt wat zal gebeuren, condicional (hablaría) wat zou gebeuren. Beide: de hele infinitief plus de uitgang, met dezelfde eigen stammen (tendr-, har-, podr-, dir-).'],
  'SI': ['Zin met si', 'Na si (als) staat het presens, nooit de futuro of de subjuntivo: si tengo tiempo, te llamaré.'],
  'PLUSC': ['Pluscuamperfecto', 'Wat al gebeurd was vóór een ander moment in het verleden: había, habías, había, habíamos, habíais, habían plus het deelwoord.'],
  'SUBJ': ['Subjuntivo of indicatief', 'Na een wens, gevoel, twijfel of doel met que (quiero que, me alegra que, no creo que, para que) en na cuando over de toekomst komt de subjuntivo. Na een feit of zekerheid (creo que, es verdad que) de indicatief.'],
  'IMPER-NEG': ['Ontkennende gebiedende wijs', 'Een verbod maak je met no plus de subjuntivo: no hables, no comas, no habléis. De bevestigende vorm (habla, come) kan hier niet.'],
  'IMPER-PRON': ['Voornaamwoord bij gebiedende wijs', 'Bevestigend plak je het voornaamwoord achter het werkwoord (dímelo, cómpralo). Ontkennend staat het ervoor (no me lo digas).'],
  'INDIR': ['Indirecte rede', 'Dice que plus indicatief geeft door wat iemand zegt, pregunta si of pregunta plus vraagwoord wat iemand vraagt. Een doorgegeven opdracht krijgt de subjuntivo: dice que vengas.'],
  'REL-PREP': ['Betrekkelijke zin met voorzetsel', 'Het voorzetsel staat vóór het betrekkelijk voornaamwoord, met lidwoord: la chica con la que trabajo, el piso en el que vivo. Bij een plaats kan donde, bij een persoon quien.'],
  'SE-IMP': ['Onpersoonlijk se', 'Se plus de hij-vorm zegt wat "men" doet: se come bien. Hoort er een meervoud bij, dan staat het werkwoord in het meervoud: se venden pisos.'],
  'PERIF': ['Werkwoordcombinatie', 'Llevar en seguir krijgen het gerundio (llevo un año estudiando, sigo trabajando). Dejar de, volver a, ponerse a en acabar de krijgen de infinitief. Ook met infinitief: estar a punto de, llegar a, acabar por, soler. Met gerundio: ir (va mejorando) en acabar (acabó aceptando).'],
  'CAMBIO': ['Worden', 'Ponerse: stemming of uiterlijk van het moment. Volverse: blijvende verandering van karakter. Hacerse: beroep of overtuiging, door eigen toedoen. Quedarse: de toestand waarin je achterblijft. Llegar a ser: na een lange weg. Convertirse en: iets heel anders worden, met een zelfstandig naamwoord.'],
  'CONN': ['Verbindingswoord', 'Aunque = hoewel, sin embargo = toch, en cambio = daarentegen, a pesar de = ondanks, por eso en por lo tanto = daarom. Formeler: no obstante = echter, dado que en puesto que = aangezien, por consiguiente = bijgevolg, en definitiva = kortom.'],
  'SUBJ-IMPF': ['Imperfecto de subjuntivo', 'Staat de hoofdzin in het verleden of in de condicional (quería que, me pidió que, me gustaría que), dan staat ook de subjuntivo in het verleden: viniera, tuvieras, fuéramos. Ook na como si, en na ojalá bij een wens die nu niet waar is.'],
  'SUBJ-COMP': ['Voltooide subjuntivo', 'Haya venido is de subjuntivo van wat al gebeurd is: espero que hayas llegado bien. Hubiera venido is hetzelfde vanuit het verleden, of iets wat niet gebeurd is: ojalá hubiera venido.'],
  'SI-IRREAL': ['Irreële zin met si', 'Nu niet waar of onwaarschijnlijk: si + imperfecto de subjuntivo, dan condicional (si tuviera tiempo, iría). Niet gebeurd in het verleden: si hubiera sabido, habría venido. Na si staat nooit de condicional.'],
  'COMP-TENSE': ['Futuro of condicional compuesto', 'Habré terminado = ik zal klaar zijn vóór een moment in de toekomst, of een vermoeden over wat gebeurd is. Habría terminado = ik zou klaar zijn geweest.'],
  'INDIR-PAST': ['Indirecte rede in het verleden', 'Na dijo que schuiven de tijden op: presens wordt imperfecto, perfecto en indefinido worden pluscuamperfecto, futuro wordt condicional, een opdracht wordt imperfecto de subjuntivo. Hoy, mañana en aquí schuiven mee.'],
  'SUBJ-CONJ': ['Voegwoord met subjuntivo', 'A no ser que, a menos que, con tal de que, en caso de que en siempre que (mits) krijgen altijd de subjuntivo. Aunque en por mucho que krijgen de subjuntivo als iets niet vaststaat of er niet toe doet, de indicatief bij een feit.'],
  'REL-SUBJ': ['Betrekkelijke zin met subjuntivo', 'Weet je niet of de persoon of het ding bestaat (busco a alguien que sepa, no hay nadie que pueda), dan subjuntivo. Ken je het al (conozco a alguien que sabe), dan indicatief.'],
  'CUYO': ['Cuyo', 'Cuyo = wiens, waarvan. Het richt zich naar het woord dat erachter staat, niet naar de bezitter: la autora cuyos libros leo. Er komt geen lidwoord achter.'],
  'PASIVA': ['Lijdende vorm', 'Ser + deelwoord is de handeling (la ley fue aprobada por el parlamento), estar + deelwoord het resultaat (la ley está aprobada). Het deelwoord richt zich naar het onderwerp. In gewone taal liever se: se aprobó la ley.'],
  'PREP-VERB': ['Werkwoord met vast voorzetsel', 'Het voorzetsel hoort bij het werkwoord en is vaak anders dan in het Nederlands: soñar con, contar con, depender de, darse cuenta de, insistir en, fijarse en, negarse a.'],
  'LO': ['Lo als nadruk', 'Lo + bijvoeglijk naamwoord maakt er een begrip van: lo bueno = het goede. Lo que = wat, datgene wat. Lo de = dat van. Lo + bijvoeglijk naamwoord + que = hoe: no sabes lo difícil que es.'],
  'DIMIN': ['Verkleinen en vergroten', '-ito en -illo maken klein of lief (un ratito, un besito), -ón en -azo groot of heftig (un peliculón, un cochazo), -ísimo is heel erg. Let op de spelling: poco, poquito; amigo, amiguito.'],
  'REGISTRO': ['Register', 'Formeel schrijf je met usted, de condicional en vaste formules (Estimado señor, le ruego que, atentamente). Onder vrienden met tú en spreektaal (guay, mola, curro). Meng ze niet.'],
  'ACCENT': ['Accent', 'Het accent verandert hier de betekenis of de vorm. Gebruik de knoppen onder het invoerveld.'],
  'TYPO': ['Tikfout', 'Bijna goed, let op de spelling.'],
  'OVERIG': ['Niet goed', ''],
};
// Foutsoorten die als grammaticaonderwerp worden bijgehouden.
export const GRAMMAR = new Set(Object.keys(LABELS).filter(c => !['TYPO', 'OVERIG', 'PRO-SUBJ'].includes(c)));

const ART = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'del', 'al']);
const PRON = new Set(['yo', 'tú', 'él', 'ella', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'usted', 'ustedes']);
const REFL = new Set(['me', 'te', 'se', 'nos', 'os']);
const stem = t => strip(t).replace(/(os|as|es|o|a|e|s)$/, '');

const CAMBIO = ['poner', 'volver', 'hacer', 'quedar']; // ponerse, volverse, hacerse, quedarse
const IND = ['pres', 'pret', 'impf', 'fut', 'cond'];
const TRIGGER = ['que', 'ojalá', 'cuando', 'quizás', 'aunque', 'donde', 'como'];
const verbsOf = t => (ALLFORMS[t] || []).map(f => f[0]);
// B2: werkwoorden met een vast voorzetsel, en werkwoorden die een indirecte rede inleiden.
const PREPVERB = { soñar: 'con', contar: 'con', conformar: 'con', pelear: 'con', depender: 'de', burlar: 'de', fiar: 'de', despedir: 'de', arrepentir: 'de',
  acordar: 'de', enterar: 'de', quejar: 'de', enamorar: 'de', encargar: 'de', insistir: 'en', fijar: 'en', confiar: 'en', consistir: 'en', tardar: 'en',
  negar: 'a', oponer: 'a', renunciar: 'a', enfrentar: 'a', acostumbrar: 'a', dedicar: 'a', atrever: 'a', referir: 'a' };
const PREPS = new Set(['a', 'al', 'de', 'del', 'en', 'con', 'por', 'para']);
const REPORT = ['decir', 'preguntar', 'contar', 'comentar', 'asegurar', 'explicar', 'prometer', 'contestar', 'avisar', 'informar', 'anunciar', 'afirmar',
  'declarar', 'negar', 'reconocer', 'advertir'];
const LINK = ['que', 'si', 'qué', 'cuándo', 'dónde', 'cómo', 'quién', 'cuánto'];
const isPart = t => !!t && (ALLFORMS[t.replace(/[oa]s?$/, 'o')] || []).some(f => f[1] === 'part'); // ook aprobada, detenidos
// Staat op plaats i het vaste voorzetsel van een werkwoord dat er hooguit drie woorden voor staat?
function fixedPrep(et, i) {
  const p = et[i] === 'del' ? 'de' : et[i] === 'al' ? 'a' : et[i];
  return et.slice(Math.max(0, i - 3), i).some(t => verbsOf(t).some(v => PREPVERB[v] === p)) ||
    (p === 'de' && et[i - 1] === 'cuenta' && et.some(t => verbsOf(t).includes('dar'))); // darse cuenta de
}
// Staat er voor plaats i een verleden vorm van zeggen of vragen, met que, si of een vraagwoord ertussen?
function reported(et, i) {
  const k = et.findIndex((t, j) => j < i && (ALLFORMS[t] || []).some(f => REPORT.includes(f[0]) && (f[1] === 'pret' || f[1] === 'impf')));
  return k >= 0 && et.slice(k + 1, i).some(t => LINK.includes(t));
}
// B1: zelfde werkwoord in een andere wijs of in futuro of condicional. et: de goede zin in woorden, i: plaats van het woord.
function moodCode(g, e, et, i) {
  const tenses = (t, v) => (ALLFORMS[t] || []).filter(f => f[0] === v).map(f => f[1]);
  for (const v of new Set(verbsOf(e))) {
    const tg = tenses(g, v), te = tenses(e, v);
    if (!tg.length) continue;
    // B2: imperfecto de subjuntivo tegenover een andere tijd, en de samengestelde tijden met haber.
    const comp = v === 'haber' && isPart(et[i + 1]), si = et.indexOf('si');
    if (te.includes('subjI') !== tg.includes('subjI')) return si >= 0 && et[si - 1] !== 'como' ? 'SI-IRREAL' : comp ? 'SUBJ-COMP' : 'SUBJ-IMPF';
    if (comp && te.includes('subj') !== tg.includes('subj')) return 'SUBJ-COMP';
    if (comp && [tg, te].some(a => a.includes('fut') || a.includes('cond')) && !tg.some(t => te.includes(t))) return 'COMP-TENSE';
    const subj = (a, b) => a.includes('subj') && !b.includes('subj') && b.some(t => IND.includes(t));
    if (subj(te, tg) || subj(tg, te)) {
      if (et.some(t => TRIGGER.includes(t))) return 'SUBJ';
      if (subj(te, tg) && (et[i - 1] === 'no' || et[i - 2] === 'no')) return 'IMPER-NEG';
    }
    const fc = a => a.some(t => t === 'fut' || t === 'cond');
    if ((fc(tg) || fc(te)) && !tg.some(t => te.includes(t))) return 'FUT-COND';
  }
  return null;
}

function pairCode(g, e, et = [], i = 0) {
  if (PREPS.has(g) && PREPS.has(e) && fixedPrep(et, i)) return 'PREP-VERB';
  if (ART.has(g) && ART.has(e)) return 'GEN-ART';
  if (/^cuy[oa]s?$/.test(e)) return 'CUYO';
  const lg = FORM2LEMMA[g], le = FORM2LEMMA[e];
  // B2: ser tegenover estar voor een deelwoord, in een zin met por of met ser in de indefinido (fue aprobada).
  const se = t => verbsOf(t).find(v => v === 'ser' || v === 'estar'), sg = se(g), sx = se(e);
  if (sg && sx && sg !== sx && isPart(et[i + 1]) && (et.includes('por', i + 2) || (ALLFORMS[e] || []).some(f => f[0] === 'ser' && f[1] === 'pret'))) return 'PASIVA';
  if (et.some(t => REFL.has(t)) && verbsOf(g).some(a => CAMBIO.includes(a) && verbsOf(e).some(b => CAMBIO.includes(b) && a !== b)) &&
    !verbsOf(g).some(a => verbsOf(e).includes(a))) return 'CAMBIO';
  if (/^gustan?$/.test(g) && /^gustan?$/.test(e)) return 'GUSTAR';
  if (le === 'haber' && ['ser', 'estar', 'tener'].includes(lg)) return 'AUX';
  if (lg && le) {
    const both = [lg, le].sort().join('/');
    if (both === 'estar/ser') return 'SER-ESTAR';
    if (both === 'conocer/saber') return 'LEX-SPLIT';
    if ((lg === 'tener' && (le === 'ser' || le === 'estar')) || (le === 'tener' && (lg === 'ser' || lg === 'estar'))) return 'TENER-STATE';
    if (lg === le) return 'AGR-VERB';
  }
  if ((g === 'hay' && le === 'estar') || (e === 'hay' && lg === 'estar')) return 'HAY-ESTAR';
  if ([g, e].sort().join('/') === 'para/por') return 'POR-PARA';
  if (/^much[oa]s?$/.test(g) && e === 'muy' || /^much[oa]s?$/.test(e) && g === 'muy') return 'MUY-MUCHO';
  if (/^gustan?$/.test(g) && /^gustan?$/.test(e)) return 'GUSTAR';
  if (strip(g) === strip(e)) return 'ACCENT';
  // B2: zelfde werkwoord in een andere tijd na dijo que, preguntó si.
  if (reported(et, i) && verbsOf(e).some(v => { const tn = t => (ALLFORMS[t] || []).filter(f => f[0] === v).map(f => f[1]), a = tn(g); return a.length && !a.some(t => tn(e).includes(t)); })) return 'INDIR-PAST';
  const mood = moodCode(g, e, et, i);
  if (mood) return mood;
  const fg = FORMS[g], fe = FORMS[e]; // zelfde werkwoord in een andere tijd of persoon
  if (fg && fe && fg[0] === fe[0] && !(lg && le)) {
    const tenses = [fg[1], fe[1]].sort().join('/');
    return tenses === 'impf/pret' ? 'IMPF-INDEF' : tenses === 'pres/pret' ? 'PRET' : 'AGR-VERB';
  }
  if (le && lev(g, e) <= 3 && g[0] === e[0]) return FORM2LEMMA[e] && !lg ? 'CONJ-STEM' : 'AGR-VERB';
  if (g.length > 2 && stem(g) === stem(e)) return 'AGR-ADJ';
  return null;
}

function classify(g, e) {
  const gt = g.split(' '), et = e.split(' ');
  if (gt.length === et.length) {
    const diffs = gt.map((t, i) => [t, et[i], i]).filter(([a, b]) => a !== b);
    for (const [a, b, i] of diffs) { const c = pairCode(a, b, et, i); if (c) return c; }
    if ([...gt].sort().join(' ') === [...et].sort().join(' ')) return 'WORD-ORDER';
  }
  if (gt.length === et.length - 1) {
    const missing = et.find((t, i) => gt.join(' ') === et.filter((_, j) => j !== i).join(' '));
    if (PREPS.has(missing) && fixedPrep(et, et.indexOf(missing))) return 'PREP-VERB';
    if (missing === 'a') return 'PERS-A';
    if (missing === 'no') return 'NEG';
    if (REFL.has(missing)) return 'REFL';
    if (ART.has(missing)) return 'GEN-ART';
  }
  // he comido tegenover comí
  const has = (ts, tense) => ts.some(t => FORMS[t] && FORMS[t][1] === tense);
  if ((has(gt, 'part') && has(et, 'pret')) || (has(gt, 'pret') && has(et, 'part'))) return 'PAST-CHOICE';
  return 'OVERIG';
}

// given: wat de leerling typte. expected: lijst goede antwoorden (eerste is het modelantwoord).
// opts.lexicon: Set van alle bekende Spaanse woordvormen. opts.wrong: {fout antwoord: code}.
export function gradeEs(given, expected, opts = {}) {
  const g = norm(given), exp = expected.map(norm), lex = opts.lexicon || new Set();
  if (!g) return { ok: false, code: 'OVERIG' };
  if (exp.includes(g)) return { ok: true, kind: 'exact' };
  if (opts.wrong && opts.wrong[g]) return { ok: false, code: opts.wrong[g] };

  // Onderwerp erbij gezet: goed, met stijlopmerking.
  for (const e of exp) {
    const et = e.split(' ');
    const without = g.split(' ').filter(t => !(PRON.has(t) && !et.includes(t))).join(' ');
    if (without !== g && without === e) return { ok: true, kind: 'pronoun', code: 'PRO-SUBJ' };
  }
  // Alleen accenten of ñ verschillen.
  for (const e of exp) {
    if (strip(g) !== strip(e)) continue;
    const gt = g.split(' '), et = e.split(' ');
    const meaning = gt.some((t, i) => t !== et[i] && (lex.has(t) || t === 'ano'));
    return meaning ? { ok: false, code: 'ACCENT' } : { ok: true, kind: 'accent', code: 'ACCENT' };
  }
  // Tikfout: één teken in één woord van minstens 5 letters, niet in de uitgang, geen bestaand woord.
  for (const e of exp) {
    const gt = g.split(' '), et = e.split(' ');
    if (gt.length !== et.length) continue;
    const diffs = gt.map((t, i) => [t, et[i]]).filter(([a, b]) => a !== b);
    if (diffs.length !== 1) continue;
    const [a, b] = diffs[0];
    if (b.length < 5 || lex.has(a) || lev(a, b) !== 1) continue;
    const head = Math.max(a.length, b.length) - 1;
    if (a.slice(0, head) === b.slice(0, head)) continue; // verschil zit in de uitgang
    return { ok: true, kind: 'typo', code: 'TYPO' };
  }
  // Fout: label tegen het dichtstbijzijnde goede antwoord.
  const best = exp.reduce((x, e) => lev(g, e) < lev(g, x) ? e : x, exp[0]);
  return { ok: false, code: classify(g, best) };
}

const nlNorm = s => norm(s).replace(/^(de|het|een|'t) /, '').replace(/^(om )?te /, '');
export function gradeNl(given, expected) {
  const g = nlNorm(given), exp = expected.map(nlNorm);
  if (!g) return { ok: false, code: 'OVERIG' };
  if (exp.includes(g)) return { ok: true, kind: 'exact' };
  for (const e of exp) {
    const d = lev(g, e);
    if ((e.length >= 5 && d === 1) || (e.length >= 10 && d === 2)) return { ok: true, kind: 'typo', code: 'TYPO' };
  }
  return { ok: false, code: 'OVERIG' };
}

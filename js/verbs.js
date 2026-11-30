// Werkwoordsvormen (presens) om fouten in persoon of werkwoordkeuze te herkennen.
const IRR = {
  ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
  estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
  tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
  ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
  querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
  poder: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
  hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
  saber: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
  conocer: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
  venir: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
  salir: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
  poner: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
  decir: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
  ver: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
  dar: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
  preferir: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
  entender: ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entendéis', 'entienden'],
  pensar: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
  empezar: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
  volver: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
  dormir: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
  jugar: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
  pedir: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
  traer: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
  cerrar: ['cierro', 'cierras', 'cierra', 'cerramos', 'cerráis', 'cierran'],
  coger: ['cojo', 'coges', 'coge', 'cogemos', 'cogéis', 'cogen'],
  conducir: ['conduzco', 'conduces', 'conduce', 'conducimos', 'conducís', 'conducen'],
  haber: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  costar: ['cuesto', 'cuestas', 'cuesta', 'costamos', 'costáis', 'cuestan'],
  acostar: ['acuesto', 'acuestas', 'acuesta', 'acostamos', 'acostáis', 'acuestan'],
  repetir: ['repito', 'repites', 'repite', 'repetimos', 'repetís', 'repiten'],
  seguir: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
  recordar: ['recuerdo', 'recuerdas', 'recuerda', 'recordamos', 'recordáis', 'recuerdan'],
  encontrar: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'],
  contar: ['cuento', 'cuentas', 'cuenta', 'contamos', 'contáis', 'cuentan'],
  sonar: ['sueno', 'suenas', 'suena', 'sonamos', 'sonáis', 'suenan'],
  probar: ['pruebo', 'pruebas', 'prueba', 'probamos', 'probáis', 'prueban'],
  aprobar: ['apruebo', 'apruebas', 'aprueba', 'aprobamos', 'aprobáis', 'aprueban'],
  doler: ['duelo', 'dueles', 'duele', 'dolemos', 'doléis', 'duelen'],
  devolver: ['devuelvo', 'devuelves', 'devuelve', 'devolvemos', 'devolvéis', 'devuelven'],
  envolver: ['envuelvo', 'envuelves', 'envuelve', 'envolvemos', 'envolvéis', 'envuelven'],
  morir: ['muero', 'mueres', 'muere', 'morimos', 'morís', 'mueren'],
  perder: ['pierdo', 'pierdes', 'pierde', 'perdemos', 'perdéis', 'pierden'],
  calentar: ['caliento', 'calientas', 'calienta', 'calentamos', 'calentáis', 'calientan'],
  recomendar: ['recomiendo', 'recomiendas', 'recomienda', 'recomendamos', 'recomendáis', 'recomiendan'],
  nacer: ['nazco', 'naces', 'nace', 'nacemos', 'nacéis', 'nacen'],
  crecer: ['crezco', 'creces', 'crece', 'crecemos', 'crecéis', 'crecen'],
  parecer: ['parezco', 'pareces', 'parece', 'parecemos', 'parecéis', 'parecen'],
  traducir: ['traduzco', 'traduces', 'traduce', 'traducimos', 'traducís', 'traducen'],
  // B1
  conseguir: ['consigo', 'consigues', 'consigue', 'conseguimos', 'conseguís', 'consiguen'],
  desaparecer: ['desaparezco', 'desapareces', 'desaparece', 'desaparecemos', 'desaparecéis', 'desaparecen'],
  recoger: ['recojo', 'recoges', 'recoge', 'recogemos', 'recogéis', 'recogen'],
  encender: ['enciendo', 'enciendes', 'enciende', 'encendemos', 'encendéis', 'encienden'],
  hervir: ['hiervo', 'hierves', 'hierve', 'hervimos', 'hervís', 'hierven'],
  remover: ['remuevo', 'remueves', 'remueve', 'removemos', 'removéis', 'remueven'],
  sentir: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'],
  confiar: ['confío', 'confías', 'confía', 'confiamos', 'confiáis', 'confían'],
  convencer: ['convenzo', 'convences', 'convence', 'convencemos', 'convencéis', 'convencen'],
  enviar: ['envío', 'envías', 'envía', 'enviamos', 'enviáis', 'envían'],
  colgar: ['cuelgo', 'cuelgas', 'cuelga', 'colgamos', 'colgáis', 'cuelgan'],
  mentir: ['miento', 'mientes', 'miente', 'mentimos', 'mentís', 'mienten'],
  despedir: ['despido', 'despides', 'despide', 'despedimos', 'despedís', 'despiden'],
  convertir: ['convierto', 'conviertes', 'convierte', 'convertimos', 'convertís', 'convierten'],
  atender: ['atiendo', 'atiendes', 'atiende', 'atendemos', 'atendéis', 'atienden'],
  exigir: ['exijo', 'exiges', 'exige', 'exigimos', 'exigís', 'exigen'],
  arrepentir: ['arrepiento', 'arrepientes', 'arrepiente', 'arrepentimos', 'arrepentís', 'arrepienten'],
  valer: ['valgo', 'vales', 'vale', 'valemos', 'valéis', 'valen'],
  acordar: ['acuerdo', 'acuerdas', 'acuerda', 'acordamos', 'acordáis', 'acuerdan'],
  agradecer: ['agradezco', 'agradeces', 'agradece', 'agradecemos', 'agradecéis', 'agradecen'],
  llover: ['lluevo', 'llueves', 'llueve', 'llovemos', 'llovéis', 'llueven'],
  // B2
  invertir: ['invierto', 'inviertes', 'invierte', 'invertimos', 'invertís', 'invierten'],
  proponer: ['propongo', 'propones', 'propone', 'proponemos', 'proponéis', 'proponen'],
  oponer: ['opongo', 'opones', 'opone', 'oponemos', 'oponéis', 'oponen'],
  mantener: ['mantengo', 'mantienes', 'mantiene', 'mantenemos', 'mantenéis', 'mantienen'],
  detener: ['detengo', 'detienes', 'detiene', 'detenemos', 'detenéis', 'detienen'],
  advertir: ['advierto', 'adviertes', 'advierte', 'advertimos', 'advertís', 'advierten'],
  desmentir: ['desmiento', 'desmientes', 'desmiente', 'desmentimos', 'desmentís', 'desmienten'],
  referir: ['refiero', 'refieres', 'refiere', 'referimos', 'referís', 'refieren'],
  negar: ['niego', 'niegas', 'niega', 'negamos', 'negáis', 'niegan'],
  rogar: ['ruego', 'ruegas', 'ruega', 'rogamos', 'rogáis', 'ruegan'],
  soñar: ['sueño', 'sueñas', 'sueña', 'soñamos', 'soñáis', 'sueñan'],
  soler: ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'],
  demostrar: ['demuestro', 'demuestras', 'demuestra', 'demostramos', 'demostráis', 'demuestran'],
  defender: ['defiendo', 'defiendes', 'defiende', 'defendemos', 'defendéis', 'defienden'],
  rendir: ['rindo', 'rindes', 'rinde', 'rendimos', 'rendís', 'rinden'],
  elegir: ['elijo', 'eliges', 'elige', 'elegimos', 'elegís', 'eligen'],
  reconocer: ['reconozco', 'reconoces', 'reconoce', 'reconocemos', 'reconocéis', 'reconocen'],
  reducir: ['reduzco', 'reduces', 'reduce', 'reducimos', 'reducís', 'reducen'],
  proteger: ['protejo', 'proteges', 'protege', 'protegemos', 'protegéis', 'protegen'],
  acoger: ['acojo', 'acoges', 'acoge', 'acogemos', 'acogéis', 'acogen'],
  dirigir: ['dirijo', 'diriges', 'dirige', 'dirigimos', 'dirigís', 'dirigen'],
  fingir: ['finjo', 'finges', 'finge', 'fingimos', 'fingís', 'fingen'],
  construir: ['construyo', 'construyes', 'construye', 'construimos', 'construís', 'construyen'],
  destruir: ['destruyo', 'destruyes', 'destruye', 'destruimos', 'destruís', 'destruyen'],
  sustituir: ['sustituyo', 'sustituyes', 'sustituye', 'sustituimos', 'sustituís', 'sustituyen'],
  ampliar: ['amplío', 'amplías', 'amplía', 'ampliamos', 'ampliáis', 'amplían'],
  fiar: ['fío', 'fías', 'fía', 'fiamos', 'fiais', 'fían'],
  llamarse: ['me llamo', 'te llamas', 'se llama', 'nos llamamos', 'os llamáis', 'se llaman'],
};
const REG = ['hablar', 'trabajar', 'estudiar', 'vivir', 'comer', 'beber', 'leer', 'escribir', 'aprender',
  'comprar', 'cocinar', 'escuchar', 'mirar', 'llamar', 'tomar', 'necesitar', 'desayunar', 'cenar',
  'caminar', 'viajar', 'bailar', 'cantar', 'llevar', 'usar', 'buscar', 'pagar', 'abrir', 'vender',
  'comprender', 'correr', 'subir', 'recibir', 'descansar', 'visitar', 'preguntar', 'ayudar', 'esperar',
  'entrar', 'llegar', 'terminar', 'practicar', 'limpiar', 'nadar', 'tocar', 'ganar', 'pasar', 'quedar',
  'levantar', 'duchar', 'gustar', 'apetecer', 'deber', 'creer', 'responder', 'decidir', 'compartir',
  'girar', 'invitar', 'mandar', 'contestar', 'cargar', 'dejar', 'prestar', 'explicar', 'regalar', 'enseñar', 'guardar',
  'añadir', 'mezclar', 'echar', 'cruzar', 'encantar', 'interesar', 'olvidar', 'romper', 'reservar', 'pasear', 'acabar',
  'funcionar', 'suspender', 'celebrar', 'mejorar', 'cambiar', 'mudar', 'jubilar',
  // B1
  'prometer', 'ahorrar', 'intentar', 'cumplir', 'cuidar', 'reciclar', 'gastar', 'cancelar', 'avisar', 'facturar', 'aparcar',
  'solicitar', 'cobrar', 'contratar', 'despegar', 'aterrizar', 'robar', 'denunciar', 'alojar', 'ocurrir', 'informar', 'asustar',
  'tirar', 'ordenar', 'respetar', 'desear', 'discutir', 'apagar', 'fumar', 'relajar', 'recuperar', 'quemar', 'alegrar', 'molestar',
  'preocupar', 'enfadar', 'enamorar', 'soportar', 'sorprender', 'dudar', 'opinar', 'depender', 'equivocar', 'descargar', 'conectar',
  'publicar', 'borrar', 'arreglar', 'comentar', 'asegurar', 'enterar', 'alquilar', 'firmar', 'brindar', 'permitir', 'sacar',
  'matricular', 'repasar', 'concentrar', 'entregar', 'rellenar', 'divorciar', 'quejar', 'solucionar', 'superar', 'atrever',
  'disfrutar', 'avanzar',
  // B2
  'negociar', 'aceptar', 'rechazar', 'comportar', 'perdonar', 'aguantar', 'tratar', 'heredar', 'donar', 'repartir', 'arriesgar', 'renunciar',
  'operar', 'contagiar', 'curar', 'adelgazar', 'engordar', 'inventar', 'descubrir', 'desarrollar', 'crear', 'lamentar', 'aprovechar',
  'desperdiciar', 'evitar', 'declarar', 'anunciar', 'afirmar', 'difundir', 'contaminar', 'aumentar', 'condenar', 'demandar', 'obligar',
  'dominar', 'encargar', 'valorar', 'votar', 'fundar', 'emigrar', 'adaptar', 'integrar', 'escapar', 'acostumbrar', 'montar', 'fracasar',
  'llorar', 'lograr', 'insistir', 'fijar', 'tardar', 'consistir', 'burlar', 'disculpar', 'pelear', 'enfrentar', 'dedicar', 'conformar',
  'admitir', 'coincidir', 'decepcionar', 'destacar', 'sobrar', 'impresionar', 'adjuntar', 'comunicar', 'molar', 'currar', 'flipar', 'meter'];
const END = {
  ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
  er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
  ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
};
export const conjugate = v => IRR[v] || END[v.slice(-2)].map(e => v.slice(0, -2) + e);

export const FORM2LEMMA = {};
for (const v of REG) for (const f of conjugate(v)) FORM2LEMMA[f] = v;
for (const v in IRR) for (const f of IRR[v]) FORM2LEMMA[f.split(' ').pop()] = v === 'llamarse' ? 'llamar' : v;

// Overige tijden (A2): indefinido, imperfecto, deelwoord, gerundio en bevestigende gebiedende wijs.
const PRET = {
  ser: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], ir: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
  dar: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'], ver: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
};
const PSTEM = { tener: 'tuv', estar: 'estuv', poder: 'pud', poner: 'pus', saber: 'sup', hacer: 'hic', querer: 'quis', venir: 'vin',
  decir: 'dij', traer: 'traj', conducir: 'conduj', traducir: 'traduj', haber: 'hub',
  proponer: 'propus', oponer: 'opus', mantener: 'mantuv', detener: 'detuv', reducir: 'reduj' };
const STEM3 = { dormir: 'durm', morir: 'mur', pedir: 'pid', repetir: 'repit', seguir: 'sigu', preferir: 'prefir',
  sentir: 'sint', hervir: 'hirv', mentir: 'mint', despedir: 'despid', convertir: 'convirt', conseguir: 'consigu', arrepentir: 'arrepint',
  invertir: 'invirt', advertir: 'advirt', desmentir: 'desmint', referir: 'refir', rendir: 'rind', elegir: 'elig' }; // hij/zij-vormen en gerundio
const IMPF = {
  ser: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], ir: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
  ver: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
};
const PART = { hacer: 'hecho', ver: 'visto', escribir: 'escrito', volver: 'vuelto', devolver: 'devuelto', envolver: 'envuelto',
  poner: 'puesto', decir: 'dicho', abrir: 'abierto', romper: 'roto', morir: 'muerto',
  proponer: 'propuesto', oponer: 'opuesto', descubrir: 'descubierto' };
const GER = { decir: 'diciendo', venir: 'viniendo', poder: 'pudiendo', ir: 'yendo' };
const IMP = { decir: 'di', hacer: 'haz', poner: 'pon', salir: 'sal', venir: 'ven', tener: 'ten', ir: 've', ser: 'sé',
  proponer: 'propón', oponer: 'opón', mantener: 'mantén', detener: 'detén' };
const USTED = { ir: 'vaya', ser: 'sea', estar: 'esté', dar: 'dé', saber: 'sepa', haber: 'haya' };
// B1: futuro en condicional (eigen stam) en presente de subjuntivo (eigen stam of eigen vormen).
const FSTEM = { tener: 'tendr', poner: 'pondr', salir: 'saldr', venir: 'vendr', valer: 'valdr', poder: 'podr', saber: 'sabr', haber: 'habr',
  querer: 'querr', hacer: 'har', decir: 'dir', proponer: 'propondr', oponer: 'opondr', mantener: 'mantendr', detener: 'detendr' };
const SUBJ = { ser: 'se', ir: 'vay', saber: 'sep', haber: 'hay',
  estar: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'], dar: ['dé', 'des', 'dé', 'demos', 'deis', 'den'] };
const soft = s => s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c'); // spelling voor een e: busqué, llegué, empecé

// Alle vormen van een infinitief per tijd. imp: tú, vosotros, usted, ustedes.
// subj: presente de subjuntivo; de ontkennende gebiedende wijs gebruikt dezelfde vormen (no hables, no habléis).
// De pluscuamperfecto is de imperfecto van haber plus het deelwoord.
// B2: subjI is de imperfecto de subjuntivo op -ra, gemaakt van de zij-vorm van de indefinido (hablaron, hablara).
// De samengestelde tijden zijn een vorm van haber (habré, habría, haya, hubiera) plus het deelwoord.
export function forms(v) {
  const s = v.slice(0, -2), ar = v.endsWith('ar'), vow = !ar && /[aeo]$/.test(s), uir = /[^gq]uir$/.test(v), p = PSTEM[v], t = STEM3[v] || s;
  const pres = conjugate(v), yo = pres[0].slice(0, -1);
  const pret = PRET[v]
    || (p && [p + 'e', p + 'iste', (v === 'hacer' ? 'hiz' : p) + 'o', p + 'imos', p + 'isteis', p + (p.endsWith('j') ? 'eron' : 'ieron')])
    || (ar && [soft(s) + 'é', s + 'aste', s + 'ó', s + 'amos', s + 'asteis', s + 'aron'])
    || (vow && [s + 'í', s + 'íste', s + 'yó', s + 'ímos', s + 'ísteis', s + 'yeron'])
    || (uir && [s + 'í', s + 'iste', s + 'yó', s + 'imos', s + 'isteis', s + 'yeron']) // construyó
    || [s + 'í', s + 'iste', t + 'ió', s + 'imos', s + 'isteis', t + 'ieron'];
  const impf = IMPF[v] || (ar ? ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'] : ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']).map(e => s + e);
  const part = PART[v] || s + (ar ? 'ado' : vow ? 'ído' : 'ido');
  const ger = GER[v] || (ar ? s + 'ando' : vow || uir ? s + 'yendo' : t + 'iendo');
  const ud = USTED[v] || (ar ? soft(yo) + 'e' : yo + 'a');
  const f = FSTEM[v] || v;
  const fut = ['é', 'ás', 'á', 'emos', 'éis', 'án'].map(e => f + e), cond = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map(e => f + e);
  // Subjuntivo: stam van de ik-vorm. Bij een klinkerwissel (pienso, vuelvo, pido) houden nosotros en vosotros de gewone stam of die van STEM3.
  const change = yo === pres[1].slice(0, -2) && yo !== s, wide = !change || uir ? yo : v.endsWith('ir') ? t : s;
  const own = SUBJ[v], se = ar ? ['e', 'es', 'e', 'emos', 'éis', 'en'] : ['a', 'as', 'a', 'amos', 'áis', 'an'];
  const subj = Array.isArray(own) ? own : se.map((e, i) => own ? own + e : (ar ? soft(i === 3 || i === 4 ? wide : yo) : i === 3 || i === 4 ? wide : yo) + e);
  const r = pret[5].slice(0, -3), ra = r.slice(0, -1) + (r.endsWith('a') ? 'á' : 'é'); // hablaron: habla-, habláramos
  const subjI = [r + 'ra', r + 'ras', r + 'ra', ra + 'ramos', r + 'rais', r + 'ran'];
  return { pres, pret, impf, part: [part], ger: [ger], imp: [IMP[v] || pres[2], v.slice(0, -1) + 'd', ud, ud === 'dé' ? 'den' : ud + 'n'], fut, cond, subj, subjI };
}

// QUIET: wel herkend in de lesstof, niet gebruikt voor foutlabels (casa en corto zijn ook gewone woorden).
const QUIET = ['casar', 'cortar', 'pelar'];
export const VERBS = new Set([...REG, ...Object.keys(IRR).filter(v => !v.endsWith('se')), ...QUIET]);
export const FORMS = {}; // vorm -> [infinitief, tijd]; bij dubbele vormen wint de eerste (presens)
export const ALLFORMS = {}; // vorm -> alle [infinitief, tijd]: hable is gebiedende wijs en subjuntivo
const PLAIN = {};        // vorm zonder accenten -> infinitieven
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
for (const v of VERBS) {
  for (const [tense, fs] of Object.entries({ inf: [v], ...forms(v) })) for (const f of fs) {
    if (!QUIET.includes(v)) { FORMS[f] ||= [v, tense]; (ALLFORMS[f] ||= []).push([v, tense]); }
    (PLAIN[plain(f)] ||= new Set()).add(v);
  }
}
// Infinitieven bij een woordvorm, ook met een voornaamwoord eraan vast (levántate, dámelo, buscándolas).
export function lemmas(token) {
  const m = token.match(/^(.{2,}?)((?:me|te|se|nos|os)?(?:l[oae]s?)?)$/);
  return [...(PLAIN[plain(token)] || []), ...(m && m[2] && PLAIN[plain(m[1])] || [])];
}

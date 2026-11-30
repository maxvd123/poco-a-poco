// Units 9 tot en met 22 (A1). Zelfde opbouw als a1a.js.
export default [
  {
    id: 9, title: 'Wat je wilt en waarom', goal: 'Zeggen wat je wilt doen en waarom',
    intro: `<p><b>Querer</b> is "willen". De <b>e</b> van de stam wordt <b>ie</b>, behalve bij nosotros en vosotros.</p>
<table><tr><td>yo</td><td><b>quiero</b></td></tr><tr><td>tú</td><td><b>quieres</b></td></tr><tr><td>él, ella</td><td><b>quiere</b></td></tr><tr><td>nosotros</td><td><b>queremos</b></td></tr><tr><td>vosotros</td><td><b>queréis</b></td></tr><tr><td>ellos</td><td><b>quieren</b></td></tr></table>
<ul><li>Na querer komt direct het hele werkwoord, zonder "te" of een voorzetsel: <i>Quiero viajar</i>. Het staat ook meteen achter querer, niet aan het eind van de zin: <i>Quiero comprar un coche</i>.</li>
<li><b>¿Por qué?</b> (twee woorden, accent) = waarom. <b>Porque</b> (één woord) = omdat. Na porque blijft de volgorde gewoon: <i>porque quiero vivir en España</i>.</li>
<li><b>Para</b> + heel werkwoord = om te: <i>Trabajo para viajar</i>.</li></ul>`,
    lessons: [
      {
        w: [['querer', 'willen', { alt: ['houden van'], n: 'Quiero, quieres, quiere: de e wordt ie.' }], ['viajar', 'reizen'], ['bailar', 'dansen'], ['cantar', 'zingen'], ['nadar', 'zwemmen'],
          ['mañana', 'morgen']],
        s: [['Quiero viajar a España.', 'Ik wil naar Spanje reizen.'], ['¿Quieres bailar?', 'Wil je dansen?'], ['Ana quiere cantar.', 'Ana wil zingen.'], ['Queremos nadar hoy.', 'Wij willen vandaag zwemmen.'],
          ['¿Queréis cenar en casa?', 'Willen jullie thuis eten?'], ['Ellos quieren comprar un coche.', 'Zij willen een auto kopen.', { c: 'WORD-ORDER' }], ['Mañana quiero estudiar.', 'Morgen wil ik studeren.']],
        c: [['Yo ___ viajar.', 'quiero', 'Ik wil reizen.', ['quiero', 'quieres', 'quiere'], { c: 'AGR-VERB' }],
          ['Nosotros ___ bailar.', 'queremos', 'Wij willen dansen.', ['queremos', 'quieremos', 'queréis'], { c: 'CONJ-STEM', why: 'Bij nosotros en vosotros blijft de e gewoon: queremos, queréis.' }],
          ['Quiero ___ español.', 'aprender', 'Ik wil Spaans leren.', ['aprender', 'aprendo', 'a aprender'], { c: 'PREP', wrong: { aprendo: 'AGR-VERB' }, why: 'Na querer komt direct het hele werkwoord, zonder a.' }],
          ['¿Vosotros ___ cantar?', 'queréis', 'Willen jullie zingen?', ['queremos', 'queréis', 'quieren'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['¿por qué?', 'waarom?', { n: 'Twee woorden, met accent.' }], ['porque', 'omdat', { alt: ['want'], n: 'Eén woord, zonder accent.' }], ['para', 'om te', { alt: ['voor', 'om'] }],
          ['necesitar', 'nodig hebben', { alt: ['moeten hebben'] }], ['el dinero', 'het geld'], ['el viaje', 'de reis']],
        s: [['¿Por qué estudias español?', 'Waarom studeer je Spaans?'], ['Estudio español porque quiero vivir en España.', 'Ik studeer Spaans omdat ik in Spanje wil wonen.', { c: 'WORD-ORDER' }],
          ['Trabajo para comprar una casa.', 'Ik werk om een huis te kopen.', { c: 'POR-PARA' }], ['Necesito dinero para viajar.', 'Ik heb geld nodig om te reizen.', { c: 'POR-PARA' }],
          ['Quiero aprender español para hablar con Ana.', 'Ik wil Spaans leren om met Ana te praten.', { c: 'POR-PARA' }], ['¿Por qué no comes carne?', 'Waarom eet je geen vlees?'],
          ['Necesitamos un coche para el viaje.', 'Wij hebben een auto nodig voor de reis.', { c: 'POR-PARA' }]],
        c: [['Estudio ___ quiero aprender.', 'porque', 'Ik studeer omdat ik wil leren.', ['porque', 'por qué', 'para'], { c: 'POR-PARA', wrong: { 'por qué': 'ACCENT' }, why: 'Omdat is porque, als één woord. Por qué met accent is de vraag.' }],
          ['Trabajo ___ comprar un coche.', 'para', 'Ik werk om een auto te kopen.', ['para', 'porque', 'por'], { c: 'POR-PARA', why: 'Een doel met een heel werkwoord erachter: para.' }],
          ['¿___ no bebes café?', 'Por qué', 'Waarom drink je geen koffie?', ['Por qué', 'Porque', 'Para'], { c: 'POR-PARA', wrong: { porque: 'ACCENT' }, why: 'De vraag is ¿por qué?, twee woorden.' }],
          ['Necesito dinero ___ el viaje.', 'para', 'Ik heb geld nodig voor de reis.', ['para', 'por', 'porque'], { c: 'POR-PARA', why: 'Waar iets voor bestemd is: para.' }]],
      },
      {
        w: [['jugar', 'spelen', { n: 'Een sport of spel. Juego, juegas, juega: de u wordt ue. Jugar al fútbol.' }], ['el fútbol', 'het voetbal', { alt: ['voetbal'] }],
          ['tocar', 'spelen (instrument)', { alt: ['spelen', 'bespelen', 'aanraken'], n: 'Een instrument bespeel je met tocar, niet met jugar.' }], ['la guitarra', 'de gitaar'],
          ['el fin de semana', 'het weekend', { alt: ['weekeinde'] }], ['descansar', 'uitrusten', { alt: ['rusten'] }]],
        s: [['Quiero jugar al fútbol.', 'Ik wil voetballen.', { x: ['al'] }], ['Luis toca la guitarra.', 'Luis speelt gitaar.'], ['El fin de semana quiero descansar.', 'In het weekend wil ik uitrusten.'],
          ['¿Juegas al fútbol mañana?', 'Voetbal je morgen?', { c: 'CONJ-STEM', x: ['al'] }], ['Ana quiere aprender a tocar la guitarra.', 'Ana wil gitaar leren spelen.'],
          ['El fin de semana no trabajamos.', 'In het weekend werken wij niet.'], ['Toco la guitarra porque quiero cantar.', 'Ik speel gitaar omdat ik wil zingen.']],
        c: [['Yo ___ al fútbol.', 'juego', 'Ik voetbal.', ['juego', 'jugo', 'juega'], { c: 'CONJ-STEM', why: 'De u van jugar wordt ue: juego.' }],
          ['Ana ___ la guitarra.', 'toca', 'Ana speelt gitaar.', ['toca', 'juega', 'toco'], { c: 'LEX-SPLIT', wrong: { juega: 'LEX-SPLIT' }, why: 'Spelen op een instrument is tocar. Jugar is voor sport en spel.' }],
          ['Quiero ___ el fin de semana.', 'descansar', 'Ik wil in het weekend uitrusten.', ['descansar', 'descanso', 'descansas'], { c: 'AGR-VERB', why: 'Na quiero blijft het werkwoord heel: descansar.' }],
          ['Ellos ___ jugar.', 'quieren', 'Zij willen spelen.', ['quiere', 'queréis', 'quieren'], { c: 'AGR-VERB' }]],
      },
    ],
    dialog: {
      title: 'Plannen voor het weekend',
      lines: [['Luis', 'Ana, ¿quieres jugar al fútbol mañana?', 'Ana, wil je morgen voetballen?'], ['Ana', 'No, gracias. Mañana quiero descansar.', 'Nee, bedankt. Morgen wil ik uitrusten.'],
        ['Luis', '¿Por qué? ¿Trabajas mucho?', 'Waarom? Werk je veel?'], ['Ana', 'Sí, trabajo mucho porque necesito dinero para un viaje.', 'Ja, ik werk veel omdat ik geld nodig heb voor een reis.'],
        ['Luis', '¿Un viaje? ¿Con Tom?', 'Een reis? Met Tom?'], ['Ana', 'Sí. Queremos viajar a Barcelona para nadar y bailar.', 'Ja. We willen naar Barcelona reizen om te zwemmen en te dansen.']],
      q: [['Waarom werkt Ana veel?', ['Ze heeft geld nodig voor een reis', 'Ze wil een auto kopen', 'Ze wil niet voetballen'], 0], ['Wat wil Ana morgen doen?', ['Voetballen', 'Uitrusten', 'Dansen'], 1]],
    },
  },
  {
    id: 10, title: 'Wat er is en waar', goal: 'Zeggen wat er in een stad is en waar het is',
    intro: `<p>Het Nederlands gebruikt "is" voor twee dingen die het Spaans uit elkaar houdt.</p>
<ul><li><b>Hay</b> = er is, er zijn. Voor iets onbepaalds: met <i>un, una</i>, een getal of niets. <i>Hay un banco. Hay dos hoteles.</i> Hay verandert nooit.</li>
<li><b>Está, están</b> = is, zijn op een plek. Voor iets bepaalds: met <i>el, la, mi</i> of een naam. <i>El banco está en la plaza.</i></li></ul>
<table><tr><td>yo</td><td><b>estoy</b></td></tr><tr><td>tú</td><td><b>estás</b></td></tr><tr><td>él, ella</td><td><b>está</b></td></tr><tr><td>nosotros</td><td><b>estamos</b></td></tr><tr><td>vosotros</td><td><b>estáis</b></td></tr><tr><td>ellos</td><td><b>están</b></td></tr></table>
<ul><li><b>Muy</b> staat voor een bijvoeglijk naamwoord: <i>muy grande</i>. <b>Mucho</b> hoort bij een zelfstandig naamwoord of een werkwoord: <i>mucho calor, mucha gente, llueve mucho</i>.</li>
<li>Het weer "doet" in het Spaans: <i>hace calor, hace frío, hace sol</i>.</li></ul>`,
    lessons: [
      {
        w: [['hay', 'er is', { alt: ['er zijn', 'er is of er zijn'], n: 'Ook voor meervoud: hay dos bancos.' }], ['el banco', 'de bank'], ['el supermercado', 'de supermarkt'],
          ['la farmacia', 'de apotheek'], ['el parque', 'het park'], ['la plaza', 'het plein']],
        s: [['Hay un banco en la calle.', 'Er is een bank in de straat.', { c: 'HAY-ESTAR' }], ['En la ciudad hay un parque grande.', 'In de stad is een groot park.', { c: 'HAY-ESTAR' }],
          ['¿Hay una farmacia aquí?', 'Is hier een apotheek?', { c: 'HAY-ESTAR' }], ['No hay supermercado en la plaza.', 'Er is geen supermarkt op het plein.', { c: 'HAY-ESTAR' }],
          ['Hay dos hoteles en la plaza.', 'Er zijn twee hotels op het plein.', { c: 'HAY-ESTAR', x: ['hoteles'] }], ['Hay muchos restaurantes en Madrid.', 'Er zijn veel restaurants in Madrid.', { x: ['muchos', 'restaurantes'] }],
          ['En mi calle hay una escuela.', 'In mijn straat is een school.', { c: 'HAY-ESTAR' }]],
        c: [['En la plaza ___ dos bancos.', 'hay', 'Op het plein zijn twee banken.', ['hay', 'son', 'es'], { c: 'HAY-ESTAR', why: 'Er is en er zijn is allebei hay.' }],
          ['Hay ___ farmacia en la calle.', 'una', 'Er is een apotheek in de straat.', ['una', 'la', 'un'], { c: 'HAY-ESTAR', wrong: { la: 'HAY-ESTAR', un: 'GEN-ART' }, why: 'Na hay komt un, una of een getal, niet el of la.' }],
          ['¿___ un parque aquí?', 'Hay', 'Is hier een park?', ['Hay', 'Es', 'Tiene'], { c: 'HAY-ESTAR' }]],
      },
      {
        w: [['estar', 'zijn (waar of hoe)', { alt: ['zijn', 'zich bevinden'], n: 'Estoy, estás, está, estamos, estáis, están.' }], ['cerca', 'dichtbij', { alt: ['vlakbij', 'in de buurt'] }], ['lejos', 'ver', { alt: ['ver weg'] }],
          ['el centro', 'het centrum'], ['la estación', 'het station'], ['allí', 'daar']],
        s: [['El banco está en el centro.', 'De bank is in het centrum.', { c: 'HAY-ESTAR' }], ['¿Dónde está la farmacia?', 'Waar is de apotheek?', { c: 'HAY-ESTAR' }], ['La estación está cerca.', 'Het station is dichtbij.'],
          ['Estamos en el parque.', 'Wij zijn in het park.'], ['¿Dónde estáis?', 'Waar zijn jullie?'], ['Los hoteles están lejos.', 'De hotels zijn ver weg.'], ['El supermercado está allí.', 'De supermarkt is daar.']],
        c: [['La farmacia ___ en la plaza.', 'está', 'De apotheek is op het plein.', ['está', 'hay', 'es'], { c: 'HAY-ESTAR', why: 'La farmacia is een bepaalde apotheek en je zegt waar die is: está.' }],
          ['___ una estación en el centro.', 'Hay', 'Er is een station in het centrum.', ['Hay', 'Está', 'Es'], { c: 'HAY-ESTAR', why: 'Una estación is onbepaald: er is een station. Dan hay.' }],
          ['Ana y Luis ___ en Madrid.', 'están', 'Ana en Luis zijn in Madrid.', ['está', 'están', 'son'], { c: 'SER-ESTAR', why: 'Waar iemand is, zeg je met estar. Twee personen: están.' }],
          ['¿Dónde ___ el hotel?', 'está', 'Waar is het hotel?', ['está', 'hay', 'es'], { c: 'HAY-ESTAR' }]],
      },
      {
        w: [['hace calor', 'het is warm', { alt: ['het is heet'] }], ['hace frío', 'het is koud'], ['hace sol', 'de zon schijnt', { alt: ['het is zonnig'] }], ['llueve', 'het regent'],
          ['el tiempo', 'het weer', { alt: ['de tijd', 'weer'], n: 'Betekent ook tijd.' }], ['la gente', 'de mensen', { alt: ['mensen', 'het volk'], n: 'Enkelvoud in het Spaans: la gente es.' }]],
        s: [['Hoy hace mucho calor.', 'Vandaag is het erg warm.', { c: 'MUY-MUCHO' }], ['En Madrid hace frío.', 'In Madrid is het koud.'], ['¿Qué tiempo hace hoy?', 'Wat voor weer is het vandaag?'],
          ['Hoy llueve mucho.', 'Vandaag regent het veel.', { c: 'MUY-MUCHO' }], ['La ciudad es muy grande.', 'De stad is heel groot.', { c: 'MUY-MUCHO' }],
          ['Hay mucha gente en la plaza.', 'Er zijn veel mensen op het plein.', { c: 'MUY-MUCHO', x: ['mucha'] }], ['Hoy hace sol y hay mucha gente en el parque.', 'Vandaag schijnt de zon en zijn er veel mensen in het park.', { x: ['mucha'] }]],
        c: [['Hace ___ calor.', 'mucho', 'Het is erg warm.', ['mucho', 'muy', 'mucha'], { c: 'MUY-MUCHO', why: 'Calor is een zelfstandig naamwoord (de warmte), dus mucho.' }],
          ['La plaza es ___ bonita.', 'muy', 'Het plein is heel mooi.', ['muy', 'mucho', 'mucha'], { c: 'MUY-MUCHO', why: 'Voor een bijvoeglijk naamwoord staat muy.' }],
          ['Hay ___ gente.', 'mucha', 'Er zijn veel mensen.', ['mucha', 'mucho', 'muy'], { c: 'MUY-MUCHO', why: 'La gente is vrouwelijk enkelvoud: mucha gente.' }],
          ['Hoy ___ frío.', 'hace', 'Het is koud vandaag.', ['hace', 'es', 'está'], { c: 'FRASE', why: 'Het weer zeg je met hace: hace frío, hace calor, hace sol.' }]],
      },
    ],
    dialog: {
      title: 'Op zoek naar een apotheek',
      lines: [['Tom', 'Perdón, ¿hay una farmacia cerca?', 'Sorry, is er een apotheek in de buurt?'], ['Luis', 'Sí, hay una en la plaza.', 'Ja, er is er een op het plein.'], ['Tom', '¿Y dónde está la plaza?', 'En waar is het plein?'],
        ['Luis', 'Está allí, en el centro. No está lejos.', 'Het is daar, in het centrum. Het is niet ver.'], ['Tom', 'Muchas gracias. ¡Hace mucho calor hoy!', 'Hartelijk dank. Het is erg warm vandaag!'],
        ['Luis', 'Sí, mucho. ¡Hasta luego!', 'Ja, erg. Tot ziens!']],
      q: [['Waar is de apotheek?', ['In het park', 'Op het plein', 'Bij het station'], 1], ['Waarom zegt Tom eerst "hay una farmacia" en daarna "dónde está la plaza"?', ['Hay voor iets onbepaalds, está voor de plek van iets bepaalds', 'Farmacia is vrouwelijk en plaza niet', 'Está is beleefder'], 0]],
    },
  },
  {
    id: 11, title: 'Hoe het met je gaat', goal: 'Zeggen hoe je je voelt, en ser en estar uit elkaar houden',
    intro: `<p>Het Spaans heeft twee werkwoorden voor "zijn".</p>
<table><tr><td><b>ser</b></td><td>wat iemand of iets is</td><td><i>Soy Ana. Es médico. Es simpático.</i></td></tr><tr><td><b>estar</b></td><td>hoe of waar iemand nu is</td><td><i>Estoy cansado. Está en Madrid.</i></td></tr></table>
<ul><li>Een toestand van dit moment (moe, ziek, blij, zenuwachtig) krijgt altijd <b>estar</b>. Nooit <i>soy cansado</i>.</li>
<li>Het woord past zich aan: <i>cansado, cansada, cansados, cansadas</i>.</li>
<li>Honger, dorst, slaap, kou en warmte <b>heb</b> je, met <b>tener</b>: <i>tengo hambre, tengo frío</i>. In het Nederlands zeg je "ik heb het koud", in het Spaans "ik heb kou".</li>
<li>Omdat hambre, sed, frío en calor zelfstandige naamwoorden zijn, hoort er <b>mucho</b> of <b>mucha</b> bij en geen muy: <i>tengo mucha hambre</i>.</li></ul>`,
    lessons: [
      {
        w: [['¿cómo estás?', 'hoe gaat het met je?', { alt: ['hoe gaat het', 'hoe is het met je', 'hoe gaat het met jou'] }], ['cansado', 'moe', { alt: ['vermoeid'] }], ['contento', 'blij', { alt: ['tevreden'] }],
          ['enfermo', 'ziek'], ['triste', 'verdrietig', { alt: ['droevig', 'triest'] }], ['nervioso', 'zenuwachtig', { alt: ['nerveus'] }]],
        s: [['Estoy cansado.', 'Ik ben moe.', { c: 'SER-ESTAR' }], ['¿Cómo estás, Luis?', 'Hoe gaat het met je, Luis?'], ['Ana está contenta.', 'Ana is blij.', { c: 'AGR-ADJ', x: ['contenta'] }],
          ['Estamos muy cansados.', 'Wij zijn heel moe.', { c: 'AGR-ADJ', x: ['cansados'] }], ['El niño está enfermo.', 'De jongen is ziek.', { c: 'SER-ESTAR' }], ['¿Estáis nerviosos?', 'Zijn jullie zenuwachtig?', { c: 'AGR-ADJ', x: ['nerviosos'] }],
          ['Hoy estoy un poco triste.', 'Vandaag ben ik een beetje verdrietig.', { c: 'SER-ESTAR' }]],
        c: [['Hoy ___ cansado.', 'estoy', 'Vandaag ben ik moe.', ['estoy', 'soy', 'tengo'], { c: 'SER-ESTAR', why: 'Moe zijn is een toestand van nu: estar.' }],
          ['Ana está ___.', 'cansada', 'Ana is moe.', ['cansado', 'cansada', 'cansadas'], { c: 'AGR-ADJ' }],
          ['¿Cómo ___?', 'estás', 'Hoe gaat het met je?', ['estás', 'eres', 'está'], { c: 'SER-ESTAR', why: '¿Cómo estás? vraagt hoe het gaat. ¿Cómo eres? vraagt wat voor iemand je bent.' }],
          ['Ellos ___ contentos.', 'están', 'Zij zijn blij.', ['están', 'son', 'está'], { c: 'SER-ESTAR' }]],
      },
      {
        w: [['tener', 'hebben', { n: 'Tengo, tienes, tiene, tenemos, tenéis, tienen.' }], ['el hambre', 'de honger', { alt: ['honger'], n: 'Vrouwelijk, maar met el, net als el agua: mucha hambre.' }], ['la sed', 'de dorst', { alt: ['dorst'] }],
          ['el sueño', 'de slaap', { alt: ['slaap', 'de droom'], n: 'Tengo sueño = ik heb slaap.' }], ['ahora', 'nu'], ['pero', 'maar']],
        s: [['Tengo hambre.', 'Ik heb honger.', { c: 'TENER-STATE' }], ['¿Tienes sed?', 'Heb je dorst?', { c: 'TENER-STATE' }], ['Tenemos mucha hambre.', 'Wij hebben erge honger.', { c: 'MUY-MUCHO' }],
          ['Los niños tienen sueño.', 'De kinderen hebben slaap.', { c: 'TENER-STATE', x: ['niños'] }], ['Tengo frío, pero no estoy enfermo.', 'Ik heb het koud, maar ik ben niet ziek.', { c: 'TENER-STATE' }],
          ['¿Tenéis calor?', 'Hebben jullie het warm?', { c: 'TENER-STATE' }], ['Ana tiene sed y quiere beber agua.', 'Ana heeft dorst en wil water drinken.']],
        c: [['___ hambre.', 'Tengo', 'Ik heb honger.', ['Tengo', 'Estoy', 'Soy'], { c: 'TENER-STATE', why: 'Honger heb je: tengo hambre.' }],
          ['¿___ frío?', 'Tienes', 'Heb je het koud?', ['Tienes', 'Estás', 'Eres'], { c: 'TENER-STATE', why: 'Nederlands: ik heb het koud. Spaans: ik heb kou, tengo frío.' }],
          ['Tengo ___ sed.', 'mucha', 'Ik heb erge dorst.', ['mucha', 'mucho', 'muy'], { c: 'MUY-MUCHO', why: 'Sed is een zelfstandig naamwoord en vrouwelijk: mucha sed. Muy kan hier niet.' }],
          ['Nosotros ___ sueño.', 'tenemos', 'Wij hebben slaap.', ['tenemos', 'estamos', 'tenéis'], { c: 'TENER-STATE' }]],
      },
      {
        w: [['ser', 'zijn (wat iets is)', { alt: ['zijn'], n: 'Soy, eres, es, somos, sois, son.' }], ['simpático', 'aardig', { alt: ['sympathiek', 'leuk', 'aardige'] }], ['joven', 'jong', { alt: ['jonge'] }],
          ['siempre', 'altijd'], ['la cama', 'het bed'], ['¿qué te pasa?', 'wat is er met je?', { alt: ['wat is er', 'wat heb je', 'wat is er aan de hand'] }]],
        s: [['Luis es simpático.', 'Luis is aardig.', { c: 'SER-ESTAR' }], ['Hoy Luis está triste.', 'Vandaag is Luis verdrietig.', { c: 'SER-ESTAR' }],
          ['Soy de Barcelona, pero ahora estoy en Madrid.', 'Ik kom uit Barcelona, maar nu ben ik in Madrid.', { c: 'SER-ESTAR' }], ['Ana es joven y siempre está contenta.', 'Ana is jong en ze is altijd blij.', { c: 'SER-ESTAR' }],
          ['Estoy enfermo y estoy en la cama.', 'Ik ben ziek en ik lig in bed.', { c: 'SER-ESTAR' }], ['¿Qué te pasa? ¿Estás cansada?', 'Wat is er met je? Ben je moe?', { x: ['cansada'] }],
          ['Carlos es médico y hoy está muy cansado.', 'Carlos is dokter en vandaag is hij heel moe.', { c: 'SER-ESTAR' }]],
        c: [['María ___ de España.', 'es', 'María komt uit Spanje.', ['es', 'está', 'tiene'], { c: 'SER-ESTAR', why: 'Herkomst is wat iemand is: ser.' }],
          ['María ___ en la cama.', 'está', 'María ligt in bed.', ['está', 'es', 'hay'], { c: 'SER-ESTAR', why: 'Waar iemand is: estar. Het Spaans zegt hier niet liggen of zitten.' }],
          ['Yo ___ profesor.', 'soy', 'Ik ben leraar.', ['soy', 'estoy'], { c: 'SER-ESTAR', why: 'Een beroep is wat je bent: ser.' }],
          ['Hoy ___ nervioso.', 'estoy', 'Vandaag ben ik zenuwachtig.', ['estoy', 'soy'], { c: 'SER-ESTAR', why: 'Hoy laat zien dat het om dit moment gaat: estar.' }]],
      },
    ],
    dialog: {
      title: 'Een zware dag',
      lines: [['Ana', 'Hola, Luis. ¿Cómo estás?', 'Hallo, Luis. Hoe gaat het met je?'], ['Luis', 'Hoy no estoy muy bien. Estoy cansado y tengo frío.', 'Vandaag gaat het niet zo goed. Ik ben moe en ik heb het koud.'],
        ['Ana', '¿Estás enfermo?', 'Ben je ziek?'], ['Luis', 'No, pero trabajo mucho y tengo sueño.', 'Nee, maar ik werk veel en ik heb slaap.'], ['Ana', '¿Tienes hambre? Tengo pan y fruta.', 'Heb je honger? Ik heb brood en fruit.'],
        ['Luis', 'Sí, tengo mucha hambre. ¡Gracias, eres muy simpática!', 'Ja, ik heb erge honger. Bedankt, je bent heel aardig!']],
      q: [['Wat is er met Luis?', ['Hij is ziek', 'Hij is moe en heeft het koud', 'Hij is verdrietig'], 1], ['Waarom zegt Luis "eres simpática" met ser en "estoy cansado" met estar?', ['Aardig is wat Ana is, moe is hoe Luis nu is', 'Ser is voor vrouwen, estar voor mannen', 'Dat mag je zelf kiezen'], 0]],
    },
  },
  {
    id: 12, title: 'Familie', goal: 'Over je familie vertellen, met mijn, jouw, zijn, ons en jullie',
    intro: `<p>Bezittelijke woorden richten zich naar <b>wat je bezit</b>, niet naar wie de bezitter is.</p>
<table><tr><td></td><td>één ding</td><td>meer dingen</td></tr><tr><td>mijn</td><td><b>mi</b></td><td><b>mis</b></td></tr><tr><td>jouw</td><td><b>tu</b></td><td><b>tus</b></td></tr><tr><td>zijn, haar, hun</td><td><b>su</b></td><td><b>sus</b></td></tr>
<tr><td>ons</td><td><b>nuestro, nuestra</b></td><td><b>nuestros, nuestras</b></td></tr><tr><td>jullie</td><td><b>vuestro, vuestra</b></td><td><b>vuestros, vuestras</b></td></tr></table>
<ul><li><b>Su</b> betekent zijn, haar en hun. Wie bedoeld is, blijkt uit de rest van het gesprek.</li>
<li>Alleen nuestro en vuestro hebben ook een vrouwelijke vorm: <i>nuestra casa, vuestra madre</i>.</li>
<li>Het mannelijk meervoud geldt ook voor een gemengde groep: <i>los padres</i> = de ouders, <i>los hermanos</i> = broers, of broers en zussen.</li></ul>`,
    lessons: [
      {
        w: [['el padre', 'de vader'], ['la madre', 'de moeder'], ['el hermano', 'de broer'], ['la hermana', 'de zus', { alt: ['zuster'] }], ['el hijo', 'de zoon'], ['la hija', 'de dochter']],
        s: [['Mi padre es profesor.', 'Mijn vader is leraar.'], ['Mi madre trabaja en un hospital.', 'Mijn moeder werkt in een ziekenhuis.'], ['Tengo un hermano y una hermana.', 'Ik heb een broer en een zus.'],
          ['¿Tienes hijos?', 'Heb je kinderen?', { x: ['hijos'] }], ['Tengo dos hijas.', 'Ik heb twee dochters.', { x: ['hijas'] }], ['Mi hermana vive en Barcelona.', 'Mijn zus woont in Barcelona.'],
          ['Mi hermano tiene diez años.', 'Mijn broer is tien jaar.', { c: 'TENER-STATE' }]],
        c: [['___ madre es española.', 'Mi', 'Mijn moeder is Spaans.', ['Mi', 'Yo', 'Me'], { c: 'POSS' }],
          ['Tengo ___ hermana.', 'una', 'Ik heb een zus.', ['un', 'una'], { c: 'GEN-ART' }],
          ['___ hijo de Ana tiene seis años.', 'El', 'De zoon van Ana is zes jaar.', ['El', 'La', 'Una'], { c: 'GEN-ART' }],
          ['Mi hija ___ ocho años.', 'tiene', 'Mijn dochter is acht jaar.', ['tiene', 'es', 'está'], { c: 'TENER-STATE', why: 'Leeftijd heb je: tiene ocho años.' }]],
      },
      {
        w: [['su', 'zijn, haar', { alt: ['zijn', 'haar', 'hun'], n: 'Ook hun. Eén woord voor alle drie.' }], ['sus', 'zijn, haar (meervoud)', { alt: ['zijn', 'haar', 'hun'] }], ['mis', 'mijn (meervoud)', { alt: ['mijn'] }],
          ['tus', 'jouw (meervoud)', { alt: ['jouw', 'je'] }], ['los padres', 'de ouders', { alt: ['ouders', 'de vaders'] }], ['el abuelo', 'de opa', { alt: ['grootvader'] }]],
        s: [['Su padre es de Madrid.', 'Zijn vader komt uit Madrid.', { c: 'POSS' }], ['Mis padres viven en los Países Bajos.', 'Mijn ouders wonen in Nederland.', { c: 'POSS' }], ['¿Dónde viven tus padres?', 'Waar wonen jouw ouders?', { c: 'POSS' }],
          ['Ana y su hermano estudian inglés.', 'Ana en haar broer studeren Engels.', { c: 'POSS' }], ['Mi abuelo tiene muchos libros.', 'Mijn opa heeft veel boeken.'],
          ['Sus hijos son muy simpáticos.', 'Zijn kinderen zijn heel aardig.', { c: 'POSS', x: ['simpáticos'] }], ['¿Cómo se llama tu abuelo?', 'Hoe heet jouw opa?', { x: ['llama'] }]],
        c: [['___ padres son holandeses.', 'Mis', 'Mijn ouders zijn Nederlands.', ['Mi', 'Mis'], { c: 'POSS', why: 'Padres is meervoud, dus mis.' }],
          ['Ana vive con ___ abuelo.', 'su', 'Ana woont bij haar opa.', ['su', 'sus', 'ella'], { c: 'POSS', wrong: { sus: 'POSS' }, why: 'Su richt zich naar het bezit (één opa), niet naar de bezitter.' }],
          ['¿Dónde viven ___ hermanos?', 'tus', 'Waar wonen jouw broers?', ['tu', 'tus', 'tú'], { c: 'POSS' }],
          ['Luis y ___ hijas viven aquí.', 'sus', 'Luis en zijn dochters wonen hier.', ['su', 'sus'], { c: 'POSS', why: 'Meer dan één dochter: sus.' }]],
      },
      {
        w: [['nuestro', 'ons', { alt: ['onze'], n: 'Nuestro, nuestra, nuestros, nuestras.' }], ['vuestro', 'jullie (bezit)', { alt: ['jullie', 'van jullie'], n: 'Vuestro, vuestra, vuestros, vuestras.' }], ['la familia', 'de familie', { alt: ['het gezin', 'gezin'] }],
          ['la abuela', 'de oma', { alt: ['grootmoeder'] }], ['el marido', 'de man (echtgenoot)', { alt: ['echtgenoot', 'man', 'de echtgenoot'], n: 'Echtgenote is la mujer.' }], ['el tío', 'de oom']],
        s: [['Nuestra familia es grande.', 'Onze familie is groot.', { c: 'POSS', x: ['nuestra'] }], ['Nuestro padre cocina muy bien.', 'Onze vader kookt heel goed.', { c: 'POSS' }],
          ['¿Dónde vive vuestra abuela?', 'Waar woont jullie oma?', { c: 'POSS', x: ['vuestra'] }], ['Vuestros hijos hablan muy bien español.', 'Jullie kinderen spreken heel goed Spaans.', { c: 'POSS', x: ['vuestros'] }],
          ['Nuestros abuelos viven cerca.', 'Onze grootouders wonen dichtbij.', { c: 'POSS', x: ['nuestros', 'abuelos'] }], ['Mi marido es de Madrid.', 'Mijn man komt uit Madrid.'],
          ['Mi tío vive con su familia en Barcelona.', 'Mijn oom woont met zijn gezin in Barcelona.', { c: 'POSS' }]],
        c: [['___ casa es pequeña.', 'Nuestra', 'Ons huis is klein.', ['Nuestro', 'Nuestra', 'Nuestras'], { c: 'POSS', wrong: { nuestro: 'POSS', nuestras: 'POSS' }, why: 'Casa is vrouwelijk, dus nuestra. Het gaat om het huis, niet om wie het bezit.' }],
          ['¿Es ___ coche?', 'vuestro', 'Is het jullie auto?', ['vuestro', 'vuestra', 'vuestros'], { c: 'POSS', wrong: { vuestra: 'POSS', vuestros: 'POSS' } }],
          ['___ padres son simpáticos.', 'Nuestros', 'Onze ouders zijn aardig.', ['Nuestro', 'Nuestros', 'Nuestras'], { c: 'POSS', wrong: { nuestro: 'POSS', nuestras: 'POSS' } }],
          ['¿Dónde vive ___ familia?', 'vuestra', 'Waar woont jullie familie?', ['vuestro', 'vuestra', 'vosotros'], { c: 'POSS', wrong: { vuestro: 'POSS' }, why: 'Vosotros is het onderwerp jullie. Het bezit is vuestro of vuestra.' }]],
      },
    ],
    dialog: {
      title: 'Broers en zussen',
      lines: [['Luis', 'Ana, ¿tienes hermanos?', 'Ana, heb je broers of zussen?'], ['Ana', 'Sí, tengo un hermano y una hermana. Mi hermano vive en Madrid.', 'Ja, ik heb een broer en een zus. Mijn broer woont in Madrid.'],
        ['Luis', '¿Y tus padres?', 'En je ouders?'], ['Ana', 'Mis padres viven en los Países Bajos, con mi abuela.', 'Mijn ouders wonen in Nederland, bij mijn oma.'],
        ['Luis', '¿Cómo se llama tu hermana?', 'Hoe heet je zus?'], ['Ana', 'Se llama María. Su marido es español.', 'Ze heet María. Haar man is Spaans.'], ['Luis', '¡Vuestra familia es muy grande!', 'Jullie familie is heel groot!']],
      q: [['Waar wonen de ouders van Ana?', ['In Madrid', 'In Nederland', 'In Barcelona'], 1], ['Wie is Spaans?', ['De broer van Ana', 'De man van María', 'De oma van Ana'], 1]],
    },
  },
  {
    id: 13, title: 'Mensen beschrijven', goal: 'Zeggen hoe iemand eruitziet en wat voor iemand het is',
    intro: `<p>Uiterlijk en karakter zijn vaste kenmerken en krijgen <b>ser</b>: <i>Es alto. Es simpática.</i></p>
<ul><li><b>¿Cómo es?</b> vraagt wat voor iemand het is. <b>¿Cómo está?</b> vraagt hoe het met iemand gaat.</li>
<li>Haar en ogen heb je met <b>tener</b>, en het lidwoord blijft staan: <i>Tiene el pelo negro. Tiene los ojos azules.</i></li>
<li>Een bril of een baard draag je, met <b>llevar</b>: <i>Lleva gafas. Lleva barba.</i></li>
<li>"Lang" is twee woorden: <b>alto</b> voor een persoon, <b>largo</b> voor haar of een ding.</li>
<li>Woorden op -e en op een medeklinker hebben geen aparte vrouwelijke vorm: <i>amable, joven, azul</i>. Uitzondering: woorden op -or krijgen wel een a: <i>trabajador, trabajadora</i>.</li></ul>`,
    lessons: [
      {
        w: [['alto', 'lang (persoon)', { alt: ['lang', 'groot', 'hoog', 'lange'], n: 'Voor mensen. Lang haar is largo.' }], ['bajo', 'klein (persoon)', { alt: ['klein', 'kort', 'laag', 'kleine'] }], ['delgado', 'slank', { alt: ['dun', 'mager'] }],
          ['guapo', 'knap', { alt: ['mooi', 'knappe'] }], ['el pelo', 'het haar'], ['los ojos', 'de ogen']],
        s: [['Mi hermano es alto.', 'Mijn broer is lang.', { c: 'SER-ESTAR' }], ['Ana es baja y delgada.', 'Ana is klein en slank.', { c: 'AGR-ADJ', x: ['baja', 'delgada'] }], ['Tu padre es muy guapo.', 'Jouw vader is heel knap.'],
          ['Tengo el pelo negro.', 'Ik heb zwart haar.'], ['María tiene los ojos azules.', 'María heeft blauwe ogen.', { c: 'AGR-ADJ', x: ['azules'] }],
          ['Mis hermanas son altas.', 'Mijn zussen zijn lang.', { c: 'AGR-ADJ', x: ['hermanas', 'altas'] }], ['¿Cómo es tu hermano?', 'Hoe ziet je broer eruit?']],
        c: [['Mi madre es ___.', 'alta', 'Mijn moeder is lang.', ['alto', 'alta', 'altas'], { c: 'AGR-ADJ' }],
          ['Luis ___ alto.', 'es', 'Luis is lang.', ['es', 'está', 'tiene'], { c: 'SER-ESTAR', why: 'Hoe iemand eruitziet is een vast kenmerk: ser.' }],
          ['Tiene ___ pelo negro.', 'el', 'Hij heeft zwart haar.', ['el', 'un', 'la'], { c: 'GEN-ART', why: 'Bij haar en ogen staat het lidwoord: tiene el pelo negro.' }],
          ['Ana tiene los ojos ___.', 'azules', 'Ana heeft blauwe ogen.', ['azul', 'azules', 'azulas'], { c: 'AGR-ADJ', why: 'Azul heeft één vorm voor mannelijk en vrouwelijk. Meervoud: azules.' }]],
      },
      {
        w: [['llevar', 'dragen', { alt: ['aanhebben', 'ophebben', 'meenemen'] }], ['las gafas', 'de bril', { alt: ['bril'], n: 'Altijd meervoud.' }], ['la barba', 'de baard'],
          ['largo', 'lang (ding, haar)', { alt: ['lang', 'lange'], n: 'Niet voor mensen: dat is alto.' }], ['corto', 'kort', { alt: ['korte'] }], ['rubio', 'blond', { alt: ['blonde'] }]],
        s: [['Mi padre lleva gafas.', 'Mijn vader draagt een bril.'], ['Carlos lleva barba.', 'Carlos heeft een baard.'], ['Ana tiene el pelo largo y rubio.', 'Ana heeft lang, blond haar.', { c: 'LEX-SPLIT' }],
          ['Tengo el pelo corto.', 'Ik heb kort haar.'], ['¿Tu hermano lleva gafas?', 'Draagt je broer een bril?'], ['Mi abuelo tiene la barba blanca.', 'Mijn opa heeft een witte baard.', { c: 'AGR-ADJ' }],
          ['Mi hermana es rubia y tiene el pelo muy largo.', 'Mijn zus is blond en heeft heel lang haar.', { x: ['rubia'] }]],
        c: [['Mi abuelo ___ gafas.', 'lleva', 'Mijn opa draagt een bril.', ['lleva', 'llevo', 'llevan'], { c: 'AGR-VERB' }],
          ['Ana tiene el pelo ___.', 'largo', 'Ana heeft lang haar.', ['largo', 'larga', 'alto'], { c: 'LEX-SPLIT', wrong: { alto: 'LEX-SPLIT', larga: 'AGR-ADJ' }, why: 'Lang haar is largo. Alto is lang voor een persoon. Pelo is mannelijk, dus largo.' }],
          ['Mi hermano es ___.', 'alto', 'Mijn broer is lang.', ['alto', 'largo', 'alta'], { c: 'LEX-SPLIT', wrong: { largo: 'LEX-SPLIT' }, why: 'Een lange persoon is alto. Largo is voor dingen en haar.' }],
          ['Carlos y Luis ___ barba.', 'llevan', 'Carlos en Luis hebben een baard.', ['lleva', 'llevan', 'lleváis'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['amable', 'vriendelijk', { alt: ['aardig', 'vriendelijke'] }], ['inteligente', 'slim', { alt: ['intelligent', 'slimme'] }], ['divertido', 'grappig', { alt: ['leuk', 'gezellig', 'vermakelijk'] }],
          ['serio', 'serieus', { alt: ['ernstig'] }], ['trabajador', 'hardwerkend', { alt: ['ijverig', 'vlijtig'], n: 'Vrouwelijk: trabajadora.' }], ['el amigo', 'de vriend', { n: 'Vrouw: la amiga.' }]],
        s: [['Mi amigo Carlos es muy divertido.', 'Mijn vriend Carlos is heel grappig.'], ['Tu hermana es muy amable.', 'Jouw zus is heel vriendelijk.'], ['Mis padres son trabajadores.', 'Mijn ouders zijn hardwerkend.', { c: 'AGR-ADJ', x: ['trabajadores'] }],
          ['Ana es inteligente y trabajadora.', 'Ana is slim en hardwerkend.', { c: 'AGR-ADJ', x: ['trabajadora'] }], ['El profesor es serio, pero simpático.', 'De leraar is serieus, maar aardig.'],
          ['Mis amigos son muy divertidos.', 'Mijn vrienden zijn heel grappig.', { c: 'AGR-ADJ', x: ['amigos', 'divertidos'] }], ['Tengo una amiga española.', 'Ik heb een Spaanse vriendin.', { x: ['amiga'] }]],
        c: [['Mi amiga es ___.', 'divertida', 'Mijn vriendin is grappig.', ['divertido', 'divertida', 'divertidas'], { c: 'AGR-ADJ' }],
          ['Ellos son ___.', 'amables', 'Zij zijn vriendelijk.', ['amable', 'amables', 'amablos'], { c: 'AGR-ADJ', why: 'Woorden op -e krijgen in het meervoud alleen een s: amables.' }],
          ['Mi madre es muy ___.', 'trabajadora', 'Mijn moeder is erg hardwerkend.', ['trabajador', 'trabajadora'], { c: 'AGR-ADJ', why: 'Woorden op -or krijgen in het vrouwelijk een a: trabajadora.' }],
          ['Carlos ___ serio.', 'es', 'Carlos is serieus.', ['es', 'está', 'tiene'], { c: 'SER-ESTAR', why: 'Karakter is wat iemand is: ser.' }]],
      },
    ],
    dialog: {
      title: 'De broer en zus van Luis',
      lines: [['Ana', '¿Cómo es tu hermano, Luis?', 'Hoe ziet je broer eruit, Luis?'], ['Luis', 'Es alto y delgado. Tiene el pelo corto y lleva gafas.', 'Hij is lang en slank. Hij heeft kort haar en draagt een bril.'],
        ['Ana', '¿Es simpático?', 'Is hij aardig?'], ['Luis', 'Sí, es muy divertido. Pero no es muy trabajador.', 'Ja, hij is heel grappig. Maar hij is niet erg hardwerkend.'],
        ['Ana', '¿Y tu hermana?', 'En je zus?'], ['Luis', 'Es rubia y tiene los ojos verdes. Es muy inteligente.', 'Ze is blond en heeft groene ogen. Ze is heel slim.']],
      q: [['Wie draagt een bril?', ['De broer van Luis', 'De zus van Luis', 'Luis zelf'], 0], ['Wat zegt Luis over zijn zus?', ['Ze is lang en grappig', 'Ze is blond en slim', 'Ze is serieus en hardwerkend'], 1]],
    },
  },
  {
    id: 14, title: 'Wat je leuk vindt', goal: 'Zeggen wat je lekker of leuk vindt, en het ermee eens zijn',
    intro: `<p><b>Gustar</b> werkt andersom dan "houden van". Letterlijk zeg je: het bevalt mij. Het ding dat je leuk vindt is het onderwerp.</p>
<table><tr><td><b>me gusta</b> el queso</td><td>ik hou van kaas</td></tr><tr><td><b>te gusta</b> bailar</td><td>jij houdt van dansen</td></tr><tr><td><b>le gusta</b> la playa</td><td>hij, zij houdt van het strand</td></tr><tr><td>me <b>gustan</b> los perros</td><td>ik hou van honden</td></tr></table>
<ul><li><b>Gusta</b> bij één ding of een werkwoord, <b>gustan</b> bij meervoud. De persoon zit in <i>me, te, le</i> (en <i>nos, os, les</i>).</li>
<li>Het lidwoord blijft staan, ook als je iets in het algemeen bedoelt: <i>Me gusta el chocolate</i>.</li>
<li>Noem je de persoon, dan komt er <b>a</b> voor en blijft le staan: <i>A Luis le gusta el fútbol</i>.</li>
<li>Reageren: <b>A mí también</b> (ik ook) na een gewone zin, <b>A mí tampoco</b> (ik ook niet) na een ontkennende.</li></ul>`,
    lessons: [
      {
        w: [['gustar', 'leuk vinden', { alt: ['houden van', 'lekker vinden', 'bevallen'], n: 'Me gusta = het bevalt mij.' }], ['el queso', 'de kaas'], ['el chocolate', 'de chocolade', { alt: ['chocola'] }],
          ['la playa', 'het strand'], ['el cine', 'de bioscoop', { alt: ['film'] }]],
        s: [['Me gusta el queso.', 'Ik hou van kaas.', { c: 'GUSTAR' }], ['¿Te gusta el chocolate?', 'Hou je van chocolade?', { c: 'GUSTAR' }], ['Me gusta mucho la playa.', 'Ik hou erg van het strand.', { c: 'GUSTAR' }],
          ['No me gusta el café.', 'Ik hou niet van koffie.', { c: 'GUSTAR' }], ['Me gusta cocinar.', 'Ik hou van koken.', { c: 'GUSTAR' }], ['¿Te gusta bailar?', 'Hou je van dansen?', { c: 'GUSTAR' }],
          ['Me gusta la música española.', 'Ik hou van Spaanse muziek.', { c: 'GUSTAR' }]],
        c: [['Me ___ el cine.', 'gusta', 'Ik hou van de bioscoop.', ['gusta', 'gusto', 'gustan'], { c: 'GUSTAR', wrong: { gusto: 'GUSTAR', gustan: 'GUSTAR' }, why: 'Het onderwerp is el cine, niet ik. De bioscoop bevalt mij: gusta.' }],
          ['___', 'Me gusta el chocolate', 'Ik hou van chocolade.', ['Me gusta el chocolate', 'Me gusta chocolate', 'Yo gusto el chocolate'], { c: 'GUSTAR', wrong: { 'me gusta chocolate': 'GEN-ART', 'yo gusto el chocolate': 'GUSTAR' }, why: 'Na gusta blijft het lidwoord staan: me gusta el chocolate.' }],
          ['¿___ gusta la playa?', 'Te', 'Hou je van het strand?', ['Te', 'Tú', 'Tu'], { c: 'GUSTAR', why: 'Bij gusta hoort me, te of le, niet yo of tú.' }],
          ['No ___ gusta cantar.', 'me', 'Ik hou niet van zingen.', ['me', 'yo', 'mi'], { c: 'GUSTAR' }]],
      },
      {
        w: [['le', 'hem, haar (bij gusta)', { alt: ['hem', 'haar', 'aan hem', 'aan haar'] }], ['el perro', 'de hond'], ['el gato', 'de kat', { alt: ['poes'] }],
          ['la patata', 'de aardappel', { n: 'In Spanje patata, in Latijns-Amerika papa.' }], ['el zumo', 'het sap', { alt: ['vruchtensap'], n: 'In Spanje zumo, in Latijns-Amerika jugo.' }], ['la naranja', 'de sinaasappel']],
        s: [['Me gustan los perros.', 'Ik hou van honden.', { c: 'GUSTAR', x: ['perros'] }], ['A Luis le gusta el zumo de naranja.', 'Luis houdt van sinaasappelsap.', { c: 'GUSTAR' }], ['¿Te gustan los gatos?', 'Hou je van katten?', { c: 'GUSTAR', x: ['gatos'] }],
          ['A Ana no le gustan las patatas.', 'Ana houdt niet van aardappels.', { c: 'GUSTAR', x: ['patatas'] }], ['Me gustan mucho las naranjas.', 'Ik hou erg van sinaasappels.', { c: 'GUSTAR', x: ['naranjas'] }],
          ['A mi madre le gusta leer.', 'Mijn moeder houdt van lezen.', { c: 'GUSTAR' }], ['A mi hermano le gustan los coches.', "Mijn broer houdt van auto's.", { c: 'GUSTAR' }]],
        c: [['Me ___ los gatos.', 'gustan', 'Ik hou van katten.', ['gusta', 'gustan', 'gusto'], { c: 'GUSTAR', wrong: { gusta: 'GUSTAR', gusto: 'GUSTAR' }, why: 'Los gatos is meervoud, dus gustan.' }],
          ['A María ___ gusta el cine.', 'le', 'María houdt van de bioscoop.', ['le', 'la', 'se'], { c: 'GUSTAR', why: 'Voor hem en voor haar is het le gusta.' }],
          ['Le ___ leer y escribir.', 'gusta', 'Hij houdt van lezen en schrijven.', ['gusta', 'gustan'], { c: 'GUSTAR', wrong: { gustan: 'GUSTAR' }, why: 'Bij werkwoorden blijft het gusta, ook als het er twee zijn.' }],
          ['___ Carlos le gusta nadar.', 'A', 'Carlos houdt van zwemmen.', ['A', 'De', 'El'], { c: 'GUSTAR', why: 'Noem je de persoon, dan komt er a voor: a Carlos le gusta.' }]],
      },
      {
        w: [['tampoco', 'ook niet', { alt: ['evenmin'] }], ['a mí', 'mij', { alt: ['aan mij', 'ik'], n: 'Mí met accent. Geeft nadruk: a mí me gusta.' }], ['a ti', 'jou', { alt: ['aan jou', 'jij'], n: 'Ti zonder accent.' }],
          ['el pescado', 'de vis'], ['la verdura', 'de groente', { alt: ['groenten'] }], ['el deporte', 'de sport']],
        s: [['A mí también.', 'Ik ook.'], ['A mí tampoco.', 'Ik ook niet.', { c: 'NEG' }], ['Me gusta el pescado. ¿Y a ti?', 'Ik hou van vis. En jij?', { c: 'GUSTAR' }],
          ['A mí no me gusta la verdura.', 'Ik hou niet van groente.', { c: 'GUSTAR' }], ['A Luis no le gusta el deporte, y a mí tampoco.', 'Luis houdt niet van sport, en ik ook niet.', { c: 'NEG' }],
          ['¿A ti te gusta el deporte?', 'Hou jij van sport?', { c: 'GUSTAR' }], ['Me gusta la carne, pero no me gusta el pescado.', 'Ik hou van vlees, maar ik hou niet van vis.', { c: 'GUSTAR' }]],
        c: [['Me gusta el cine. A mí ___.', 'también', 'Ik hou van de bioscoop. Ik ook.', ['también', 'tampoco', 'sí'], { c: 'NEG', why: 'Eens met een gewone zin: también.' }],
          ['No me gusta el pescado. A mí ___.', 'tampoco', 'Ik hou niet van vis. Ik ook niet.', ['tampoco', 'también', 'no'], { c: 'NEG', why: 'Eens met een ontkennende zin: tampoco.' }],
          ['¿Y a ___?', 'ti', 'En jij?', ['ti', 'tú', 'te'], { c: 'PREP', why: 'Na een voorzetsel gebruik je mí en ti: a mí, a ti.' }],
          ['A ___ me gusta el deporte.', 'mí', 'Ik hou van sport.', ['mí', 'yo', 'me'], { c: 'PREP', why: 'Na a komt mí, niet yo.' }]],
      },
    ],
    dialog: {
      title: 'Wat eten we?',
      lines: [['Luis', '¿Te gusta el pescado, Ana?', 'Hou je van vis, Ana?'], ['Ana', 'No, no me gusta. ¿Y a ti?', 'Nee, daar hou ik niet van. En jij?'], ['Luis', 'A mí tampoco. Pero me gustan mucho las patatas.', 'Ik ook niet. Maar ik hou erg van aardappels.'],
        ['Ana', '¡A mí también! ¿Te gusta cocinar?', 'Ik ook! Hou je van koken?'], ['Luis', 'Sí, me gusta mucho. A mi hermano le gusta comer.', 'Ja, heel erg. Mijn broer houdt van eten.'],
        ['Ana', '¡Muy bien! Tú cocinas y yo como.', 'Heel goed! Jij kookt en ik eet.']],
      q: [['Wat vinden Ana en Luis allebei niet lekker?', ['Aardappels', 'Vis', 'Kaas'], 1], ['Waarom zegt Luis "me gustan las patatas" met een n?', ['Las patatas is meervoud', 'Luis praat over zichzelf en Ana', 'Na pero komt altijd gustan'], 0]],
    },
  },
  {
    id: 15, title: 'Winkelen', goal: 'Kleding kopen, naar de prijs vragen en kiezen',
    intro: `<p>Het Spaans heeft drie afstanden waar het Nederlands er twee heeft.</p>
<table><tr><td></td><td>mannelijk</td><td>vrouwelijk</td><td>meervoud</td></tr><tr><td>deze, dit (hier)</td><td><b>este</b></td><td><b>esta</b></td><td>estos, estas</td></tr><tr><td>die, dat (bij jou)</td><td><b>ese</b></td><td><b>esa</b></td><td>esos, esas</td></tr><tr><td>die, dat (daarginds)</td><td><b>aquel</b></td><td><b>aquella</b></td><td>aquellos, aquellas</td></tr></table>
<ul><li>Let op het mannelijk meervoud: <i>estos</i> en <i>esos</i>, niet estes.</li>
<li><b>¿Cuánto cuesta?</b> bij één ding, <b>¿cuánto cuestan?</b> bij meervoud. Costar verandert o in ue.</li>
<li><b>Preferir</b> verandert e in ie: <i>prefiero, prefieres, prefiere</i>, maar <i>preferimos, preferís</i>.</li>
<li>Getallen: tussen tiental en eenheid staat <b>y</b>: <i>cuarenta y cinco</i>. Precies honderd is <b>cien</b>, daarboven <b>ciento</b>: <i>ciento veinte</i>. Euro krijgt een meervoud: <i>treinta euros</i>.</li></ul>`,
    lessons: [
      {
        w: [['la tienda', 'de winkel'], ['la camisa', 'het overhemd', { alt: ['hemd', 'blouse', 'bloes'] }], ['la camiseta', 'het T-shirt', { alt: ['t-shirt', 'shirt', 'tshirt'] }],
          ['los pantalones', 'de broek', { alt: ['broek'], n: 'Meestal meervoud, ook voor één broek.' }], ['los zapatos', 'de schoenen', { alt: ['schoenen'] }], ['la chaqueta', 'de jas', { alt: ['het jasje', 'jasje', 'het jack', 'vest'] }]],
        s: [['Llevo una camisa blanca.', 'Ik draag een wit overhemd.', { c: 'AGR-ADJ' }], ['Ana lleva una chaqueta roja.', 'Ana draagt een rode jas.', { c: 'AGR-ADJ', x: ['roja'] }], ['Quiero comprar una camiseta.', 'Ik wil een T-shirt kopen.'],
          ['Necesito zapatos nuevos.', 'Ik heb nieuwe schoenen nodig.', { c: 'AGR-ADJ' }], ['Los pantalones son negros.', 'De broek is zwart.', { c: 'AGR-ADJ', x: ['negros'] }],
          ['En la tienda hay camisetas muy bonitas.', 'In de winkel zijn heel mooie T-shirts.', { x: ['camisetas'] }], ['Luis lleva pantalones azules y zapatos negros.', 'Luis draagt een blauwe broek en zwarte schoenen.', { c: 'AGR-ADJ', x: ['negros'] }]],
        c: [['Llevo una camisa ___.', 'roja', 'Ik draag een rood overhemd.', ['rojo', 'roja', 'rojas'], { c: 'AGR-ADJ' }],
          ['Los zapatos son ___.', 'negros', 'De schoenen zijn zwart.', ['negro', 'negros', 'negras'], { c: 'AGR-ADJ' }],
          ['___ pantalones son de Luis.', 'Los', 'De broek is van Luis.', ['El', 'Los', 'Las'], { c: 'GEN-ART', why: 'Een broek is in het Spaans meestal meervoud: los pantalones.' }],
          ['Quiero ___ camiseta.', 'una', 'Ik wil een T-shirt.', ['un', 'una'], { c: 'GEN-ART' }]],
      },
      {
        w: [['este', 'deze, dit', { alt: ['deze', 'dit'], n: 'Vrouwelijk: esta. Meervoud: estos, estas.' }], ['ese', 'die, dat', { alt: ['die', 'dat'], n: 'Vrouwelijk: esa. Meervoud: esos, esas.' }],
          ['aquel', 'die, dat (daarginds)', { alt: ['die', 'dat', 'die daar', 'gindse'], n: 'Vrouwelijk: aquella.' }], ['preferir', 'liever hebben', { alt: ['verkiezen', 'de voorkeur geven aan', 'liever willen'], n: 'Prefiero, prefieres, prefiere.' }],
          ['la talla', 'de maat', { alt: ['kledingmaat'] }], ['o', 'of']],
        s: [['Me gusta esta camisa.', 'Ik vind dit overhemd mooi.', { c: 'DEMO', x: ['esta'] }], ['¿Te gustan estos zapatos?', 'Vind je deze schoenen mooi?', { c: 'DEMO', x: ['estos'] }], ['Prefiero esa chaqueta.', 'Ik heb liever die jas.', { c: 'DEMO', x: ['esa'] }],
          ['Aquella tienda es muy grande.', 'Die winkel daarginds is heel groot.', { c: 'DEMO', x: ['aquella'] }], ['¿Prefieres esta camiseta o esa?', 'Heb je liever dit T-shirt of dat?', { c: 'DEMO', x: ['esta', 'esa'] }],
          ['Quiero esos pantalones.', 'Ik wil die broek.', { c: 'DEMO', x: ['esos'] }], ['¿Tienes esta camiseta en mi talla?', 'Heb je dit T-shirt in mijn maat?', { x: ['esta'] }]],
        c: [['___ camisa es bonita.', 'Esta', 'Dit overhemd is mooi.', ['Este', 'Esta', 'Esto'], { c: 'DEMO', wrong: { este: 'DEMO', esto: 'DEMO' }, why: 'Camisa is vrouwelijk: esta camisa.' }],
          ['___ zapatos son nuevos.', 'Estos', 'Deze schoenen zijn nieuw.', ['Estos', 'Estes', 'Estas'], { c: 'DEMO', wrong: { estes: 'DEMO', estas: 'DEMO' }, why: 'Het meervoud van este is estos, niet estes.' }],
          ['Yo ___ la chaqueta azul.', 'prefiero', 'Ik heb liever de blauwe jas.', ['prefiero', 'prefero', 'prefiere'], { c: 'CONJ-STEM' }],
          ['Nosotros ___ ese hotel.', 'preferimos', 'Wij hebben liever dat hotel.', ['preferimos', 'prefierimos', 'prefieren'], { c: 'CONJ-STEM', why: 'Bij nosotros en vosotros verandert de stam niet: preferimos.' }]],
      },
      {
        w: [['¿cuánto cuesta?', 'hoeveel kost het?', { alt: ['wat kost het', 'hoeveel kost dat', 'wat kost dat', 'hoe duur is het'] }], ['el euro', 'de euro'], ['caro', 'duur', { alt: ['dure'] }],
          ['barato', 'goedkoop', { alt: ['goedkope'] }], ['treinta', 'dertig', { alt: ['30'] }], ['cincuenta', 'vijftig', { alt: ['50'] }]],
        s: [['¿Cuánto cuesta esta camiseta?', 'Hoeveel kost dit T-shirt?'], ['Cuesta veinte euros.', 'Het kost twintig euro.', { c: 'NUM', x: ['euros'] }], ['Los zapatos cuestan cincuenta euros.', 'De schoenen kosten vijftig euro.', { c: 'NUM', x: ['cuestan', 'euros'] }],
          ['Esta chaqueta es muy cara.', 'Deze jas is heel duur.', { c: 'AGR-ADJ', x: ['cara'] }], ['Ese hotel es barato.', 'Dat hotel is goedkoop.'], ['La camisa cuesta treinta euros.', 'Het overhemd kost dertig euro.', { c: 'NUM', x: ['euros'] }],
          ['¿Cuánto cuestan esos pantalones?', 'Hoeveel kost die broek?', { x: ['cuestan'] }]],
        c: [['¿Cuánto ___ los zapatos?', 'cuestan', 'Hoeveel kosten de schoenen?', ['cuesta', 'cuestan', 'costan'], { c: 'AGR-VERB', wrong: { cuesta: 'AGR-VERB', costan: 'CONJ-STEM' }, why: 'Los zapatos is meervoud: cuestan. De o wordt ue.' }],
          ['La chaqueta es ___.', 'cara', 'De jas is duur.', ['caro', 'cara', 'caras'], { c: 'AGR-ADJ' }],
          ['Veinte y diez son ___.', 'treinta', 'Twintig en tien is dertig.', ['veinte', 'treinta', 'cincuenta'], { c: 'NUM' }],
          ['Cuesta treinta ___.', 'euros', 'Het kost dertig euro.', ['euro', 'euros'], { c: 'AGR-ADJ', why: 'Het Nederlands zegt dertig euro, het Spaans gebruikt het meervoud: treinta euros.' }]],
      },
      {
        w: [['cuarenta', 'veertig', { alt: ['40'] }], ['cien', 'honderd', { alt: ['100'], n: 'Precies 100. Daarboven ciento: ciento veinte.' }], ['doscientos', 'tweehonderd', { alt: ['200'] }], ['pagar', 'betalen'],
          ['la tarjeta', 'de pinpas', { alt: ['de kaart', 'kaart', 'pas', 'bankpas', 'creditcard'] }], ['el precio', 'de prijs']],
        s: [['El móvil cuesta doscientos euros.', 'De mobiel kost tweehonderd euro.', { c: 'NUM' }], ['Quiero pagar con tarjeta.', 'Ik wil met de pinpas betalen.'], ['La chaqueta cuesta cien euros.', 'De jas kost honderd euro.', { c: 'NUM' }],
          ['¿Cuál es el precio de este coche?', 'Wat is de prijs van deze auto?'], ['Estos zapatos cuestan ciento veinte euros.', 'Deze schoenen kosten honderdtwintig euro.', { c: 'NUM', x: ['ciento'] }],
          ['Los pantalones cuestan cuarenta y cinco euros.', 'De broek kost vijfenveertig euro.', { c: 'NUM' }], ['Pagamos doscientos euros por el hotel.', 'Wij betalen tweehonderd euro voor het hotel.', { c: 'POR-PARA' }]],
        c: [['Cincuenta y cincuenta son ___.', 'cien', 'Vijftig en vijftig is honderd.', ['cien', 'ciento', 'cincuenta'], { c: 'NUM', why: 'Precies honderd is cien. Ciento gebruik je van 101 tot en met 199.' }],
          ['Cien y cien son ___.', 'doscientos', 'Honderd en honderd is tweehonderd.', ['doscientos', 'dos cien', 'dos cientos'], { c: 'NUM', why: 'Eén woord, en cientos krijgt een s.' }],
          ['Pago ___ tarjeta.', 'con', 'Ik betaal met de pinpas.', ['con', 'en', 'de'], { c: 'PREP' }],
          ['Treinta y diez son ___.', 'cuarenta', 'Dertig en tien is veertig.', ['treinta', 'cuarenta', 'cincuenta'], { c: 'NUM' }]],
      },
    ],
    dialog: {
      title: 'In de kledingwinkel',
      lines: [['Tom', 'Hola. Me gusta esta chaqueta. ¿Cuánto cuesta?', 'Hallo. Ik vind deze jas mooi. Hoeveel kost hij?'], ['María', 'Cuesta cien euros.', 'Hij kost honderd euro.'],
        ['Tom', 'Es un poco cara. ¿Y esa chaqueta azul?', 'Hij is een beetje duur. En die blauwe jas?'], ['María', 'Esa cuesta cincuenta euros. ¿Qué talla necesitas?', 'Die kost vijftig euro. Welke maat heb je nodig?'],
        ['Tom', 'La talla grande. Prefiero la azul.', 'De grote maat. Ik heb liever de blauwe.'], ['María', 'Muy bien. ¿Pagas con tarjeta?', 'Heel goed. Betaal je met de pinpas?'], ['Tom', 'Sí, por favor.', 'Ja, graag.']],
      q: [['Hoeveel kost de jas die Tom koopt?', ['Honderd euro', 'Vijftig euro', 'Veertig euro'], 1], ['Waarom zegt Tom eerst "esta chaqueta" en daarna "esa chaqueta"?', ['De eerste is vlak bij hem, de tweede verder weg', 'De tweede jas is mannelijk', 'Esa is beleefder'], 0]],
    },
  },
  {
    id: 16, title: 'Tijd en routine', goal: 'Zeggen hoe laat het is en hoe je dag eruitziet',
    intro: `<p><b>Kloktijd.</b> <i>Es la una</i> (één uur, enkelvoud), daarna <i>son las dos, son las tres</i>. Het Spaans telt vanaf het uur dat voorbij is:</p>
<table><tr><td>4.15</td><td>las cuatro <b>y cuarto</b></td></tr><tr><td>4.30</td><td>las cuatro <b>y media</b></td><td>half vijf!</td></tr><tr><td>4.45</td><td>las cinco <b>menos cuarto</b></td></tr></table>
<p>"Om" een tijd is <b>a</b>: <i>a las siete</i>.</p>
<p><b>Wederkerende werkwoorden</b> hebben een extra woordje dat meeverandert. Opstaan is letterlijk "zich optillen":</p>
<table><tr><td>yo</td><td><b>me</b> levanto</td></tr><tr><td>tú</td><td><b>te</b> levantas</td></tr><tr><td>él, ella</td><td><b>se</b> levanta</td></tr><tr><td>nosotros</td><td><b>nos</b> levantamos</td></tr><tr><td>vosotros</td><td><b>os</b> levantáis</td></tr><tr><td>ellos</td><td><b>se</b> levantan</td></tr></table>
<ul><li>Douchen en naar bed gaan zijn in het Spaans ook wederkerend: <i>me ducho, me acuesto</i>.</li>
<li>Dagen krijgen <b>el</b> en geen voorzetsel: <i>el lunes</i> = op maandag, <i>los lunes</i> = elke maandag. Geen hoofdletter.</li>
<li><b>Nunca</b> voor het werkwoord staat alleen. Erachter blijft no staan: <i>Nunca trabajo</i> of <i>No trabajo nunca</i>.</li></ul>`,
    lessons: [
      {
        w: [['¿qué hora es?', 'hoe laat is het?', { alt: ['hoe laat is het', 'wat is de tijd'] }], ['y media', 'half (erbij)', { alt: ['half', 'en een half', 'half over'], n: 'Las dos y media = half drie.' }],
          ['y cuarto', 'kwart over'], ['menos cuarto', 'kwart voor'], ['once', 'elf', { alt: ['11'] }], ['doce', 'twaalf', { alt: ['12'] }]],
        s: [['Es la una.', 'Het is één uur.'], ['Son las dos y media.', 'Het is half drie.', { c: 'NUM' }], ['Son las once y cuarto.', 'Het is kwart over elf.', { c: 'NUM' }], ['Son las cinco menos cuarto.', 'Het is kwart voor vijf.', { c: 'NUM' }],
          ['Son las doce.', 'Het is twaalf uur.'], ['Es la una y media.', 'Het is half twee.', { c: 'NUM' }], ['Son las ocho menos diez.', 'Het is tien voor acht.', { c: 'NUM' }]],
        c: [['___ la una.', 'Es', 'Het is één uur.', ['Es', 'Son', 'Está'], { c: 'AGR-VERB', why: 'Eén uur is enkelvoud: es la una. Vanaf twee uur: son las dos.' }],
          ['___ las tres.', 'Son', 'Het is drie uur.', ['Son', 'Es', 'Están'], { c: 'AGR-VERB' }],
          ['Son las ___ y media.', 'cuatro', 'Het is half vijf.', ['cuatro', 'cinco', 'tres'], { c: 'NUM', why: 'Het Spaans telt vanaf het uur dat voorbij is: half vijf is vier en een half.' }],
          ['Son las diez ___ cuarto.', 'menos', 'Het is kwart voor tien.', ['menos', 'y', 'para'], { c: 'FRASE' }]],
      },
      {
        w: [['levantarse', 'opstaan', { n: 'Me levanto, te levantas, se levanta.' }], ['ducharse', 'douchen', { alt: ['zich douchen', 'een douche nemen'], n: 'Me ducho, te duchas, se ducha.' }],
          ['acostarse', 'naar bed gaan', { alt: ['gaan slapen', 'gaan liggen'], n: 'Me acuesto: de o wordt ue.' }], ['temprano', 'vroeg'], ['tarde', 'laat'],
          ['¿a qué hora?', 'hoe laat?', { alt: ['om hoe laat', 'op welk uur', 'hoe laat'], n: 'Vraagt wanneer iets gebeurt.' }]],
        s: [['Me levanto a las siete.', 'Ik sta om zeven uur op.', { c: 'REFL', x: ['levanto'] }], ['¿A qué hora te levantas?', 'Hoe laat sta je op?', { c: 'REFL', x: ['levantas'] }], ['Ana se levanta temprano.', 'Ana staat vroeg op.', { c: 'REFL', x: ['levanta'] }],
          ['Me ducho y desayuno.', 'Ik douche en ontbijt.', { c: 'REFL', x: ['ducho'] }], ['Nos acostamos tarde.', 'Wij gaan laat naar bed.', { c: 'REFL', x: ['nos', 'acostamos'] }],
          ['Me acuesto a las once.', 'Ik ga om elf uur naar bed.', { c: 'REFL', x: ['acuesto'] }], ['¿Os levantáis temprano?', 'Staan jullie vroeg op?', { c: 'REFL', x: ['os', 'levantáis'] }]],
        c: [['___ levanto a las ocho.', 'Me', 'Ik sta om acht uur op.', ['Me', 'Se', 'Yo'], { c: 'REFL', why: 'Levantarse heeft altijd me, te of se erbij: me levanto.' }],
          ['Ana ___ ducha temprano.', 'se', 'Ana doucht vroeg.', ['se', 'me', 'le'], { c: 'REFL' }],
          ['Nosotros ___ acostamos tarde.', 'nos', 'Wij gaan laat naar bed.', ['nos', 'os', 'se'], { c: 'REFL' }],
          ['Yo me ___ a las doce.', 'acuesto', 'Ik ga om twaalf uur naar bed.', ['acuesto', 'acosto', 'acuesta'], { c: 'CONJ-STEM', wrong: { acosto: 'CONJ-STEM', acuesta: 'AGR-VERB' }, why: 'Acostarse verandert o in ue: me acuesto. Bij nosotros niet: nos acostamos.' }]],
      },
      {
        w: [['por la mañana', "'s ochtends", { alt: ['in de ochtend', "'s morgens", 's ochtends', 's morgens', 'in de morgen'] }], ['por la tarde', "'s middags", { alt: ['in de middag', 's middags'] }],
          ['por la noche', "'s avonds", { alt: ['in de avond', "'s nachts", 's avonds', 's nachts'] }], ['el lunes', 'maandag', { alt: ['op maandag'] }], ['el martes', 'dinsdag', { alt: ['op dinsdag'] }], ['el miércoles', 'woensdag', { alt: ['op woensdag'] }]],
        s: [['Por la mañana trabajo en la oficina.', "'s Ochtends werk ik op kantoor."], ['Por la tarde estudio español.', "'s Middags studeer ik Spaans."], ['Por la noche leo un libro.', "'s Avonds lees ik een boek."],
          ['El lunes me levanto a las seis.', 'Op maandag sta ik om zes uur op.', { c: 'REFL' }], ['El martes ceno con mis padres.', 'Dinsdag eet ik met mijn ouders.'], ['Los miércoles juego al fútbol.', 'Elke woensdag voetbal ik.'],
          ['El miércoles por la tarde no trabajo.', 'Woensdagmiddag werk ik niet.']],
        c: [['___ lunes trabajo.', 'El', 'Op maandag werk ik.', ['El', 'En', 'En el'], { c: 'PREP', wrong: { en: 'PREP', 'en el': 'PREP' }, why: 'Op maandag is el lunes, zonder en.' }],
          ['Trabajo ___ la mañana.', 'por', "Ik werk 's ochtends.", ['por', 'en', 'a'], { c: 'PREP', why: 'Een dagdeel zonder kloktijd krijgt por: por la mañana.' }],
          ['Son las ocho ___ la mañana.', 'de', "Het is acht uur 's ochtends.", ['de', 'por', 'en'], { c: 'PREP', why: 'Met een kloktijd erbij is het de la mañana.' }],
          ['___ martes estudio inglés.', 'Los', 'Elke dinsdag studeer ik Engels.', ['Los', 'Las', 'En'], { c: 'GEN-ART', wrong: { en: 'PREP' }, why: 'Los martes betekent elke dinsdag. De dagen zijn mannelijk.' }]],
      },
      {
        w: [['el jueves', 'donderdag', { alt: ['op donderdag'] }], ['el viernes', 'vrijdag', { alt: ['op vrijdag'] }], ['el sábado', 'zaterdag', { alt: ['op zaterdag'] }], ['el domingo', 'zondag', { alt: ['op zondag'] }],
          ['nunca', 'nooit'], ['a veces', 'soms', { alt: ['af en toe'] }]],
        s: [['Nunca desayuno.', 'Ik ontbijt nooit.', { c: 'NEG' }], ['A veces ceno en un restaurante.', 'Soms eet ik in een restaurant.'], ['Los domingos me levanto tarde.', 'Op zondag sta ik laat op.', { x: ['domingos'] }],
          ['El viernes por la noche ceno con amigos.', 'Vrijdagavond eet ik met vrienden.'], ['Siempre me ducho por la mañana.', "Ik douche altijd 's ochtends.", { c: 'REFL' }],
          ['No trabajo nunca los sábados.', 'Ik werk nooit op zaterdag.', { c: 'NEG', x: ['sábados'] }], ['El jueves tengo mucho trabajo.', 'Donderdag heb ik veel werk.']],
        c: [['___ trabajo los domingos.', 'Nunca', 'Ik werk nooit op zondag.', ['Nunca', 'No nunca', 'Nada'], { c: 'NEG', why: 'Nunca voor het werkwoord staat alleen, zonder no.' }],
          ['___ ceno nunca en casa.', 'No', 'Ik eet nooit thuis.', ['No', 'Yo', 'Nunca'], { c: 'NEG', wrong: { yo: 'NEG' }, why: 'Staat nunca achter het werkwoord, dan blijft no ervoor staan.' }],
          ['A ___ leo el periódico.', 'veces', 'Soms lees ik de krant.', ['veces', 'vez', 'veses'], { c: 'FRASE' }],
          ['___ viernes ceno con Ana.', 'El', 'Vrijdag eet ik met Ana.', ['El', 'En', 'A'], { c: 'PREP', wrong: { en: 'PREP', a: 'PREP' }, why: 'Een dag krijgt alleen el, geen voorzetsel.' }]],
      },
    ],
    dialog: {
      title: 'Vroege vogel, nachtuil',
      lines: [['Luis', 'Ana, ¿a qué hora te levantas?', 'Ana, hoe laat sta je op?'], ['Ana', 'Me levanto a las siete menos cuarto. Me ducho y desayuno.', 'Ik sta om kwart voor zeven op. Ik douche en ontbijt.'],
        ['Luis', '¡Muy temprano! Yo me levanto a las nueve.', 'Heel vroeg! Ik sta om negen uur op.'], ['Ana', '¿Y a qué hora te acuestas?', 'En hoe laat ga je naar bed?'],
        ['Luis', 'A las doce y media. Por la noche trabajo en el restaurante.', "Om half een. 's Avonds werk ik in het restaurant."], ['Ana', '¿También los domingos?', 'Ook op zondag?'],
        ['Luis', 'No, los domingos nunca trabajo.', 'Nee, op zondag werk ik nooit.']],
      q: [['Hoe laat staat Ana op?', ['Kwart voor zeven', 'Kwart over zeven', 'Half zeven'], 0], ['Wanneer werkt Luis nooit?', ['Op zondag', "'s Avonds", 'Op vrijdag'], 0]],
    },
  },
  {
    id: 17, title: 'Onregelmatige werkwoorden', goal: 'De meest gebruikte werkwoorden met een afwijkende vorm',
    intro: `<p>Bij veel werkwoorden verandert de klinker van de stam zodra de klemtoon erop valt. Dat is bij alle personen behalve nosotros en vosotros.</p>
<table><tr><td>e wordt ie</td><td>empezar</td><td>emp<b>ie</b>zo, emp<b>ie</b>zas, emp<b>ie</b>za, empezamos, empezáis, emp<b>ie</b>zan</td></tr><tr><td>o wordt ue</td><td>volver</td><td>v<b>ue</b>lvo, v<b>ue</b>lves, v<b>ue</b>lve, volvemos, volvéis, v<b>ue</b>lven</td></tr>
<tr><td>e wordt i</td><td>pedir</td><td>p<b>i</b>do, p<b>i</b>des, p<b>i</b>de, pedimos, pedís, p<b>i</b>den</td></tr></table>
<ul><li>Een paar werkwoorden hebben alleen een eigen ik-vorm met een g: <b>hago</b> (hacer), <b>salgo</b> (salir), <b>pongo</b> (poner). De rest gaat gewoon: haces, hace.</li>
<li><b>Ir</b> (gaan) is helemaal onregelmatig: <i>voy, vas, va, vamos, vais, van</i>. <b>Venir</b> (komen): <i>vengo, vienes, viene, venimos, venís, vienen</i>.</li>
<li>Naar een plek is <b>a</b>, en a + el wordt <b>al</b>: <i>voy al cine</i>. Met een vervoermiddel is <b>en</b>: <i>en tren</i>. Alleen lopen is <i>a pie</i>.</li></ul>`,
    lessons: [
      {
        w: [['empezar', 'beginnen', { alt: ['starten'], n: 'Empiezo, empiezas, empieza. Beginnen te: empezar a.' }], ['pensar', 'denken', { alt: ['nadenken'], n: 'Pienso. Denken aan: pensar en.' }],
          ['entender', 'begrijpen', { alt: ['verstaan', 'snappen'], n: 'Entiendo, entiendes, entiende.' }], ['cerrar', 'sluiten', { alt: ['dichtdoen', 'dicht doen', 'dichtgaan'], n: 'Cierro, cierras, cierra.' }],
          ['la clase', 'de les', { alt: ['de klas', 'het lokaal'] }], ['la pregunta', 'de vraag']],
        s: [['La clase empieza a las nueve.', 'De les begint om negen uur.', { c: 'CONJ-STEM' }], ['¿Entiendes la pregunta?', 'Begrijp je de vraag?', { c: 'CONJ-STEM' }], ['Pienso mucho en mi familia.', 'Ik denk veel aan mijn familie.', { c: 'PREP' }],
          ['La tienda cierra a las ocho.', 'De winkel sluit om acht uur.', { c: 'CONJ-STEM', x: ['cierra'] }], ['No entendemos la pregunta.', 'Wij begrijpen de vraag niet.'], ['¿A qué hora empezáis?', 'Hoe laat beginnen jullie?'],
          ['Empiezo a trabajar a las ocho.', 'Ik begin om acht uur te werken.', { c: 'CONJ-STEM' }]],
        c: [['La clase ___ a las diez.', 'empieza', 'De les begint om tien uur.', ['empieza', 'empeza', 'empiezo'], { c: 'CONJ-STEM' }],
          ['Nosotros ___ hoy.', 'empezamos', 'Wij beginnen vandaag.', ['empezamos', 'empiezamos', 'empiezan'], { c: 'CONJ-STEM', why: 'Bij nosotros valt de klemtoon op de uitgang, dus de stam verandert niet: empezamos.' }],
          ['Yo ___ la ventana.', 'cierro', 'Ik doe het raam dicht.', ['cierro', 'cerro', 'cierra'], { c: 'CONJ-STEM', wrong: { cerro: 'CONJ-STEM', cierra: 'AGR-VERB' } }],
          ['¿Tú ___ en español?', 'piensas', 'Denk jij in het Spaans?', ['piensas', 'pensas', 'piensa'], { c: 'CONJ-STEM' }]],
      },
      {
        w: [['volver', 'terugkomen', { alt: ['teruggaan', 'terugkeren', 'weer komen'], n: 'Vuelvo, vuelves, vuelve.' }], ['dormir', 'slapen', { n: 'Duermo, duermes, duerme.' }],
          ['pedir', 'bestellen', { alt: ['vragen om', 'vragen'], n: 'Pido, pides, pide. Om iets vragen, niet een vraag stellen.' }], ['la hora', 'het uur', { alt: ['de tijd'] }], ['la siesta', 'het middagdutje', { alt: ['de siësta', 'siesta', 'dutje', 'middagslaapje'] }],
          ['pronto', 'gauw', { alt: ['snel', 'vroeg', 'binnenkort', 'spoedig'] }]],
        s: [['Vuelvo a casa a las seis.', 'Ik kom om zes uur naar huis.', { c: 'CONJ-STEM' }], ['Duermo ocho horas.', 'Ik slaap acht uur.', { c: 'CONJ-STEM', x: ['horas'] }], ['¿A qué hora volvéis?', 'Hoe laat komen jullie terug?'],
          ['Los niños duermen mucho.', 'De kinderen slapen veel.', { c: 'CONJ-STEM' }], ['Pido un café y un zumo.', 'Ik bestel een koffie en een sap.', { c: 'CONJ-STEM' }], ['Luis siempre pide carne.', 'Luis bestelt altijd vlees.', { c: 'CONJ-STEM' }],
          ['Los domingos dormimos la siesta.', 'Op zondag doen wij een middagdutje.']],
        c: [['Yo ___ a las cinco.', 'vuelvo', 'Ik kom om vijf uur terug.', ['vuelvo', 'volvo', 'vuelve'], { c: 'CONJ-STEM' }],
          ['Ana ___ un zumo.', 'pide', 'Ana bestelt een sap.', ['pide', 'pede', 'pido'], { c: 'CONJ-STEM', why: 'Bij pedir wordt de e een i: pido, pides, pide.' }],
          ['Vosotros ___ mucho.', 'dormís', 'Jullie slapen veel.', ['dormís', 'duermís', 'duermen'], { c: 'CONJ-STEM', why: 'Bij vosotros blijft de stam gewoon: dormís.' }],
          ['Ellos ___ pronto.', 'vuelven', 'Zij komen gauw terug.', ['vuelven', 'volven', 'volvemos'], { c: 'CONJ-STEM' }]],
      },
      {
        w: [['hacer', 'doen', { alt: ['maken'], n: 'Hago, haces, hace.' }], ['salir', 'weggaan', { alt: ['uitgaan', 'vertrekken', 'naar buiten gaan'], n: 'Salgo, sales, sale.' }], ['poner', 'zetten', { alt: ['leggen', 'neerzetten', 'aanzetten', 'plaatsen'], n: 'Pongo, pones, pone.' }],
          ['los deberes', 'het huiswerk', { alt: ['huiswerk'] }], ['la compra', 'de boodschappen', { alt: ['boodschappen', 'de aankoop'], n: 'Hacer la compra = boodschappen doen.' }], ['la televisión', 'de televisie', { alt: ['tv', 'de tv'] }]],
        s: [['¿Qué haces hoy?', 'Wat doe je vandaag?'], ['Hago los deberes por la tarde.', "Ik maak 's middags mijn huiswerk.", { c: 'CONJ-STEM' }], ['Salgo de casa a las ocho.', 'Ik ga om acht uur de deur uit.', { c: 'CONJ-STEM' }],
          ['Pongo la mesa.', 'Ik dek de tafel.', { c: 'CONJ-STEM' }], ['Los sábados hacemos la compra.', 'Op zaterdag doen wij boodschappen.'], ['¿Salís el viernes por la noche?', 'Gaan jullie vrijdagavond uit?'],
          ['Mi padre pone la televisión.', 'Mijn vader zet de televisie aan.']],
        c: [['Yo ___ la compra.', 'hago', 'Ik doe de boodschappen.', ['hago', 'haco', 'hace'], { c: 'CONJ-STEM' }],
          ['Yo ___ a las nueve.', 'salgo', 'Ik ga om negen uur weg.', ['salgo', 'salo', 'sale'], { c: 'CONJ-STEM' }],
          ['Yo ___ el libro en la mesa.', 'pongo', 'Ik leg het boek op tafel.', ['pongo', 'pono', 'pone'], { c: 'CONJ-STEM', why: 'Poner is zetten en leggen. De ik-vorm is pongo.' }],
          ['Ana ___ deporte.', 'hace', 'Ana sport.', ['hace', 'hago', 'haces'], { c: 'AGR-VERB', why: 'Alleen de ik-vorm is onregelmatig: hago. De rest gaat gewoon: haces, hace.' }]],
      },
      {
        w: [['ir', 'gaan', { n: 'Voy, vas, va, vamos, vais, van.' }], ['venir', 'komen', { n: 'Vengo, vienes, viene, venimos, venís, vienen.' }], ['el tren', 'de trein'], ['a pie', 'te voet', { alt: ['lopend', 'te voet'] }],
          ['¿adónde?', 'waarheen?', { alt: ['waar naartoe', 'waarnaartoe', 'waarheen'] }], ['conmigo', 'met mij', { alt: ['bij mij'], n: 'Eén woord. Met jou: contigo.' }]],
        s: [['Voy a la oficina en tren.', 'Ik ga met de trein naar kantoor.', { c: 'PREP' }], ['¿Adónde vas?', 'Waar ga je heen?'], ['Vamos al cine.', 'Wij gaan naar de bioscoop.', { c: 'PREP' }], ['¿Vienes conmigo?', 'Kom je met mij mee?', { c: 'CONJ-STEM' }],
          ['Mis padres vienen mañana.', 'Mijn ouders komen morgen.', { c: 'CONJ-STEM' }], ['Voy al trabajo a pie.', 'Ik ga lopend naar mijn werk.'], ['¿Vais a la playa el domingo?', 'Gaan jullie zondag naar het strand?']],
        c: [['Yo ___ a casa.', 'voy', 'Ik ga naar huis.', ['voy', 'vas', 'va'], { c: 'AGR-VERB' }],
          ['Vamos ___ cine.', 'al', 'We gaan naar de bioscoop.', ['al', 'a el', 'a la'], { c: 'PREP', wrong: { 'a el': 'PREP', 'a la': 'GEN-ART' }, why: 'A + el wordt altijd al.' }],
          ['Yo ___ de la oficina.', 'vengo', 'Ik kom van kantoor.', ['vengo', 'veno', 'viene'], { c: 'CONJ-STEM' }],
          ['Voy ___ tren.', 'en', 'Ik ga met de trein.', ['en', 'con', 'a'], { c: 'PREP', why: 'Met de trein, auto of bus is en: en tren. Alleen lopend is het a pie.' }]],
      },
    ],
    dialog: {
      title: 'Zaterdag naar het strand',
      lines: [['Ana', 'Luis, ¿qué haces el sábado?', 'Luis, wat doe je zaterdag?'], ['Luis', 'Por la mañana hago la compra. ¿Y tú?', "'s Ochtends doe ik boodschappen. En jij?"],
        ['Ana', 'Yo voy a la playa con Tom. ¿Vienes?', 'Ik ga met Tom naar het strand. Kom je mee?'], ['Luis', '¡Vale! ¿A qué hora salís?', 'Oké! Hoe laat gaan jullie weg?'],
        ['Ana', 'Salimos a las diez. Vamos en tren.', 'We gaan om tien uur weg. We gaan met de trein.'], ['Luis', '¿Y a qué hora volvéis?', 'En hoe laat komen jullie terug?'], ['Ana', 'Volvemos a las ocho.', 'We komen om acht uur terug.']],
      q: [['Hoe gaan ze naar het strand?', ['Met de auto', 'Met de trein', 'Lopend'], 1], ['Wat doet Luis zaterdagochtend?', ['Boodschappen', 'Werken', 'Uitslapen'], 0]],
    },
  },
  {
    id: 18, title: 'Uit eten', goal: 'Bestellen in een bar of restaurant',
    intro: `<p>In een Spaanse bar bestel je kort en direct. Dat is niet onbeleefd.</p>
<ul><li><b>¿Me pones una caña?</b> Letterlijk: zet je mij een biertje neer? <b>¿Me traes la cuenta?</b> Breng je mij de rekening?</li>
<li><b>Para mí</b> = voor mij. Na een voorzetsel is het <i>mí</i> en <i>ti</i>, niet yo en tú.</li>
<li><b>Con</b> = met, <b>sin</b> = zonder: <i>con leche, sin azúcar</i>.</li>
<li>De kaart in een restaurant heet <i>la carta</i>, hetzelfde woord als brief. <i>El menú</i> is meestal het dagmenu voor een vaste prijs.</li></ul>
<p><b>Lo, la, los, las</b> vervangen iets wat al genoemd is. Ze staan <b>voor</b> het vervoegde werkwoord, niet erachter zoals in het Nederlands:</p>
<table><tr><td>el café</td><td><b>lo</b> quiero</td><td>ik wil hem</td></tr><tr><td>la tortilla</td><td><b>la</b> quiero</td><td>ik wil haar</td></tr><tr><td>los cafés</td><td><b>los</b> pago</td><td>ik betaal ze</td></tr><tr><td>las tapas</td><td><b>las</b> traigo</td><td>ik breng ze</td></tr></table>
<p>Hoe iets smaakt zeg je met <b>estar</b>: <i>La tortilla está muy rica</i>.</p>`,
    lessons: [
      {
        w: [['el menú', 'het menu', { alt: ['dagmenu', 'het dagmenu'] }], ['el plato', 'het bord', { alt: ['het gerecht', 'gerecht', 'schotel'] }], ['la cuenta', 'de rekening'],
          ['traer', 'brengen', { alt: ['meebrengen', 'meenemen'], n: 'Ik-vorm: traigo.' }], ['la tapa', 'de tapa', { alt: ['hapje', 'het hapje', 'tapa'] }], ['la caña', 'het biertje', { alt: ['glas bier', 'tapbiertje', 'klein biertje', 'bier van de tap'], n: 'Een klein glas tapbier.' }]],
        s: [['¿Me traes el menú, por favor?', 'Breng je me het menu, alsjeblieft?'], ['La cuenta, por favor.', 'De rekening, alsjeblieft.'], ['¿Me pones una caña?', 'Mag ik een biertje van je?', { c: 'FRASE' }],
          ['Quiero un plato de jamón.', 'Ik wil een bord ham.'], ['Traigo el pan.', 'Ik breng het brood.', { c: 'CONJ-STEM', x: ['traigo'] }], ['¿Nos traes dos cafés?', 'Breng je ons twee koffie?', { x: ['cafés'] }],
          ['El camarero trae las tapas.', 'De ober brengt de tapas.', { x: ['tapas'] }]],
        c: [['¿Me ___ la cuenta?', 'traes', 'Breng je me de rekening?', ['traes', 'traigo', 'trae'], { c: 'AGR-VERB', wrong: { traigo: 'AGR-VERB', trae: 'AGR-VERB' } }],
          ['Yo ___ las cañas.', 'traigo', 'Ik breng de biertjes.', ['traigo', 'trao', 'traes'], { c: 'CONJ-STEM', wrong: { trao: 'CONJ-STEM', traes: 'AGR-VERB' }, why: 'Traer heeft een eigen ik-vorm: traigo.' }],
          ['¿Me ___ un café?', 'pones', 'Mag ik een koffie van je?', ['pones', 'pongo', 'pone'], { c: 'AGR-VERB', why: 'Zo bestel je in een Spaanse bar: ¿me pones...? Je vraagt het aan tú.' }],
          ['___ cuenta, por favor.', 'La', 'De rekening, alsjeblieft.', ['La', 'El', 'Un'], { c: 'GEN-ART' }]],
      },
      {
        w: [['sin', 'zonder'], ['para mí', 'voor mij', { n: 'Mí met accent.' }], ['la leche', 'de melk'], ['el azúcar', 'de suiker'], ['el hielo', 'het ijs', { alt: ['ijsblokjes', 'ijsklontjes'], n: 'IJs om te koelen, geen ijsje.' }], ['el vino', 'de wijn']],
        s: [['Para mí, un café con leche.', 'Voor mij een koffie met melk.', { c: 'POR-PARA' }], ['Un café sin azúcar, por favor.', 'Een koffie zonder suiker, alsjeblieft.'], ['Para mí, agua sin hielo.', 'Voor mij water zonder ijs.', { c: 'POR-PARA' }],
          ['¿Y para ti?', 'En voor jou?', { c: 'POR-PARA' }], ['Para Luis, un vino blanco.', 'Voor Luis een witte wijn.', { c: 'POR-PARA' }], ['Quiero un zumo de naranja con hielo.', 'Ik wil een sinaasappelsap met ijs.'],
          ['Para nosotros, dos cañas.', 'Voor ons twee biertjes.', { c: 'POR-PARA', x: ['cañas'] }]],
        c: [['___ mí, una cerveza.', 'Para', 'Voor mij een bier.', ['Para', 'Por', 'A'], { c: 'POR-PARA', why: 'Voor wie iets bestemd is: para.' }],
          ['Un café ___ leche.', 'sin', 'Een koffie zonder melk.', ['sin', 'con', 'no'], { c: 'PREP' }],
          ['Para ___, un zumo.', 'mí', 'Voor mij een sap.', ['mí', 'yo', 'mi'], { c: 'PREP', wrong: { yo: 'PREP' }, why: 'Na een voorzetsel is het mí, met accent. Mi zonder accent betekent mijn.' }],
          ['¿Y para ___?', 'ti', 'En voor jou?', ['ti', 'tú', 'te'], { c: 'PREP', why: 'Na een voorzetsel is het ti: para ti, a ti.' }]],
      },
      {
        w: [['lo', 'hem, het (lijdend voorwerp)', { alt: ['hem', 'het'], n: 'Vrouwelijk: la. Meervoud: los, las.' }], ['la tortilla', 'de tortilla', { alt: ['aardappelomelet', 'omelet', 'de omelet', 'tortilla'], n: 'In Spanje een dikke omelet met aardappel.' }],
          ['la ensalada', 'de salade', { alt: ['sla'] }], ['el bocadillo', 'het broodje', { alt: ['belegd broodje', 'stokbroodje'] }], ['rico', 'lekker', { alt: ['heerlijk', 'rijk'] }], ['enseguida', 'meteen', { alt: ['direct', 'zo', 'onmiddellijk', 'dadelijk'] }]],
        s: [['¿La tortilla? La quiero con pan.', 'De tortilla? Die wil ik met brood.', { c: 'OBJ-PRON' }], ['¿El bocadillo? Lo como ahora.', 'Het broodje? Ik eet het nu.', { c: 'OBJ-PRON' }], ['La ensalada está muy rica.', 'De salade is heel lekker.', { c: 'SER-ESTAR', x: ['rica'] }],
          ['¿Las patatas? Las traigo enseguida.', 'De aardappels? Ik breng ze meteen.', { c: 'OBJ-PRON' }], ['No lo entiendo.', 'Ik begrijp het niet.', { c: 'OBJ-PRON' }], ['¿Los cafés? Los pago yo.', 'De koffie? Die betaal ik.', { c: 'OBJ-PRON' }],
          ['El bocadillo de jamón está muy rico.', 'Het broodje ham is heel lekker.', { c: 'SER-ESTAR' }]],
        c: [['¿El café? ___ quiero con leche.', 'Lo', 'De koffie? Ik wil hem met melk.', ['Lo', 'La', 'Le'], { c: 'OBJ-PRON', why: 'Café is mannelijk: lo. Le betekent aan hem of aan haar.' }],
          ['¿La cuenta? ___ pago yo.', 'La', 'De rekening? Die betaal ik.', ['La', 'Lo', 'Las'], { c: 'OBJ-PRON', wrong: { lo: 'OBJ-PRON', las: 'OBJ-PRON' } }],
          ['¿El bocadillo? ___.', 'Lo como ahora', 'Het broodje? Ik eet het nu.', ['Lo como ahora', 'Como lo ahora'], { c: 'OBJ-PRON', wrong: { 'como lo ahora': 'OBJ-PRON' }, why: 'Lo staat voor het vervoegde werkwoord, niet erachter.' }],
          ['¿Las tapas? ___ trae el camarero.', 'Las', 'De tapas? Die brengt de ober.', ['Las', 'Los', 'La'], { c: 'OBJ-PRON', wrong: { los: 'OBJ-PRON', la: 'OBJ-PRON' } }]],
      },
    ],
    dialog: {
      title: 'In de bar',
      lines: [['Carlos', 'Hola, buenas tardes. ¿Qué os pongo?', 'Hallo, goedemiddag. Wat mag het zijn?'], ['Ana', 'Para mí, una caña y un bocadillo de jamón.', 'Voor mij een biertje en een broodje ham.'],
        ['Tom', 'Y para mí, un café con leche, sin azúcar.', 'En voor mij een koffie met melk, zonder suiker.'], ['Carlos', '¿Queréis una tapa de tortilla? Está muy rica.', 'Willen jullie een tapa met tortilla? Hij is heel lekker.'],
        ['Ana', 'Sí, la queremos. ¡Gracias!', 'Ja, die willen we. Bedankt!'], ['Carlos', 'Enseguida la traigo.', 'Ik breng hem meteen.'], ['Tom', 'Y luego la cuenta, por favor.', 'En daarna de rekening, alsjeblieft.']],
      q: [['Wat bestelt Tom?', ['Een biertje', 'Een koffie met melk zonder suiker', 'Een witte wijn'], 1], ['Waar verwijst "la" naar in "la queremos"?', ['De tapa met tortilla', 'De rekening', 'Het broodje'], 0]],
    },
  },
  {
    id: 19, title: 'De weg vinden', goal: 'De weg vragen en uitleggen waar iets is',
    intro: `<p>Drie voorzetsels doen het meeste werk: <b>a</b> (naar), <b>de</b> (van), <b>en</b> (in, op, met een vervoermiddel).</p>
<ul><li>Twee samentrekkingen zijn verplicht: <b>a + el = al</b> en <b>de + el = del</b>. <i>Voy al museo. Vengo del banco.</i> Met la, los en las gebeurt er niets: <i>a la plaza, de la estación</i>.</li>
<li>Plaatsbepalingen krijgen <b>de</b> erachter: <i>cerca de, lejos de, al lado de, enfrente de</i>. Dus: <i>al lado del banco</i>.</li>
<li><b>Alguno</b> en <b>ninguno</b> worden kort voor een mannelijk woord: <i>algún banco, ningún cajero</i>. Vrouwelijk blijft: <i>alguna farmacia, ninguna parada</i>.</li>
<li>Bij ningún blijft <b>no</b> voor het werkwoord staan: <i>No hay ningún banco</i>.</li>
<li>In Spanje neem je de bus met <b>coger</b>. De ik-vorm schrijf je met een j: <i>cojo</i>.</li></ul>`,
    lessons: [
      {
        w: [['al lado de', 'naast'], ['enfrente de', 'tegenover', { alt: ['aan de overkant van'] }], ['del', 'van de, van het', { alt: ['van de', 'van het'], n: 'De + el.' }], ['el museo', 'het museum'],
          ['el metro', 'de metro'], ['la parada', 'de halte', { alt: ['bushalte', 'de stopplaats'] }]],
        s: [['El museo está al lado del banco.', 'Het museum is naast de bank.', { c: 'PREP' }], ['La parada está enfrente de la farmacia.', 'De halte is tegenover de apotheek.', { c: 'PREP' }], ['El hotel está cerca de la estación.', 'Het hotel is dicht bij het station.', { c: 'PREP' }],
          ['Vivo lejos del centro.', 'Ik woon ver van het centrum.', { c: 'PREP' }], ['La parada de metro está cerca.', 'De metrohalte is dichtbij.'], ['Vengo del museo.', 'Ik kom van het museum.', { c: 'PREP' }],
          ['El supermercado está enfrente del parque.', 'De supermarkt is tegenover het park.', { c: 'PREP' }]],
        c: [['Está al lado ___ banco.', 'del', 'Het is naast de bank.', ['del', 'de el', 'de la'], { c: 'PREP', wrong: { 'de el': 'PREP', 'de la': 'GEN-ART' }, why: 'De + el wordt altijd del.' }],
          ['Voy ___ museo.', 'al', 'Ik ga naar het museum.', ['al', 'a el', 'en el'], { c: 'PREP', wrong: { 'a el': 'PREP', 'en el': 'PREP' }, why: 'Naar is a, en a + el wordt al.' }],
          ['La farmacia está cerca ___ la plaza.', 'de', 'De apotheek is dicht bij het plein.', ['de', 'a', 'en'], { c: 'PREP', why: 'Dicht bij is cerca de. Ver van is lejos de.' }],
          ['El hotel está enfrente ___ parque.', 'del', 'Het hotel is tegenover het park.', ['del', 'de', 'al'], { c: 'PREP' }]],
      },
      {
        w: [['el autobús', 'de bus', { alt: ['autobus'] }], ['coger', 'nemen', { alt: ['pakken'], n: 'In Spanje het gewone woord voor nemen. Ik-vorm: cojo.' }], ['girar', 'afslaan', { alt: ['draaien', 'keren'] }],
          ['a la derecha', 'rechts', { alt: ['naar rechts', 'rechtsaf', 'aan de rechterkant'] }], ['a la izquierda', 'links', { alt: ['naar links', 'linksaf', 'aan de linkerkant'] }], ['todo recto', 'rechtdoor', { alt: ['rechtuit'] }]],
        s: [['Cojo el autobús a las ocho.', 'Ik neem de bus om acht uur.', { c: 'CONJ-STEM', x: ['cojo'] }], ['¿Coges el metro o vas a pie?', 'Neem je de metro of ga je lopend?'], ['Giras a la derecha y el banco está allí.', 'Je slaat rechts af en daar is de bank.'],
          ['La farmacia está a la izquierda.', 'De apotheek is links.'], ['Vas todo recto y luego giras a la izquierda.', 'Je gaat rechtdoor en daarna sla je links af.'], ['Voy al centro en autobús.', 'Ik ga met de bus naar het centrum.', { c: 'PREP' }],
          ['El museo está a la derecha del hotel.', 'Het museum is rechts van het hotel.', { c: 'PREP' }]],
        c: [['Yo ___ el autobús.', 'cojo', 'Ik neem de bus.', ['cojo', 'cogo', 'coge'], { c: 'CONJ-STEM', wrong: { cogo: 'CONJ-STEM', coge: 'AGR-VERB' }, why: 'Voor een o schrijf je j om de klank te houden: cojo.' }],
          ['Voy ___ autobús.', 'en', 'Ik ga met de bus.', ['en', 'con', 'por'], { c: 'PREP', why: 'Met een vervoermiddel is en: en autobús, en tren, en coche.' }],
          ['Giras ___ la derecha.', 'a', 'Je slaat rechts af.', ['a', 'en', 'de'], { c: 'PREP' }]],
      },
      {
        w: [['alguno', 'een of andere', { alt: ['enig', 'enige', 'een', 'iemand'], n: 'Voor een mannelijk woord: algún. Vrouwelijk: alguna.' }], ['ninguno', 'geen enkele', { alt: ['geen', 'niet een', 'niemand'], n: 'Voor een mannelijk woord: ningún. Vrouwelijk: ninguna.' }],
          ['por aquí', 'hier in de buurt', { alt: ['hier ergens', 'hierlangs', 'in de buurt'] }], ['el cajero', 'de geldautomaat', { alt: ['pinautomaat', 'de pinautomaat', 'bankautomaat'] }], ['el bar', 'de bar', { alt: ['het café', 'café', 'kroeg'] }],
          ['perdona', 'sorry (tegen jij)', { alt: ['sorry', 'pardon', 'neem me niet kwalijk'], n: 'Zo spreek je iemand aan op straat.' }]],
        s: [['Perdona, ¿hay algún banco por aquí?', 'Sorry, is hier ergens een bank?', { c: 'HAY-ESTAR', x: ['algún'] }], ['No hay ningún cajero en esta calle.', 'Er is geen enkele geldautomaat in deze straat.', { c: 'NEG', x: ['ningún'] }],
          ['¿Hay alguna farmacia cerca?', 'Is er een apotheek in de buurt?', { c: 'HAY-ESTAR', x: ['alguna'] }], ['No hay ninguna parada por aquí.', 'Er is hier geen enkele halte in de buurt.', { c: 'NEG', x: ['ninguna'] }],
          ['Perdona, ¿dónde está el metro?', 'Sorry, waar is de metro?', { c: 'HAY-ESTAR' }], ['Hay un bar al lado del hotel.', 'Er is een bar naast het hotel.', { c: 'HAY-ESTAR' }],
          ['No tengo ningún libro en español.', 'Ik heb geen enkel boek in het Spaans.', { c: 'NEG', x: ['ningún'] }]],
        c: [['¿Hay ___ supermercado por aquí?', 'algún', 'Is hier ergens een supermarkt?', ['algún', 'alguno', 'alguna'], { c: 'AGR-ADJ', why: 'Voor een mannelijk woord wordt alguno kort: algún supermercado.' }],
          ['No hay ___ farmacia.', 'ninguna', 'Er is geen enkele apotheek.', ['ninguna', 'ningún', 'ningunas'], { c: 'AGR-ADJ' }],
          ['___', 'No hay ningún banco', 'Er is geen enkele bank.', ['No hay ningún banco', 'Hay ningún banco'], { c: 'NEG', wrong: { 'hay ningún banco': 'NEG' }, why: 'Met ningún erachter blijft no voor het werkwoord staan.' }],
          ['¿___ un bar por aquí?', 'Hay', 'Is hier een bar in de buurt?', ['Hay', 'Está', 'Es'], { c: 'HAY-ESTAR', why: 'Un bar is onbepaald: hay.' }]],
      },
    ],
    dialog: {
      title: 'Waar is de geldautomaat?',
      lines: [['Tom', 'Perdona, ¿hay algún cajero por aquí?', 'Sorry, is hier ergens een geldautomaat?'], ['María', 'Sí, hay uno al lado de la farmacia.', 'Ja, er is er een naast de apotheek.'], ['Tom', '¿Y dónde está la farmacia?', 'En waar is de apotheek?'],
        ['María', 'Vas todo recto y giras a la derecha. Está enfrente del museo.', 'Je gaat rechtdoor en slaat rechts af. Hij is tegenover het museum.'], ['Tom', '¿Está lejos? ¿Cojo el autobús?', 'Is het ver? Neem ik de bus?'],
        ['María', 'No, está muy cerca. Vas a pie.', 'Nee, het is heel dichtbij. Je gaat lopend.'], ['Tom', 'Muchas gracias.', 'Hartelijk dank.']],
      q: [['Waar is de geldautomaat?', ['Naast de apotheek', 'In het museum', 'Bij de bushalte'], 0], ['Hoe gaat Tom erheen?', ['Met de bus', 'Lopend', 'Met de metro'], 1]],
    },
  },
  {
    id: 20, title: 'Moeten en kunnen', goal: 'Zeggen wat je moet, kunt en kent',
    intro: `<p>Drie werkwoorden met een heel werkwoord erachter:</p>
<table><tr><td><b>tener que</b></td><td>moeten</td><td><i>Tengo que trabajar.</i></td></tr><tr><td><b>poder</b></td><td>kunnen, mogen (het is mogelijk)</td><td><i>No puedo ir.</i></td></tr><tr><td><b>saber</b></td><td>kunnen (je hebt het geleerd)</td><td><i>Sé nadar.</i></td></tr></table>
<ul><li>Poder verandert o in ue: <i>puedo, puedes, puede, podemos, podéis, pueden</i>.</li>
<li>"Kennen" en "weten" zijn twee werkwoorden. <b>Saber</b> = een feit weten of iets kunnen: <i>No sé la respuesta</i>. <b>Conocer</b> = een persoon of plek kennen: <i>Conozco Madrid</i>. De ik-vormen zijn <i>sé</i> en <i>conozco</i>.</li>
<li><b>Persoonlijke a.</b> Is het lijdend voorwerp een persoon, dan komt er <b>a</b> voor: <i>Busco a mi hermano</i>. Bij een ding niet: <i>Busco mi móvil</i>. Het Nederlands heeft hier niets voor. A + el wordt weer al: <i>¿Conoces al profesor?</i></li></ul>`,
    lessons: [
      {
        w: [['tener que', 'moeten', { n: 'Altijd met que: tengo que estudiar.' }], ['poder', 'kunnen', { alt: ['mogen'], n: 'Puedo, puedes, puede.' }], ['ayudar', 'helpen'], ['terminar', 'afmaken', { alt: ['eindigen', 'klaar zijn', 'beëindigen', 'stoppen', 'afronden'] }],
          ['el jefe', 'de baas', { alt: ['chef', 'de chef', 'leidinggevende'], n: 'Vrouw: la jefa.' }], ['la reunión', 'de vergadering', { alt: ['bijeenkomst', 'meeting', 'overleg'] }]],
        s: [['Tengo que trabajar mañana.', 'Ik moet morgen werken.'], ['¿Puedes venir mañana?', 'Kun je morgen komen?', { c: 'CONJ-STEM' }], ['No puedo ir, tengo una reunión.', 'Ik kan niet gaan, ik heb een vergadering.', { c: 'CONJ-STEM' }],
          ['Tenemos que terminar hoy.', 'Wij moeten het vandaag afmaken.'], ['Mi jefe tiene que viajar mucho.', 'Mijn baas moet veel reizen.'], ['¿Podéis hablar más despacio?', 'Kunnen jullie langzamer praten?'],
          ['¿Puedo abrir la ventana?', 'Mag ik het raam opendoen?', { c: 'CONJ-STEM' }]],
        c: [['Tengo ___ estudiar.', 'que', 'Ik moet studeren.', ['que', 'de', 'a'], { c: 'PREP', why: 'Moeten is tener que, altijd met que.' }],
          ['Yo no ___ ir.', 'puedo', 'Ik kan niet gaan.', ['puedo', 'podo', 'puede'], { c: 'CONJ-STEM' }],
          ['Nosotros ___ ayudar.', 'podemos', 'Wij kunnen helpen.', ['podemos', 'puedemos', 'pueden'], { c: 'CONJ-STEM', why: 'Bij nosotros blijft de o: podemos.' }],
          ['Ana ___ que trabajar.', 'tiene', 'Ana moet werken.', ['tiene', 'tienes', 'tienen'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['saber', 'weten', { alt: ['kunnen'], n: 'Ik-vorm: sé. Ook: iets kunnen wat je geleerd hebt.' }], ['conocer', 'kennen', { alt: ['leren kennen'], n: 'Ik-vorm: conozco. Voor mensen en plekken.' }], ['conducir', 'autorijden', { alt: ['rijden', 'besturen'] }],
          ['la respuesta', 'het antwoord'], ['el ordenador', 'de computer', { n: 'In Spanje ordenador, in Latijns-Amerika computadora.' }], ['usar', 'gebruiken']],
        s: [['Sé nadar.', 'Ik kan zwemmen.', { c: 'LEX-SPLIT' }], ['¿Sabes conducir?', 'Kun je autorijden?', { c: 'LEX-SPLIT' }], ['No sé la respuesta.', 'Ik weet het antwoord niet.', { c: 'LEX-SPLIT' }], ['Conozco Madrid muy bien.', 'Ik ken Madrid heel goed.', { c: 'LEX-SPLIT' }],
          ['¿Conoces este restaurante?', 'Ken je dit restaurant?', { c: 'LEX-SPLIT' }], ['Mi abuela no sabe usar el ordenador.', 'Mijn oma kan de computer niet gebruiken.', { c: 'LEX-SPLIT' }],
          ['¿Sabes dónde está la estación?', 'Weet je waar het station is?', { c: 'LEX-SPLIT' }]],
        c: [['___ cocinar muy bien.', 'Sé', 'Ik kan heel goed koken.', ['Sé', 'Conozco', 'Se'], { c: 'LEX-SPLIT', why: 'Iets kunnen omdat je het geleerd hebt is saber. Sé heeft een accent.' }],
          ['¿___ Barcelona?', 'Conoces', 'Ken je Barcelona?', ['Conoces', 'Sabes', 'Conoce'], { c: 'LEX-SPLIT', why: 'Een plaats of persoon kennen is conocer.' }],
          ['Yo ___ este hotel.', 'conozco', 'Ik ken dit hotel.', ['conozco', 'conoco', 'sé'], { c: 'LEX-SPLIT' }],
          ['No ___ dónde está.', 'sé', 'Ik weet niet waar het is.', ['sé', 'conozco', 'sabo'], { c: 'LEX-SPLIT', why: 'Een feit weten is saber. De ik-vorm is sé, niet sabo.' }]],
      },
      {
        w: [['buscar', 'zoeken'], ['llamar', 'bellen', { alt: ['roepen', 'opbellen'] }], ['esperar', 'wachten op', { alt: ['wachten', 'hopen', 'verwachten'], n: 'Zonder voorzetsel: espero el autobús.' }], ['ver', 'zien', { alt: ['kijken'], n: 'Veo, ves, ve.' }],
          ['visitar', 'bezoeken', { alt: ['op bezoek gaan bij'] }], ['el compañero', 'de collega', { alt: ['klasgenoot', 'de klasgenoot', 'maat'], n: 'Vrouw: la compañera.' }]],
        s: [['Busco a mi hermano.', 'Ik zoek mijn broer.', { c: 'PERS-A' }], ['Busco mi móvil.', 'Ik zoek mijn mobiel.', { c: 'PERS-A' }], ['Llamo a mi madre todos los días.', 'Ik bel mijn moeder elke dag.', { c: 'PERS-A', x: ['todos'] }],
          ['¿Conoces a María?', 'Ken je María?', { c: 'PERS-A' }], ['Espero a Luis en la plaza.', 'Ik wacht op Luis op het plein.', { c: 'PERS-A' }], ['Veo a mis compañeros en la oficina.', "Ik zie mijn collega's op kantoor.", { c: 'PERS-A', x: ['compañeros'] }],
          ['Espero el autobús.', 'Ik wacht op de bus.', { c: 'PREP' }]],
        c: [['___', 'Veo a María', 'Ik zie María.', ['Veo a María', 'Veo María', 'Veo la María'], { c: 'PERS-A', wrong: { 'veo maría': 'PERS-A', 'veo la maría': 'PERS-A' }, why: 'Voor een persoon als lijdend voorwerp komt a.' }],
          ['Llamo ___ mi padre.', 'a', 'Ik bel mijn vader.', ['a', 'con', 'de'], { c: 'PERS-A', why: 'Je belt een persoon, dus a. Niet con, ook al zeg je in het Nederlands soms bellen met.' }],
          ['Busco ___ libro.', 'mi', 'Ik zoek mijn boek.', ['mi', 'a mi', 'al'], { c: 'PERS-A', wrong: { 'a mi': 'PERS-A', al: 'PERS-A' }, why: 'Een boek is een ding, dus geen a.' }],
          ['¿Conoces ___ profesor?', 'al', 'Ken je de leraar?', ['al', 'el', 'a el'], { c: 'PERS-A', wrong: { el: 'PERS-A', 'a el': 'PREP' }, why: 'Persoon, dus a. En a + el wordt al.' }]],
      },
    ],
    dialog: {
      title: 'Op kantoor',
      lines: [['Carlos', 'Ana, ¿puedes venir a la reunión de las diez?', 'Ana, kun je naar de vergadering van tien uur komen?'], ['Ana', 'Perdón, no puedo. Tengo que terminar un trabajo.', 'Sorry, ik kan niet. Ik moet een klus afmaken.'],
        ['Carlos', 'Vale. ¿Sabes dónde está Luis?', 'Oké. Weet je waar Luis is?'], ['Ana', 'No lo sé. ¿Lo busco?', 'Dat weet ik niet. Zal ik hem zoeken?'],
        ['Carlos', 'Sí, por favor. Tiene que ayudar a María con el ordenador.', 'Ja, graag. Hij moet María helpen met de computer.'], ['Ana', '¿María no sabe usar el ordenador nuevo?', 'Kan María de nieuwe computer niet gebruiken?'],
        ['Carlos', 'No, y yo tampoco.', 'Nee, en ik ook niet.']],
      q: [['Waarom kan Ana niet naar de vergadering?', ['Ze moet werk afmaken', 'Ze is ziek', 'Ze moet María helpen'], 0], ['Waarom staat er "ayudar a María" met a?', ['María is een persoon en lijdend voorwerp', 'Na ayudar komt altijd de', 'María is vrouwelijk'], 0]],
    },
  },
  {
    id: 21, title: 'Plannen', goal: 'Vertellen wat je gaat doen en iets afspreken',
    intro: `<p>De toekomst maak je net als in het Nederlands met "gaan": <b>ir a + heel werkwoord</b>. De <b>a</b> mag je niet vergeten.</p>
<table><tr><td>voy a</td><td rowspan="6">cenar</td><td>ik ga eten</td></tr><tr><td>vas a</td><td>jij gaat eten</td></tr><tr><td>va a</td><td>hij, zij gaat eten</td></tr><tr><td>vamos a</td><td>wij gaan eten</td></tr><tr><td>vais a</td><td>jullie gaan eten</td></tr><tr><td>van a</td><td>zij gaan eten</td></tr></table>
<ul><li>Staat er een tijd bij, dan kan ook de gewone tegenwoordige tijd: <i>Mañana trabajo</i>.</li>
<li><b>Quedar</b> is het Spaanse woord voor afspreken: <i>¿Quedamos a las ocho?</i></li>
<li><b>¿Te apetece?</b> (heb je zin?) werkt als gustar: <i>¿Te apetece ir al cine?</i></li>
<li>Vrij of bezet ben je op een bepaald moment, dus met estar: <i>Estoy libre. Estoy ocupada.</i></li></ul>`,
    lessons: [
      {
        w: [['esta noche', 'vanavond', { alt: ['vannacht'] }], ['esta tarde', 'vanmiddag'], ['la semana que viene', 'volgende week', { alt: ['de volgende week', 'komende week'] }], ['la fiesta', 'het feest', { alt: ['feestje'] }],
          ['quedar', 'afspreken', { alt: ['een afspraak maken'], n: 'Typisch Spaans van Spanje: ¿quedamos? = spreken we af?' }], ['el plan', 'het plan']],
        s: [['Voy a cenar con Ana esta noche.', 'Ik ga vanavond met Ana eten.'], ['¿Qué vas a hacer mañana?', 'Wat ga je morgen doen?'], ['Vamos a ir a una fiesta.', 'Wij gaan naar een feest.'],
          ['La semana que viene voy a viajar a Madrid.', 'Volgende week ga ik naar Madrid reizen.'], ['¿Vais a venir a la fiesta?', 'Gaan jullie naar het feest komen?'], ['Esta tarde voy a estudiar.', 'Vanmiddag ga ik studeren.'],
          ['¿Quedamos esta tarde?', 'Spreken we vanmiddag af?']],
        c: [['Voy ___ estudiar.', 'a', 'Ik ga studeren.', ['a', 'de', 'para'], { c: 'PREP', why: 'Tussen ir en het hele werkwoord staat altijd a: voy a estudiar.' }],
          ['Ana ___ a venir.', 'va', 'Ana gaat komen.', ['va', 'voy', 'van'], { c: 'AGR-VERB' }],
          ['Mañana vamos a ___ en casa.', 'cenar', 'Morgen gaan we thuis eten.', ['cenar', 'cenamos', 'cenan'], { c: 'AGR-VERB', why: 'Na ir a blijft het werkwoord heel: vamos a cenar.' }],
          ['¿Qué ___ a hacer vosotros?', 'vais', 'Wat gaan jullie doen?', ['vais', 'vamos', 'van'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['libre', 'vrij'], ['ocupado', 'bezet', { alt: ['druk', 'bezig'] }], ['¿te apetece?', 'heb je zin?', { alt: ['heb je zin', 'heb je er zin in', 'heb je trek', 'zin'] }], ['claro', 'natuurlijk', { alt: ['tuurlijk', 'uiteraard', 'duidelijk'] }],
          ['lo siento', 'het spijt me', { alt: ['sorry', 'spijt me'] }], ['después', 'daarna', { alt: ['later', 'erna', 'na afloop'] }]],
        s: [['¿Te apetece ir al cine esta noche?', 'Heb je zin om vanavond naar de bioscoop te gaan?', { c: 'GUSTAR' }], ['Lo siento, no puedo. Estoy ocupado.', 'Het spijt me, ik kan niet. Ik ben bezet.', { c: 'SER-ESTAR' }],
          ['¿Estás libre el sábado?', 'Ben je zaterdag vrij?', { c: 'SER-ESTAR' }], ['Claro, ¿a qué hora quedamos?', 'Natuurlijk, hoe laat spreken we af?'], ['Quedamos a las ocho en la plaza.', 'We spreken om acht uur af op het plein.'],
          ['Mañana trabajo, pero después estoy libre.', 'Morgen werk ik, maar daarna ben ik vrij.'], ['El domingo como con mis padres.', 'Zondag eet ik met mijn ouders.']],
        c: [['Hoy ___ ocupada.', 'estoy', 'Vandaag ben ik bezet.', ['estoy', 'soy', 'tengo'], { c: 'SER-ESTAR', why: 'Bezet ben je op dit moment: estar.' }],
          ['¿Te ___ ir a la playa?', 'apetece', 'Heb je zin om naar het strand te gaan?', ['apetece', 'apeteces', 'apetezco'], { c: 'GUSTAR', wrong: { apeteces: 'GUSTAR', apetezco: 'GUSTAR' }, why: 'Apetecer werkt als gustar: te apetece, net als te gusta.' }],
          ['Quedamos ___ las nueve.', 'a', 'We spreken om negen uur af.', ['a', 'en', 'por'], { c: 'PREP', why: 'Om een tijd is a: a las nueve.' }],
          ['Mis amigos están ___ el sábado.', 'libres', 'Mijn vrienden zijn zaterdag vrij.', ['libre', 'libres', 'libros'], { c: 'AGR-ADJ' }]],
      },
      {
        w: [['el concierto', 'het concert'], ['la montaña', 'de berg', { alt: ['de bergen', 'het gebergte'] }], ['invitar', 'uitnodigen', { alt: ['trakteren'] }], ['la entrada', 'het kaartje', { alt: ['toegangskaart', 'ticket', 'de ingang', 'entree'] }],
          ['juntos', 'samen', { n: 'Alleen vrouwen: juntas.' }], ['pasado mañana', 'overmorgen']],
        s: [['El sábado vamos a ir a un concierto.', 'Zaterdag gaan wij naar een concert.'], ['Voy a comprar las entradas.', 'Ik ga de kaartjes kopen.', { x: ['entradas'] }], ['¿Vamos juntos?', 'Gaan we samen?'],
          ['El fin de semana vamos a la montaña.', 'In het weekend gaan wij naar de bergen.'], ['Voy a invitar a mis amigos.', 'Ik ga mijn vrienden uitnodigen.', { c: 'PERS-A' }],
          ['Pasado mañana voy a visitar a mi abuela.', 'Overmorgen ga ik mijn oma bezoeken.', { c: 'PERS-A' }], ['Mañana no trabajo, voy a descansar.', 'Morgen werk ik niet, ik ga uitrusten.']],
        c: [['El domingo ___ a descansar.', 'voy', 'Zondag ga ik uitrusten.', ['voy', 'va', 'vamos'], { c: 'AGR-VERB' }],
          ['Voy a invitar ___ Ana.', 'a', 'Ik ga Ana uitnodigen.', ['a', 'la', 'con'], { c: 'PERS-A', why: 'Ana is een persoon en lijdend voorwerp: a Ana.' }],
          ['___', 'Mañana voy a trabajar', 'Morgen ga ik werken.', ['Mañana voy a trabajar', 'Mañana voy trabajar', 'Mañana voy a trabajo'], { c: 'PREP', wrong: { 'mañana voy trabajar': 'PREP', 'mañana voy a trabajo': 'AGR-VERB' }, why: 'Ir a + heel werkwoord: voy a trabajar.' }],
          ['Ana y María van ___.', 'juntas', 'Ana en María gaan samen.', ['juntos', 'juntas', 'junta'], { c: 'AGR-ADJ', why: 'Twee vrouwen: juntas.' }]],
      },
    ],
    dialog: {
      title: 'Naar een concert',
      lines: [['Luis', 'Ana, ¿qué vas a hacer el fin de semana?', 'Ana, wat ga je in het weekend doen?'], ['Ana', 'El sábado voy a ir a la montaña con Tom. ¿Y tú?', 'Zaterdag ga ik met Tom naar de bergen. En jij?'],
        ['Luis', 'Yo voy a un concierto el sábado por la noche. ¿Te apetece venir?', 'Ik ga zaterdagavond naar een concert. Heb je zin om mee te gaan?'], ['Ana', 'Claro. ¿A qué hora empieza?', 'Natuurlijk. Hoe laat begint het?'],
        ['Luis', 'A las diez. ¿Quedamos a las nueve en la plaza?', 'Om tien uur. Spreken we om negen uur af op het plein?'], ['Ana', 'Vale. ¿Compras tú las entradas?', 'Oké. Koop jij de kaartjes?'],
        ['Luis', 'Sí, las compro esta tarde.', 'Ja, ik koop ze vanmiddag.']],
      q: [['Hoe laat spreken Ana en Luis af?', ['Om negen uur', 'Om tien uur', 'Om acht uur'], 0], ['Wie koopt de kaartjes?', ['Ana', 'Luis', 'Tom'], 1]],
    },
  },
  {
    id: 22, title: 'Wat je gedaan hebt', goal: 'Vertellen wat je vandaag of ooit gedaan hebt',
    intro: `<p>De voltooide tijd bestaat uit <b>haber</b> + voltooid deelwoord.</p>
<table><tr><td>yo</td><td><b>he</b></td><td rowspan="6">hablado<br>comido<br>vivido</td></tr><tr><td>tú</td><td><b>has</b></td></tr><tr><td>él, ella</td><td><b>ha</b></td></tr><tr><td>nosotros</td><td><b>hemos</b></td></tr><tr><td>vosotros</td><td><b>habéis</b></td></tr><tr><td>ellos</td><td><b>han</b></td></tr></table>
<ul><li>Het deelwoord: -ar wordt <b>-ado</b>, -er en -ir worden <b>-ido</b>. Het verandert nooit, ook niet bij een vrouw of meervoud.</li>
<li>Altijd haber, nooit ser. Nederlands "ik ben gegaan" is <i>he ido</i>. En "hebben" als hulpwerkwoord is niet tener.</li>
<li>Haber en het deelwoord blijven aan elkaar vast. <i>Ya he comido</i>, niet he ya comido. Ook no staat ervoor: <i>No he comido</i>.</li>
<li>In Spanje gebruik je deze tijd voor wat in een periode valt die nog loopt (<i>hoy, esta semana</i>) en voor ervaringen (<i>alguna vez, nunca, ya, todavía no</i>).</li>
<li>Een paar deelwoorden zijn onregelmatig: <i>hecho</i> (hacer), <i>visto</i> (ver), <i>escrito</i> (escribir), <i>vuelto</i> (volver).</li></ul>`,
    lessons: [
      {
        w: [['he', 'ik heb (hulpwerkwoord)', { alt: ['ik heb', 'heb'] }], ['has', 'jij hebt (hulpwerkwoord)', { alt: ['jij hebt', 'je hebt', 'heb je', 'hebt'] }], ['ha', 'hij heeft (hulpwerkwoord)', { alt: ['hij heeft', 'zij heeft', 'ze heeft', 'heeft'] }],
          ['hemos', 'wij hebben (hulpwerkwoord)', { alt: ['wij hebben', 'we hebben'] }], ['habéis', 'jullie hebben (hulpwerkwoord)', { alt: ['jullie hebben'] }], ['han', 'zij hebben (hulpwerkwoord)', { alt: ['zij hebben', 'ze hebben'] }]],
        s: [['He comido mucho.', 'Ik heb veel gegeten.', { x: ['comido'] }], ['¿Has trabajado hoy?', 'Heb je vandaag gewerkt?', { x: ['trabajado'] }], ['Ana ha comprado un coche.', 'Ana heeft een auto gekocht.', { x: ['comprado'] }],
          ['Hemos cenado en un restaurante.', 'Wij hebben in een restaurant gegeten.', { x: ['cenado'] }], ['¿Habéis estudiado?', 'Hebben jullie gestudeerd?', { x: ['estudiado'] }], ['Mis padres han vivido en España.', 'Mijn ouders hebben in Spanje gewoond.', { x: ['vivido'] }],
          ['Hoy he hablado con mi jefe.', 'Vandaag heb ik met mijn baas gepraat.', { c: 'PAST-CHOICE', x: ['hablado'] }]],
        c: [['Yo ___ comido.', 'he', 'Ik heb gegeten.', ['he', 'ha', 'has'], { c: 'AGR-VERB', wrong: { ha: 'AGR-VERB', has: 'AGR-VERB' } }],
          ['Nosotros ___ hablado.', 'hemos', 'Wij hebben gepraat.', ['hemos', 'habemos', 'han'], { c: 'AGR-VERB', wrong: { habemos: 'CONJ-STEM', han: 'AGR-VERB' } }],
          ['Ana ha ___ en Madrid.', 'vivido', 'Ana heeft in Madrid gewoond.', ['vivido', 'vivida', 'vivir'], { c: 'AGR-ADJ', wrong: { vivida: 'AGR-ADJ', vivir: 'AGR-VERB' }, why: 'Het deelwoord na haber verandert nooit: ha vivido, ook bij een vrouw.' }],
          ['Hoy ___ trabajado mucho.', 'he', 'Vandaag heb ik veel gewerkt.', ['he', 'tengo', 'ha'], { c: 'LEX-SPLIT', wrong: { tengo: 'LEX-SPLIT', ha: 'AGR-VERB' }, why: 'Hebben als hulpwerkwoord is haber: he. Tener is alleen bezitten.' }]],
      },
      {
        w: [['ya', 'al', { alt: ['reeds', 'al wel'] }], ['todavía no', 'nog niet'], ['alguna vez', 'ooit', { alt: ['wel eens', 'weleens', 'een keer'] }], ['esta semana', 'deze week'], ['el país', 'het land', { n: 'Meervoud: los países, zonder accent.' }],
          ['la maleta', 'de koffer']],
        s: [['Ya he desayunado.', 'Ik heb al ontbeten.', { c: 'WORD-ORDER', x: ['desayunado'] }], ['Todavía no he terminado.', 'Ik ben nog niet klaar.', { c: 'WORD-ORDER', x: ['terminado'] }],
          ['¿Has estado alguna vez en España?', 'Ben je ooit in Spanje geweest?', { c: 'PAST-CHOICE', x: ['estado'] }], ['Esta semana he trabajado mucho.', 'Deze week heb ik veel gewerkt.', { c: 'PAST-CHOICE' }],
          ['Nunca he estado en Barcelona.', 'Ik ben nooit in Barcelona geweest.', { c: 'PAST-CHOICE', x: ['estado'] }], ['He viajado a muchos países.', 'Ik heb naar veel landen gereisd.', { x: ['viajado'] }],
          ['Todavía no he comprado la maleta.', 'Ik heb de koffer nog niet gekocht.', { c: 'WORD-ORDER' }]],
        c: [['___ he terminado.', 'Ya', 'Ik ben al klaar.', ['Ya', 'Todavía', 'Al'], { c: 'FRASE', why: 'Al is ya. Todavía betekent nog.' }],
          ['Todavía ___ he comido.', 'no', 'Ik heb nog niet gegeten.', ['no', 'ya', 'nunca'], { c: 'NEG', why: 'Nog niet is todavía no. No staat voor he.' }],
          ['___', 'Ya he comido', 'Ik heb al gegeten.', ['Ya he comido', 'He ya comido'], { c: 'WORD-ORDER', wrong: { 'he ya comido': 'WORD-ORDER' }, why: 'Tussen he en het deelwoord komt nooit een ander woord.' }],
          ['¿Has ___ alguna vez en Madrid?', 'estado', 'Ben je ooit in Madrid geweest?', ['estado', 'sido', 'estar'], { c: 'SER-ESTAR', wrong: { sido: 'SER-ESTAR', estar: 'AGR-VERB' }, why: 'Ergens zijn is estar, dus he estado.' }]],
      },
      {
        w: [['hecho', 'gedaan', { alt: ['gemaakt'], n: 'Deelwoord van hacer.' }], ['visto', 'gezien', { n: 'Deelwoord van ver.' }], ['escrito', 'geschreven', { n: 'Deelwoord van escribir.' }], ['ido', 'gegaan', { alt: ['geweest'], n: 'Deelwoord van ir.' }],
          ['vuelto', 'teruggekomen', { alt: ['teruggegaan', 'teruggekeerd', 'terug'], n: 'Deelwoord van volver.' }], ['la película', 'de film']],
        s: [['¿Qué has hecho hoy?', 'Wat heb je vandaag gedaan?', { c: 'PAST-CHOICE' }], ['He visto una película muy bonita.', 'Ik heb een heel mooie film gezien.'], ['Ana ha escrito una carta.', 'Ana heeft een brief geschreven.'],
          ['Hemos ido a la playa.', 'Wij zijn naar het strand gegaan.', { c: 'PAST-CHOICE' }], ['Luis todavía no ha vuelto.', 'Luis is nog niet teruggekomen.', { c: 'PAST-CHOICE' }], ['¿Has visto a María?', 'Heb je María gezien?', { c: 'PERS-A' }],
          ['Ya he hecho los deberes.', 'Ik heb het huiswerk al gemaakt.']],
        c: [['He ___ los deberes.', 'hecho', 'Ik heb het huiswerk gemaakt.', ['hecho', 'hacido', 'hago'], { c: 'CONJ-STEM', wrong: { hacido: 'CONJ-STEM', hago: 'AGR-VERB' }, why: 'Het deelwoord van hacer is onregelmatig: hecho.' }],
          ['___ ido a Madrid.', 'He', 'Ik ben naar Madrid gegaan.', ['He', 'Soy', 'Estoy'], { c: 'PAST-CHOICE', wrong: { soy: 'PAST-CHOICE', estoy: 'PAST-CHOICE' }, why: 'Nederlands: ik ben gegaan. Het Spaans gebruikt altijd haber: he ido.' }],
          ['Ana ha ___ una película.', 'visto', 'Ana heeft een film gezien.', ['visto', 'veído', 'vido'], { c: 'CONJ-STEM', wrong: { 'veído': 'CONJ-STEM', vido: 'CONJ-STEM' } }],
          ['Luis ha ___ a casa.', 'vuelto', 'Luis is naar huis teruggekomen.', ['vuelto', 'volvido', 'vuelve'], { c: 'CONJ-STEM', wrong: { volvido: 'CONJ-STEM', vuelve: 'AGR-VERB' } }]],
      },
    ],
    dialog: {
      title: 'Terug uit Barcelona',
      lines: [['Luis', '¡Hola, Ana! ¿Ya has vuelto de Barcelona?', 'Hallo, Ana! Ben je al terug uit Barcelona?'], ['Ana', 'Sí, he vuelto hoy. He visto la ciudad y he ido a la playa.', 'Ja, ik ben vandaag teruggekomen. Ik heb de stad gezien en ik ben naar het strand gegaan.'],
        ['Luis', '¿Has comido bien?', 'Heb je lekker gegeten?'], ['Ana', 'Muy bien. He comido mucho pescado.', 'Heel lekker. Ik heb veel vis gegeten.'], ['Luis', 'Yo nunca he estado en Barcelona.', 'Ik ben nooit in Barcelona geweest.'],
        ['Ana', '¿Todavía no? ¡Tienes que ir!', 'Nog niet? Je moet erheen!'], ['Luis', 'Sí, voy a ir este año.', 'Ja, ik ga dit jaar.']],
      q: [['Wat heeft Ana in Barcelona gegeten?', ['Veel vlees', 'Veel vis', 'Veel tapas'], 1], ['Is Luis ooit in Barcelona geweest?', ['Ja, vorig jaar', 'Nee, nog nooit', 'Ja, met Ana'], 1]],
    },
  },
];

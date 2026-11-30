// Units 41 tot en met 62 (B1). Zelfde opbouw als a1a.js.
//
// Leerlijn B1. Per unit één hoofdpunt uit de grammatica, gekoppeld aan een thema.
// Bron voor de inhoud: het grammatica- en functie-inventaris B1 van het Plan Curricular del Instituto Cervantes
// en de gangbare volgorde in het onderwijs (eerst de nieuwe tijden van de indicatief, dan de subjuntivo, dan zinsbouw).
//
// nr  communicatiedoel                               grammatica                                         woordenschat
// 41  plannen en beloftes voor later                 futuro simple, regelmatig                          toekomstplannen
// 42  voorspellen en vermoeden                       futuro onregelmatig, futuro van vermoeden          milieu en weer
// 43  zeggen wat je doet als er iets misgaat         si + presens (+ futuro, gebiedende wijs)           reizen en problemen onderweg
// 44  wensen, beleefd vragen, advies geven           condicional, vorm en gebruik                       werk en solliciteren
// 45  vertellen wat al gebeurd was                   pluscuamperfecto                                   pech op reis
// 46  een verhaal of nieuwsbericht vertellen         alle verleden tijden in contrast                   nieuws en voorvallen
// 47  zeggen wat je van een ander wilt               presente de subjuntivo regelmatig; querer que      samenwonen en huishouden
// 48  hopen en aanraden                              subjuntivo onregelmatig; ojalá, es importante que  gezondheid
// 49  zeggen wat iemand niet moet doen               ontkennende gebiedende wijs, met voornaamwoorden   eten en koken
// 50  op gevoelens reageren                          subjuntivo na gevoel                               relaties en gevoelens
// 51  mening geven en betwijfelen                    creo que + indicatief, no creo que + subjuntivo    discussiëren, politiek
// 52  doel en tijdstip in de toekomst                para que, cuando, en cuanto, hasta que + subj.     technologie
// 53  doorgeven wat iemand zegt of vraagt            indirecte rede in het heden                        media en berichten
// 54  precies zeggen wie of wat je bedoelt           relatieve zinnen met voorzetsel, donde, quien      wonen en huren
// 55  vertellen hoe iets gaat of hoort               se impersonal en passieve se                       cultuur en feesten in Spanje
// 56  hoe lang, nog steeds, weer, niet meer          perífrasis: llevar, seguir, dejar de, volver a     onderwijs
// 57  reden, doel, ruil en termijn                   por en para verdiept                               bestellen en papierwerk
// 58  zeggen dat iemand of iets verandert            verbos de cambio (worden)                          veranderingen in je leven
// 59  karakter en toestand uit elkaar houden         ser en estar met betekenisverschil                 karakter, stemming, smaak
// 60  voor- en nadelen afwegen                       connectoren                                        stad en platteland
// 61  klagen en iets regelen                         subjuntivo of indicatief kiezen (herhaling)        klachten en service
// 62  terugkijken en vooruitkijken                   alles van B1 door elkaar                           levenslessen en dromen
export default [
  {
    id: 41, title: 'Wat je gaat doen', goal: 'Over plannen en beloftes voor later praten, met de futuro',
    intro: `<p>De <b>futuro</b> zegt wat zal gebeuren. Je haalt niets van het werkwoord af: de uitgang komt achter de <b>hele infinitief</b>. Werkwoorden op -ar, -er en -ir krijgen dezelfde uitgangen.</p>
<table><tr><td>yo</td><td>hablar<b>é</b></td></tr><tr><td>tú</td><td>hablar<b>ás</b></td></tr><tr><td>él, ella</td><td>hablar<b>á</b></td></tr><tr><td>nosotros</td><td>hablar<b>emos</b></td></tr><tr><td>vosotros</td><td>hablar<b>éis</b></td></tr><tr><td>ellos</td><td>hablar<b>án</b></td></tr></table>
<ul><li>Elke vorm heeft een accent, behalve die van nosotros.</li>
<li>Het Nederlands neemt vaak gewoon het presens ("morgen bel ik je") of "gaan". Het Spaans kiest de futuro voor een belofte, een voorspelling of iets wat nog ver weg is: <i>Te llamaré</i>.</li>
<li><i>Voy a llamar</i> blijft goed voor een plan dat al vaststaat.</li>
<li>Bij een wederkerend werkwoord staat het voornaamwoord ervoor: <i>me mudaré</i>.</li></ul>`,
    lessons: [
      {
        w: [['próximo', 'volgend', { alt: ['volgende', 'aanstaande', 'komend', 'komende'] }], ['dentro de', 'over (tijd)', { alt: ['over', 'binnen', 'in'], n: 'Dentro de dos días = over twee dagen.' }],
          ['algún día', 'ooit eens', { alt: ['ooit', 'op een dag', 'eens', 'op een keer'] }], ['prometer', 'beloven'], ['ahorrar', 'sparen', { alt: ['besparen', 'opzij zetten'] }],
          ['seguramente', 'vast wel', { alt: ['waarschijnlijk wel', 'vast', 'zeker wel', 'hoogstwaarschijnlijk'], n: 'Minder zeker dan het lijkt: bijna zeker.' }]],
        s: [['El próximo año estudiaré en Madrid.', 'Volgend jaar ga ik in Madrid studeren.', { c: 'FUT-COND' }], ['Dentro de dos semanas viajaremos a España.', 'Over twee weken reizen wij naar Spanje.', { c: 'FUT-COND' }],
          ['Te prometo que llegaré pronto.', 'Ik beloof je dat ik snel kom.', { c: 'FUT-COND' }], ['Algún día viviré cerca del mar.', 'Ooit zal ik dicht bij de zee wonen.', { c: 'FUT-COND' }],
          ['Este año ahorraré para el viaje.', 'Dit jaar ga ik sparen voor de reis.', { c: 'FUT-COND' }], ['Seguramente me llamarán mañana.', 'Ze bellen me morgen vast wel.', { c: 'FUT-COND' }],
          ['Mis padres se jubilarán dentro de tres años.', 'Mijn ouders gaan over drie jaar met pensioen.', { c: 'FUT-COND' }]],
        c: [['El próximo mes yo ___ en otra empresa.', 'trabajaré', 'Volgende maand werk ik bij een ander bedrijf.', ['trabajaré', 'trabajé', 'trabajaría'], { c: 'FUT-COND', wrong: { 'trabajé': 'FUT-COND', 'trabajaría': 'FUT-COND' }, why: 'Futuro: de hele infinitief plus -é. Trabajé is verleden tijd.' }],
          ['Nosotros ___ a casa dentro de una hora.', 'volveremos', 'Wij komen over een uur thuis.', ['volveremos', 'volverémos', 'volverán'], { c: 'FUT-COND', wrong: { 'volverémos': 'ACCENT', 'volverán': 'AGR-VERB' }, why: 'De nosotros-vorm is de enige zonder accent: volveremos.' }],
          ['Te prometo que te ___ mañana.', 'escribiré', 'Ik beloof je dat ik je morgen schrijf.', ['escribiré', 'escribí', 'escribirá'], { c: 'FUT-COND', wrong: { 'escribí': 'FUT-COND', 'escribirá': 'AGR-VERB' }, why: 'Een belofte over later staat in de futuro: escribiré.' }],
          ['Mis amigos ___ en Barcelona el próximo año.', 'vivirán', 'Mijn vrienden wonen volgend jaar in Barcelona.', ['vivirán', 'vivirá', 'vivieron'], { c: 'FUT-COND', wrong: { 'vivirá': 'AGR-VERB', vivieron: 'FUT-COND' } }]],
      },
      {
        w: [['el extranjero', 'het buitenland', { n: 'En el extranjero = in het buitenland.' }], ['el proyecto', 'het project', { alt: ['het plan'] }],
          ['conseguir', 'bereiken', { alt: ['krijgen', 'voor elkaar krijgen', 'halen', 'verkrijgen', 'lukken'], n: 'Consigo, consigues, consigue.' }], ['el objetivo', 'het doel', { alt: ['de doelstelling', 'doelstelling'] }],
          ['intentar', 'proberen', { alt: ['trachten', 'pogen'] }], ['la oportunidad', 'de kans', { alt: ['de gelegenheid', 'gelegenheid'] }]],
        s: [['Trabajaré en el extranjero durante un año.', 'Ik ga een jaar in het buitenland werken.', { c: 'FUT-COND' }], ['Intentaré hablar español todos los días.', 'Ik zal proberen elke dag Spaans te spreken.', { c: 'FUT-COND' }],
          ['Ana conseguirá el puesto, seguro.', 'Ana krijgt de functie, zeker weten.', { c: 'FUT-COND' }], ['Será una buena oportunidad para ti.', 'Het wordt een goede kans voor jou.', { c: 'FUT-COND' }],
          ['Empezaremos el proyecto en septiembre.', 'Wij beginnen in september met het project.', { c: 'FUT-COND' }], ['Mi objetivo es aprender bien el idioma.', 'Mijn doel is de taal goed te leren.'],
          ['¿Dónde estaréis el próximo verano?', 'Waar zijn jullie volgende zomer?', { c: 'FUT-COND' }]],
        c: [['Luis ___ el título el año que viene.', 'conseguirá', 'Luis haalt volgend jaar zijn diploma.', ['conseguirá', 'consiguió', 'conseguiré'], { c: 'FUT-COND', wrong: { 'consiguió': 'FUT-COND', 'conseguiré': 'AGR-VERB' } }],
          ['Ellos ___ una casa en el campo.', 'comprarán', 'Zij gaan een huis op het platteland kopen.', ['comprarán', 'compraron', 'comprarían'], { c: 'FUT-COND', wrong: { compraron: 'FUT-COND', 'comprarían': 'FUT-COND' } }],
          ['El examen ___ muy difícil.', 'será', 'Het examen wordt heel moeilijk.', ['será', 'sera', 'estará'], { c: 'FUT-COND', wrong: { sera: 'ACCENT', 'estará': 'SER-ESTAR' }, why: 'Hoe iets is, zeg je met ser. De futuro krijgt een accent: será.' }],
          ['Vosotros ___ el proyecto en mayo.', 'terminaréis', 'Jullie ronden het project in mei af.', ['terminaréis', 'terminaremos', 'terminasteis'], { c: 'FUT-COND', wrong: { terminaremos: 'AGR-VERB', terminasteis: 'FUT-COND' } }]],
      },
      {
        w: [['¿quién?', 'wie?', { alt: ['wie'], n: 'Meervoud: ¿quiénes?' }], ['la promesa', 'de belofte'], ['cumplir', 'nakomen', { alt: ['vervullen', 'houden', 'zich houden aan', 'voldoen aan'], n: 'Cumplir años = jarig zijn.' }],
          ['sin duda', 'zonder twijfel', { alt: ['ongetwijfeld', 'zeker', 'beslist'] }], ['el resultado', 'het resultaat', { alt: ['de uitslag', 'uitslag', 'de uitkomst'] }],
          ['cuidar', 'zorgen voor', { alt: ['verzorgen', 'passen op', 'oppassen op', 'oppassen'], n: 'Bij een persoon met a: cuidar a los niños.' }]],
        s: [['Cumpliré mi promesa, sin duda.', 'Ik zal mijn belofte zonder twijfel nakomen.', { c: 'FUT-COND' }], ['Mi hermana cuidará a los niños este fin de semana.', 'Mijn zus past dit weekend op de kinderen.', { c: 'FUT-COND' }],
          ['Veremos los resultados la semana que viene.', 'Wij zien de resultaten volgende week.', { c: 'FUT-COND', x: ['resultados'] }], ['Mañana cumpliré treinta años.', 'Morgen word ik dertig.', { c: 'FUT-COND' }],
          ['¿Quién ganará el partido?', 'Wie wint de wedstrijd?', { c: 'FUT-COND' }], ['Sin duda, será un año muy bueno.', 'Het wordt zonder twijfel een heel goed jaar.', { c: 'FUT-COND' }],
          ['¿Quién te ayudará con el proyecto?', 'Wie helpt je met het project?', { c: 'FUT-COND' }]],
        c: [['¿Quién ___ a los niños mañana?', 'cuidará', 'Wie past er morgen op de kinderen?', ['cuidará', 'cuidarán', 'cuidó'], { c: 'FUT-COND', wrong: { 'cuidarán': 'AGR-VERB', 'cuidó': 'FUT-COND' }, why: 'Quién is enkelvoud: cuidará.' }],
          ['En julio Ana ___ cuarenta años.', 'cumplirá', 'In juli wordt Ana veertig.', ['cumplirá', 'será', 'cumplió'], { c: 'FUT-COND', wrong: { 'será': 'TENER-STATE', 'cumplió': 'FUT-COND' }, why: 'Jarig zijn is cumplir años. Nooit ser bij een leeftijd.' }],
          ['Te prometo que no ___ tarde.', 'llegaré', 'Ik beloof je dat ik niet te laat kom.', ['llegaré', 'llegué', 'llegará'], { c: 'FUT-COND', wrong: { 'llegué': 'FUT-COND', 'llegará': 'AGR-VERB' } }],
          ['El próximo año ___ a Madrid.', 'nos mudaremos', 'Volgend jaar verhuizen wij naar Madrid.', ['nos mudaremos', 'mudaremos', 'nos mudaréis'], { c: 'FUT-COND', wrong: { mudaremos: 'REFL', 'nos mudaréis': 'AGR-VERB' }, why: 'Mudarse is wederkerend, ook in de futuro: nos mudaremos.' }]],
      },
    ],
    dialog: {
      title: 'Plannen voor volgend jaar',
      lines: [['Luis', 'Ana, ¿dónde trabajarás el próximo año?', 'Ana, waar werk je volgend jaar?'], ['Ana', 'En el extranjero. Viviré seis meses en los Países Bajos.', 'In het buitenland. Ik ga zes maanden in Nederland wonen.'],
        ['Luis', '¡Qué buena oportunidad! ¿Y aprenderás holandés?', 'Wat een mooie kans! En ga je Nederlands leren?'], ['Ana', 'Lo intentaré, pero es un idioma muy difícil.', 'Ik zal het proberen, maar het is een heel moeilijke taal.'],
        ['Luis', 'Sin duda lo conseguirás. ¿Me escribirás?', 'Dat lukt je zonder twijfel. Schrijf je me?'], ['Ana', 'Claro. Te mandaré muchas fotos y te llamaré cada semana.', "Natuurlijk. Ik stuur je veel foto's en ik bel je elke week."],
        ['Luis', '¿Lo prometes?', 'Beloof je dat?'], ['Ana', 'Te lo prometo. Y en verano volveré a España.', 'Dat beloof ik je. En in de zomer kom ik terug naar Spanje.']],
      q: [['Hoe lang gaat Ana in Nederland wonen?', ['Een jaar', 'Zes maanden', 'Twee weken'], 1], ['Wat belooft Ana?', ['Dat ze perfect Nederlands leert', "Dat ze foto's stuurt en elke week belt", 'Dat ze in de winter terugkomt'], 1]],
    },
  },
  {
    id: 42, title: 'Hoe het zal worden', goal: 'Voorspellen wat er komt en zeggen wat je vermoedt',
    intro: `<p>Een klein aantal werkwoorden heeft in de futuro een <b>eigen stam</b>. De uitgangen blijven gelijk: -é, -ás, -á, -emos, -éis, -án.</p>
<table><tr><td>tener</td><td><b>tendr</b>é</td><td>hacer</td><td><b>har</b>é</td></tr><tr><td>poner</td><td><b>pondr</b>é</td><td>decir</td><td><b>dir</b>é</td></tr><tr><td>salir</td><td><b>saldr</b>é</td><td>poder</td><td><b>podr</b>é</td></tr>
<tr><td>venir</td><td><b>vendr</b>é</td><td>saber</td><td><b>sabr</b>é</td></tr><tr><td>querer</td><td><b>querr</b>é</td><td>haber</td><td><b>habr</b>á</td></tr></table>
<ul><li><b>Habrá</b> = er zal zijn, er zullen zijn. Het blijft enkelvoud, net als hay en había.</li>
<li>Het weer: <i>hará calor, hará sol, lloverá</i>.</li>
<li><b>Vermoeden over nu.</b> Waar het Nederlands "zal wel" of "vast" zegt, neemt het Spaans de futuro: <i>Estará en casa</i> (hij is vast thuis), <i>Serán las diez</i> (het zal een uur of tien zijn).</li></ul>`,
    lessons: [
      {
        w: [['el medio ambiente', 'het milieu'], ['el clima', 'het klimaat', { n: 'Mannelijk, ook al eindigt het op -a.' }], ['la temperatura', 'de temperatuur'],
          ['habrá', 'er zal zijn', { alt: ['er zullen zijn', 'er komt', 'er komen', 'zal er zijn'], n: 'Futuro van hay. Blijft enkelvoud.' }], ['la contaminación', 'de vervuiling', { alt: ['de luchtvervuiling', 'luchtvervuiling', 'de verontreiniging'] }],
          ['el planeta', 'de planeet', { n: 'Mannelijk: el planeta.' }]],
        s: [['En el futuro habrá menos agua.', 'In de toekomst zal er minder water zijn.', { c: 'FUT-COND' }], ['Tendremos que cuidar el medio ambiente.', 'Wij zullen voor het milieu moeten zorgen.', { c: 'FUT-COND' }],
          ['El clima del planeta cambiará mucho.', 'Het klimaat van de planeet zal sterk veranderen.', { c: 'FUT-COND' }], ['Habrá más contaminación en las ciudades grandes.', 'Er komt meer vervuiling in de grote steden.', { c: 'FUT-COND', x: ['ciudades'] }],
          ['¿Qué haremos sin agua?', 'Wat doen wij zonder water?', { c: 'FUT-COND' }], ['Mañana hará mucho calor.', 'Morgen wordt het erg warm.', { c: 'FUT-COND' }],
          ['No podremos vivir en un planeta sin agua.', 'Wij zullen niet kunnen leven op een planeet zonder water.', { c: 'FUT-COND' }]],
        c: [['Mañana ___ mucho frío.', 'hará', 'Morgen wordt het erg koud.', ['hará', 'hacerá', 'haría'], { c: 'FUT-COND', wrong: { 'hacerá': 'CONJ-STEM', 'haría': 'FUT-COND' }, why: 'Hacer heeft in de futuro de stam har-: hará.' }],
          ['Dentro de veinte años ___ menos coches.', 'habrá', "Over twintig jaar zijn er minder auto's.", ['habrá', 'habrán', 'estarán'], { c: 'FUT-COND', wrong: { 'habrán': 'AGR-VERB', 'estarán': 'HAY-ESTAR' }, why: 'Habrá blijft enkelvoud, net als hay en había.' }],
          ['Nosotros ___ que usar menos el coche.', 'tendremos', 'Wij zullen de auto minder moeten gebruiken.', ['tendremos', 'teneremos', 'tendríamos'], { c: 'FUT-COND', wrong: { teneremos: 'CONJ-STEM', 'tendríamos': 'FUT-COND' }, why: 'Tener heeft de stam tendr-: tendremos.' }],
          ['Yo no ___ ir a la reunión del jueves.', 'podré', 'Ik kan niet naar de vergadering van donderdag komen.', ['podré', 'poderé', 'pude'], { c: 'FUT-COND', wrong: { 'poderé': 'CONJ-STEM', pude: 'FUT-COND' }, why: 'Poder heeft de stam podr-: podré.' }]],
      },
      {
        w: [['reciclar', 'recyclen', { alt: ['hergebruiken', 'scheiden'] }], ['la basura', 'het afval', { alt: ['het vuilnis', 'vuilnis', 'de rommel', 'rommel'] }], ['el plástico', 'het plastic'],
          ['la energía', 'de energie'], ['gastar', 'verbruiken', { alt: ['uitgeven', 'besteden', 'opmaken'], n: 'Geld, water of energie.' }],
          ['la luz', 'het licht', { alt: ['de stroom', 'stroom', 'de elektriciteit'], n: 'Ook de stroom in huis. Meervoud: luces.' }]],
        s: [['En casa reciclamos el plástico y el papel.', 'Thuis scheiden wij plastic en papier.'], ['Gastamos mucha luz en invierno.', 'Wij verbruiken veel stroom in de winter.'],
          ['Esta noche pondré la bolsa de basura en la puerta.', 'Vanavond zet ik de vuilniszak bij de deur.', { c: 'FUT-COND' }], ['Mis hijos querrán vivir en un mundo sano.', 'Mijn kinderen zullen in een gezonde wereld willen leven.', { c: 'FUT-COND' }],
          ['Vendrán más turistas y habrá más basura.', 'Er komen meer toeristen en er komt meer afval.', { c: 'FUT-COND' }], ['Usaremos menos plástico y gastaremos menos energía.', 'Wij zullen minder plastic gebruiken en minder energie verbruiken.', { c: 'FUT-COND' }],
          ['No sabremos qué hacer con la basura.', 'Wij zullen niet weten wat we met het afval moeten doen.', { c: 'FUT-COND' }]],
        c: [['Mañana te ___ la verdad.', 'diré', 'Morgen vertel ik je de waarheid.', ['diré', 'deciré', 'diría'], { c: 'FUT-COND', wrong: { 'deciré': 'CONJ-STEM', 'diría': 'FUT-COND' }, why: 'Decir heeft de stam dir-: diré.' }],
          ['Mis padres ___ a cenar el sábado.', 'vendrán', 'Mijn ouders komen zaterdag eten.', ['vendrán', 'venirán', 'vinieron'], { c: 'FUT-COND', wrong: { 'venirán': 'CONJ-STEM', vinieron: 'FUT-COND' }, why: 'Venir heeft de stam vendr-: vendrán.' }],
          ['¿Dónde ___ tú las bolsas de plástico?', 'pondrás', 'Waar leg jij de plastic tassen neer?', ['pondrás', 'ponerás', 'pondrá'], { c: 'FUT-COND', wrong: { 'ponerás': 'CONJ-STEM', 'pondrá': 'AGR-VERB' } }],
          ['Gastamos ___ luz.', 'mucha', 'Wij verbruiken veel stroom.', ['mucha', 'mucho', 'muy'], { c: 'AGR-ADJ', wrong: { mucho: 'AGR-ADJ', muy: 'MUY-MUCHO' }, why: 'La luz is vrouwelijk: mucha luz.' }]],
      },
      {
        w: [['la lluvia', 'de regen'], ['la tormenta', 'het onweer', { alt: ['de storm', 'storm', 'het noodweer', 'de onweersbui'] }], ['la nube', 'de wolk'], ['el viento', 'de wind', { n: 'Hace viento = het waait.' }],
          ['probablemente', 'waarschijnlijk'], ['el bosque', 'het bos']],
        s: [['Mañana habrá tormenta en la costa.', 'Morgen komt er onweer aan de kust.', { c: 'FUT-COND' }], ['Luis no contesta, estará en una reunión.', 'Luis neemt niet op, hij zit vast in een vergadering.', { c: 'FUT-COND' }],
          ['¿Qué hora será?', 'Hoe laat zou het zijn?', { c: 'FUT-COND' }], ['Serán las diez, más o menos.', 'Het zal een uur of tien zijn.', { c: 'FUT-COND' }],
          ['Probablemente lloverá por la tarde.', "Waarschijnlijk gaat het 's middags regenen.", { c: 'FUT-COND' }], ['Hay muchas nubes, pero no hará viento.', 'Er zijn veel wolken, maar het gaat niet waaien.', { c: 'FUT-COND', x: ['nubes'] }],
          ['Con esta lluvia, el bosque estará precioso.', 'Met deze regen is het bos vast prachtig.', { c: 'FUT-COND' }]],
        c: [['Ana no ha venido. ___ enferma.', 'Estará', 'Ana is niet gekomen. Ze is vast ziek.', ['Estará', 'Será', 'Estaría'], { c: 'FUT-COND', wrong: { 'será': 'SER-ESTAR', 'estaría': 'FUT-COND' }, why: 'Met de futuro zeg je wat je vermoedt over nu: estará enferma = ze is vast ziek.' }],
          ['¿Cuántos años ___ ese hombre?', 'tendrá', 'Hoe oud zou die man zijn?', ['tendrá', 'será', 'tenerá'], { c: 'FUT-COND', wrong: { 'será': 'TENER-STATE', 'tenerá': 'CONJ-STEM' }, why: 'Leeftijd heb je, ook als je ernaar raadt: tendrá.' }],
          ['Mañana ___ todo el día.', 'lloverá', 'Morgen regent het de hele dag.', ['lloverá', 'llovió', 'lloverán'], { c: 'FUT-COND', wrong: { 'llovió': 'FUT-COND', 'lloverán': 'AGR-VERB' } }],
          ['El sábado ___ sol y saldremos al campo.', 'hará', 'Zaterdag schijnt de zon en gaan wij het platteland op.', ['hará', 'habrá', 'estará'], { c: 'FRASE', wrong: { 'habrá': 'FRASE', 'estará': 'FRASE' }, why: 'Het weer zeg je met hacer: hará sol.' }]],
      },
    ],
    dialog: {
      title: 'Het weer van morgen',
      lines: [['Tom', 'María, ¿qué tiempo hará mañana en la montaña?', 'María, wat voor weer wordt het morgen in de bergen?'], ['María', 'Habrá nubes por la mañana y probablemente lloverá por la tarde.', "'s Ochtends zijn er wolken en 's middags gaat het waarschijnlijk regenen."],
        ['Tom', 'Entonces no podremos hacer la excursión.', 'Dan kunnen wij het uitstapje niet maken.'], ['María', 'Sí que podremos. Saldremos temprano y volveremos antes de la tormenta.', 'Jawel hoor. Wij vertrekken vroeg en zijn terug voor het onweer.'],
        ['Tom', '¿Vendrá Carlos?', 'Komt Carlos mee?'], ['María', 'No lo sé. No contesta al teléfono, estará durmiendo.', 'Ik weet het niet. Hij neemt de telefoon niet op, hij slaapt vast.'],
        ['Tom', 'Vale. Yo pondré agua y fruta en la bolsa.', 'Oké. Ik doe water en fruit in de tas.'], ['María', 'Perfecto. Y nos llevaremos toda la basura a casa, claro.', 'Prima. En wij nemen al het afval mee naar huis, natuurlijk.']],
      q: [['Waarom vertrekken ze vroeg?', ['Omdat Carlos vroeg op is', 'Om voor het onweer terug te zijn', "Omdat het 's ochtends regent"], 1], ['Wat bedoelt María met "estará durmiendo"?', ['Hij zal morgen slapen', 'Hij slaapt vast', 'Hij sliep'], 1]],
    },
  },
  {
    id: 43, title: 'Als er iets misgaat', goal: 'Zeggen wat je doet als er onderweg iets gebeurt, met si',
    intro: `<p>Een voorwaarde die echt kan gebeuren maak je met <b>si</b> + presens. In het andere deel staat het presens, de futuro of de gebiedende wijs.</p>
<table><tr><td>Si llueve,</td><td>me quedo en casa.</td></tr><tr><td>Si tengo tiempo,</td><td>te llamaré.</td></tr><tr><td>Si llegas tarde,</td><td>llámame.</td></tr></table>
<ul><li>Na si komt hier <b>nooit de futuro</b>. Het is <i>si llueve</i>, niet <i>si lloverá</i>, ook als het over morgen gaat.</li>
<li>Ook de subjuntivo van het presens kan niet na si.</li>
<li>De twee delen mogen wisselen, dan zonder komma: <i>Te llamaré si tengo tiempo</i>.</li>
<li><b>Si</b> zonder accent is "als" of "of". <b>Sí</b> met accent is "ja".</li>
<li>Het Nederlandse "dan" in "als ..., dan ..." vertaal je niet.</li></ul>`,
    lessons: [
      {
        w: [['si', 'als', { alt: ['indien', 'of', 'wanneer'], n: 'Zonder accent. Sí met accent is ja.' }], ['el atasco', 'de file', { alt: ['de verkeersopstopping', 'opstopping', 'de opstopping'] }], ['la huelga', 'de staking'],
          ['cancelar', 'annuleren', { alt: ['afzeggen', 'schrappen', 'afgelasten'] }], ['la avería', 'de pech', { alt: ['de storing', 'storing', 'het defect', 'autopech', 'de autopech'] }],
          ['avisar', 'waarschuwen', { alt: ['laten weten', 'een seintje geven', 'verwittigen', 'melden'] }]],
        s: [['Si hay atasco, llegaremos tarde.', 'Als er file is, komen wij te laat.', { c: 'SI' }], ['Si cancelan el vuelo, cogeré el tren.', 'Als ze de vlucht annuleren, neem ik de trein.', { c: 'SI' }],
          ['Si tienes una avería, llámame.', 'Als je pech hebt, bel me.', { c: 'SI' }], ['Te avisaré si hay huelga de trenes.', 'Ik laat het je weten als er een treinstaking is.', { c: 'SI', x: ['trenes'] }],
          ['Si no llueve, iremos a pie.', 'Als het niet regent, gaan wij lopend.', { c: 'SI' }], ['Si pierdes el tren, avísame.', 'Als je de trein mist, laat het me weten.', { c: 'SI' }],
          ['¿Qué hacemos si el hotel está cerrado?', 'Wat doen wij als het hotel dicht is?', { c: 'SI' }]],
        c: [['Si ___ tiempo, visitaré el museo.', 'tengo', 'Als ik tijd heb, bezoek ik het museum.', ['tengo', 'tendré', 'tenga'], { c: 'SI', wrong: { 'tendré': 'SI', tenga: 'SI' }, why: 'Na si komt het presens, nooit de futuro.' }],
          ['Si mañana ___, no saldremos.', 'llueve', 'Als het morgen regent, gaan wij niet weg.', ['llueve', 'lloverá', 'llovía'], { c: 'SI', wrong: { 'lloverá': 'SI', 'llovía': 'SI' }, why: 'Ook bij mañana blijft het presens na si: si llueve.' }],
          ['Si el tren llega tarde, te ___.', 'avisaré', 'Als de trein te laat komt, laat ik het je weten.', ['avisaré', 'avisé', 'avisaba'], { c: 'SI', wrong: { 'avisé': 'FUT-COND', avisaba: 'FUT-COND' } }],
          ['___ no hay huelga, llegaré a las ocho.', 'Si', 'Als er geen staking is, kom ik om acht uur aan.', ['Si', 'Sí', 'Cuando'], { c: 'SI', wrong: { 'sí': 'ACCENT', cuando: 'SI' }, why: 'Si zonder accent is als. Sí met accent is ja.' }]],
      },
      {
        w: [['la tarjeta de embarque', 'de instapkaart', { alt: ['de boardingpass', 'boardingpass', 'de boardingkaart'] }], ['facturar', 'inchecken (bagage)', { alt: ['inchecken', 'afgeven', 'bagage afgeven'], n: 'Facturar la maleta = je koffer afgeven.' }],
          ['el asiento', 'de zitplaats', { alt: ['de stoel', 'stoel', 'de plaats', 'plaats'] }], ['perderse', 'verdwalen', { alt: ['de weg kwijtraken', 'verloren raken', 'kwijtraken'], n: 'Me pierdo, te pierdes, se pierde.' }],
          ['a tiempo', 'op tijd', { alt: ['tijdig', 'bijtijds'] }], ['el pasillo', 'het gangpad', { alt: ['de gang', 'gang'] }]],
        s: [['Si no llegamos a tiempo, perderemos el vuelo.', 'Als wij niet op tijd komen, missen wij de vlucht.', { c: 'SI' }], ['Si facturas la maleta, tendrás que pagar más.', 'Als je de koffer incheckt, moet je meer betalen.', { c: 'SI' }],
          ['Si te pierdes, pregunta en la recepción.', 'Als je verdwaalt, vraag het bij de receptie.', { c: 'SI' }], ['¿Puedo cambiar de asiento si hay sitio?', 'Mag ik van plaats wisselen als er plek is?', { c: 'SI' }],
          ['Si no encuentras la tarjeta de embarque, búscala en el móvil.', 'Als je de instapkaart niet vindt, zoek hem op je mobiel.', { c: 'SI' }], ['Prefiero un asiento de pasillo.', 'Ik heb liever een plaats aan het gangpad.'],
          ['Si salimos ahora, llegaremos a tiempo al aeropuerto.', 'Als wij nu vertrekken, zijn wij op tijd op het vliegveld.', { c: 'SI' }]],
        c: [['Si te ___ en la ciudad, usa el mapa.', 'pierdes', 'Als je verdwaalt in de stad, gebruik dan de kaart.', ['pierdes', 'perderás', 'perdes'], { c: 'SI', wrong: { 'perderás': 'SI', perdes: 'CONJ-STEM' }, why: 'Na si het presens, en perder wordt pierdes.' }],
          ['Si llegamos tarde, ___ el avión.', 'perderemos', 'Als wij te laat komen, missen wij het vliegtuig.', ['perderemos', 'perderíamos', 'perdimos'], { c: 'SI', wrong: { 'perderíamos': 'FUT-COND', perdimos: 'FUT-COND' }, why: 'Bij si + presens hoort de futuro, niet de condicional.' }],
          ['Si no ___ la tarjeta de embarque, no puedes pasar.', 'tienes', 'Als je geen instapkaart hebt, mag je niet door.', ['tienes', 'tendrás', 'tengas'], { c: 'SI', wrong: { 'tendrás': 'SI', tengas: 'SI' } }],
          ['Llegamos ___ tiempo.', 'a', 'Wij kwamen op tijd aan.', ['a', 'en', 'por'], { c: 'PREP', wrong: { en: 'PREP', por: 'PREP' }, why: 'Op tijd is a tiempo.' }]],
      },
      {
        w: [['la gasolinera', 'het tankstation', { alt: ['het benzinestation', 'de benzinepomp', 'benzinepomp', 'het pompstation'] }], ['la gasolina', 'de benzine'], ['la rueda', 'de band', { alt: ['het wiel', 'wiel'] }],
          ['el carné de conducir', 'het rijbewijs'], ['aparcar', 'parkeren'], ['la multa', 'de boete', { alt: ['de bekeuring', 'bekeuring', 'de bon'] }]],
        s: [['Si aparcas aquí, te pondrán una multa.', 'Als je hier parkeert, krijg je een boete.', { c: 'SI' }], ['Si no hay gasolinera cerca, tendremos un problema.', 'Als er geen tankstation in de buurt is, hebben wij een probleem.', { c: 'SI' }],
          ['No puedes conducir si no llevas el carné de conducir.', 'Je mag niet rijden als je je rijbewijs niet bij je hebt.', { c: 'SI' }], ['Si tenemos un problema con una rueda, no podremos seguir.', 'Als wij een probleem met een band hebben, kunnen wij niet verder.', { c: 'SI' }],
          ['Si ves una gasolinera, avísame.', 'Als je een tankstation ziet, zeg het me.', { c: 'SI' }], ['Si no encuentro sitio, aparcaré en la plaza.', 'Als ik geen plek vind, parkeer ik op het plein.', { c: 'SI' }],
          ['Si pago la multa hoy, me harán un descuento.', 'Als ik de boete vandaag betaal, krijg ik korting.', { c: 'SI' }]],
        c: [['Si ___ aquí, te pondrán una multa.', 'aparcas', 'Als je hier parkeert, krijg je een boete.', ['aparcas', 'aparcarás', 'aparques'], { c: 'SI', wrong: { 'aparcarás': 'SI', aparques: 'SI' }, why: 'Na si het gewone presens: aparcas.' }],
          ['Si no tenemos gasolina, no ___ llegar.', 'podremos', 'Als wij geen benzine hebben, kunnen wij er niet komen.', ['podremos', 'poderemos', 'pudimos'], { c: 'FUT-COND', wrong: { poderemos: 'CONJ-STEM', pudimos: 'FUT-COND' } }],
          ['Tengo ___ carné de conducir desde hace diez años.', 'el', 'Ik heb al tien jaar mijn rijbewijs.', ['el', 'la'], { c: 'GEN-ART', why: 'El carné is mannelijk.' }],
          ['Si ves a Luis, ___ que lo espero en el coche.', 'dile', 'Als je Luis ziet, zeg hem dan dat ik in de auto op hem wacht.', ['dile', 'le di', 'dices'], { c: 'IMPER', wrong: { 'le di': 'IMPER', dices: 'IMPER' }, why: 'Na si + presens kan ook een opdracht komen: dile.' }]],
      },
    ],
    dialog: {
      title: 'Staking op het vliegveld',
      lines: [['Ana', 'Carlos, hay huelga en el aeropuerto. ¿Qué hacemos si cancelan el vuelo?', 'Carlos, er is een staking op het vliegveld. Wat doen wij als ze de vlucht annuleren?'], ['Carlos', 'Si lo cancelan, cogeremos el tren de las cinco.', 'Als ze hem annuleren, nemen wij de trein van vijf uur.'],
        ['Ana', '¿Y si no hay billetes?', 'En als er geen kaartjes zijn?'], ['Carlos', 'Entonces iremos en coche. Si salimos pronto, no habrá atasco.', 'Dan gaan wij met de auto. Als wij vroeg vertrekken, is er geen file.'],
        ['Ana', 'Vale, pero si conduces tú, yo llevo el mapa. Siempre te pierdes.', 'Oké, maar als jij rijdt, houd ik de kaart bij. Jij verdwaalt altijd.'], ['Carlos', '¡Solo me perdí una vez! ¿Tienes las tarjetas de embarque?', 'Ik ben maar één keer verdwaald! Heb jij de instapkaarten?'],
        ['Ana', 'Sí, en el móvil. Si hay noticias, nos avisarán con un mensaje.', 'Ja, op mijn mobiel. Als er nieuws is, laten ze het ons weten met een bericht.'], ['Carlos', 'Perfecto. Si todo va bien, cenaremos en Barcelona.', 'Prima. Als alles goed gaat, eten wij vanavond in Barcelona.']],
      q: [['Wat doen ze als de vlucht vervalt?', ['Ze nemen de trein van vijf uur', 'Ze blijven thuis', 'Ze nemen een taxi'], 0], ['Waarom zegt Carlos "si salimos" en niet "si saldremos"?', ['Na si komt het presens', 'Saldremos bestaat niet', 'Het gaat over gisteren'], 0]],
    },
  },
  {
    id: 44, title: 'Wat je zou doen', goal: 'Wensen uiten, beleefd vragen en advies geven, met de condicional',
    intro: `<p>De <b>condicional</b> is het Nederlandse "zou". Net als bij de futuro komt de uitgang achter de hele infinitief: <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>.</p>
<table><tr><td>yo</td><td>hablar<b>ía</b></td></tr><tr><td>tú</td><td>hablar<b>ías</b></td></tr><tr><td>él, ella</td><td>hablar<b>ía</b></td></tr><tr><td>nosotros</td><td>hablar<b>íamos</b></td></tr><tr><td>vosotros</td><td>hablar<b>íais</b></td></tr><tr><td>ellos</td><td>hablar<b>ían</b></td></tr></table>
<ul><li>Het Nederlands heeft twee woorden (zou werken), het Spaans één (<i>trabajaría</i>).</li>
<li>Dezelfde eigen stammen als de futuro: <i>tendría, haría, podría, diría, saldría, vendría, pondría, sabría, habría</i>.</li>
<li>Wens: <i>Me gustaría</i>. Beleefd vragen: <i>¿Podría...?</i> Advies: <i>Deberías</i> of <i>Yo que tú</i> + condicional.</li>
<li>Let op het verschil: <i>hablaré</i> (ik zal praten), <i>hablaría</i> (ik zou praten), <i>hablaba</i> (ik praatte).</li></ul>`,
    lessons: [
      {
        w: [['solicitar', 'aanvragen', { alt: ['solliciteren naar', 'solliciteren op', 'solliciteren', 'verzoeken om'] }], ['el empleo', 'de baan', { alt: ['het werk', 'werk', 'de betrekking', 'de werkgelegenheid'] }],
          ['la oferta', 'het aanbod', { alt: ['de aanbieding', 'aanbieding', 'de vacature'], n: 'Oferta de empleo = vacature.' }], ['el anuncio', 'de advertentie', { alt: ['de aankondiging', 'de reclame', 'reclame'] }],
          ['deber', 'moeten (plicht)', { alt: ['moeten', 'horen te', 'behoren te', 'verschuldigd zijn'], n: 'Deberías = je zou moeten.' }], ['disponible', 'beschikbaar', { alt: ['vrij', 'verkrijgbaar'] }]],
        s: [['Me gustaría trabajar en una empresa más grande.', 'Ik zou graag bij een groter bedrijf werken.', { c: 'FUT-COND' }], ['¿Podría mandarme la oferta de empleo?', 'Zou u mij de vacature kunnen sturen?', { c: 'FUT-COND' }],
          ['Deberías solicitar ese puesto.', 'Je zou naar die functie moeten solliciteren.', { c: 'FUT-COND' }], ['He visto un anuncio muy interesante en el periódico.', 'Ik heb een heel interessante advertentie in de krant gezien.'],
          ['Estaría disponible en mayo.', 'Ik zou in mei beschikbaar zijn.', { c: 'FUT-COND' }], ['¿Te gustaría cambiar de empleo?', 'Zou je van baan willen veranderen?', { c: 'FUT-COND' }],
          ['Yo no solicitaría ese trabajo.', 'Ik zou niet op dat werk solliciteren.', { c: 'FUT-COND' }]],
        c: [['Me ___ trabajar en el extranjero.', 'gustaría', 'Ik zou graag in het buitenland werken.', ['gustaría', 'gustará', 'gustaba'], { c: 'FUT-COND', wrong: { 'gustará': 'FUT-COND', gustaba: 'FUT-COND' }, why: 'Een wens zeg je met de condicional: me gustaría.' }],
          ['¿___ usted venir mañana a una entrevista?', 'Podría', 'Zou u morgen op gesprek kunnen komen?', ['Podría', 'Podrías', 'Podería'], { c: 'FUT-COND', wrong: { 'podrías': 'TU-USTED', 'podería': 'CONJ-STEM' }, why: 'Poder heeft de stam podr-, en bij usted hoort de hij-vorm: podría.' }],
          ['Tú ___ hablar con tu jefe.', 'deberías', 'Je zou met je baas moeten praten.', ['deberías', 'deberás', 'debías'], { c: 'FUT-COND', wrong: { 'deberás': 'FUT-COND', 'debías': 'FUT-COND' }, why: 'Advies geef je met de condicional: deberías.' }],
          ['Con ese sueldo, nosotros ___ mejor.', 'viviríamos', 'Met dat salaris zouden wij beter leven.', ['viviríamos', 'viviremos', 'vivíamos'], { c: 'FUT-COND', wrong: { viviremos: 'FUT-COND', 'vivíamos': 'FUT-COND' } }]],
      },
      {
        w: [['el equipo', 'het team', { alt: ['de ploeg', 'ploeg', 'het elftal', 'de uitrusting'] }], ['la responsabilidad', 'de verantwoordelijkheid'],
          ['cobrar', 'betaald krijgen', { alt: ['verdienen', 'ontvangen', 'innen', 'in rekening brengen', 'rekenen', 'loon krijgen'], n: 'Je loon krijgen, of iemand laten betalen.' }], ['el departamento', 'de afdeling'],
          ['la formación', 'de training', { alt: ['de opleiding', 'opleiding', 'de scholing', 'scholing', 'de vorming'] }], ['exigente', 'veeleisend', { alt: ['streng', 'veeleisende'] }]],
        s: [['Me encantaría trabajar en equipo.', 'Ik zou heel graag in een team werken.', { c: 'FUT-COND' }], ['¿Cuánto cobraría al mes?', 'Hoeveel zou ik per maand verdienen?', { c: 'FUT-COND' }],
          ['Sería un puesto con mucha responsabilidad.', 'Het zou een functie met veel verantwoordelijkheid zijn.', { c: 'FUT-COND' }], ['La empresa pagaría la formación.', 'Het bedrijf zou de training betalen.', { c: 'FUT-COND' }],
          ['Mi jefa es exigente, pero aprendo mucho con ella.', 'Mijn baas is veeleisend, maar ik leer veel van haar.'], ['¿En qué departamento trabajaría?', 'Op welke afdeling zou ik werken?', { c: 'FUT-COND' }],
          ['Tendría que viajar mucho.', 'Ik zou veel moeten reizen.', { c: 'FUT-COND' }]],
        c: [['¿Qué ___ tú en mi lugar?', 'harías', 'Wat zou jij in mijn plaats doen?', ['harías', 'hacerías', 'harás'], { c: 'FUT-COND', wrong: { 'hacerías': 'CONJ-STEM', 'harás': 'FUT-COND' }, why: 'Hacer heeft de stam har-, net als in de futuro: harías.' }],
          ['Yo ___ que estudiar más para ese puesto.', 'tendría', 'Ik zou meer moeten studeren voor die functie.', ['tendría', 'tenería', 'tenía'], { c: 'FUT-COND', wrong: { 'tenería': 'CONJ-STEM', 'tenía': 'FUT-COND' } }],
          ['El puesto ___ perfecto para ti.', 'sería', 'De functie zou perfect voor jou zijn.', ['sería', 'estaría', 'seria'], { c: 'FUT-COND', wrong: { 'estaría': 'SER-ESTAR', seria: 'ACCENT' }, why: 'Sería met accent. Seria zonder accent betekent serieus.' }],
          ['___ en un equipo de diez personas.', 'Trabajarías', 'Je zou in een team van tien mensen werken.', ['Trabajarías', 'Trabajarás', 'Trabajabas'], { c: 'FUT-COND', wrong: { 'trabajarás': 'FUT-COND', trabajabas: 'FUT-COND' }, why: 'Zou werken: trabajarías. Trabajarás is je zult werken.' }]],
      },
      {
        w: [['yo que tú', 'als ik jou was', { alt: ['in jouw plaats', 'als ik jou zou zijn', 'ik in jouw plaats'], n: 'Daarna volgt de condicional.' }], ['contratar', 'aannemen', { alt: ['in dienst nemen', 'inhuren', 'contracteren'] }],
          ['despedir', 'ontslaan', { alt: ['afscheid nemen van', 'uitzwaaien'], n: 'Despido, despides, despide.' }], ['la carta de presentación', 'de sollicitatiebrief', { alt: ['de motivatiebrief', 'motivatiebrief'] }],
          ['los conocimientos', 'de kennis', { n: 'Meestal in het meervoud.' }], ['el ambiente', 'de sfeer', { alt: ['de omgeving', 'het klimaat'] }]],
        s: [['Yo que tú, mandaría el currículum hoy.', 'Als ik jou was, zou ik het cv vandaag sturen.', { c: 'FUT-COND' }], ['Yo que tú, no diría nada del sueldo.', 'Als ik jou was, zou ik niets over het salaris zeggen.', { c: 'FUT-COND' }],
          ['Con más experiencia, te contratarían enseguida.', 'Met meer ervaring zouden ze je meteen aannemen.', { c: 'FUT-COND' }], ['Deberías escribir una buena carta de presentación.', 'Je zou een goede sollicitatiebrief moeten schrijven.', { c: 'FUT-COND' }],
          ['Tengo conocimientos de inglés y de holandés.', 'Ik heb kennis van het Engels en het Nederlands.'], ['En esa oficina hay muy buen ambiente.', 'Op dat kantoor hangt een heel goede sfeer.'],
          ['No me despedirían por un error tan pequeño.', "Ze zouden me niet ontslaan om zo'n kleine fout.", { c: 'FUT-COND' }]],
        c: [['Yo que tú, ___ con ella.', 'hablaría', 'Als ik jou was, zou ik met haar praten.', ['hablaría', 'hablaré', 'hablo'], { c: 'FUT-COND', wrong: { 'hablaré': 'FUT-COND', hablo: 'FUT-COND' }, why: 'Na yo que tú komt de condicional.' }],
          ['Sin ti, el equipo no ___ trabajar.', 'podría', 'Zonder jou zou het team niet kunnen werken.', ['podría', 'podrá', 'pudo'], { c: 'FUT-COND', wrong: { 'podrá': 'FUT-COND', pudo: 'FUT-COND' } }],
          ['Ayer ___ a dos personas del departamento.', 'despidieron', 'Gisteren hebben ze twee mensen van de afdeling ontslagen.', ['despidieron', 'despedieron', 'despedirían'], { c: 'PRET', wrong: { despedieron: 'CONJ-STEM', 'despedirían': 'FUT-COND' }, why: 'Despedir gaat als pedir: despidió, despidieron.' }],
          ['¿Qué le ___ usted al jefe?', 'diría', 'Wat zou u tegen de baas zeggen?', ['diría', 'deciría', 'dirá'], { c: 'FUT-COND', wrong: { 'deciría': 'CONJ-STEM', 'dirá': 'FUT-COND' } }]],
      },
    ],
    dialog: {
      title: 'Zal ik solliciteren?',
      lines: [['Tom', 'María, he visto una oferta de empleo en Barcelona. ¿Tú qué harías?', 'María, ik heb een vacature in Barcelona gezien. Wat zou jij doen?'], ['María', 'Yo que tú, la solicitaría. ¿Qué puesto es?', 'Als ik jou was, zou ik erop solliciteren. Wat voor functie is het?'],
        ['Tom', 'Jefe de equipo. Tendría más responsabilidad y cobraría más.', 'Teamleider. Ik zou meer verantwoordelijkheid hebben en meer verdienen.'], ['María', '¿Y te gustaría vivir en Barcelona?', 'En zou je in Barcelona willen wonen?'],
        ['Tom', 'Me encantaría, pero tendría que dejar a mis amigos de Madrid.', 'Heel graag, maar ik zou mijn vrienden in Madrid moeten achterlaten.'], ['María', 'Podrías venir los fines de semana. Deberías mandar el currículum hoy.', 'Je zou in de weekenden kunnen komen. Je zou vandaag je cv moeten sturen.'],
        ['Tom', '¿Me ayudarías con la carta de presentación?', 'Zou je me helpen met de sollicitatiebrief?'], ['María', 'Claro. Esta tarde la escribimos juntos.', 'Natuurlijk. Vanmiddag schrijven wij hem samen.']],
      q: [['Wat raadt María aan?', ['Niet solliciteren', 'Vandaag zijn cv sturen', 'Eerst met zijn baas praten'], 1], ['Wat zou Tom moeilijk vinden?', ['Meer verantwoordelijkheid dragen', 'Zijn vrienden in Madrid achterlaten', 'De sollicitatiebrief schrijven'], 1]],
    },
  },
  {
    id: 45, title: 'Wat al gebeurd was', goal: 'Vertellen wat er al gebeurd was voordat iets anders gebeurde',
    intro: `<p>De <b>pluscuamperfecto</b> gaat nog een stap verder terug dan je verhaal. Je maakt hem met de imperfecto van <b>haber</b> en het deelwoord.</p>
<table><tr><td>yo</td><td><b>había</b> llegado</td></tr><tr><td>tú</td><td><b>habías</b> llegado</td></tr><tr><td>él, ella</td><td><b>había</b> llegado</td></tr><tr><td>nosotros</td><td><b>habíamos</b> llegado</td></tr><tr><td>vosotros</td><td><b>habíais</b> llegado</td></tr><tr><td>ellos</td><td><b>habían</b> llegado</td></tr></table>
<ul><li><i>Cuando llegué, el tren ya <b>había salido</b></i>: eerst vertrok de trein, daarna kwam jij.</li>
<li>Nederlands wisselt tussen "had" en "was" (had gegeten, was vertrokken). Het Spaans neemt altijd haber.</li>
<li>Het deelwoord verandert niet, en tussen haber en het deelwoord komt niets: <i>ya había comido</i>, <i>no lo había visto</i>.</li>
<li>De eigen deelwoorden blijven: <i>hecho, visto, dicho, puesto, vuelto, abierto, escrito, roto</i>.</li></ul>`,
    lessons: [
      {
        w: [['haber', 'hebben (hulpwerkwoord)', { alt: ['hebben', 'zijn'], n: 'Alleen voor de voltooide tijden: he comido, había comido.' }], ['darse cuenta', 'merken', { alt: ['beseffen', 'doorhebben', 'in de gaten krijgen', 'zich realiseren', 'opmerken'], n: 'Me doy cuenta de que... = ik merk dat...' }],
          ['despegar', 'opstijgen', { alt: ['vertrekken', 'loskomen'] }], ['aterrizar', 'landen'], ['el pasajero', 'de passagier', { alt: ['de reiziger', 'reiziger'] }],
          ['la cola', 'de rij', { alt: ['de wachtrij', 'wachtrij', 'de staart'], n: 'Hacer cola = in de rij staan.' }]],
        s: [['Cuando llegué al aeropuerto, el avión ya había despegado.', 'Toen ik op het vliegveld aankwam, was het vliegtuig al opgestegen.', { c: 'PLUSC' }], ['Me di cuenta de que había olvidado el pasaporte.', 'Ik merkte dat ik mijn paspoort was vergeten.', { c: 'PLUSC' }],
          ['Nunca había visto una cola tan larga.', "Ik had nog nooit zo'n lange rij gezien.", { c: 'PLUSC', x: ['larga'] }], ['Los pasajeros ya habían entrado en el avión.', 'De passagiers waren al in het vliegtuig gestapt.', { c: 'PLUSC', x: ['pasajeros'] }],
          ['Cuando aterrizamos, ya había empezado a llover.', 'Toen wij landden, was het al begonnen te regenen.', { c: 'PLUSC' }], ['¿Habías estado antes en España?', 'Was je al eerder in Spanje geweest?', { c: 'PLUSC' }],
          ['No habíamos reservado hotel y no había habitaciones libres.', 'Wij hadden geen hotel geboekt en er waren geen kamers vrij.', { c: 'PLUSC' }]],
        c: [['Cuando llegué, el tren ya ___.', 'había salido', 'Toen ik aankwam, was de trein al vertrokken.', ['había salido', 'salió', 'era salido'], { c: 'PLUSC', wrong: { 'salió': 'PLUSC', 'era salido': 'AUX' }, why: 'De trein vertrok eerder dan jij aankwam: había salido. Altijd met haber, nooit met ser.' }],
          ['Antes de ese viaje, yo nunca ___ en avión.', 'había viajado', 'Voor die reis had ik nog nooit gevlogen.', ['había viajado', 'he viajado', 'había viajando'], { c: 'PLUSC', wrong: { 'he viajado': 'PLUSC', 'había viajando': 'PLUSC' }, why: 'Na haber komt het deelwoord: viajado.' }],
          ['Nosotros ya ___ las maletas.', 'habíamos hecho', 'Wij hadden de koffers al gepakt.', ['habíamos hecho', 'habíamos hacido', 'habían hecho'], { c: 'PLUSC', wrong: { 'habíamos hacido': 'CONJ-STEM', 'habían hecho': 'AGR-VERB' } }],
          ['Me di cuenta ___ que no tenía el billete.', 'de', 'Ik merkte dat ik het kaartje niet had.', ['de', 'a', 'en'], { c: 'PREP', wrong: { a: 'PREP', en: 'PREP' }, why: 'Het is darse cuenta de que.' }]],
      },
      {
        w: [['robar', 'stelen', { alt: ['beroven', 'roven', 'jatten'] }], ['la policía', 'de politie'], ['denunciar', 'aangifte doen van', { alt: ['aangifte doen', 'aangeven', 'melden', 'aanklagen'] }],
          ['el ladrón', 'de dief', { alt: ['de inbreker', 'inbreker'], n: 'Meervoud: ladrones.' }], ['la mochila', 'de rugzak', { alt: ['de rugtas', 'rugtas'] }], ['desaparecer', 'verdwijnen', { n: 'Desaparezco, desapareces.' }]],
        s: [['Cuando volví a la mesa, la mochila había desaparecido.', 'Toen ik terugkwam bij de tafel, was de rugzak verdwenen.', { c: 'PLUSC' }], ['Me habían robado la cartera en el metro.', 'Ze hadden mijn portemonnee gestolen in de metro.', { c: 'PLUSC' }],
          ['Fuimos a la policía para denunciarlo.', 'Wij gingen naar de politie om er aangifte van te doen.'], ['El ladrón ya había salido del bar.', 'De dief was de bar al uit gelopen.', { c: 'PLUSC' }],
          ['Por suerte, había dejado el pasaporte en el hotel.', 'Gelukkig had ik mijn paspoort in het hotel gelaten.', { c: 'PLUSC' }], ['La policía me preguntó qué había visto.', 'De politie vroeg me wat ik had gezien.', { c: 'PLUSC' }],
          ['Nunca me habían robado nada.', 'Er was nog nooit iets van me gestolen.', { c: 'PLUSC' }]],
        c: [['Alguien me ___ el móvil.', 'había robado', 'Iemand had mijn mobiel gestolen.', ['había robado', 'había robando', 'habían robado'], { c: 'PLUSC', wrong: { 'había robando': 'PLUSC', 'habían robado': 'AGR-VERB' }, why: 'Na haber komt het deelwoord op -ado of -ido, niet het gerundio.' }],
          ['Cuando volví, mis cosas ___.', 'habían desaparecido', 'Toen ik terugkwam, waren mijn spullen verdwenen.', ['habían desaparecido', 'eran desaparecidas', 'había desaparecido'], { c: 'PLUSC', wrong: { 'eran desaparecidas': 'AUX', 'había desaparecido': 'AGR-VERB' }, why: 'Nederlands: waren verdwenen. Spaans: altijd haber, en het deelwoord verandert niet.' }],
          ['El ladrón ___ la puerta con una llave.', 'había abierto', 'De dief had de deur met een sleutel geopend.', ['había abierto', 'había abrido', 'ha abierto'], { c: 'PLUSC', wrong: { 'había abrido': 'CONJ-STEM', 'ha abierto': 'PLUSC' }, why: 'Het deelwoord van abrir is abierto.' }],
          ['Llamé a ___ policía.', 'la', 'Ik belde de politie.', ['la', 'el'], { c: 'GEN-ART' }]],
      },
      {
        w: [['el alojamiento', 'de accommodatie', { alt: ['het onderdak', 'onderdak', 'het verblijf', 'verblijf', 'het logies'] }], ['alojarse', 'verblijven', { alt: ['logeren', 'overnachten'] }], ['sucio', 'vies', { alt: ['vuil', 'smerig', 'vieze'] }],
          ['limpio', 'schoon', { alt: ['proper', 'schone'] }], ['la toalla', 'de handdoek'], ['el aire acondicionado', 'de airco', { alt: ['de airconditioning', 'airconditioning'] }]],
        s: [['Nos alojamos en un hotel que nos había recomendado Luis.', 'Wij verbleven in een hotel dat Luis ons had aangeraden.', { c: 'PLUSC' }], ['La habitación estaba sucia y no habían cambiado las toallas.', 'De kamer was vies en ze hadden de handdoeken niet verschoond.', { c: 'PLUSC', x: ['sucia', 'toallas'] }],
          ['El aire acondicionado no funcionaba y hacía mucho calor.', 'De airco deed het niet en het was erg warm.'], ['Habíamos pagado el alojamiento antes de llegar.', 'Wij hadden de accommodatie voor aankomst betaald.', { c: 'PLUSC' }],
          ['Pedí toallas limpias en la recepción.', 'Ik vroeg om schone handdoeken bij de receptie.', { x: ['limpias'] }], ['Nunca me había alojado en un sitio tan sucio.', "Ik had nog nooit op zo'n vieze plek verbleven.", { c: 'PLUSC' }],
          ['El baño estaba limpio, pero no había toallas.', 'De badkamer was schoon, maar er waren geen handdoeken.']],
        c: [['La habitación ___ sucia.', 'estaba', 'De kamer was vies.', ['estaba', 'era', 'había'], { c: 'SER-ESTAR', wrong: { era: 'SER-ESTAR', 'había': 'HAY-ESTAR' }, why: 'Vies is hier een toestand: estaba sucia.' }],
          ['Las toallas no estaban ___.', 'limpias', 'De handdoeken waren niet schoon.', ['limpias', 'limpios', 'limpia'], { c: 'AGR-ADJ', wrong: { limpios: 'AGR-ADJ', limpia: 'AGR-ADJ' }, why: 'Las toallas is vrouwelijk meervoud: limpias.' }],
          ['Ya ___ el alojamiento cuando cancelaron el vuelo.', 'habíamos pagado', 'Wij hadden de accommodatie al betaald toen ze de vlucht annuleerden.', ['habíamos pagado', 'pagamos', 'hemos pagado'], { c: 'PLUSC', wrong: { pagamos: 'PLUSC', 'hemos pagado': 'PLUSC' }, why: 'Het betalen gebeurde vóór het annuleren: habíamos pagado.' }],
          ['Antes de ese verano, nunca ___ en un hotel.', 'me había alojado', 'Voor die zomer had ik nog nooit in een hotel verbleven.', ['me había alojado', 'había me alojado', 'había alojado'], { c: 'PLUSC', wrong: { 'había me alojado': 'WORD-ORDER', 'había alojado': 'REFL' }, why: 'Me staat voor haber: tussen haber en het deelwoord komt niets.' }]],
      },
    ],
    dialog: {
      title: 'Pech in Barcelona',
      lines: [['Luis', 'Ana, ¿qué tal el viaje a Barcelona?', 'Ana, hoe was de reis naar Barcelona?'], ['Ana', '¡Muy mal! Cuando llegamos al aeropuerto, el avión ya había despegado.', 'Heel slecht! Toen wij op het vliegveld aankwamen, was het vliegtuig al opgestegen.'],
        ['Luis', '¡No me digas! ¿Y qué hicisteis?', 'Dat meen je niet! En wat hebben jullie gedaan?'], ['Ana', 'Cogimos el tren. Pero en la estación me di cuenta de que me habían robado la cartera.', 'Wij namen de trein. Maar op het station merkte ik dat ze mijn portemonnee hadden gestolen.'],
        ['Luis', '¿Fuiste a la policía?', 'Ben je naar de politie gegaan?'], ['Ana', 'Sí. Por suerte, había dejado el pasaporte en la maleta.', 'Ja. Gelukkig had ik mijn paspoort in de koffer gelaten.'],
        ['Luis', '¿Y el hotel?', 'En het hotel?'], ['Ana', 'Sucio y sin aire acondicionado. ¡Nunca había tenido un viaje tan malo!', "Vies en zonder airco. Ik had nog nooit zo'n slechte reis gehad!"]],
      q: [['Waarom namen ze de trein?', ['Het vliegtuig was al vertrokken', 'De vlucht was geannuleerd', 'De trein was goedkoper'], 0], ['Wat had Ana nog wel?', ['Haar portemonnee', 'Haar paspoort', 'Haar mobiel'], 1]],
    },
  },
  {
    id: 46, title: 'Wat er precies gebeurde', goal: 'Een voorval of nieuwsbericht vertellen met alle verleden tijden',
    intro: `<p>In een verhaal heeft elke verleden tijd een eigen taak:</p>
<table><tr><td><b>Indefinido</b></td><td>wat er gebeurde, stap voor stap</td><td><i>Entró y llamó a la policía.</i></td></tr><tr><td><b>Imperfecto</b></td><td>het decor: hoe het was, wat bezig was</td><td><i>Era de noche y llovía.</i></td></tr>
<tr><td><b>Pluscuamperfecto</b></td><td>wat daarvoor al gebeurd was</td><td><i>Los vecinos ya habían salido.</i></td></tr><tr><td><b>Perfecto</b></td><td>wat vandaag of tot nu toe gebeurd is</td><td><i>Hoy lo han contado en la radio.</i></td></tr></table>
<ul><li>Het Nederlands heeft voor de eerste twee één vorm (hij belde, het regende). Vraag je af: gebeurt er iets nieuws, of schets je de achtergrond?</li>
<li><i>Estaba</i> + gerundio benadrukt dat iets bezig was: <i>Estaba cenando cuando ocurrió</i>.</li>
<li>Ayer, hace poco, anoche: indefinido. Hoy, esta mañana, esta semana: perfecto. Zo doet Spanje het.</li></ul>`,
    lessons: [
      {
        w: [['ocurrir', 'gebeuren', { alt: ['plaatsvinden', 'voorvallen', 'zich voordoen'], n: 'Bijna altijd in de derde persoon: ocurrió.' }], ['el accidente', 'het ongeluk', { alt: ['het ongeval', 'ongeval'] }], ['el incendio', 'de brand'],
          ['el herido', 'de gewonde', { n: 'Vrouw: la herida.' }], ['el testigo', 'de getuige', { n: 'Vrouw: la testigo.' }], ['según', 'volgens']],
        s: [['El accidente ocurrió a las ocho de la mañana.', "Het ongeluk gebeurde om acht uur 's ochtends.", { c: 'IMPF-INDEF' }], ['Llovía mucho y había poca luz.', 'Het regende hard en er was weinig licht.', { c: 'IMPF-INDEF', x: ['poca'] }],
          ['Según un testigo, el coche cruzó con el semáforo en rojo.', 'Volgens een getuige reed de auto door rood.', { c: 'IMPF-INDEF' }], ['No hubo heridos porque no había nadie en la calle.', 'Er vielen geen gewonden omdat er niemand op straat was.', { c: 'IMPF-INDEF', x: ['heridos'] }],
          ['Cuando llegó la policía, el incendio ya había terminado.', 'Toen de politie aankwam, was de brand al afgelopen.', { c: 'PLUSC' }], ['Los vecinos dormían cuando empezó el incendio.', 'De buren sliepen toen de brand begon.', { c: 'IMPF-INDEF', x: ['vecinos'] }],
          ['Esta mañana ha ocurrido otro accidente en la misma calle.', 'Vanochtend is er weer een ongeluk gebeurd in dezelfde straat.', { c: 'PAST-CHOICE', x: ['misma'] }]],
        c: [['El incendio ___ a las tres de la mañana.', 'empezó', "De brand begon om drie uur 's nachts.", ['empezó', 'empezaba', 'había empezado'], { c: 'IMPF-INDEF', wrong: { empezaba: 'IMPF-INDEF', 'había empezado': 'PLUSC' }, why: 'Een gebeurtenis op één moment: indefinido.' }],
          ['Cuando ocurrió el accidente, ___ mucho.', 'llovía', 'Toen het ongeluk gebeurde, regende het hard.', ['llovía', 'llovió', 'ha llovido'], { c: 'IMPF-INDEF', wrong: { 'llovió': 'IMPF-INDEF', 'ha llovido': 'PAST-CHOICE' }, why: 'Het weer is het decor van het verhaal: imperfecto.' }],
          ['Cuando llegaron los médicos, los heridos ya ___ del coche.', 'habían salido', 'Toen de artsen aankwamen, waren de gewonden al uit de auto gekomen.', ['habían salido', 'salían', 'han salido'], { c: 'PLUSC', wrong: { 'salían': 'PLUSC', 'han salido': 'PLUSC' }, why: 'Dat was al gebeurd voordat de artsen kwamen: habían salido.' }],
          ['Hoy ___ dos accidentes en esta calle.', 'ha habido', 'Vandaag zijn er twee ongelukken geweest in deze straat.', ['ha habido', 'hubo', 'había'], { c: 'PAST-CHOICE', wrong: { hubo: 'PAST-CHOICE', 'había': 'PAST-CHOICE' }, why: 'Hoy vraagt in Spanje om de perfecto: ha habido.' }]],
      },
      {
        w: [['el periodista', 'de journalist', { n: 'Vrouw: la periodista.' }], ['la radio', 'de radio'], ['el titular', 'de krantenkop', { alt: ['de kop', 'kop', 'de headline'] }],
          ['informar', 'informeren', { alt: ['melden', 'berichten', 'inlichten', 'op de hoogte brengen'], n: 'Informar de algo = iets melden.' }], ['el suceso', 'het voorval', { alt: ['de gebeurtenis', 'gebeurtenis', 'het incident'] }],
          ['en directo', 'live', { alt: ['rechtstreeks', 'direct'] }]],
        s: [['Escuché la noticia en la radio mientras desayunaba.', 'Ik hoorde het nieuws op de radio terwijl ik ontbeet.', { c: 'IMPF-INDEF' }], ['El periodista preguntó a los vecinos qué habían visto.', 'De journalist vroeg de buren wat ze hadden gezien.', { c: 'PLUSC', x: ['vecinos'] }],
          ['La radio informó del suceso en directo.', 'De radio meldde het voorval live.', { c: 'IMPF-INDEF' }], ['El titular decía que no había heridos.', 'De kop zei dat er geen gewonden waren.', { c: 'IMPF-INDEF' }],
          ['Estábamos cenando cuando vimos la noticia en la televisión.', 'Wij zaten te eten toen wij het nieuws op televisie zagen.', { c: 'IMPF-INDEF' }], ['Los periodistas llegaron cuando la policía ya había cerrado la calle.', 'De journalisten kwamen toen de politie de straat al had afgesloten.', { c: 'PLUSC', x: ['periodistas'] }],
          ['Hoy todos los periódicos han hablado del suceso.', 'Vandaag hebben alle kranten over het voorval geschreven.', { c: 'PAST-CHOICE', x: ['periódicos'] }]],
        c: [['Yo ___ la radio cuando dieron la noticia.', 'escuchaba', 'Ik luisterde naar de radio toen ze het nieuws brachten.', ['escuchaba', 'escuché', 'había escuchado'], { c: 'IMPF-INDEF', wrong: { 'escuché': 'IMPF-INDEF', 'había escuchado': 'PLUSC' }, why: 'Wat al bezig was toen er iets gebeurde: imperfecto.' }],
          ['El periodista ___ ayer con tres testigos.', 'habló', 'De journalist sprak gisteren met drie getuigen.', ['habló', 'hablaba', 'ha hablado'], { c: 'IMPF-INDEF', wrong: { hablaba: 'IMPF-INDEF', 'ha hablado': 'PAST-CHOICE' }, why: 'Ayer, één afgeronde actie: indefinido.' }],
          ['Estaba ___ cuando sonó el teléfono.', 'durmiendo', 'Ik lag te slapen toen de telefoon ging.', ['durmiendo', 'dormiendo', 'dormido'], { c: 'GERUND', wrong: { dormiendo: 'CONJ-STEM', dormido: 'GERUND' }, why: 'Estar + gerundio, en dormir wordt durmiendo.' }],
          ['La radio dijo que la policía ya ___ al ladrón.', 'había encontrado', 'De radio zei dat de politie de dief al had gevonden.', ['había encontrado', 'encontraba', 'ha encontrado'], { c: 'PLUSC', wrong: { encontraba: 'PLUSC', 'ha encontrado': 'PLUSC' }, why: 'Het vinden gebeurde voor het zeggen: había encontrado.' }]],
      },
      {
        w: [['al principio', 'in het begin', { alt: ['aanvankelijk', 'eerst', 'aan het begin'] }], ['hace poco', 'kort geleden', { alt: ['onlangs', 'pas geleden', 'laatst', 'pas', 'sinds kort'] }], ['la anécdota', 'de anekdote', { alt: ['het verhaaltje'] }],
          ['asustarse', 'schrikken', { alt: ['bang worden', 'zich doodschrikken'] }], ['increíble', 'ongelooflijk', { alt: ['ongelofelijk', 'niet te geloven'] }], ['luego', 'vervolgens', { alt: ['daarna', 'later', 'straks', 'dan'] }]],
        s: [['Hace poco me pasó una cosa increíble.', 'Kort geleden overkwam me iets ongelooflijks.', { c: 'IMPF-INDEF' }], ['Al principio no entendía nada, luego me di cuenta.', 'In het begin begreep ik er niets van, vervolgens had ik het door.', { c: 'IMPF-INDEF' }],
          ['Me asusté porque alguien había entrado en casa.', 'Ik schrok omdat er iemand het huis was binnengekomen.', { c: 'PLUSC' }], ['Te voy a contar una anécdota de cuando era estudiante.', 'Ik ga je een anekdote vertellen uit mijn studententijd.'],
          ['Estaba durmiendo y de repente sonó el teléfono.', 'Ik lag te slapen en plotseling ging de telefoon.', { c: 'IMPF-INDEF' }], ['Era mi hermano: había perdido las llaves y no podía entrar.', 'Het was mijn broer: hij was zijn sleutels verloren en kon niet naar binnen.', { c: 'PLUSC' }],
          ['Al final todo fue un error, pero nos asustamos mucho.', 'Uiteindelijk was het allemaal een vergissing, maar wij schrokken erg.', { c: 'IMPF-INDEF' }]],
        c: [['Al principio yo no ___ a nadie en la ciudad.', 'conocía', 'In het begin kende ik niemand in de stad.', ['conocía', 'conocí', 'he conocido'], { c: 'IMPF-INDEF', wrong: { 'conocí': 'IMPF-INDEF', 'he conocido': 'PAST-CHOICE' }, why: 'Hoe de situatie was: imperfecto. Conocí betekent ik leerde kennen.' }],
          ['Hace poco ___ a mi profesor del colegio.', 'vi', 'Kort geleden zag ik mijn leraar van de basisschool.', ['vi', 'veía', 'había visto'], { c: 'IMPF-INDEF', wrong: { 'veía': 'IMPF-INDEF', 'había visto': 'PLUSC' }, why: 'Eén keer, op één moment: indefinido.' }],
          ['Cuando sonó el teléfono, Ana se ___ mucho.', 'asustó', 'Toen de telefoon ging, schrok Ana erg.', ['asustó', 'asustaba', 'asusta'], { c: 'IMPF-INDEF', wrong: { asustaba: 'IMPF-INDEF', asusta: 'IMPF-INDEF' } }],
          ['No pude entrar porque ___ las llaves.', 'había perdido', 'Ik kon niet naar binnen omdat ik de sleutels was verloren.', ['había perdido', 'perdía', 'era perdido'], { c: 'PLUSC', wrong: { 'perdía': 'PLUSC', 'era perdido': 'AUX' }, why: 'Eerst verloor je de sleutels, daarna stond je voor de deur: había perdido.' }]],
      },
    ],
    dialog: {
      title: 'Heb je het gehoord?',
      lines: [['Carlos', 'María, ¿has visto las noticias? Anoche hubo un incendio en tu barrio.', 'María, heb je het nieuws gezien? Gisteravond was er brand in jouw wijk.'], ['María', '¡Sí! Yo estaba cenando cuando vi mucha gente en la calle.', 'Ja! Ik zat te eten toen ik veel mensen op straat zag.'],
        ['Carlos', '¿Y qué había pasado?', 'En wat was er gebeurd?'], ['María', 'Un vecino había dejado una sartén en el fuego y se había quedado dormido.', 'Een buurman had een pan op het vuur laten staan en was in slaap gevallen.'],
        ['Carlos', '¿Hubo heridos?', 'Waren er gewonden?'], ['María', 'No, por suerte. Cuando llegó la policía, todos habían salido ya de sus casas.', 'Nee, gelukkig. Toen de politie kwam, was iedereen al uit huis.'],
        ['Carlos', 'Esta mañana lo han contado en la radio.', 'Vanochtend hebben ze het op de radio verteld.'], ['María', 'Sí, y un periodista me ha hecho una entrevista. ¡Al principio estaba muy nerviosa!', 'Ja, en een journalist heeft me geïnterviewd. In het begin was ik heel zenuwachtig!']],
      q: [['Hoe ontstond de brand?', ['Door het onweer', 'Een buurman was in slaap gevallen met een pan op het vuur', 'Door een ongeluk met een auto'], 1], ['Waarom zegt Carlos "lo han contado" en niet "lo contaron"?', ['Het gebeurde vanochtend, dus vandaag', 'Het is beleefder', 'Contaron bestaat niet'], 0]],
    },
  },
  {
    id: 47, title: 'Wat je van een ander wilt', goal: 'Zeggen wat je wilt dat een ander doet, met de subjuntivo',
    intro: `<p>De <b>subjuntivo</b> is geen tijd maar een wijs. Je gebruikt hem voor wat geen feit is, zoals een wens. Het Nederlands heeft er geen aparte vorm voor.</p>
<p><b>Vorm:</b> neem de ik-vorm van het presens, haal de -o weg en wissel de klinker: -ar krijgt <b>e</b>, -er en -ir krijgen <b>a</b>.</p>
<table><tr><td></td><td>hablar</td><td>comer, vivir</td></tr><tr><td>yo</td><td>habl<b>e</b></td><td>com<b>a</b></td></tr><tr><td>tú</td><td>habl<b>es</b></td><td>com<b>as</b></td></tr><tr><td>él, ella</td><td>habl<b>e</b></td><td>com<b>a</b></td></tr>
<tr><td>nosotros</td><td>habl<b>emos</b></td><td>com<b>amos</b></td></tr><tr><td>vosotros</td><td>habl<b>éis</b></td><td>com<b>áis</b></td></tr><tr><td>ellos</td><td>habl<b>en</b></td><td>com<b>an</b></td></tr></table>
<ul><li>Moet een <b>ander</b> iets doen, dan <b>que</b> + subjuntivo: <i>Quiero que limpies</i>. Doe je het zelf, dan de infinitief: <i>Quiero limpiar</i>.</li>
<li>Zo ook na <i>espero que, prefiero que, necesito que, te pido que</i>.</li>
<li>Een wens zonder hoofdzin: <i>¡Que descanses!</i></li>
<li>Spelling: <i>busque, pague, cruce</i>.</li></ul>`,
    lessons: [
      {
        w: [['limpiar', 'schoonmaken', { alt: ['poetsen', 'reinigen', 'schoonpoetsen'] }], ['recoger', 'opruimen', { alt: ['ophalen', 'oprapen', 'afruimen', 'verzamelen'], n: 'Recojo, recoges, recoge.' }], ['la ropa', 'de kleren', { alt: ['de kleding', 'kleding', 'de was'] }],
          ['tirar', 'weggooien', { alt: ['gooien', 'trekken'], n: 'Tirar la basura = het afval weggooien.' }], ['el suelo', 'de vloer', { alt: ['de grond', 'grond', 'de bodem'] }], ['la lavadora', 'de wasmachine']],
        s: [['Quiero que limpies la cocina hoy.', 'Ik wil dat je vandaag de keuken schoonmaakt.', { c: 'SUBJ' }], ['Mi madre quiere que recoja mi habitación.', 'Mijn moeder wil dat ik mijn kamer opruim.', { c: 'SUBJ' }],
          ['¿Quieres que tire la basura?', 'Wil je dat ik het afval weggooi?', { c: 'SUBJ' }], ['No quiero que dejes la ropa en el suelo.', 'Ik wil niet dat je je kleren op de vloer laat liggen.', { c: 'SUBJ' }],
          ['Necesito que me ayudes con la lavadora.', 'Ik heb je hulp nodig met de wasmachine.', { c: 'SUBJ' }], ['Ana quiere que cenemos todos juntos.', 'Ana wil dat wij allemaal samen eten.', { c: 'SUBJ' }],
          ['Quiero limpiar el suelo antes de salir.', 'Ik wil de vloer schoonmaken voordat ik wegga.']],
        c: [['Quiero que tú ___ el baño.', 'limpies', 'Ik wil dat jij de badkamer schoonmaakt.', ['limpies', 'limpias', 'limpiar'], { c: 'SUBJ', wrong: { limpias: 'SUBJ', limpiar: 'SUBJ' }, why: 'Na quiero que komt de subjuntivo: limpias wordt limpies.' }],
          ['Mi padre quiere que yo ___ más.', 'estudie', 'Mijn vader wil dat ik meer studeer.', ['estudie', 'estudio', 'estudia'], { c: 'SUBJ', wrong: { estudio: 'SUBJ', estudia: 'SUBJ' }, why: 'Subjuntivo van een -ar-werkwoord: de uitgang krijgt een e.' }],
          ['Yo quiero ___ la ropa hoy.', 'recoger', 'Ik wil vandaag de kleren opruimen.', ['recoger', 'que recoja', 'recojo'], { c: 'SUBJ', wrong: { 'que recoja': 'SUBJ', recojo: 'SUBJ' }, why: 'Dezelfde persoon wil en doet: gewoon de infinitief, zonder que.' }],
          ['¿Quieres que ___ la ventana?', 'abra', 'Wil je dat ik het raam opendoe?', ['abra', 'abro', 'abre'], { c: 'SUBJ', wrong: { abro: 'SUBJ', abre: 'SUBJ' }, why: 'Abrir is een -ir-werkwoord: de subjuntivo krijgt een a.' }]],
      },
      {
        w: [['el compañero de piso', 'de huisgenoot', { n: 'Vrouw: la compañera de piso.' }], ['la tarea', 'de taak', { alt: ['het klusje', 'klusje', 'het karwei', 'de opdracht'], n: 'Las tareas de casa = het huishouden.' }],
          ['ordenar', 'ordenen', { alt: ['opruimen', 'op orde brengen', 'netjes maken', 'rangschikken'] }], ['compartir', 'delen'], ['respetar', 'respecteren', { alt: ['zich houden aan', 'naleven', 'eerbiedigen'] }],
          ['la norma', 'de regel', { alt: ['de norm', 'norm', 'het voorschrift'] }]],
        s: [['Espero que mi compañero de piso respete las normas.', 'Ik hoop dat mijn huisgenoot zich aan de regels houdt.', { c: 'SUBJ', x: ['normas'] }], ['Espero que compartamos bien las tareas.', 'Ik hoop dat wij de taken goed verdelen.', { c: 'SUBJ', x: ['tareas'] }],
          ['Prefiero que ordenes tus cosas tú mismo.', 'Ik heb liever dat je je spullen zelf opruimt.', { c: 'SUBJ' }], ['Mis compañeros esperan que cocine yo esta noche.', 'Mijn huisgenoten verwachten dat ik vanavond kook.', { c: 'SUBJ' }],
          ['Te pido que no uses mis cosas.', 'Ik vraag je mijn spullen niet te gebruiken.', { c: 'SUBJ' }], ['Comparto piso con dos estudiantes.', 'Ik deel een appartement met twee studenten.'],
          ['Espero que os guste la habitación.', 'Ik hoop dat de kamer jullie bevalt.', { c: 'SUBJ' }]],
        c: [['Espero que vosotros ___ las normas del piso.', 'respetéis', 'Ik hoop dat jullie je aan de huisregels houden.', ['respetéis', 'respetáis', 'respetad'], { c: 'SUBJ', wrong: { 'respetáis': 'SUBJ', respetad: 'SUBJ' }, why: 'Na espero que de subjuntivo: respetáis wordt respetéis.' }],
          ['Prefiero que nosotros ___ las tareas.', 'compartamos', 'Ik heb liever dat wij de taken delen.', ['compartamos', 'compartimos', 'compartemos'], { c: 'SUBJ', wrong: { compartimos: 'SUBJ', compartemos: 'CONJ-STEM' }, why: 'Compartir is -ir, dus de subjuntivo krijgt een a: compartamos.' }],
          ['Espero ___ pronto un piso.', 'encontrar', 'Ik hoop snel een appartement te vinden.', ['encontrar', 'que encuentre', 'encuentro'], { c: 'SUBJ', wrong: { 'que encuentre': 'SUBJ', encuentro: 'SUBJ' }, why: 'Ik hoop en ik vind: dezelfde persoon, dus de infinitief.' }],
          ['Te pido que ___ la puerta con llave.', 'cierres', 'Ik vraag je de deur op slot te doen.', ['cierres', 'cierras', 'cerrar'], { c: 'SUBJ', wrong: { cierras: 'SUBJ', cerrar: 'SUBJ' }, why: 'Na pedir que komt de subjuntivo. De stam is die van cierro.' }]],
      },
      {
        w: [['desear', 'wensen', { alt: ['verlangen', 'toewensen'] }], ['la pareja', 'de partner', { alt: ['het stel', 'stel', 'het paar', 'het koppel'], n: 'Ook voor een man: mi pareja.' }],
          ['discutir', 'ruzie maken', { alt: ['ruziën', 'discussiëren', 'kibbelen', 'bekvechten'] }], ['apagar', 'uitzetten', { alt: ['uitdoen', 'uitschakelen', 'doven', 'blussen'] }],
          ['encender', 'aanzetten', { alt: ['aandoen', 'aansteken', 'inschakelen'], n: 'Enciendo, enciendes, enciende.' }], ['la paciencia', 'het geduld']],
        s: [['¡Que pases un buen fin de semana!', 'Fijn weekend!', { c: 'SUBJ' }], ['¡Que descanses!', 'Rust lekker uit!', { c: 'SUBJ' }],
          ['Mi pareja quiere que apague la televisión por la noche.', "Mijn partner wil dat ik 's avonds de televisie uitzet.", { c: 'SUBJ' }], ['No quiero que discutamos por el dinero.', 'Ik wil niet dat wij ruzie maken om geld.', { c: 'SUBJ' }],
          ['¿Quieres que encienda la luz?', 'Wil je dat ik het licht aandoe?', { c: 'SUBJ' }], ['Espero que no pierdas la paciencia conmigo.', 'Ik hoop dat je je geduld met mij niet verliest.', { c: 'SUBJ' }],
          ['Te deseo mucha suerte con tu nueva pareja.', 'Ik wens je veel geluk met je nieuwe partner.', { x: ['nueva'] }]],
        c: [['¿Quieres que ___ la luz?', 'apague', 'Wil je dat ik het licht uitdoe?', ['apague', 'apage', 'apago'], { c: 'SUBJ', wrong: { apage: 'CONJ-STEM', apago: 'SUBJ' }, why: 'Voor een e schrijf je de g als gu: apague.' }],
          ['¡Que ___ bien!', 'duermas', 'Slaap lekker!', ['duermas', 'duermes', 'dormas'], { c: 'SUBJ', wrong: { duermes: 'SUBJ', dormas: 'CONJ-STEM' }, why: 'Een wens met que krijgt de subjuntivo. De stam is die van duermo.' }],
          ['Mi pareja quiere que yo ___ antes a casa.', 'llegue', 'Mijn partner wil dat ik eerder thuiskom.', ['llegue', 'llego', 'llegué'], { c: 'SUBJ', wrong: { llego: 'SUBJ', 'llegué': 'ACCENT' }, why: 'Llegue zonder accent is subjuntivo. Llegué met accent is verleden tijd.' }],
          ['No quiero que ___ por eso.', 'discutamos', 'Ik wil niet dat wij daar ruzie om maken.', ['discutamos', 'discutimos', 'discutemos'], { c: 'SUBJ', wrong: { discutimos: 'SUBJ', discutemos: 'CONJ-STEM' } }]],
      },
    ],
    dialog: {
      title: 'Huisregels',
      lines: [['Ana', 'Tom, tenemos que hablar. Quiero que compartamos mejor las tareas de casa.', 'Tom, wij moeten praten. Ik wil dat wij het huishouden beter verdelen.'], ['Tom', 'Vale. ¿Qué quieres que limpie?', 'Oké. Wat wil je dat ik schoonmaak?'],
        ['Ana', 'Prefiero que limpies tú el baño y que tires la basura.', 'Ik heb liever dat jij de badkamer schoonmaakt en het afval weggooit.'], ['Tom', 'De acuerdo. Pero yo necesito que no dejes tu ropa en el salón.', 'Akkoord. Maar ik wil graag dat jij je kleren niet in de woonkamer laat liggen.'],
        ['Ana', 'Es verdad, lo siento. ¿Quieres que cocine yo esta noche?', 'Dat is waar, sorry. Wil je dat ik vanavond kook?'], ['Tom', 'Sí, gracias. Y espero que apagues la música antes de las once.', 'Ja, graag. En ik hoop dat je de muziek voor elf uur uitzet.'],
        ['Ana', 'Te lo prometo. ¡Que descanses esta noche!', 'Dat beloof ik je. Slaap lekker vannacht!']],
      q: [['Wat gaat Tom doen?', ['Koken en de was doen', 'De badkamer schoonmaken en het afval weggooien', 'De woonkamer opruimen'], 1], ['Waarom is het "quiero que compartamos" en niet "compartimos"?', ['Na quiero que komt de subjuntivo', 'Het gaat over het verleden', 'Compartimos is geen bestaande vorm'], 0]],
    },
  },
  {
    id: 48, title: 'Hopen en aanraden', goal: 'Zeggen wat je hoopt en wat belangrijk is, met onregelmatige subjuntivo',
    intro: `<p>De subjuntivo bouw je op de <b>ik-vorm</b>. Is die onregelmatig, dan is de hele subjuntivo dat ook:</p>
<table><tr><td>tengo</td><td>ten<b>ga</b></td><td>hago</td><td>ha<b>ga</b></td></tr><tr><td>pongo</td><td>pon<b>ga</b></td><td>digo</td><td>di<b>ga</b></td></tr><tr><td>vengo</td><td>ven<b>ga</b></td><td>conozco</td><td>cono<b>zca</b></td></tr></table>
<p>Zes werkwoorden hebben een eigen vorm: <b>ser</b> sea, <b>ir</b> vaya, <b>estar</b> esté, <b>dar</b> dé, <b>saber</b> sepa, <b>haber</b> haya.</p>
<ul><li>Klinkerwissel blijft: <i>pueda, quiera, duerma</i>. Nosotros en vosotros houden de gewone stam: <i>podamos, queramos</i>.</li>
<li><b>Ojalá</b> (hopelijk) krijgt altijd de subjuntivo: <i>Ojalá no sea grave</i>.</li>
<li>Een oordeel met <b>es ... que</b> ook: <i>Es importante que duermas bien</i>. Geldt het voor iedereen, dan de infinitief: <i>Es importante dormir bien</i>.</li>
<li>Het Nederlands zegt na "ik hoop dat" vaak iets met de toekomst. Het Spaans niet: <i>espero que vengas</i>.</li></ul>`,
    lessons: [
      {
        w: [['ojalá', 'hopelijk', { alt: ['ik hoop het', 'hopelijk wel', 'was het maar zo'], n: 'Altijd met de subjuntivo.' }], ['necesario', 'nodig', { alt: ['noodzakelijk', 'nodige'] }], ['el estrés', 'de stress'],
          ['fumar', 'roken'], ['el peso', 'het gewicht'], ['relajarse', 'ontspannen', { alt: ['zich ontspannen', 'relaxen', 'tot rust komen'] }]],
        s: [['Ojalá estés mejor mañana.', 'Hopelijk voel je je morgen beter.', { c: 'SUBJ' }], ['Es importante que hagas ejercicio.', 'Het is belangrijk dat je beweegt.', { c: 'SUBJ' }],
          ['Es necesario que vayas al médico.', 'Het is nodig dat je naar de dokter gaat.', { c: 'SUBJ' }], ['El médico quiere que pierda peso.', 'De dokter wil dat ik afval.', { c: 'SUBJ' }],
          ['Es mejor que no fumes en casa.', 'Het is beter dat je thuis niet rookt.', { c: 'SUBJ' }], ['Ojalá tenga menos estrés este año.', 'Hopelijk heb ik dit jaar minder stress.', { c: 'SUBJ' }],
          ['Es importante relajarse después del trabajo.', 'Het is belangrijk om na het werk te ontspannen.']],
        c: [['Ojalá ___ sol mañana.', 'haga', 'Hopelijk schijnt morgen de zon.', ['haga', 'hace', 'hará'], { c: 'SUBJ', wrong: { hace: 'SUBJ', 'hará': 'SUBJ' }, why: 'Na ojalá altijd de subjuntivo: haga, van hago.' }],
          ['Es importante que tú ___ al médico.', 'vayas', 'Het is belangrijk dat je naar de dokter gaat.', ['vayas', 'vas', 'ir'], { c: 'SUBJ', wrong: { vas: 'SUBJ', ir: 'SUBJ' }, why: 'Ir heeft een eigen subjuntivo: vaya, vayas, vaya.' }],
          ['Es necesario ___ ocho horas.', 'dormir', 'Het is nodig om acht uur te slapen.', ['dormir', 'que duerma', 'duerme'], { c: 'SUBJ', wrong: { 'que duerma': 'SUBJ', duerme: 'SUBJ' }, why: 'Geldt het voor iedereen, dan volgt de infinitief.' }],
          ['Ojalá Ana ___ venir a la fiesta.', 'pueda', 'Hopelijk kan Ana naar het feest komen.', ['pueda', 'puede', 'poda'], { c: 'SUBJ', wrong: { puede: 'SUBJ', poda: 'CONJ-STEM' }, why: 'De subjuntivo houdt de klinkerwissel van puedo: pueda.' }]],
      },
      {
        w: [['el enfermero', 'de verpleegkundige', { alt: ['de verpleger', 'verpleger', 'de verpleegster'], n: 'Vrouw: la enfermera.' }], ['el análisis', 'het onderzoek (bloed)', { alt: ['het onderzoek', 'de analyse', 'analyse', 'het bloedonderzoek', 'de test'], n: 'Enkelvoud en meervoud zijn gelijk.' }],
          ['la sangre', 'het bloed'], ['urgencias', 'de spoedeisende hulp', { alt: ['de eerste hulp', 'eerste hulp', 'de spoed', 'spoed', 'seh'], n: 'Zonder lidwoord: ir a urgencias.' }],
          ['el medicamento', 'het medicijn', { alt: ['het geneesmiddel', 'geneesmiddel'] }], ['la alergia', 'de allergie']],
        s: [['Es necesario que te hagan un análisis de sangre.', 'Ze moeten een bloedonderzoek bij je doen.', { c: 'SUBJ' }], ['La enfermera quiere que vuelva mañana.', 'De verpleegkundige wil dat ik morgen terugkom.', { c: 'SUBJ', x: ['enfermera'] }],
          ['Espero que el medicamento sea bueno para la tos.', 'Ik hoop dat het medicijn goed is tegen de hoest.', { c: 'SUBJ' }], ['Si tienes mucha fiebre, es mejor que vayas a urgencias.', 'Als je hoge koorts hebt, kun je beter naar de spoedeisende hulp gaan.', { c: 'SUBJ' }],
          ['Es importante que el médico sepa que tienes alergia.', 'Het is belangrijk dat de dokter weet dat je een allergie hebt.', { c: 'SUBJ' }], ['Ojalá los resultados del análisis estén bien.', 'Hopelijk zijn de uitslagen van het onderzoek goed.', { c: 'SUBJ' }],
          ['Es mejor que tomes el medicamento con la comida.', 'Je kunt het medicijn beter bij het eten innemen.', { c: 'SUBJ' }]],
        c: [['Es importante que el médico lo ___.', 'sepa', 'Het is belangrijk dat de dokter het weet.', ['sepa', 'sabe', 'saba'], { c: 'SUBJ', wrong: { sabe: 'SUBJ', saba: 'CONJ-STEM' }, why: 'Saber heeft een eigen subjuntivo: sepa.' }],
          ['Espero que el análisis ___ bien.', 'esté', 'Ik hoop dat het onderzoek goed is.', ['esté', 'está', 'este'], { c: 'SUBJ', wrong: { 'está': 'SUBJ', este: 'ACCENT' }, why: 'Esté met accent is de subjuntivo van estar. Este zonder accent betekent deze.' }],
          ['Es mejor que nosotros ___ a urgencias.', 'vayamos', 'Het is beter dat wij naar de spoedeisende hulp gaan.', ['vayamos', 'vamos', 'iremos'], { c: 'SUBJ', wrong: { vamos: 'SUBJ', iremos: 'SUBJ' } }],
          ['El enfermero quiere que le ___ mi nombre.', 'diga', 'De verpleegkundige wil dat ik hem mijn naam zeg.', ['diga', 'digo', 'dice'], { c: 'SUBJ', wrong: { digo: 'SUBJ', dice: 'SUBJ' }, why: 'Digo wordt diga.' }]],
      },
      {
        w: [['recuperarse', 'herstellen', { alt: ['beter worden', 'opknappen', 'genezen', 'zich herstellen'] }], ['el cuerpo', 'het lichaam', { alt: ['het lijf', 'lijf'] }], ['el corazón', 'het hart'],
          ['la pierna', 'het been'], ['el brazo', 'de arm'], ['grave', 'ernstig', { alt: ['erg', 'zwaar', 'ernstige'] }]],
        s: [['Ojalá no sea nada grave.', 'Hopelijk is het niets ernstigs.', { c: 'SUBJ' }], ['Espero que te recuperes pronto.', 'Ik hoop dat je snel herstelt.', { c: 'SUBJ' }],
          ['Me he roto el brazo y no puedo escribir.', 'Ik heb mijn arm gebroken en kan niet schrijven.'], ['El médico no quiere que juegue al fútbol con la pierna así.', 'De dokter wil niet dat ik voetbal met mijn been in deze staat.', { c: 'SUBJ' }],
          ['Es importante que cuides tu corazón.', 'Het is belangrijk dat je goed voor je hart zorgt.', { c: 'SUBJ' }], ['Me duele todo el cuerpo.', 'Mijn hele lichaam doet pijn.'],
          ['Ojalá puedas salir pronto del hospital.', 'Hopelijk mag je snel uit het ziekenhuis.', { c: 'SUBJ' }]],
        c: [['Ojalá no ___ grave.', 'sea', 'Hopelijk is het niet ernstig.', ['sea', 'es', 'esté'], { c: 'SUBJ', wrong: { es: 'SUBJ', 'esté': 'SER-ESTAR' }, why: 'Ojalá vraagt de subjuntivo, en ernstig zijn is ser: sea.' }],
          ['Espero que te ___ pronto.', 'recuperes', 'Ik hoop dat je snel herstelt.', ['recuperes', 'recuperas', 'recuperarás'], { c: 'SUBJ', wrong: { recuperas: 'SUBJ', 'recuperarás': 'SUBJ' }, why: 'Ook als het over later gaat: na espero que de subjuntivo, niet de futuro.' }],
          ['Me duele ___ pierna.', 'la', 'Mijn been doet pijn.', ['la', 'mi', 'el'], { c: 'POSS', wrong: { mi: 'POSS', el: 'GEN-ART' }, why: 'Bij lichaamsdelen neemt het Spaans het lidwoord, niet mi.' }],
          ['Ojalá mañana no me ___ la cabeza.', 'duela', 'Hopelijk heb ik morgen geen hoofdpijn.', ['duela', 'duele', 'dola'], { c: 'SUBJ', wrong: { duele: 'SUBJ', dola: 'CONJ-STEM' } }]],
      },
    ],
    dialog: {
      title: 'Op bezoek in het ziekenhuis',
      lines: [['Luis', 'Ana, ¿cómo estás? Me han dicho que te has roto la pierna.', 'Ana, hoe gaat het? Ze hebben me verteld dat je je been hebt gebroken.'], ['Ana', 'Sí, pero el médico dice que no es grave.', 'Ja, maar de dokter zegt dat het niet ernstig is.'],
        ['Luis', '¡Ojalá te recuperes pronto! ¿Necesitas que te traiga algo?', 'Hopelijk herstel je snel! Moet ik iets voor je meenemen?'], ['Ana', 'Sí, por favor. Quiero que me traigas un libro y el cargador del móvil.', 'Ja, graag. Ik wil dat je een boek en de oplader van mijn mobiel meeneemt.'],
        ['Luis', 'Claro. ¿Y qué dice la enfermera?', 'Natuurlijk. En wat zegt de verpleegkundige?'], ['Ana', 'Que es importante que descanse y que no ponga el pie en el suelo.', 'Dat het belangrijk is dat ik rust en dat ik mijn voet niet op de grond zet.'],
        ['Luis', 'Entonces es mejor que no vayas a trabajar esta semana.', 'Dan kun je deze week beter niet gaan werken.'], ['Ana', '¡Ojalá mi jefe piense lo mismo!', 'Hopelijk denkt mijn baas er net zo over!']],
      q: [['Wat moet Luis meebrengen?', ['Een boek en de oplader', 'Medicijnen', 'Schone kleren'], 0], ['Welke vorm volgt altijd op "ojalá"?', ['De futuro', 'De subjuntivo', 'De infinitief'], 1]],
    },
  },
  {
    id: 49, title: 'Doe dat niet', goal: 'Zeggen wat iemand niet moet doen, en lo, la, me, te bij een opdracht zetten',
    intro: `<p>Een <b>verbod</b> maak je met <b>no</b> + subjuntivo. De bevestigende vorm kan daar niet.</p>
<table><tr><td></td><td>doe het</td><td>doe het niet</td></tr><tr><td>tú</td><td>habla, come</td><td><b>no hables, no comas</b></td></tr><tr><td>vosotros</td><td>hablad, comed</td><td><b>no habléis, no comáis</b></td></tr><tr><td>usted</td><td>hable, coma</td><td>no hable, no coma</td></tr></table>
<p>Onregelmatig: <i>no digas, no hagas, no pongas, no vayas, no seas</i>.</p>
<p><b>Voornaamwoorden.</b> Bevestigend plak je ze achter het werkwoord, ontkennend staan ze ervoor:</p>
<table><tr><td>Cómpra<b>lo</b>.</td><td>No <b>lo</b> compres.</td></tr><tr><td>Dí<b>melo</b>.</td><td>No <b>me lo</b> digas.</td></tr></table>
<ul><li>Eerst de persoon, dan het ding: <i>dámelo</i>. Le of les voor lo wordt se: <i>dáselo</i>.</li>
<li>De klemtoon blijft waar hij was, dus komt er vaak een accent bij: <i>compra, cómpralo</i>.</li>
<li>Het Nederlands kan een verbod met de infinitief geven (niet aankomen!). Het Spaans niet.</li></ul>`,
    lessons: [
      {
        w: [['el horno', 'de oven'], ['la olla', 'de kookpan', { alt: ['de pan', 'pan', 'de pot', 'pot'], n: 'Hoge pan. De koekenpan is la sartén.' }], ['el fuego', 'het vuur'],
          ['pelar', 'schillen', { alt: ['pellen'] }], ['el ajo', 'de knoflook', { alt: ['het knoflook', 'het teentje knoflook'] }], ['quemar', 'verbranden', { alt: ['branden', 'aanbranden', 'laten aanbranden'] }]],
        s: [['No abras el horno todavía.', 'Doe de oven nog niet open.', { c: 'IMPER-NEG' }], ['No pongas la olla en el fuego sin agua.', 'Zet de pan niet zonder water op het vuur.', { c: 'IMPER-NEG' }],
          ['Pela dos ajos y córtalos muy pequeños.', 'Schil twee teentjes knoflook en snijd ze heel klein.', { c: 'IMPER-PRON', x: ['ajos'] }], ['No quemes la cebolla.', 'Laat de ui niet aanbranden.', { c: 'IMPER-NEG' }],
          ['No eches sal todavía.', 'Doe er nog geen zout bij.', { c: 'IMPER-NEG' }], ['No dejéis la sartén en el fuego.', 'Laat de koekenpan niet op het vuur staan.', { c: 'IMPER-NEG' }],
          ['No calientes el aceite más de un minuto.', 'Verwarm de olie niet langer dan een minuut.', { c: 'IMPER-NEG' }]],
        c: [['No ___ la puerta del horno.', 'abras', 'Doe de ovendeur niet open.', ['abras', 'abres', 'abre'], { c: 'IMPER-NEG', wrong: { abres: 'IMPER-NEG', abre: 'IMPER-NEG' }, why: 'Een verbod is no + subjuntivo: no abras.' }],
          ['No ___ el ajo.', 'quemes', 'Laat de knoflook niet aanbranden.', ['quemes', 'quemas', 'quema'], { c: 'IMPER-NEG', wrong: { quemas: 'IMPER-NEG', quema: 'IMPER-NEG' }, why: 'Quema is de bevestigende vorm. Met no wordt het quemes.' }],
          ['Niños, no ___ el fuego.', 'toquéis', 'Kinderen, raak het vuur niet aan.', ['toquéis', 'tocáis', 'tocad'], { c: 'IMPER-NEG', wrong: { 'tocáis': 'IMPER-NEG', tocad: 'IMPER-NEG' }, why: 'Vosotros: no + subjuntivo, en c wordt qu: no toquéis.' }],
          ['No ___ sal a la ensalada.', 'eches', 'Doe geen zout op de salade.', ['eches', 'echas', 'echar'], { c: 'IMPER-NEG', wrong: { echas: 'IMPER-NEG', echar: 'IMPER-NEG' }, why: 'Het Nederlands kan hier de infinitief nemen, het Spaans niet: no eches.' }]],
      },
      {
        w: [['el arroz', 'de rijst'], ['la harina', 'het meel', { alt: ['de bloem', 'bloem'] }], ['la mantequilla', 'de boter'],
          ['hervir', 'koken (van water)', { alt: ['koken', 'aan de kook brengen', 'laten koken'], n: 'Hiervo, hierves, hierve. Eten klaarmaken is cocinar.' }], ['remover', 'roeren', { alt: ['doorroeren', 'omroeren'], n: 'Remuevo, remueves, remueve.' }],
          ['el ingrediente', 'het ingrediënt']],
        s: [['Echa el arroz y remuévelo un poco.', 'Doe de rijst erbij en roer hem even door.', { c: 'IMPER-PRON' }], ['No lo remuevas más.', 'Roer er niet meer in.', { c: 'IMPER-PRON' }],
          ['La mantequilla, no la calientes mucho.', 'De boter, verwarm die niet te veel.', { c: 'IMPER-PRON' }], ['Hierve el agua y añade el arroz.', 'Breng het water aan de kook en voeg de rijst toe.'],
          ['Añade la harina y mézclala con la mantequilla.', 'Voeg het meel toe en meng het met de boter.', { c: 'IMPER-PRON' }], ['¿Los ingredientes? Cómpralos tú, por favor.', 'De ingrediënten? Koop jij die, alsjeblieft.', { c: 'IMPER-PRON', x: ['ingredientes'] }],
          ['No me lo digas: has quemado el arroz.', 'Zeg maar niets: je hebt de rijst laten aanbranden.', { c: 'IMPER-PRON' }]],
        c: [['La harina, ___ con la leche.', 'mézclala', 'Het meel, meng het met de melk.', ['mézclala', 'la mezcla', 'mézclalo'], { c: 'IMPER-PRON', wrong: { 'la mezcla': 'IMPER-PRON', 'mézclalo': 'GEN-ART' }, why: 'Bevestigend komt het voornaamwoord erachter, en la harina is vrouwelijk: mézclala.' }],
          ['El arroz, no ___ todavía.', 'lo eches', 'De rijst, doe hem er nog niet bij.', ['lo eches', 'écheslo', 'lo echas'], { c: 'IMPER-PRON', wrong: { 'écheslo': 'IMPER-PRON', 'lo echas': 'IMPER-NEG' }, why: 'Ontkennend staat het voornaamwoord voor het werkwoord: no lo eches.' }],
          ['___ el agua antes de echar el arroz.', 'Hierve', 'Breng het water aan de kook voordat je de rijst erbij doet.', ['Hierve', 'Herve', 'Hierva'], { c: 'IMPER', wrong: { herve: 'CONJ-STEM', hierva: 'TU-USTED' }, why: 'Tegen tú: de hij-vorm van het presens, hierve.' }],
          ['¿La receta? ___ mañana, por favor.', 'Mándamela', 'Het recept? Stuur het me morgen, alsjeblieft.', ['Mándamela', 'Mándalame', 'Me la manda'], { c: 'IMPER-PRON', wrong: { 'mándalame': 'IND-OBJ', 'me la manda': 'IMPER-PRON' }, why: 'Eerst de persoon, dan het ding, en allebei achter het werkwoord: mándamela.' }]],
      },
      {
        w: [['la cuchara', 'de lepel'], ['el cuchillo', 'het mes'], ['el tenedor', 'de vork'], ['crudo', 'rauw', { alt: ['rauwe', 'ongekookt'] }],
          ['dulce', 'zoet', { alt: ['zoete', 'lief'] }], ['salado', 'zout (smaak)', { alt: ['zout', 'zoute', 'hartig', 'gezouten'] }]],
        s: [['Dame un cuchillo y una cuchara, por favor.', 'Geef me een mes en een lepel, alsjeblieft.'], ['¿El tenedor? No se lo des al niño.', 'De vork? Geef hem niet aan het kind.', { c: 'IMPER-PRON' }],
          ['No comas el pescado crudo.', 'Eet de vis niet rauw.', { c: 'IMPER-NEG' }], ['La tarta está muy dulce, no le eches más azúcar.', 'De taart is erg zoet, doe er niet meer suiker op.', { c: 'IMPER-PRON' }],
          ['El arroz está salado, no se lo des a los niños.', 'De rijst is zout, geef hem niet aan de kinderen.', { c: 'IMPER-PRON' }], ['No te comas todo el chocolate.', 'Eet niet alle chocola op.', { c: 'IMPER-PRON' }],
          ['¿Las cucharas? Ponlas en la mesa.', 'De lepels? Leg ze op tafel.', { c: 'IMPER-PRON', x: ['cucharas'] }]],
        c: [['¿El cuchillo? No ___ al niño.', 'se lo des', 'Het mes? Geef het niet aan het kind.', ['se lo des', 'le lo des', 'dáselo'], { c: 'IMPER-PRON', wrong: { 'le lo des': 'IND-OBJ', 'dáselo': 'IMPER-PRON' }, why: 'Ontkennend ervoor, en le voor lo wordt se: no se lo des.' }],
          ['La carne está cruda. No ___.', 'la comas', 'Het vlees is rauw. Eet het niet.', ['la comas', 'cómasla', 'la comes'], { c: 'IMPER-PRON', wrong: { 'cómasla': 'IMPER-PRON', 'la comes': 'IMPER-NEG' } }],
          ['¿Los tenedores? ___ a la izquierda del plato.', 'Ponlos', 'De vorken? Leg ze links van het bord.', ['Ponlos', 'Los pon', 'Ponlas'], { c: 'IMPER-PRON', wrong: { 'los pon': 'IMPER-PRON', ponlas: 'GEN-ART' }, why: 'Bevestigend erachter, en los tenedores is mannelijk: ponlos.' }],
          ['El postre está muy ___.', 'dulce', 'Het toetje is erg zoet.', ['dulce', 'dulco', 'dulza'], { c: 'AGR-ADJ', wrong: { dulco: 'AGR-ADJ', dulza: 'AGR-ADJ' }, why: 'Dulce heeft één vorm voor mannelijk en vrouwelijk.' }]],
      },
    ],
    dialog: {
      title: 'Samen rijst koken',
      lines: [['Carlos', 'Tom, hoy hacemos arroz con verduras. Primero pela la cebolla y córtala.', 'Tom, vandaag maken wij rijst met groenten. Schil eerst de ui en snijd hem.'], ['Tom', 'Vale. ¿La echo ya en la sartén?', 'Oké. Doe ik hem al in de pan?'],
        ['Carlos', 'No, no la eches todavía. Primero calienta el aceite.', 'Nee, doe hem er nog niet in. Verwarm eerst de olie.'], ['Tom', '¿Y el ajo?', 'En de knoflook?'],
        ['Carlos', 'Échalo ahora, pero no lo quemes. Y no pongas el fuego tan alto.', 'Doe die er nu bij, maar laat hem niet aanbranden. En zet het vuur niet zo hoog.'], ['Tom', '¿Remuevo el arroz?', 'Roer ik de rijst door?'],
        ['Carlos', 'No, no lo remuevas. Déjalo veinte minutos y no abras la olla.', 'Nee, roer er niet in. Laat hem twintig minuten staan en doe de pan niet open.'], ['Tom', '¡Qué difícil! La próxima vez, cocina tú y yo pongo la mesa.', 'Wat moeilijk! De volgende keer kook jij en dek ik de tafel.']],
      q: [['Wat mag Tom niet doen met de rijst?', ['Zout erbij doen', 'Erin roeren', 'Hem afspoelen'], 1], ['Waarom is het "échalo" maar "no lo eches"?', ['Bevestigend erachter, ontkennend ervoor', 'Lo is hier vrouwelijk', 'Het zijn twee verschillende werkwoorden'], 0]],
    },
  },
  {
    id: 50, title: 'Wat het met je doet', goal: 'Zeggen wat je voelt bij wat een ander doet',
    intro: `<p>Reageer je met een <b>gevoel</b> op wat een ander doet, dan staat dat tweede deel in de subjuntivo:</p>
<table><tr><td>Me alegra que</td><td><b>vengas</b>.</td><td>Ik ben blij dat je komt.</td></tr><tr><td>Me molesta que</td><td><b>llegues</b> tarde.</td><td>Het stoort me dat je te laat komt.</td></tr><tr><td>Siento que</td><td><b>estés</b> enfermo.</td><td>Het spijt me dat je ziek bent.</td></tr></table>
<ul><li>Het Nederlands zegt gewoon "dat je komt". In het Spaans is <i>me alegra que vienes</i> fout, ook al is het een feit dat je komt.</li>
<li>Deze werkwoorden werken als gustar: <i>me molesta, te preocupa, nos sorprende</i>.</li>
<li>Gaat het gevoel over jezelf, dan volgt de infinitief: <i>Me alegra verte</i> (ik ben blij je te zien).</li>
<li>Ook na een oordeel: <i>es una lástima que, es raro que, qué bien que, qué pena que, me da miedo que</i>.</li></ul>`,
    lessons: [
      {
        w: [['alegrar', 'blij maken', { alt: ['verheugen', 'opvrolijken'], n: 'Me alegra que... = ik ben blij dat...' }], ['molestar', 'storen', { alt: ['irriteren', 'lastigvallen', 'hinderen', 'ergeren'] }],
          ['preocupar', 'zorgen baren', { alt: ['ongerust maken', 'verontrusten', 'bezorgd maken'], n: 'Me preocupa = ik maak me er zorgen over.' }], ['sentir', 'voelen', { alt: ['spijten', 'betreuren'], n: 'Siento que... = het spijt me dat...' }],
          ['enfadarse', 'boos worden', { alt: ['kwaad worden', 'zich boos maken'] }], ['echar de menos', 'missen', { n: 'Een persoon of een plek missen.' }]],
        s: [['Me alegra que estés aquí.', 'Ik ben blij dat je hier bent.', { c: 'SUBJ' }], ['Me molesta que llegues siempre tarde.', 'Het stoort me dat je altijd te laat komt.', { c: 'SUBJ' }],
          ['Me preocupa que mi hermano no tenga trabajo.', 'Ik maak me zorgen dat mijn broer geen werk heeft.', { c: 'SUBJ' }], ['Siento que no puedas venir a la boda.', 'Het spijt me dat je niet naar de bruiloft kunt komen.', { c: 'SUBJ' }],
          ['Mi novia se enfada si no la llamo.', 'Mijn vriendin wordt boos als ik haar niet bel.', { x: ['novia'] }], ['Te echo mucho de menos.', 'Ik mis je erg.'],
          ['Me alegra verte tan contento.', 'Ik ben blij je zo tevreden te zien.']],
        c: [['Me alegra que ___ a verme.', 'vengas', 'Ik ben blij dat je me komt opzoeken.', ['vengas', 'vienes', 'vendrás'], { c: 'SUBJ', wrong: { vienes: 'SUBJ', 'vendrás': 'SUBJ' }, why: 'Na een gevoel met que de subjuntivo: me alegra que vengas.' }],
          ['Me molesta que mi vecino ___ la música tan alta.', 'ponga', 'Het stoort me dat mijn buurman de muziek zo hard zet.', ['ponga', 'pone', 'poner'], { c: 'SUBJ', wrong: { pone: 'SUBJ', poner: 'SUBJ' } }],
          ['Siento ___ tarde.', 'llegar', 'Het spijt me dat ik te laat ben.', ['llegar', 'que llegue', 'llego'], { c: 'SUBJ', wrong: { 'que llegue': 'SUBJ', llego: 'SUBJ' }, why: 'Gaat het gevoel over jezelf, dan de infinitief: siento llegar tarde.' }],
          ['A mis padres les ___ que no estudie.', 'preocupa', 'Mijn ouders maken zich zorgen dat ik niet studeer.', ['preocupa', 'preocupan', 'preocupo'], { c: 'GUSTAR', wrong: { preocupan: 'GUSTAR', preocupo: 'GUSTAR' }, why: 'Preocupar werkt als gustar. Het onderwerp is de zin met que, dus enkelvoud.' }]],
      },
      {
        w: [['el amor', 'de liefde'], ['enamorarse', 'verliefd worden', { n: 'Enamorarse de alguien = verliefd worden op iemand.' }], ['la amistad', 'de vriendschap'],
          ['confiar', 'vertrouwen', { alt: ['vertrouwen op', 'vertrouwen hebben in'], n: 'Confío en ti. Met accent: confío, confías.' }], ['la relación', 'de relatie', { alt: ['de verhouding', 'het verband'] }],
          ['llevarse bien', 'goed kunnen opschieten', { alt: ['goed met elkaar kunnen opschieten', 'het goed kunnen vinden', 'goed overweg kunnen', 'goed opschieten'], n: 'Me llevo bien con ella.' }]],
        s: [['Me encanta que os llevéis tan bien.', 'Ik vind het heerlijk dat jullie zo goed met elkaar kunnen opschieten.', { c: 'SUBJ' }], ['Me alegra que confíes en mí.', 'Ik ben blij dat je me vertrouwt.', { c: 'SUBJ' }],
          ['Luis se enamoró de una compañera de trabajo.', 'Luis werd verliefd op een collega.', { x: ['compañera'] }], ['Me da miedo que nuestra amistad cambie.', 'Ik ben bang dat onze vriendschap verandert.', { c: 'SUBJ' }],
          ['Tienen una relación muy bonita.', 'Ze hebben een heel mooie relatie.'], ['Me llevo muy bien con la familia de mi pareja.', 'Ik kan heel goed opschieten met de familie van mijn partner.'],
          ['El amor y la amistad son importantes para mí.', 'Liefde en vriendschap zijn belangrijk voor mij.', { x: ['importantes'] }]],
        c: [['Me da miedo que tú no ___ en mí.', 'confíes', 'Ik ben bang dat je me niet vertrouwt.', ['confíes', 'confías', 'confies'], { c: 'SUBJ', wrong: { 'confías': 'SUBJ', confies: 'ACCENT' }, why: 'Subjuntivo, en het accent van confío blijft: confíes.' }],
          ['Me encanta que mis hijos ___ bien.', 'se lleven', 'Ik vind het heerlijk dat mijn kinderen goed met elkaar kunnen opschieten.', ['se lleven', 'se llevan', 'lleven'], { c: 'SUBJ', wrong: { 'se llevan': 'SUBJ', lleven: 'REFL' } }],
          ['Ana se enamoró ___ Carlos.', 'de', 'Ana werd verliefd op Carlos.', ['de', 'en', 'con'], { c: 'PREP', wrong: { en: 'PREP', con: 'PREP' }, why: 'Verliefd op is enamorarse de.' }],
          ['Qué bien que ___ juntos.', 'estéis', 'Wat fijn dat jullie samen zijn.', ['estéis', 'estáis', 'seáis'], { c: 'SUBJ', wrong: { 'estáis': 'SUBJ', 'seáis': 'SER-ESTAR' }, why: 'Ook na qué bien que komt de subjuntivo.' }]],
      },
      {
        w: [['es una lástima', 'het is jammer', { alt: ['jammer', 'wat jammer', 'het is zonde', 'zonde'] }], ['raro', 'vreemd', { alt: ['raar', 'gek', 'zeldzaam', 'vreemde'] }],
          ['soportar', 'verdragen', { alt: ['uitstaan', 'kunnen uitstaan', 'tegen kunnen', 'dulden'], n: 'No soporto... = ik kan niet tegen...' }], ['sorprender', 'verbazen', { alt: ['verrassen', 'verwonderen', 'betrappen'] }],
          ['la vergüenza', 'de schaamte', { n: 'Me da vergüenza = ik schaam me.' }], ['me da igual', 'het maakt me niet uit', { alt: ['het kan me niet schelen', 'het is mij om het even', 'maakt me niet uit', 'het maakt mij niet uit'] }]],
        s: [['Es una lástima que no vengas a la fiesta.', 'Het is jammer dat je niet naar het feest komt.', { c: 'SUBJ' }], ['Es raro que Ana no conteste.', 'Het is vreemd dat Ana niet opneemt.', { c: 'SUBJ' }],
          ['No soporto que la gente llegue tarde.', 'Ik kan er niet tegen dat mensen te laat komen.', { c: 'SUBJ' }], ['Me sorprende que no lo sepas.', 'Het verbaast me dat je het niet weet.', { c: 'SUBJ' }],
          ['Me da vergüenza hablar español con gente que no conozco.', 'Ik schaam me om Spaans te praten met mensen die ik niet ken.'], ['Me da igual que vengas hoy o mañana.', 'Het maakt me niet uit of je vandaag of morgen komt.', { c: 'SUBJ' }],
          ['Qué pena que tengas que irte tan pronto.', 'Wat jammer dat je zo vroeg weg moet.', { c: 'SUBJ' }]],
        c: [['Es una lástima que no ___ quedarte.', 'puedas', 'Het is jammer dat je niet kunt blijven.', ['puedas', 'puedes', 'podrás'], { c: 'SUBJ', wrong: { puedes: 'SUBJ', 'podrás': 'SUBJ' } }],
          ['Es raro que Luis no ___ en casa.', 'esté', 'Het is vreemd dat Luis niet thuis is.', ['esté', 'está', 'sea'], { c: 'SUBJ', wrong: { 'está': 'SUBJ', sea: 'SER-ESTAR' }, why: 'Subjuntivo na es raro que, en waar iemand is zeg je met estar.' }],
          ['Me da igual que ___ o no.', 'llueva', 'Het maakt me niet uit of het regent of niet.', ['llueva', 'llueve', 'lloverá'], { c: 'SUBJ', wrong: { llueve: 'SUBJ', 'lloverá': 'SUBJ' } }],
          ['No soporto ___ cola.', 'hacer', 'Ik kan er niet tegen om in de rij te staan.', ['hacer', 'que haga', 'hago'], { c: 'SUBJ', wrong: { 'que haga': 'SUBJ', hago: 'SUBJ' }, why: 'Het gaat over jezelf, dus de infinitief.' }]],
      },
    ],
    dialog: {
      title: 'Groot nieuws',
      lines: [['María', 'Luis, tengo una noticia: ¡Carlos y yo nos casamos!', 'Luis, ik heb nieuws: Carlos en ik gaan trouwen!'], ['Luis', '¡Qué bien! Me alegra mucho que seáis tan felices.', 'Wat fijn! Ik ben heel blij dat jullie zo gelukkig zijn.'],
        ['María', 'Gracias. Pero me preocupa que mis padres se enfaden. Quieren que esperemos.', 'Dank je. Maar ik ben bang dat mijn ouders boos worden. Ze willen dat wij wachten.'], ['Luis', 'No es raro que tengan miedo. Os conocéis desde hace poco.', 'Het is niet vreemd dat ze bang zijn. Jullie kennen elkaar nog maar kort.'],
        ['María', 'Ya, pero me molesta que no confíen en mí.', 'Dat weet ik, maar het stoort me dat ze me niet vertrouwen.'], ['Luis', 'Habla con ellos. Seguro que les encanta que Carlos y tú os llevéis tan bien.', 'Praat met ze. Ze vinden het vast geweldig dat Carlos en jij het zo goed kunnen vinden.'],
        ['María', 'Ojalá. Es una lástima que vivan tan lejos.', 'Hopelijk. Het is jammer dat ze zo ver weg wonen.'], ['Luis', 'Pues invítalos a la boda. ¡Y a mí también!', 'Nodig ze dan uit voor de bruiloft. En mij ook!']],
      q: [['Waar maakt María zich zorgen over?', ['Dat haar ouders boos worden', 'Dat Carlos niet wil trouwen', 'Dat de bruiloft te duur wordt'], 0], ['Waarom zegt Luis "que seáis" en niet "que sois"?', ['Na me alegra que komt de subjuntivo', 'Het gaat over de toekomst', 'Sois is geen bestaande vorm'], 0]],
    },
  },
  {
    id: 51, title: 'Dat denk ik niet', goal: 'Je mening geven en die van een ander betwijfelen',
    intro: `<p>Bij een <b>mening</b> kiest het Spaans de wijs naar hoe zeker je bent:</p>
<table><tr><td>Creo que</td><td><b>tiene</b> razón.</td><td>indicatief: je stelt het</td></tr><tr><td>No creo que</td><td><b>tenga</b> razón.</td><td>subjuntivo: je betwijfelt het</td></tr></table>
<ul><li>Bevestigend, met indicatief: <i>creo que, pienso que, me parece que, es verdad que, está claro que</i>.</li>
<li>Ontkennend of twijfelend, met subjuntivo: <i>no creo que, no pienso que, dudo que, no es verdad que, es posible que</i>.</li>
<li><b>Quizás</b> en <b>tal vez</b> (misschien) krijgen meestal de subjuntivo: <i>Quizás venga</i>.</li>
<li>Het Nederlands verandert niets aan het werkwoord: "ik denk dat hij komt", "ik denk niet dat hij komt". Het Spaans dus wel: <i>viene</i> tegenover <i>venga</i>.</li>
<li>Een oordeel over een feit krijgt ook de subjuntivo: <i>No me parece justo que paguen tan poco</i>.</li></ul>`,
    lessons: [
      {
        w: [['dudar', 'twijfelen', { alt: ['betwijfelen', 'aarzelen'] }], ['posible', 'mogelijk', { alt: ['mogelijke'] }], ['tal vez', 'wellicht', { alt: ['misschien', 'mogelijk'], n: 'Zelfde betekenis als quizás.' }],
          ['opinar', 'van mening zijn', { alt: ['vinden', 'menen', 'denken', 'een mening hebben'], n: '¿Tú qué opinas? = wat vind jij?' }], ['el tema', 'het onderwerp', { alt: ['het thema', 'thema'], n: 'Mannelijk: el tema.' }],
          ['la razón', 'het gelijk', { alt: ['de reden', 'reden', 'de rede'], n: 'Tener razón = gelijk hebben.' }]],
        s: [['Creo que tienes razón.', 'Ik denk dat je gelijk hebt.', { c: 'SUBJ' }], ['No creo que tengas razón.', 'Ik denk niet dat je gelijk hebt.', { c: 'SUBJ' }],
          ['Dudo que Luis venga hoy.', 'Ik betwijfel of Luis vandaag komt.', { c: 'SUBJ' }], ['Es posible que llueva mañana.', 'Het is mogelijk dat het morgen regent.', { c: 'SUBJ' }],
          ['Tal vez sea mejor hablar de otro tema.', 'Wellicht is het beter om over een ander onderwerp te praten.', { c: 'SUBJ' }], ['¿Tú qué opinas de este tema?', 'Wat vind jij van dit onderwerp?'],
          ['Está claro que no estamos de acuerdo.', 'Het is duidelijk dat wij het niet eens zijn.', { c: 'SUBJ' }]],
        c: [['No creo que ___ verdad.', 'sea', 'Ik denk niet dat het waar is.', ['sea', 'es', 'será'], { c: 'SUBJ', wrong: { es: 'SUBJ', 'será': 'SUBJ' }, why: 'No creo que drukt twijfel uit: subjuntivo.' }],
          ['Creo que Ana ___ razón.', 'tiene', 'Ik denk dat Ana gelijk heeft.', ['tiene', 'tenga', 'es'], { c: 'SUBJ', wrong: { tenga: 'SUBJ', es: 'TENER-STATE' }, why: 'Creo que zonder no is een stellige mening: indicatief.' }],
          ['Dudo que ellos ___ la respuesta.', 'sepan', 'Ik betwijfel of zij het antwoord weten.', ['sepan', 'saben', 'sabrán'], { c: 'SUBJ', wrong: { saben: 'SUBJ', 'sabrán': 'SUBJ' }, why: 'Na dudar que komt de subjuntivo.' }],
          ['Es posible que el tren ___ tarde.', 'llegue', 'Het is mogelijk dat de trein te laat komt.', ['llegue', 'llega', 'llegará'], { c: 'SUBJ', wrong: { llega: 'SUBJ', 'llegará': 'SUBJ' } }]],
      },
      {
        w: [['el gobierno', 'de regering', { alt: ['de overheid', 'overheid', 'het bestuur'] }], ['la política', 'de politiek', { alt: ['het beleid', 'beleid'] }], ['la ley', 'de wet'],
          ['los impuestos', 'de belastingen', { alt: ['de belasting', 'belasting'] }], ['justo', 'eerlijk', { alt: ['rechtvaardig', 'terecht', 'eerlijke'] }],
          ['el paro', 'de werkloosheid', { n: 'Estar en paro = werkloos zijn. Zo zeg je het in Spanje.' }]],
        s: [['No creo que el gobierno cambie la ley.', 'Ik denk niet dat de regering de wet verandert.', { c: 'SUBJ' }], ['Me parece que pagamos muchos impuestos.', 'Volgens mij betalen wij veel belasting.', { c: 'SUBJ' }],
          ['No me parece justo que los jóvenes cobren tan poco.', 'Ik vind het niet eerlijk dat jongeren zo weinig verdienen.', { c: 'SUBJ' }], ['Es verdad que hay mucho paro en España.', 'Het is waar dat er veel werkloosheid is in Spanje.', { c: 'SUBJ' }],
          ['No es verdad que a los jóvenes no les interese la política.', 'Het is niet waar dat jongeren niet in politiek geïnteresseerd zijn.', { c: 'SUBJ' }], ['Dudo que la nueva ley sea buena para todos.', 'Ik betwijfel of de nieuwe wet goed is voor iedereen.', { c: 'SUBJ' }],
          ['Pienso que la política es importante para todos.', 'Ik vind dat politiek belangrijk is voor iedereen.', { c: 'SUBJ' }]],
        c: [['Es verdad que el paro ___ un problema grave.', 'es', 'Het is waar dat de werkloosheid een ernstig probleem is.', ['es', 'sea', 'está'], { c: 'SUBJ', wrong: { sea: 'SUBJ', 'está': 'SER-ESTAR' }, why: 'Es verdad que stelt een feit vast: indicatief.' }],
          ['No me parece justo que nosotros ___ más impuestos.', 'paguemos', 'Ik vind het niet eerlijk dat wij meer belasting betalen.', ['paguemos', 'pagamos', 'pagemos'], { c: 'SUBJ', wrong: { pagamos: 'SUBJ', pagemos: 'CONJ-STEM' }, why: 'Subjuntivo, en voor de e schrijf je gu: paguemos.' }],
          ['No pienso que la ley ___ a cambiar.', 'vaya', 'Ik denk niet dat de wet gaat veranderen.', ['vaya', 'va', 'irá'], { c: 'SUBJ', wrong: { va: 'SUBJ', 'irá': 'SUBJ' } }],
          ['Me parece que el gobierno no ___ nada.', 'hace', 'Volgens mij doet de regering niets.', ['hace', 'haga', 'haría'], { c: 'SUBJ', wrong: { haga: 'SUBJ', 'haría': 'FUT-COND' }, why: 'Me parece que is bevestigend, ook al staat er no in de bijzin: indicatief.' }]],
      },
      {
        w: [['a favor de', 'voor (voorstander)', { alt: ['voor', 'ten gunste van', 'voorstander van'] }], ['en contra de', 'tegen', { alt: ['tegenstander van'] }],
          ['depender', 'afhangen', { alt: ['afhankelijk zijn'], n: 'Depende de... = het hangt af van...' }], ['convencer', 'overtuigen', { alt: ['overhalen', 'ompraten'], n: 'Convenzo, convences, convence.' }],
          ['equivocarse', 'zich vergissen', { alt: ['een fout maken', 'het mis hebben', 'ernaast zitten', 'vergissen'] }], ['el argumento', 'het argument']],
        s: [['Estoy a favor de cambiar la ley.', 'Ik ben ervoor om de wet te veranderen.'], ['Mucha gente está en contra de los nuevos impuestos.', 'Veel mensen zijn tegen de nieuwe belastingen.'],
          ['Eso depende de cada persona.', 'Dat hangt van ieder persoon af.'], ['No creo que tus argumentos convenzan a nadie.', 'Ik denk niet dat je argumenten iemand overtuigen.', { c: 'SUBJ', x: ['argumentos'] }],
          ['Tal vez tengas razón y yo me equivoque.', 'Wellicht heb jij gelijk en vergis ik me.', { c: 'SUBJ' }], ['No me has convencido con ese argumento.', 'Je hebt me niet overtuigd met dat argument.'],
          ['Creo que te equivocas.', 'Ik denk dat je je vergist.', { c: 'SUBJ' }]],
        c: [['Quizás yo me ___.', 'equivoque', 'Misschien vergis ik me.', ['equivoque', 'equivoco', 'equivoce'], { c: 'SUBJ', wrong: { equivoco: 'SUBJ', equivoce: 'CONJ-STEM' }, why: 'Na quizás meestal de subjuntivo, en c wordt qu voor de e.' }],
          ['Estoy en contra ___ esa ley.', 'de', 'Ik ben tegen die wet.', ['de', 'a', 'con'], { c: 'PREP', wrong: { a: 'PREP', con: 'PREP' }, why: 'Het is en contra de en a favor de.' }],
          ['No creo que eso ___ a mi padre.', 'convenza', 'Ik denk niet dat dat mijn vader overtuigt.', ['convenza', 'convence', 'convenca'], { c: 'SUBJ', wrong: { convence: 'SUBJ', convenca: 'CONJ-STEM' }, why: 'Subjuntivo van de ik-vorm convenzo: convenza.' }],
          ['Depende ___ precio.', 'del', 'Het hangt af van de prijs.', ['del', 'en el', 'al'], { c: 'PREP', wrong: { 'en el': 'PREP', al: 'PREP' }, why: 'Afhangen van is depender de, en de + el wordt del.' }]],
      },
    ],
    dialog: {
      title: 'Discussie aan de bar',
      lines: [['Carlos', 'Ana, ¿has leído lo de la nueva ley de alquileres?', 'Ana, heb je dat van de nieuwe huurwet gelezen?'], ['Ana', 'Sí. Creo que es una buena idea. Los pisos están muy caros.', 'Ja. Ik denk dat het een goed idee is. De appartementen zijn erg duur.'],
        ['Carlos', 'Pues yo no creo que sea la solución. Dudo que cambie algo.', 'Nou, ik denk niet dat het de oplossing is. Ik betwijfel of er iets verandert.'], ['Ana', 'Quizás tengas razón, pero es mejor que no hacer nada.', 'Misschien heb je gelijk, maar het is beter dan niets doen.'],
        ['Carlos', 'Depende. Es posible que al final haya menos pisos.', 'Dat hangt ervan af. Het is mogelijk dat er uiteindelijk minder appartementen zijn.'], ['Ana', 'No me parece justo que un joven pague casi todo su sueldo por una habitación.', 'Ik vind het niet eerlijk dat een jongere bijna zijn hele salaris betaalt voor een kamer.'],
        ['Carlos', 'En eso estamos de acuerdo. Está claro que hay un problema.', 'Daarover zijn wij het eens. Het is duidelijk dat er een probleem is.'], ['Ana', '¡Por fin! Entonces no pienso que estemos tan lejos.', 'Eindelijk! Dan denk ik niet dat wij zo ver uit elkaar liggen.']],
      q: [['Wat vindt Ana van de nieuwe wet?', ['Een goed idee', 'Oneerlijk', 'Onbelangrijk'], 0], ['Waarover zijn ze het eens?', ['Dat de wet werkt', 'Dat er een probleem is', 'Dat de prijzen dalen'], 1]],
    },
  },
  {
    id: 52, title: 'Zodat en zodra', goal: 'Zeggen waarvoor je iets doet en wat je doet zodra iets gebeurt',
    intro: `<p>Na sommige voegwoorden komt de subjuntivo omdat de actie <b>nog niet gebeurd</b> is.</p>
<p><b>Doel.</b> <b>Para que</b> (zodat) krijgt altijd de subjuntivo: <i>Te mando el enlace para que lo veas</i>. Bij dezelfde persoon gewoon para + infinitief: <i>Lo descargo para verlo</i>.</p>
<p><b>Tijd.</b> Na <b>cuando</b>, <b>en cuanto</b> (zodra) en <b>hasta que</b> (totdat) hangt het af van wanneer:</p>
<table><tr><td>Cuando <b>llegue</b> a casa, te llamo.</td><td>toekomst: subjuntivo</td></tr><tr><td>Cuando <b>llego</b> a casa, ceno.</td><td>gewoonte: indicatief</td></tr><tr><td>Cuando <b>llegué</b>, cené.</td><td>verleden: indicatief</td></tr></table>
<ul><li>Het Nederlands zegt "als ik thuiskom" met het presens. In het Spaans kan daar geen presens en geen futuro: niet <i>cuando llegaré</i>.</li>
<li><b>Antes de que</b> (voordat) krijgt altijd de subjuntivo.</li></ul>`,
    lessons: [
      {
        w: [['para que', 'zodat', { alt: ['opdat', 'om te zorgen dat'], n: 'Altijd met de subjuntivo.' }], ['la aplicación', 'de app', { alt: ['de applicatie', 'applicatie', 'de toepassing'] }],
          ['descargar', 'downloaden', { alt: ['binnenhalen', 'uitladen', 'lossen'] }], ['la contraseña', 'het wachtwoord'], ['el enlace', 'de link', { alt: ['de koppeling', 'de verbinding', 'de aansluiting'] }],
          ['conectarse', 'verbinding maken', { alt: ['inloggen', 'online gaan', 'verbinden', 'zich aanmelden'] }]],
        s: [['Te mando el enlace para que veas el vídeo.', 'Ik stuur je de link zodat je de video kunt zien.', { c: 'SUBJ' }], ['Descarga la aplicación para que podamos hablar.', 'Download de app zodat wij kunnen praten.', { c: 'SUBJ' }],
          ['Te doy la contraseña para que te conectes.', 'Ik geef je het wachtwoord zodat je verbinding kunt maken.', { c: 'SUBJ' }], ['Escríbelo en un papel para que no se te olvide.', 'Schrijf het op een papiertje zodat je het niet vergeet.', { c: 'SUBJ' }],
          ['He cambiado la contraseña para que nadie entre en mi cuenta.', 'Ik heb het wachtwoord veranderd zodat niemand in mijn account komt.', { c: 'SUBJ' }], ['Uso esta aplicación para aprender español.', 'Ik gebruik deze app om Spaans te leren.'],
          ['No puedo conectarme desde aquí.', 'Ik kan hiervandaan geen verbinding maken.']],
        c: [['Te lo explico para que lo ___.', 'entiendas', 'Ik leg het je uit zodat je het begrijpt.', ['entiendas', 'entiendes', 'entender'], { c: 'SUBJ', wrong: { entiendes: 'SUBJ', entender: 'SUBJ' }, why: 'Para que krijgt altijd de subjuntivo.' }],
          ['Descargo la aplicación para ___ el tiempo.', 'ver', 'Ik download de app om het weer te bekijken.', ['ver', 'que vea', 'veo'], { c: 'SUBJ', wrong: { 'que vea': 'SUBJ', veo: 'SUBJ' }, why: 'Dezelfde persoon: para + infinitief.' }],
          ['Pon la contraseña para que ___ entrar.', 'podamos', 'Voer het wachtwoord in zodat wij erin kunnen.', ['podamos', 'podemos', 'puedamos'], { c: 'SUBJ', wrong: { podemos: 'SUBJ', puedamos: 'CONJ-STEM' }, why: 'Subjuntivo, en bij nosotros de gewone stam: podamos.' }],
          ['Te mando ___ enlace.', 'el', 'Ik stuur je de link.', ['el', 'la'], { c: 'GEN-ART' }]],
      },
      {
        w: [['en cuanto', 'zodra'], ['hasta que', 'totdat', { alt: ['tot'] }], ['antes de que', 'voordat', { alt: ['voor', 'eer'], n: 'Altijd met de subjuntivo.' }],
          ['enviar', 'versturen', { alt: ['sturen', 'verzenden', 'opsturen', 'zenden'], n: 'Envío, envías, envía.' }], ['el archivo', 'het bestand', { alt: ['het archief', 'archief'] }],
          ['el correo', 'de e-mail', { alt: ['de mail', 'mail', 'de post', 'post', 'email'], n: 'Voluit: el correo electrónico.' }]],
        s: [['Cuando llegue a casa, te envío el archivo.', 'Als ik thuiskom, stuur ik je het bestand.', { c: 'SUBJ' }], ['En cuanto pueda conectarme, leeré tu correo.', 'Zodra ik verbinding kan maken, lees ik je mail.', { c: 'SUBJ' }],
          ['No apagues el ordenador hasta que yo termine.', 'Zet de computer niet uit totdat ik klaar ben.', { c: 'SUBJ' }], ['Guarda el archivo antes de que se apague el ordenador.', 'Sla het bestand op voordat de computer uitgaat.', { c: 'SUBJ' }],
          ['Cuando leas el correo, contéstame, por favor.', 'Als je de mail leest, antwoord me dan alsjeblieft.', { c: 'SUBJ' }], ['Cuando llego a la oficina, leo el correo.', 'Als ik op kantoor kom, lees ik mijn mail.', { c: 'SUBJ' }],
          ['Te avisaré en cuanto sepa algo.', 'Ik laat het je weten zodra ik iets weet.', { c: 'SUBJ' }]],
        c: [['Cuando ___ tiempo, te enviaré las fotos.', 'tenga', "Als ik tijd heb, stuur ik je de foto's.", ['tenga', 'tengo', 'tendré'], { c: 'SUBJ', wrong: { tengo: 'SUBJ', 'tendré': 'SUBJ' }, why: 'Cuando over de toekomst krijgt de subjuntivo, geen presens en geen futuro.' }],
          ['Cuando ___ a casa, siempre leo el correo.', 'llego', 'Als ik thuiskom, lees ik altijd mijn mail.', ['llego', 'llegue', 'llegaré'], { c: 'SUBJ', wrong: { llegue: 'SUBJ', 'llegaré': 'SUBJ' }, why: 'Een gewoonte (siempre) is een feit: indicatief.' }],
          ['Envíalo antes de que ___ tarde.', 'sea', 'Verstuur het voordat het te laat is.', ['sea', 'es', 'será'], { c: 'SUBJ', wrong: { es: 'SUBJ', 'será': 'SUBJ' }, why: 'Antes de que krijgt altijd de subjuntivo.' }],
          ['Te llamo en cuanto ___ del trabajo.', 'salga', 'Ik bel je zodra ik uit mijn werk kom.', ['salga', 'salgo', 'saldré'], { c: 'SUBJ', wrong: { salgo: 'SUBJ', 'saldré': 'SUBJ' }, why: 'En cuanto over de toekomst: subjuntivo, net als cuando.' }]],
      },
      {
        w: [['las redes sociales', 'de sociale media', { alt: ['sociale media', 'social media', 'de sociale netwerken'] }], ['publicar', 'publiceren', { alt: ['posten', 'plaatsen', 'uitgeven'] }], ['el portátil', 'de laptop'],
          ['borrar', 'wissen', { alt: ['verwijderen', 'uitwissen', 'deleten', 'uitgummen'] }], ['arreglar', 'repareren', { alt: ['maken', 'herstellen', 'regelen', 'in orde maken'] }], ['el técnico', 'de monteur', { alt: ['de technicus', 'technicus'] }]],
        s: [['Cuando venga el técnico, arreglará el portátil.', 'Als de monteur komt, repareert hij de laptop.', { c: 'SUBJ' }], ['No publiques la foto hasta que yo la vea.', 'Plaats de foto niet totdat ik hem heb gezien.', { c: 'SUBJ' }],
          ['Borra el mensaje antes de que lo lea tu jefe.', 'Wis het bericht voordat je baas het leest.', { c: 'SUBJ' }], ['En cuanto arreglen el ordenador, te envío el proyecto.', 'Zodra ze de computer repareren, stuur ik je het project.', { c: 'SUBJ' }],
          ['Paso mucho tiempo en las redes sociales.', 'Ik breng veel tijd door op sociale media.'], ['Lo publicaré cuando tenga más fotos.', "Ik plaats het als ik meer foto's heb.", { c: 'SUBJ' }],
          ['Mi portátil no funciona desde ayer.', 'Mijn laptop doet het sinds gisteren niet.']],
        c: [['No lo borres hasta que yo lo ___.', 'lea', 'Wis het niet totdat ik het lees.', ['lea', 'leo', 'leeré'], { c: 'SUBJ', wrong: { leo: 'SUBJ', 'leeré': 'SUBJ' } }],
          ['Cuando el técnico ___ el portátil, podré trabajar.', 'arregle', 'Als de monteur de laptop repareert, kan ik werken.', ['arregle', 'arregla', 'arreglará'], { c: 'SUBJ', wrong: { arregla: 'SUBJ', 'arreglará': 'SUBJ' }, why: 'Het is nog niet gebeurd: cuando + subjuntivo.' }],
          ['Ayer, cuando ___ la foto, me llamó mi madre.', 'publiqué', 'Gisteren, toen ik de foto plaatste, belde mijn moeder.', ['publiqué', 'publique', 'publicaré'], { c: 'SUBJ', wrong: { publique: 'SUBJ', 'publicaré': 'FUT-COND' }, why: 'Cuando over het verleden krijgt gewoon de indicatief: publiqué, met accent.' }],
          ['Guarda el archivo antes de que ___ el portátil.', 'se apague', 'Sla het bestand op voordat de laptop uitgaat.', ['se apague', 'se apaga', 'se apagará'], { c: 'SUBJ', wrong: { 'se apaga': 'SUBJ', 'se apagará': 'SUBJ' } }]],
      },
    ],
    dialog: {
      title: 'De laptop doet het niet',
      lines: [['Tom', 'María, mi portátil no se enciende. ¿Me ayudas?', 'María, mijn laptop gaat niet aan. Help je me?'], ['María', 'Claro. Déjalo cargando hasta que se encienda la luz verde.', 'Natuurlijk. Laat hem opladen totdat het groene lampje aangaat.'],
        ['Tom', 'Vale. Y cuando funcione, ¿qué hago?', 'Oké. En als hij het doet, wat doe ik dan?'], ['María', 'En cuanto se encienda, guarda tus archivos antes de que se apague otra vez.', 'Zodra hij aangaat, sla je je bestanden op voordat hij weer uitgaat.'],
        ['Tom', 'No sé cómo se hace. ¿Me lo explicas?', 'Ik weet niet hoe dat moet. Leg je het me uit?'], ['María', 'Te envío un enlace para que lo veas en un vídeo.', 'Ik stuur je een link zodat je het in een video kunt zien.'],
        ['Tom', 'Gracias. ¿Y si no funciona?', 'Dank je. En als het niet werkt?'], ['María', 'Entonces llama a un técnico. Y no borres nada hasta que venga.', 'Bel dan een monteur. En wis niets totdat hij komt.']],
      q: [['Wat moet Tom doen zodra de laptop aangaat?', ['Zijn bestanden opslaan', 'De monteur bellen', 'Alles wissen'], 0], ['Waarom stuurt María een link?', ['Zodat Tom het in een video kan zien', 'Omdat ze geen tijd heeft', 'Om een nieuwe laptop te kopen'], 0]],
    },
  },
  {
    id: 53, title: 'Hij zegt dat', goal: 'Doorgeven wat iemand zegt, vraagt of van je wil',
    intro: `<p>Doorgeven wat iemand zegt doe je met <b>dice que</b>. De tijd blijft gelijk, maar de persoon schuift mee, net als mi, tu en aquí:</p>
<table><tr><td>«Estoy cansado.»</td><td>Dice que <b>está</b> cansado.</td></tr><tr><td>«¿Vienes?»</td><td>Pregunta <b>si</b> vengo.</td></tr><tr><td>«¿Dónde vives?»</td><td>Pregunta <b>dónde</b> vivo.</td></tr><tr><td>«Llámame.»</td><td>Dice que lo <b>llames</b>.</td></tr></table>
<ul><li>Een ja-neevraag krijgt <b>si</b> (of). Een vraagwoord blijft staan, met accent.</li>
<li>Een opdracht of verzoek wordt <b>que + subjuntivo</b>. Vergelijk: <i>Dice que vienes</i> (hij zegt dat je komt) en <i>Dice que vengas</i> (hij zegt dat je moet komen).</li>
<li>Het Nederlands zet het werkwoord achteraan: "dat hij moe is". Het Spaans houdt de gewone volgorde.</li>
<li>Que mag nooit weg.</li></ul>`,
    lessons: [
      {
        w: [['comentar', 'opmerken', { alt: ['zeggen', 'vertellen', 'bespreken', 'becommentariëren', 'reageren op'] }], ['asegurar', 'verzekeren', { alt: ['beweren', 'garanderen', 'bezweren'] }],
          ['la voz', 'de stem', { n: 'Meervoud: voces. Un mensaje de voz = een spraakbericht.' }], ['el recado', 'de boodschap', { alt: ['het bericht', 'het berichtje'], n: 'Dejar un recado = een boodschap achterlaten.' }],
          ['colgar', 'ophangen', { alt: ['neerleggen', 'uploaden'], n: 'Cuelgo, cuelgas, cuelga.' }], ['de parte de', 'namens', { alt: ['uit naam van', 'van'], n: '¿De parte de quién? = met wie spreek ik?' }]],
        s: [['Luis dice que está en una reunión.', 'Luis zegt dat hij in een vergadering zit.', { c: 'INDIR' }], ['Ana pregunta si puedes llamarla esta tarde.', 'Ana vraagt of je haar vanmiddag kunt bellen.', { c: 'INDIR' }],
          ['Tu madre ha dejado un recado: dice que la llames.', 'Je moeder heeft een boodschap achtergelaten: ze zegt dat je haar moet bellen.', { c: 'INDIR' }], ['Carlos comenta que el concierto fue genial.', 'Carlos zegt dat het concert geweldig was.', { c: 'INDIR' }],
          ['Me asegura que ha enviado el paquete.', 'Hij verzekert me dat hij het pakket heeft verstuurd.', { c: 'INDIR' }], ['Te llamo de parte de María.', 'Ik bel je namens María.'],
          ['Dice que no cuelgues, que ahora viene.', 'Hij zegt dat je niet moet ophangen, dat hij er zo aankomt.', { c: 'INDIR' }]],
        c: [['Ana dice que ___ cansada.', 'está', 'Ana zegt dat ze moe is.', ['está', 'esté', 'estoy'], { c: 'INDIR', wrong: { 'esté': 'SUBJ', estoy: 'AGR-VERB' }, why: 'Ana zegt: estoy cansada. Doorgegeven wordt dat: dice que está cansada.' }],
          ['Luis pregunta ___ vienes a la fiesta.', 'si', 'Luis vraagt of je naar het feest komt.', ['si', 'o', 'de'], { c: 'INDIR', wrong: { o: 'INDIR', de: 'INDIR' }, why: 'Of in een doorgegeven vraag is si. O is of bij een keuze.' }],
          ['Tu jefe dice que lo ___ ahora.', 'llames', 'Je baas zegt dat je hem nu moet bellen.', ['llames', 'llamas', 'llamar'], { c: 'INDIR', wrong: { llamas: 'INDIR', llamar: 'INDIR' }, why: 'Een doorgegeven opdracht krijgt de subjuntivo: dice que lo llames.' }],
          ['Pregunta ___ vives.', 'dónde', 'Hij vraagt waar je woont.', ['dónde', 'que', 'adónde'], { c: 'INDIR', wrong: { que: 'INDIR', 'adónde': 'INDIR' }, why: 'Het vraagwoord blijft staan, met accent: pregunta dónde vives.' }]],
      },
      {
        w: [['el programa', 'het programma', { n: 'Mannelijk: el programa.' }], ['el canal', 'de zender', { alt: ['het kanaal', 'kanaal'] }], ['el telediario', 'het journaal', { alt: ['het nieuws', 'het tv-journaal'], n: 'Het journaal op de Spaanse televisie.' }],
          ['la prensa', 'de pers', { alt: ['de kranten'] }], ['el artículo', 'het artikel'], ['la revista', 'het tijdschrift', { alt: ['het blad', 'blad', 'het magazine'] }]],
        s: [['El telediario dice que mañana habrá huelga.', 'Het journaal zegt dat er morgen een staking is.', { c: 'INDIR' }], ['La prensa asegura que el gobierno cambiará la ley.', 'De pers beweert dat de regering de wet gaat veranderen.', { c: 'INDIR' }],
          ['El artículo explica por qué hay más paro este año.', 'Het artikel legt uit waarom er dit jaar meer werkloosheid is.', { c: 'INDIR' }], ['Mi abuela pregunta a qué hora empieza su programa.', 'Mijn oma vraagt hoe laat haar programma begint.', { c: 'INDIR' }],
          ['En este canal dicen que va a llover todo el fin de semana.', 'Op deze zender zeggen ze dat het het hele weekend gaat regenen.', { c: 'INDIR' }], ['La revista cuenta cómo vive ese actor.', 'Het tijdschrift vertelt hoe die acteur leeft.', { c: 'INDIR' }],
          ['Mi padre siempre pregunta qué canal estamos viendo.', 'Mijn vader vraagt altijd naar welke zender wij kijken.', { c: 'INDIR' }]],
        c: [['El telediario dice que mañana ___.', 'lloverá', 'Het journaal zegt dat het morgen gaat regenen.', ['lloverá', 'llueva', 'llover'], { c: 'INDIR', wrong: { llueva: 'SUBJ', llover: 'INDIR' }, why: 'Dice que + mededeling krijgt de indicatief, hier de futuro.' }],
          ['Mi madre pregunta ___ programa quieres ver.', 'qué', 'Mijn moeder vraagt welk programma je wilt zien.', ['qué', 'que', 'si'], { c: 'INDIR', wrong: { que: 'ACCENT', si: 'INDIR' }, why: 'Het vraagwoord houdt zijn accent: qué.' }],
          ['La periodista pregunta cuándo ___ la película.', 'empieza', 'De journaliste vraagt wanneer de film begint.', ['empieza', 'empiece', 'empezar'], { c: 'INDIR', wrong: { empiece: 'SUBJ', empezar: 'INDIR' }, why: 'Een doorgegeven vraag houdt de indicatief.' }],
          ['Es ___ programa muy bueno.', 'un', 'Het is een heel goed programma.', ['un', 'una'], { c: 'GEN-ART', why: 'El programa is mannelijk, net als el problema en el tema.' }]],
      },
      {
        w: [['el rumor', 'het gerucht'], ['la mentira', 'de leugen'], ['mentir', 'liegen', { alt: ['jokken'], n: 'Miento, mientes, miente.' }], ['el secreto', 'het geheim'],
          ['enterarse', 'te weten komen', { alt: ['horen', 'erachter komen', 'vernemen', 'te horen krijgen'], n: 'Enterarse de algo.' }], ['famoso', 'beroemd', { alt: ['bekend', 'beroemde', 'bekende'] }]],
        s: [['Dicen que ese actor famoso se ha casado en secreto.', 'Ze zeggen dat die beroemde acteur in het geheim is getrouwd.', { c: 'INDIR' }], ['Ana dice que no te preocupes, que es solo un rumor.', 'Ana zegt dat je je geen zorgen moet maken, dat het maar een gerucht is.', { c: 'INDIR' }],
          ['Me he enterado de que Luis cambia de trabajo.', 'Ik heb gehoord dat Luis van baan verandert.'], ['Mi hermano me pide que no le cuente el secreto a nadie.', 'Mijn broer vraagt me het geheim aan niemand te vertellen.', { c: 'INDIR' }],
          ['Dice que no miente, pero yo no lo creo.', 'Hij zegt dat hij niet liegt, maar ik geloof het niet.', { c: 'INDIR' }], ['María pregunta si es verdad o es mentira.', 'María vraagt of het waar is of een leugen.', { c: 'INDIR' }],
          ['¿Te has enterado de la noticia?', 'Heb je het nieuws gehoord?']],
        c: [['Me pide que no ___ nada.', 'diga', 'Hij vraagt me niets te zeggen.', ['diga', 'digo', 'decir'], { c: 'INDIR', wrong: { digo: 'INDIR', decir: 'INDIR' }, why: 'Na pedir que komt de subjuntivo. Het Nederlands neemt hier de infinitief.' }],
          ['Dicen que el actor ___ una casa en Madrid.', 'ha comprado', 'Ze zeggen dat de acteur een huis in Madrid heeft gekocht.', ['ha comprado', 'haya comprado', 'comprar'], { c: 'INDIR', wrong: { 'haya comprado': 'SUBJ', comprar: 'INDIR' }, why: 'Een mededeling doorgeven: indicatief.' }],
          ['Me he enterado ___ que te casas.', 'de', 'Ik heb gehoord dat je gaat trouwen.', ['de', 'en', 'por'], { c: 'PREP', wrong: { en: 'PREP', por: 'PREP' }, why: 'Het is enterarse de.' }],
          ['Mi madre dice que ___ la verdad.', 'digas', 'Mijn moeder zegt dat je de waarheid moet zeggen.', ['digas', 'dices', 'dirás'], { c: 'INDIR', wrong: { dices: 'INDIR', 'dirás': 'INDIR' }, why: 'Dice que digas = ze zegt dat je het moet zeggen. Dice que dices = ze zegt dat je het zegt.' }]],
      },
    ],
    dialog: {
      title: 'Er is voor je gebeld',
      lines: [['Ana', 'Luis, ha llamado tu hermana mientras estabas en la ducha.', 'Luis, je zus heeft gebeld terwijl je onder de douche stond.'], ['Luis', '¿Ah, sí? ¿Y qué dice?', 'O ja? En wat zegt ze?'],
        ['Ana', 'Dice que mañana viene a Madrid y pregunta si puedes ir a buscarla a la estación.', 'Ze zegt dat ze morgen naar Madrid komt en vraagt of je haar van het station kunt halen.'], ['Luis', '¿Ha dicho a qué hora llega?', 'Heeft ze gezegd hoe laat ze aankomt?'],
        ['Ana', 'A las seis. También pregunta si necesitas algo de Barcelona.', 'Om zes uur. Ze vraagt ook of je iets uit Barcelona nodig hebt.'], ['Luis', 'No, nada. ¿Algo más?', 'Nee, niets. Nog iets?'],
        ['Ana', 'Sí: dice que la llames esta noche y que no se lo cuentes a vuestra madre. Es una sorpresa.', 'Ja: ze zegt dat je haar vanavond moet bellen en dat je het niet aan jullie moeder moet vertellen. Het is een verrassing.'], ['Luis', 'Vale. ¡Me encantan los secretos!', 'Oké. Ik ben dol op geheimen!']],
      q: [['Wat vraagt de zus van Luis?', ['Of hij haar van het station kan halen', 'Of hij naar Barcelona komt', 'Of hij hun moeder wil bellen'], 0], ['Wat betekent "dice que la llames"?', ['Ze zegt dat je haar belt', 'Ze zegt dat je haar moet bellen', 'Ze zegt dat ze je belt'], 1]],
    },
  },
  {
    id: 54, title: 'Het huis waarin ik woon', goal: 'Precies zeggen welke persoon, plek of woning je bedoelt',
    intro: `<p>Hoort er een voorzetsel bij de bijzin, dan staat dat in het Spaans <b>vóór</b> het betrekkelijk voornaamwoord, met het lidwoord erbij:</p>
<table><tr><td>el piso <b>en el que</b> vivo</td><td>het appartement waarin ik woon</td></tr><tr><td>la chica <b>con la que</b> vivo</td><td>het meisje met wie ik woon</td></tr><tr><td>los vecinos <b>de los que</b> te hablé</td><td>de buren over wie ik je vertelde</td></tr></table>
<ul><li>Het Nederlands kan het voorzetsel achteraan zetten ("waar ik in woon"). Dat kan in het Spaans nooit.</li>
<li>Bij een plaats kan ook <b>donde</b>: <i>el barrio donde vivo</i>.</li>
<li>Bij een persoon kan na een voorzetsel ook <b>quien</b>: <i>la chica con quien vivo</i>. Zonder voorzetsel blijft het que.</li>
<li><b>Lo que</b> = wat, dat wat: <i>Lo que más me gusta es la terraza</i>.</li>
<li>Zoek je iets waarvan je niet weet of het bestaat, dan subjuntivo: <i>Busco un piso que tenga terraza</i>.</li></ul>`,
    lessons: [
      {
        w: [['donde', 'waar (betrekkelijk)', { alt: ['waar', 'waarin'], n: 'Zonder accent. Met accent is het een vraag: ¿dónde?' }], ['quien', 'wie (betrekkelijk)', { alt: ['wie', 'die'], n: 'Zonder accent, na een voorzetsel: con quien.' }],
          ['lo que', 'wat (dat wat)', { alt: ['wat', 'dat wat', 'datgene wat', 'hetgeen'] }], ['el dueño', 'de eigenaar', { alt: ['de huisbaas', 'huisbaas', 'de baas'], n: 'Vrouw: la dueña.' }], ['el inquilino', 'de huurder'],
          ['alquilar', 'huren', { alt: ['verhuren'], n: 'Huren en verhuren: allebei alquilar.' }]],
        s: [['El piso en el que vivo es de un amigo.', 'Het appartement waarin ik woon is van een vriend.', { c: 'REL-PREP' }], ['Este es el barrio donde nací.', 'Dit is de wijk waar ik geboren ben.', { c: 'REL-PREP' }],
          ['La chica con la que comparto piso es de Barcelona.', 'Het meisje met wie ik een appartement deel komt uit Barcelona.', { c: 'REL-PREP' }], ['El dueño, con quien hablé ayer, quiere alquilar el piso.', 'De eigenaar, met wie ik gisteren sprak, wil het appartement verhuren.', { c: 'REL-PREP' }],
          ['Lo que más me gusta es el salón.', 'Wat ik het mooist vind is de woonkamer.', { c: 'REL-PREP' }], ['Los inquilinos que vivían aquí antes dejaron el piso muy limpio.', 'De huurders die hier eerder woonden lieten het appartement heel schoon achter.', { x: ['inquilinos'] }],
          ['No entiendo lo que dice el contrato.', 'Ik begrijp niet wat er in het contract staat.', { c: 'REL-PREP' }]],
        c: [['El piso ___ vivo es pequeño.', 'en el que', 'Het appartement waarin ik woon is klein.', ['en el que', 'que', 'en que el'], { c: 'REL-PREP', wrong: { que: 'REL-PREP', 'en que el': 'WORD-ORDER' }, why: 'Wonen in: het voorzetsel en komt voor el que.' }],
          ['La chica con ___ vivo es estudiante.', 'la que', 'Het meisje met wie ik woon is student.', ['la que', 'el que', 'que la'], { c: 'REL-PREP', wrong: { 'el que': 'GEN-ART', 'que la': 'WORD-ORDER' }, why: 'Het lidwoord richt zich naar la chica: con la que.' }],
          ['Es el pueblo ___ nació mi padre.', 'donde', 'Het is het dorp waar mijn vader geboren is.', ['donde', 'dónde', 'que'], { c: 'REL-PREP', wrong: { 'dónde': 'ACCENT', que: 'REL-PREP' }, why: 'Donde zonder accent verbindt. Alleen que kan niet: geboren worden doe je ergens.' }],
          ['___ necesito es un piso más grande.', 'Lo que', 'Wat ik nodig heb is een groter appartement.', ['Lo que', 'Que', 'Qué'], { c: 'REL-PREP', wrong: { que: 'REL-PREP', 'qué': 'REL-PREP' }, why: 'Wat in de betekenis van dat wat is lo que.' }]],
      },
      {
        w: [['la fianza', 'de borg', { alt: ['de borgsom', 'borgsom', 'de waarborg'] }], ['amueblado', 'gemeubileerd', { alt: ['gemeubeld'] }], ['la calefacción', 'de verwarming'],
          ['la terraza', 'het terras', { alt: ['het balkon', 'balkon', 'het dakterras'] }], ['los gastos', 'de kosten', { alt: ['de onkosten', 'de uitgaven', 'de servicekosten'] }], ['incluido', 'inbegrepen', { alt: ['inclusief', 'meegerekend'] }]],
        s: [['Busco un piso que tenga terraza.', 'Ik zoek een appartement dat een terras heeft.', { c: 'SUBJ' }], ['Vivo en un piso que tiene dos terrazas.', 'Ik woon in een appartement dat twee terrassen heeft.', { c: 'SUBJ', x: ['terrazas'] }],
          ['La fianza de la que te hablé son dos meses de alquiler.', 'De borg waarover ik je vertelde is twee maanden huur.', { c: 'REL-PREP' }], ['Es un piso amueblado con los gastos incluidos.', 'Het is een gemeubileerd appartement met de kosten inbegrepen.', { x: ['incluidos'] }],
          ['La habitación en la que duermo no tiene calefacción.', 'De kamer waarin ik slaap heeft geen verwarming.', { c: 'REL-PREP' }], ['Necesito un piso que esté cerca del metro.', 'Ik heb een appartement nodig dat dicht bij de metro ligt.', { c: 'SUBJ' }],
          ['¿Los gastos están incluidos en el precio?', 'Zijn de kosten bij de prijs inbegrepen?']],
        c: [['Busco un piso que ___ calefacción.', 'tenga', 'Ik zoek een appartement dat verwarming heeft.', ['tenga', 'tiene', 'tener'], { c: 'SUBJ', wrong: { tiene: 'SUBJ', tener: 'SUBJ' }, why: 'Je weet nog niet of dat appartement bestaat: subjuntivo.' }],
          ['Tengo un piso que ___ mucha luz.', 'tiene', 'Ik heb een appartement dat veel licht heeft.', ['tiene', 'tenga', 'tienen'], { c: 'SUBJ', wrong: { tenga: 'SUBJ', tienen: 'AGR-VERB' }, why: 'Dit appartement bestaat en je kent het: indicatief.' }],
          ['La casa en ___ crecí tenía terraza.', 'la que', 'Het huis waarin ik opgroeide had een terras.', ['la que', 'el que', 'quien'], { c: 'REL-PREP', wrong: { 'el que': 'GEN-ART', quien: 'REL-PREP' }, why: 'Quien is alleen voor personen. Bij la casa: en la que.' }],
          ['Los gastos están ___.', 'incluidos', 'De kosten zijn inbegrepen.', ['incluidos', 'incluido', 'incluidas'], { c: 'AGR-ADJ', wrong: { incluido: 'AGR-ADJ', incluidas: 'AGR-ADJ' } }]],
      },
      {
        w: [['el edificio', 'het gebouw'], ['las afueras', 'de buitenwijken', { alt: ['de rand van de stad', 'de buitenwijk', 'buiten de stad'], n: 'Altijd meervoud: en las afueras.' }], ['la escalera', 'de trap', { alt: ['de ladder', 'het trappenhuis'] }],
          ['la mudanza', 'de verhuizing'], ['firmar', 'ondertekenen', { alt: ['tekenen', 'signeren'] }], ['la vivienda', 'de woning', { alt: ['het huis', 'de huisvesting'] }]],
        s: [['El edificio en el que trabajo no tiene ascensor.', 'Het gebouw waarin ik werk heeft geen lift.', { c: 'REL-PREP' }], ['Vivimos en las afueras, donde los alquileres son más baratos.', 'Wij wonen in de buitenwijken, waar de huren lager zijn.', { c: 'REL-PREP', x: ['alquileres', 'baratos'] }],
          ['El amigo con quien hice la mudanza vive ahora en Barcelona.', 'De vriend met wie ik de verhuizing deed woont nu in Barcelona.', { c: 'REL-PREP' }], ['Antes de firmar, lee bien lo que dice el contrato.', 'Lees voor je tekent goed wat er in het contract staat.', { c: 'REL-PREP' }],
          ['El piso está en un edificio sin ascensor, así que uso la escalera.', 'Het appartement zit in een gebouw zonder lift, dus ik neem de trap.'], ['La vivienda que alquilamos está en el centro.', 'De woning die wij huren ligt in het centrum.'],
          ['El día en que firmamos el contrato hicimos una fiesta.', 'Op de dag dat wij het contract tekenden gaven wij een feest.', { c: 'REL-PREP' }]],
        c: [['El dueño con ___ firmé el contrato es muy amable.', 'quien', 'De eigenaar met wie ik het contract tekende is heel aardig.', ['quien', 'que', 'cual'], { c: 'REL-PREP', wrong: { que: 'REL-PREP', cual: 'REL-PREP' }, why: 'Na een voorzetsel bij een persoon: con quien of con el que. Alleen que kan niet.' }],
          ['Vivo en las afueras, ___ hay más parques.', 'donde', 'Ik woon in de buitenwijken, waar meer parken zijn.', ['donde', 'que', 'cuando'], { c: 'REL-PREP', wrong: { que: 'REL-PREP', cuando: 'REL-PREP' } }],
          ['El edificio ___ vivo tiene seis plantas.', 'en el que', 'Het gebouw waarin ik woon heeft zes verdiepingen.', ['en el que', 'el que en', 'en la que'], { c: 'REL-PREP', wrong: { 'el que en': 'WORD-ORDER', 'en la que': 'GEN-ART' }, why: 'Eerst het voorzetsel, dan el que. El edificio is mannelijk.' }],
          ['Busco una vivienda que ___ en el centro.', 'esté', 'Ik zoek een woning die in het centrum ligt.', ['esté', 'está', 'sea'], { c: 'SUBJ', wrong: { 'está': 'SUBJ', sea: 'SER-ESTAR' }, why: 'Je zoekt hem nog: subjuntivo. Waar iets ligt, zeg je met estar.' }]],
      },
    ],
    dialog: {
      title: 'Een appartement bekijken',
      lines: [['Carlos', 'Este es el piso del que te hablé por teléfono.', 'Dit is het appartement waarover ik je aan de telefoon vertelde.'], ['Tom', 'Es muy bonito. ¿Y la habitación en la que dormiría yo?', 'Het is erg mooi. En de kamer waarin ik zou slapen?'],
        ['Carlos', 'Es esta, la que tiene terraza. Los gastos están incluidos en el alquiler.', 'Dat is deze, die met het terras. De kosten zijn bij de huur inbegrepen.'], ['Tom', 'Perfecto. Busco un piso que tenga calefacción, porque paso mucho frío.', 'Prima. Ik zoek een appartement dat verwarming heeft, want ik heb het snel koud.'],
        ['Carlos', 'Tiene calefacción, y el barrio donde está es muy tranquilo.', 'Het heeft verwarming, en de wijk waarin het ligt is heel rustig.'], ['Tom', '¿Y la chica con la que compartiría piso?', 'En het meisje met wie ik het appartement zou delen?'],
        ['Carlos', 'Se llama Ana. Es la inquilina de la que te hablé. Es muy simpática.', 'Ze heet Ana. Ze is de huurder over wie ik je vertelde. Ze is heel aardig.'], ['Tom', 'Lo que más me gusta es la luz. ¿Cuándo puedo firmar?', 'Wat ik het mooist vind is het licht. Wanneer kan ik tekenen?']],
      q: [['Wat zoekt Tom in een appartement?', ['Een lift', 'Verwarming', 'Een garage'], 1], ['Wie is Ana?', ['De eigenaar', 'De huurder met wie Tom het appartement zou delen', 'De buurvrouw'], 1]],
    },
  },
  {
    id: 55, title: 'Zo doet men dat', goal: 'Vertellen hoe iets gaat of hoort, zonder te zeggen wie het doet',
    intro: `<p>Met <b>se</b> + de hij-vorm zeg je wat "men" doet, zonder te zeggen wie:</p>
<table><tr><td>En España <b>se cena</b> tarde.</td><td>In Spanje eet men laat.</td></tr><tr><td>Aquí <b>se habla</b> español.</td><td>Hier wordt Spaans gesproken.</td></tr><tr><td><b>Se venden</b> entradas.</td><td>Er worden kaartjes verkocht.</td></tr></table>
<ul><li>Het Nederlands zegt "men", "je", "ze" of gebruikt "worden". Het Spaans neemt bijna altijd se. De lijdende vorm met ser is schrijftaal.</li>
<li>Hoort er een <b>meervoud</b> bij, dan gaat het werkwoord mee: <i>se come una uva</i>, <i>se comen doce uvas</i>.</li>
<li>Zonder zelfstandig naamwoord blijft het enkelvoud: <i>aquí se vive bien</i>.</li>
<li>Voor wat mag: <i>se puede</i> en <i>no se puede</i>. Voor wat verboden is: <i>está prohibido</i>.</li>
<li>Je kent het al van <i>¿cómo se dice?</i></li></ul>`,
    lessons: [
      {
        w: [['la tradición', 'de traditie'], ['la Navidad', 'Kerstmis', { alt: ['kerst', 'de kerst', 'het kerstfeest'] }], ['la Nochevieja', 'oudejaarsavond', { alt: ['oud en nieuw', 'oudjaar', 'oudejaarsnacht'] }],
          ['la uva', 'de druif'], ['el rey', 'de koning', { n: 'Los Reyes Magos = Driekoningen, op 6 januari. Dan krijgen kinderen in Spanje hun cadeaus.' }], ['brindar', 'proosten', { alt: ['toosten', 'klinken'] }]],
        s: [['En Nochevieja se comen doce uvas a las doce.', 'Op oudejaarsavond eet men om twaalf uur twaalf druiven.', { c: 'SE-IMP', x: ['uvas'] }], ['En Navidad se come mucho y se canta.', 'Met kerst wordt er veel gegeten en gezongen.', { c: 'SE-IMP' }],
          ['En España los regalos se dan el día de Reyes.', 'In Spanje worden de cadeaus met Driekoningen gegeven.', { c: 'SE-IMP', x: ['reyes'] }], ['Después de las uvas se brinda con toda la familia.', 'Na de druiven wordt er met de hele familie geproost.', { c: 'SE-IMP' }],
          ['Es una tradición que se celebra en todo el país.', 'Het is een traditie die in het hele land gevierd wordt.', { c: 'SE-IMP' }], ['¿Cómo se celebra la Navidad en los Países Bajos?', 'Hoe wordt Kerstmis in Nederland gevierd?', { c: 'SE-IMP' }],
          ['En mi casa se cena tarde en Nochevieja.', 'Bij mij thuis wordt er op oudejaarsavond laat gegeten.', { c: 'SE-IMP' }]],
        c: [['En Nochevieja se ___ doce uvas.', 'comen', 'Op oudejaarsavond eet men twaalf druiven.', ['comen', 'come', 'comemos'], { c: 'SE-IMP', wrong: { come: 'SE-IMP', comemos: 'SE-IMP' }, why: 'Doce uvas is meervoud, dus se comen.' }],
          ['En España se ___ muy tarde.', 'cena', 'In Spanje eet men heel laat.', ['cena', 'cenan', 'cenar'], { c: 'SE-IMP', wrong: { cenan: 'SE-IMP', cenar: 'SE-IMP' }, why: 'Geen zelfstandig naamwoord erbij: enkelvoud.' }],
          ['En Navidad ___ dan muchos regalos.', 'se', 'Met kerst worden veel cadeaus gegeven.', ['se', 'son', 'lo'], { c: 'SE-IMP', wrong: { son: 'SE-IMP', lo: 'SE-IMP' }, why: 'Worden gegeven is in het Spaans se dan, geen vorm met ser.' }],
          ['¿Cómo se ___ tu nombre?', 'escribe', 'Hoe schrijf je je naam?', ['escribe', 'escriben', 'escribes'], { c: 'SE-IMP', wrong: { escriben: 'SE-IMP', escribes: 'SE-IMP' }, why: 'Na se de hij-vorm, en tu nombre is enkelvoud: se escribe.' }]],
      },
      {
        w: [['la Semana Santa', 'de Goede Week', { alt: ['de week voor Pasen', 'de paasweek', 'Pasen', 'de stille week'], n: 'De week voor Pasen, met optochten in heel Spanje.' }], ['la procesión', 'de processie'],
          ['el desfile', 'de optocht', { alt: ['de parade', 'parade', 'de stoet'] }], ['los fuegos artificiales', 'het vuurwerk'], ['la iglesia', 'de kerk'],
          ['el puente', 'de brug', { alt: ['het lange weekend', 'lang weekend'], n: 'Ook: een vrije dag tussen een feestdag en het weekend.' }]],
        s: [['En Semana Santa se hacen procesiones en todas las ciudades.', 'In de Goede Week worden er in alle steden processies gehouden.', { c: 'SE-IMP', x: ['procesiones'] }], ['Las procesiones se ven mejor desde la plaza.', 'De processies zie je beter vanaf het plein.', { c: 'SE-IMP' }],
          ['Por la noche se tiran fuegos artificiales.', "'s Avonds wordt er vuurwerk afgestoken.", { c: 'SE-IMP' }], ['En esta iglesia se celebran muchas bodas.', 'In deze kerk worden veel bruiloften gevierd.', { c: 'SE-IMP', x: ['bodas'] }],
          ['Este año se hace puente y no se trabaja el viernes.', 'Dit jaar is er een lang weekend en wordt er vrijdag niet gewerkt.', { c: 'SE-IMP' }], ['El desfile se puede ver en directo en la televisión.', 'De optocht is live op televisie te zien.', { c: 'SE-IMP' }],
          ['Durante las fiestas se cierran muchas calles.', 'Tijdens de feesten worden veel straten afgesloten.', { c: 'SE-IMP', x: ['fiestas', 'calles'] }]],
        c: [['En Semana Santa se ___ muchas procesiones.', 'hacen', 'In de Goede Week worden veel processies gehouden.', ['hacen', 'hace', 'hacemos'], { c: 'SE-IMP', wrong: { hace: 'SE-IMP', hacemos: 'SE-IMP' }, why: 'Muchas procesiones is meervoud: se hacen.' }],
          ['El lunes es fiesta y no se ___.', 'trabaja', 'Maandag is een feestdag en er wordt niet gewerkt.', ['trabaja', 'trabajan', 'trabajo'], { c: 'SE-IMP', wrong: { trabajan: 'SE-IMP', trabajo: 'SE-IMP' } }],
          ['Desde aquí se ___ los fuegos artificiales.', 'ven', 'Vanaf hier zie je het vuurwerk.', ['ven', 've', 'ves'], { c: 'SE-IMP', wrong: { ve: 'SE-IMP', ves: 'SE-IMP' }, why: 'Los fuegos artificiales is meervoud: se ven.' }],
          ['Vamos a ___ iglesia de la plaza.', 'la', 'Wij gaan naar de kerk op het plein.', ['la', 'el'], { c: 'GEN-ART' }]],
      },
      {
        w: [['típico', 'typisch', { alt: ['kenmerkend', 'typische'] }], ['el ayuntamiento', 'het gemeentehuis', { alt: ['het stadhuis', 'stadhuis', 'de gemeente', 'gemeente'] }],
          ['antiguo', 'oud (van dingen)', { alt: ['oud', 'oude', 'antiek', 'voormalig'], n: 'Voor dingen en gebouwen. Bij mensen: mayor.' }], ['el siglo', 'de eeuw'], ['permitir', 'toestaan', { alt: ['toelaten', 'mogelijk maken', 'veroorloven'] }],
          ['prohibido', 'verboden']],
        s: [['Es una fiesta muy antigua, del siglo quince.', 'Het is een heel oud feest, uit de vijftiende eeuw.', { x: ['antigua'] }], ['En la plaza del ayuntamiento se baila toda la noche.', 'Op het plein van het gemeentehuis wordt de hele nacht gedanst.', { c: 'SE-IMP' }],
          ['Está prohibido aparcar aquí durante las fiestas.', 'Het is verboden hier te parkeren tijdens de feesten.'], ['No se permite fumar en el ayuntamiento.', 'Roken is niet toegestaan in het gemeentehuis.', { c: 'SE-IMP' }],
          ['Es un plato típico que se hace en Navidad.', 'Het is een typisch gerecht dat met kerst gemaakt wordt.', { c: 'SE-IMP' }], ['¿Se puede entrar en la iglesia con el perro?', 'Mag je met de hond de kerk in?', { c: 'SE-IMP' }],
          ['En este pueblo todavía se respetan las tradiciones antiguas.', 'In dit dorp worden de oude tradities nog in ere gehouden.', { c: 'SE-IMP', x: ['tradiciones', 'antiguas'] }]],
        c: [['Aquí no se ___ aparcar.', 'puede', 'Hier mag je niet parkeren.', ['puede', 'pueden', 'puedes'], { c: 'SE-IMP', wrong: { pueden: 'SE-IMP', puedes: 'SE-IMP' }, why: 'Se puede + infinitief blijft enkelvoud.' }],
          ['___ prohibido fumar.', 'Está', 'Het is verboden te roken.', ['Está', 'Es', 'Hay'], { c: 'SER-ESTAR', wrong: { es: 'SER-ESTAR', hay: 'HAY-ESTAR' }, why: 'Prohibido is het resultaat van een verbod, een toestand: está prohibido.' }],
          ['En este pueblo se ___ dos idiomas.', 'hablan', 'In dit dorp worden twee talen gesproken.', ['hablan', 'habla', 'hablamos'], { c: 'SE-IMP', wrong: { habla: 'SE-IMP', hablamos: 'SE-IMP' }, why: 'Dos idiomas is meervoud: se hablan.' }],
          ['Es una tradición muy ___.', 'antigua', 'Het is een heel oude traditie.', ['antigua', 'antiguo', 'antiguas'], { c: 'AGR-ADJ', wrong: { antiguo: 'AGR-ADJ', antiguas: 'AGR-ADJ' } }]],
      },
    ],
    dialog: {
      title: 'Oudejaarsavond in Spanje',
      lines: [['Tom', 'Carlos, ¿cómo se celebra la Nochevieja en España?', 'Carlos, hoe wordt oudejaarsavond in Spanje gevierd?'], ['Carlos', 'Se cena en familia y a las doce se comen doce uvas, una con cada campanada.', 'Er wordt met de familie gegeten en om twaalf uur eet men twaalf druiven, één bij elke klokslag.'],
        ['Tom', '¿Doce uvas? ¿Y por qué?', 'Twaalf druiven? En waarom?'], ['Carlos', 'Es una tradición antigua. Se dice que traen suerte para el año nuevo.', 'Het is een oude traditie. Men zegt dat ze geluk brengen voor het nieuwe jaar.'],
        ['Tom', '¿Y después?', 'En daarna?'], ['Carlos', 'Se brinda, se tiran fuegos artificiales y se sale de fiesta hasta la mañana.', 'Er wordt geproost, er wordt vuurwerk afgestoken en men gaat uit tot de ochtend.'],
        ['Tom', '¿Se puede ver por televisión?', 'Is het op televisie te zien?'], ['Carlos', 'Claro, en todos los canales. Pero es mejor que vengas a casa y lo celebremos juntos.', 'Natuurlijk, op alle zenders. Maar je kunt beter bij ons komen, dan vieren wij het samen.']],
      q: [['Wat eet men om twaalf uur?', ['Twaalf druiven', 'Een taart', 'Niets'], 0], ['Waarom is het "se comen" en niet "se come"?', ['Omdat doce uvas meervoud is', 'Omdat het over de toekomst gaat', 'Omdat het een vraag is'], 0]],
    },
  },
  {
    id: 56, title: 'Al, nog steeds, weer', goal: 'Zeggen hoe lang je iets al doet, of je ermee doorgaat, stopt of opnieuw begint',
    intro: `<p>Een <b>perífrasis</b> is een vast paar van twee werkwoorden. Het eerste vervoeg je, het tweede staat in het gerundio of de infinitief.</p>
<table><tr><td><b>llevar</b> + gerundio</td><td>Llevo dos años estudiando.</td><td>ik studeer al twee jaar</td></tr><tr><td><b>seguir</b> + gerundio</td><td>Sigo viviendo aquí.</td><td>ik woon hier nog steeds</td></tr>
<tr><td><b>dejar de</b> + infinitief</td><td>He dejado de fumar.</td><td>ik ben gestopt met roken</td></tr><tr><td><b>volver a</b> + infinitief</td><td>Vuelvo a llamar.</td><td>ik bel opnieuw</td></tr>
<tr><td><b>ponerse a</b> + infinitief</td><td>Me pongo a estudiar.</td><td>ik ga aan de studie</td></tr></table>
<ul><li>Het Nederlands doet dit met bijwoorden: al, nog steeds, weer, niet meer. Het Spaans stopt die betekenis in het werkwoord.</li>
<li>Na llevar en seguir komt nooit een infinitief: niet <i>sigo estudiar</i>.</li>
<li>Hoe lang je iets niet doet: <i>llevo un mes sin fumar</i>.</li></ul>`,
    lessons: [
      {
        w: [['dejar de', 'stoppen met', { alt: ['ophouden met', 'ophouden', 'stoppen'] }], ['volver a', 'opnieuw doen', { alt: ['weer doen', 'nog een keer doen', 'opnieuw'], n: 'Vuelvo a llamar = ik bel opnieuw.' }],
          ['ponerse a', 'beginnen te', { alt: ['beginnen met', 'gaan', 'aan de slag gaan met'], n: 'Me pongo a estudiar = ik ga aan de studie.' }], ['la asignatura', 'het vak', { alt: ['het schoolvak', 'schoolvak'] }],
          ['los apuntes', 'de aantekeningen', { alt: ['de notities', 'notities'] }], ['el curso', 'de cursus', { alt: ['het schooljaar', 'schooljaar', 'het studiejaar', 'de leergang'] }]],
        s: [['Llevo dos años estudiando español.', 'Ik leer al twee jaar Spaans.', { c: 'PERIF' }], ['Sigo teniendo problemas con esta asignatura.', 'Ik heb nog steeds problemen met dit vak.', { c: 'PERIF', x: ['problemas'] }],
          ['He dejado de ir a clase de inglés.', 'Ik ga niet meer naar Engelse les.', { c: 'PERIF' }], ['Mañana vuelvo a hacer el examen.', 'Morgen doe ik het examen opnieuw.', { c: 'PERIF' }],
          ['Después de cenar me pongo a estudiar.', 'Na het avondeten ga ik studeren.', { c: 'PERIF' }], ['¿Cuánto tiempo llevas haciendo este curso?', 'Hoe lang doe je deze cursus al?', { c: 'PERIF' }],
          ['Sigo usando los apuntes del año pasado.', 'Ik gebruik nog steeds de aantekeningen van vorig jaar.', { c: 'PERIF' }]],
        c: [['Llevo un año ___ en esta escuela.', 'estudiando', 'Ik studeer al een jaar op deze school.', ['estudiando', 'estudiar', 'estudiado'], { c: 'PERIF', wrong: { estudiar: 'PERIF', estudiado: 'PERIF' }, why: 'Na llevar + tijdsduur komt het gerundio.' }],
          ['Ana sigue ___ en Madrid.', 'viviendo', 'Ana woont nog steeds in Madrid.', ['viviendo', 'vivir', 'vive'], { c: 'PERIF', wrong: { vivir: 'PERIF', vive: 'PERIF' }, why: 'Na seguir komt het gerundio, nooit de infinitief.' }],
          ['He dejado ___ tomar apuntes en papel.', 'de', 'Ik maak geen aantekeningen meer op papier.', ['de', 'a', 'que'], { c: 'PERIF', wrong: { a: 'PERIF', que: 'PERIF' }, why: 'Stoppen met is dejar de + infinitief.' }],
          ['Me ___ a estudiar a las ocho.', 'pongo', 'Ik ga om acht uur aan de studie.', ['pongo', 'empiezo', 'dejo'], { c: 'PERIF', wrong: { empiezo: 'PERIF', dejo: 'PERIF' }, why: 'Met me ervoor is het ponerse a. Empezar a heeft geen me.' }]],
      },
      {
        w: [['la nota', 'het cijfer', { alt: ['de notitie', 'het briefje', 'de noot'] }], ['sacar', 'halen', { alt: ['eruit halen', 'pakken', 'tevoorschijn halen', 'behalen'], n: 'Sacar buenas notas = goede cijfers halen.' }],
          ['matricularse', 'zich inschrijven', { alt: ['inschrijven', 'zich aanmelden'] }], ['el instituto', 'de middelbare school', { alt: ['het instituut', 'instituut'] }],
          ['el alumno', 'de leerling', { alt: ['de scholier', 'scholier'], n: 'Vrouw: la alumna.' }], ['repasar', 'doornemen', { alt: ['herhalen', 'nalopen', 'nog eens bekijken', 'repeteren'] }]],
        s: [['Mi hijo sigue sacando buenas notas.', 'Mijn zoon haalt nog steeds goede cijfers.', { c: 'PERIF', x: ['buenas', 'notas'] }], ['Me he vuelto a matricular en el curso de español.', 'Ik heb me opnieuw ingeschreven voor de cursus Spaans.', { c: 'PERIF' }],
          ['Llevo toda la tarde repasando la gramática.', 'Ik ben al de hele middag de grammatica aan het doornemen.', { c: 'PERIF' }], ['Los alumnos se pusieron a escribir en cuanto entró el profesor.', 'De leerlingen begonnen te schrijven zodra de leraar binnenkwam.', { c: 'PERIF', x: ['alumnos'] }],
          ['Dejé de estudiar cuando terminé el instituto.', 'Ik stopte met studeren toen ik de middelbare school afmaakte.', { c: 'PERIF' }], ['Si suspendo, tendré que volver a matricularme.', 'Als ik zak, moet ik me opnieuw inschrijven.', { c: 'PERIF' }],
          ['¿Qué nota has sacado en el examen?', 'Welk cijfer heb je voor het examen gehaald?']],
        c: [['Si suspendes, tienes que ___ a hacer el examen.', 'volver', 'Als je zakt, moet je het examen opnieuw doen.', ['volver', 'seguir', 'dejar'], { c: 'PERIF', wrong: { seguir: 'PERIF', dejar: 'PERIF' }, why: 'Iets opnieuw doen is volver a + infinitief.' }],
          ['Llevamos tres horas ___.', 'repasando', 'Wij zijn al drie uur aan het doornemen.', ['repasando', 'repasar', 'repasamos'], { c: 'PERIF', wrong: { repasar: 'PERIF', repasamos: 'PERIF' } }],
          ['Luis ha dejado de ___ al instituto.', 'ir', 'Luis gaat niet meer naar de middelbare school.', ['ir', 'yendo', 'va'], { c: 'PERIF', wrong: { yendo: 'PERIF', va: 'PERIF' }, why: 'Na dejar de komt de infinitief.' }],
          ['Yo siempre ___ buenas notas.', 'saco', 'Ik haal altijd goede cijfers.', ['saco', 'hago', 'cojo'], { c: 'FRASE', wrong: { hago: 'FRASE', cojo: 'FRASE' }, why: 'Cijfers halen is sacar notas.' }]],
      },
      {
        w: [['la academia', 'het taleninstituut', { alt: ['de academie', 'het instituut', 'de privéschool', 'de bijlesschool'], n: 'Privéschool voor talen of bijles, heel gewoon in Spanje.' }], ['el intercambio', 'de uitwisseling', { alt: ['de ruil'] }],
          ['la biblioteca', 'de bibliotheek'], ['concentrarse', 'zich concentreren', { alt: ['concentreren'] }], ['el esfuerzo', 'de inspanning', { alt: ['de moeite', 'moeite'] }],
          ['poco a poco', 'beetje bij beetje', { alt: ['langzaamaan', 'geleidelijk', 'stap voor stap', 'stukje bij beetje'] }]],
        s: [['Llevo un mes yendo a una academia de idiomas.', 'Ik ga al een maand naar een taleninstituut.', { c: 'PERIF' }], ['Sigo sin poder concentrarme en casa.', 'Ik kan me thuis nog steeds niet concentreren.', { c: 'PERIF' }],
          ['Por eso me he puesto a estudiar en la biblioteca.', 'Daarom ben ik in de bibliotheek gaan studeren.', { c: 'PERIF' }], ['Poco a poco entiendo mejor a la gente.', 'Beetje bij beetje begrijp ik de mensen beter.'],
          ['Después del intercambio seguí hablando español con mis amigos.', 'Na de uitwisseling bleef ik Spaans praten met mijn vrienden.', { c: 'PERIF' }], ['Con esfuerzo, dejarás de tener miedo a hablar.', 'Met inspanning zul je niet meer bang zijn om te praten.', { c: 'PERIF' }],
          ['Llevo dos semanas sin ir a la academia.', 'Ik ben al twee weken niet naar het taleninstituut geweest.', { c: 'PERIF' }]],
        c: [['Llevo una semana ___ estudiar.', 'sin', 'Ik heb al een week niet gestudeerd.', ['sin', 'no', 'de'], { c: 'PERIF', wrong: { no: 'PERIF', de: 'PERIF' }, why: 'Hoe lang je iets niet doet: llevar + tijd + sin + infinitief.' }],
          ['Sigo ___ a la biblioteca todos los días.', 'yendo', 'Ik ga nog steeds elke dag naar de bibliotheek.', ['yendo', 'iendo', 'ir'], { c: 'PERIF', wrong: { iendo: 'CONJ-STEM', ir: 'PERIF' }, why: 'Het gerundio van ir is yendo.' }],
          ['Después del intercambio, Ana ___ a estudiar holandés.', 'se puso', 'Na de uitwisseling ging Ana Nederlands leren.', ['se puso', 'puso', 'se ponió'], { c: 'PERIF', wrong: { puso: 'REFL', 'se ponió': 'CONJ-STEM' }, why: 'Ponerse a is wederkerend, en de indefinido van poner is puso.' }],
          ['¿Cuánto tiempo ___ estudiando español?', 'llevas', 'Hoe lang leer je al Spaans?', ['llevas', 'eres', 'haces'], { c: 'PERIF', wrong: { eres: 'PERIF', haces: 'PERIF' }, why: 'Hoe lang al: llevar + gerundio.' }]],
      },
    ],
    dialog: {
      title: 'Hoe gaat het met je Spaans?',
      lines: [['María', 'Tom, ¿cuánto tiempo llevas estudiando español?', 'Tom, hoe lang leer je al Spaans?'], ['Tom', 'Llevo casi dos años. Empecé con una aplicación y ahora voy a una academia.', 'Bijna twee jaar. Ik begon met een app en nu ga ik naar een taleninstituut.'],
        ['María', 'Pues hablas muy bien. ¿Sigues haciendo intercambios?', 'Nou, je spreekt heel goed. Doe je nog steeds uitwisselingen?'], ['Tom', 'Sí, sigo quedando con Carlos cada semana. Y he dejado de traducir todo al holandés.', 'Ja, ik spreek nog steeds elke week af met Carlos. En ik vertaal niet meer alles naar het Nederlands.'],
        ['María', '¡Qué bien! ¿Y el examen de nivel?', 'Wat goed! En het niveau-examen?'], ['Tom', 'Lo suspendí en junio. En diciembre vuelvo a intentarlo.', 'Daar ben ik in juni voor gezakt. In december probeer ik het opnieuw.'],
        ['María', 'Seguro que apruebas. ¿Cuándo te pones a repasar?', 'Je haalt het vast. Wanneer ga je aan de herhaling?'], ['Tom', 'Hoy mismo. Poco a poco, pero sin dejar de hablar.', 'Vandaag nog. Beetje bij beetje, maar zonder te stoppen met praten.']],
      q: [['Hoe lang leert Tom al Spaans?', ['Bijna twee jaar', 'Zes maanden', 'Vijf jaar'], 0], ['Wat gaat Tom in december doen?', ['Stoppen met het taleninstituut', 'Het examen opnieuw proberen', 'Een uitwisseling doen'], 1]],
    },
  },
  {
    id: 57, title: 'Por en para, deel twee', goal: 'Reden, doel, ruil en termijn uit elkaar houden bij bestellen en regelen',
    intro: `<p>De basis ken je: <b>para</b> kijkt vooruit naar een doel of bestemming, <b>por</b> kijkt terug naar de oorzaak. Daar komt nu bij:</p>
<table><tr><td><b>para</b></td><td>uiterste datum</td><td>Lo necesito para el lunes.</td></tr><tr><td><b>para</b></td><td>mening</td><td>Para mí, es caro.</td></tr><tr><td><b>para</b></td><td>vergelijking</td><td>Habla bien para ser holandés.</td></tr>
<tr><td><b>por</b></td><td>middel</td><td>Te lo envío por correo.</td></tr><tr><td><b>por</b></td><td>ruil, prijs</td><td>Lo cambio por otro. Lo compré por diez euros.</td></tr><tr><td><b>por</b></td><td>schuld, reden</td><td>Llegó tarde por la huelga.</td></tr></table>
<ul><li>Het Nederlandse "voor" kan allebei zijn: <i>gracias por el regalo</i> (reden), <i>un regalo para ti</i> (ontvanger).</li>
<li><i>Por</i> + infinitief geeft de reden: <i>una multa por aparcar mal</i>. <i>Para</i> + infinitief het doel: <i>para aparcar</i> (om te parkeren).</li>
<li>Vaste verbindingen leer je als geheel: <i>por desgracia, por si acaso, por lo general</i>.</li></ul>`,
    lessons: [
      {
        w: [['el pedido', 'de bestelling', { alt: ['de order', 'order'] }], ['entregar', 'bezorgen', { alt: ['afleveren', 'inleveren', 'overhandigen', 'leveren', 'afgeven'] }], ['el envío', 'de verzending', { alt: ['de zending', 'zending', 'de levering', 'de verzendkosten'] }],
          ['gratis', 'gratis', { alt: ['kosteloos', 'voor niets'] }], ['la factura', 'de factuur', { alt: ['de rekening', 'rekening'] }], ['el plazo', 'de termijn', { alt: ['de deadline', 'de periode'] }]],
        s: [['Necesito el pedido para el viernes.', 'Ik heb de bestelling voor vrijdag nodig.', { c: 'POR-PARA' }], ['Te envío la factura por correo.', 'Ik stuur je de factuur per mail.', { c: 'POR-PARA' }],
          ['El envío es gratis para pedidos de más de cincuenta euros.', 'De verzending is gratis voor bestellingen boven de vijftig euro.', { c: 'POR-PARA', x: ['pedidos'] }], ['Pagué veinte euros por el envío.', 'Ik betaalde twintig euro voor de verzending.', { c: 'POR-PARA' }],
          ['Me entregaron el paquete por la tarde.', "Ze bezorgden het pakket 's middags.", { c: 'POR-PARA' }], ['Tenemos un plazo de quince días para devolverlo.', 'Wij hebben een termijn van vijftien dagen om het terug te sturen.', { c: 'POR-PARA' }],
          ['Gracias por entregar el pedido tan pronto.', 'Bedankt dat u de bestelling zo snel hebt bezorgd.', { c: 'POR-PARA' }]],
        c: [['Lo necesito ___ mañana.', 'para', 'Ik heb het voor morgen nodig.', ['para', 'por'], { c: 'POR-PARA', why: 'Een uiterste datum is para: para mañana.' }],
          ['Gracias ___ el envío.', 'por', 'Bedankt voor de verzending.', ['por', 'para'], { c: 'POR-PARA', why: 'Bedanken doe je om een reden: gracias por.' }],
          ['Te mando la factura ___ correo.', 'por', 'Ik stuur je de factuur per mail.', ['por', 'para', 'en'], { c: 'POR-PARA', wrong: { para: 'POR-PARA', en: 'PREP' }, why: 'Het middel waarmee iets gaat is por: por correo, por teléfono.' }],
          ['Este paquete es ___ la vecina.', 'para', 'Dit pakket is voor de buurvrouw.', ['para', 'por'], { c: 'POR-PARA', why: 'De ontvanger is para.' }]],
      },
      {
        w: [['la culpa', 'de schuld', { n: 'Por culpa de = door toedoen van. Tener la culpa = de schuld hebben.' }], ['las rebajas', 'de uitverkoop', { alt: ['de opruiming', 'de koopjes', 'uitverkoop'], n: 'Altijd meervoud. In januari en juli.' }],
          ['el motivo', 'de reden', { alt: ['het motief', 'motief', 'de aanleiding', 'aanleiding'] }], ['por desgracia', 'helaas', { alt: ['jammer genoeg', 'ongelukkig genoeg'] }],
          ['por si acaso', 'voor de zekerheid', { alt: ['voor het geval dat', 'voor alle zekerheid', 'je weet maar nooit'] }], ['por lo general', 'over het algemeen', { alt: ['meestal', 'in het algemeen', 'doorgaans', 'gewoonlijk'] }]],
        s: [['El paquete llegó tarde por culpa de la huelga.', 'Het pakket kwam te laat door de staking.', { c: 'POR-PARA' }], ['En rebajas compré esta chaqueta por treinta euros.', 'In de uitverkoop kocht ik deze jas voor dertig euro.', { c: 'POR-PARA' }],
          ['¿Por qué motivo quiere devolver el pedido?', 'Om welke reden wilt u de bestelling terugsturen?'], ['Por desgracia, ya no tenemos su talla.', 'Helaas hebben wij uw maat niet meer.'],
          ['Llévate el recibo, por si acaso.', 'Neem de bon mee, voor de zekerheid.'], ['Por lo general, los pedidos llegan en dos días.', 'Over het algemeen komen de bestellingen binnen twee dagen aan.'],
          ['Cambié la camisa por otra más grande.', 'Ik heb het overhemd geruild voor een groter.', { c: 'POR-PARA' }]],
        c: [['Cambié los zapatos ___ otros.', 'por', 'Ik heb de schoenen voor andere geruild.', ['por', 'para'], { c: 'POR-PARA', why: 'Ruilen voor is por.' }],
          ['Llegué tarde ___ culpa del atasco.', 'por', 'Ik kwam te laat door de file.', ['por', 'para', 'de'], { c: 'POR-PARA', wrong: { para: 'POR-PARA', de: 'PREP' }, why: 'De oorzaak is por: por culpa de.' }],
          ['Lo compré ___ doscientos euros en rebajas.', 'por', 'Ik kocht het voor tweehonderd euro in de uitverkoop.', ['por', 'para'], { c: 'POR-PARA', why: 'De prijs die je ervoor geeft is een ruil: por.' }],
          ['___ lo general, pago con tarjeta.', 'Por', 'Over het algemeen betaal ik met de kaart.', ['Por', 'Para', 'En'], { c: 'FRASE', wrong: { para: 'POR-PARA', en: 'FRASE' } }]],
      },
      {
        w: [['la garantía', 'de garantie'], ['el formulario', 'het formulier'], ['rellenar', 'invullen', { alt: ['vullen', 'opvullen', 'bijvullen'] }],
          ['el trámite', 'de formaliteit', { alt: ['de procedure', 'procedure', 'het papierwerk', 'de administratieve handeling'], n: 'Hacer un trámite = iets officieel regelen.' }], ['el documento', 'het document', { alt: ['het papier', 'het stuk'] }],
          ['urgente', 'dringend', { alt: ['urgent', 'spoedeisend', 'dringende'] }]],
        s: [['Para hacer el trámite necesitas el pasaporte.', 'Om de formaliteit te regelen heb je je paspoort nodig.', { c: 'POR-PARA' }], ['Tienes que rellenar este formulario para el lunes.', 'Je moet dit formulier voor maandag invullen.', { c: 'POR-PARA' }],
          ['Para mí, es un trámite muy largo.', 'Voor mij is het een heel lange procedure.', { c: 'POR-PARA' }], ['Pagué una multa por no llevar los documentos.', 'Ik kreeg een boete omdat ik de documenten niet bij me had.', { c: 'POR-PARA', x: ['documentos'] }],
          ['Es urgente: lo necesito para hoy.', 'Het is dringend: ik heb het vandaag nodig.', { c: 'POR-PARA' }], ['Para ser un documento tan importante, es muy corto.', "Voor zo'n belangrijk document is het erg kort.", { c: 'POR-PARA' }],
          ['Vengo por la garantía del portátil.', 'Ik kom vanwege de garantie van de laptop.', { c: 'POR-PARA' }]],
        c: [['___ mí, este trámite es muy difícil.', 'Para', 'Voor mij is deze formaliteit erg moeilijk.', ['Para', 'Por'], { c: 'POR-PARA', why: 'Een mening of standpunt: para mí.' }],
          ['Pagué una multa ___ aparcar mal.', 'por', 'Ik kreeg een boete voor verkeerd parkeren.', ['por', 'para'], { c: 'POR-PARA', why: 'Por + infinitief geeft de reden.' }],
          ['Relleno el formulario ___ pedir la beca.', 'para', 'Ik vul het formulier in om de beurs aan te vragen.', ['para', 'por'], { c: 'POR-PARA', why: 'Para + infinitief geeft het doel: om te.' }],
          ['Habla muy bien español ___ ser holandés.', 'para', 'Hij spreekt heel goed Spaans voor een Nederlander.', ['para', 'por'], { c: 'POR-PARA', why: 'Een vergelijking met wat je zou verwachten: para ser.' }]],
      },
    ],
    dialog: {
      title: 'Het pakket dat niet komt',
      lines: [['Ana', 'Buenos días. Llamo por un pedido que hice la semana pasada.', 'Goedemorgen. Ik bel over een bestelling die ik vorige week heb gedaan.'], ['Luis', 'Dígame. ¿Para cuándo lo necesitaba?', 'Zegt u het maar. Voor wanneer had u het nodig?'],
        ['Ana', 'Para el viernes, y todavía no ha llegado. Pagué diez euros por el envío urgente.', 'Voor vrijdag, en het is er nog niet. Ik heb tien euro betaald voor de spoedverzending.'], ['Luis', 'Lo siento. Por desgracia, hay retrasos por la huelga.', 'Het spijt me. Helaas zijn er vertragingen door de staking.'],
        ['Ana', '¿Y para cuándo estará?', 'En wanneer is het er dan?'], ['Luis', 'Para el lunes, seguro. Y le devolvemos los diez euros.', 'Maandag op zijn laatst, zeker. En wij geven u de tien euro terug.'],
        ['Ana', 'Gracias. ¿Me lo puede enviar por correo, por si acaso?', 'Dank u. Kunt u mij dat per mail sturen, voor de zekerheid?'], ['Luis', 'Por supuesto. Se lo envío ahora mismo.', 'Natuurlijk. Ik stuur het u nu meteen.']],
      q: [['Waarom is het pakket te laat?', ['Door een staking', 'Door een fout in het adres', 'Omdat Ana niet betaald heeft'], 0], ['Wat betekent "para el lunes"?', ['Maandag op zijn laatst', 'Vanaf maandag', 'De hele maandag'], 0]],
    },
  },
  {
    id: 58, title: 'Wat je wordt', goal: 'Zeggen dat iemand of iets verandert: de vier werkwoorden voor "worden"',
    intro: `<p>Het Nederlandse <b>worden</b> heeft in het Spaans geen vaste vertaling. Je kiest naar het soort verandering:</p>
<table><tr><td><b>ponerse</b></td><td>stemming, kleur of gezondheid van het moment</td><td>Se puso nervioso.</td></tr><tr><td><b>volverse</b></td><td>karakter, blijvend</td><td>Se ha vuelto muy serio.</td></tr>
<tr><td><b>hacerse</b></td><td>beroep, overtuiging, eigen inspanning</td><td>Se hizo médico.</td></tr><tr><td><b>quedarse</b></td><td>de toestand waarin je achterblijft</td><td>Se quedó solo.</td></tr></table>
<ul><li>Vuistregel: past <i>estar</i> bij het resultaat (está nervioso), dan ponerse of quedarse. Past <i>ser</i> (es médico, es serio), dan hacerse of volverse.</li>
<li>Vaak heeft het Spaans een eigen werkwoord: <i>enfadarse</i> (boos worden), <i>enamorarse</i> (verliefd worden), <i>mejorar</i> (beter worden).</li>
<li>Een leeftijd bereiken is <i>cumplir</i>. Het wordt laat is <i>se hace tarde</i>.</li>
<li>Ser zelf kan "worden" niet uitdrukken, behalve in de toekomst: <i>será médico</i>.</li></ul>`,
    lessons: [
      {
        w: [['ponerse', 'worden (stemming)', { alt: ['worden', 'raken', 'aantrekken'], n: 'Van het moment: ponerse nervioso, rojo, enfermo. Ook: kleren aantrekken.' }], ['volverse', 'worden (karakter)', { alt: ['worden', 'zich omdraaien'], n: 'Blijvend: volverse loco, serio, raro.' }],
          ['loco', 'gek', { alt: ['gekke', 'krankzinnig', 'dol'] }], ['el humor', 'het humeur', { alt: ['de humor', 'de stemming'], n: 'Estar de buen o mal humor.' }], ['tímido', 'verlegen', { alt: ['timide', 'schuchter'] }],
          ['pálido', 'bleek', { alt: ['bleke', 'wit'] }]],
        s: [['Me pongo nervioso cuando tengo que hablar español.', 'Ik word zenuwachtig als ik Spaans moet praten.', { c: 'CAMBIO' }], ['Ana se puso roja cuando vio a Luis.', 'Ana werd rood toen ze Luis zag.', { c: 'CAMBIO' }],
          ['Mi hermano se ha vuelto muy serio.', 'Mijn broer is heel serieus geworden.', { c: 'CAMBIO' }], ['Cuando le dieron la noticia, se puso pálido.', 'Toen ze hem het nieuws vertelden, werd hij bleek.', { c: 'CAMBIO' }],
          ['Con este ruido me voy a volver loco.', 'Van dit lawaai word ik gek.', { c: 'CAMBIO' }], ['Antes hablaba mucho, pero se ha vuelto muy tímido.', 'Vroeger praatte hij veel, maar hij is heel verlegen geworden.', { c: 'CAMBIO' }],
          ['Mi jefe se pone de mal humor cuando llegamos tarde.', 'Mijn baas krijgt een slecht humeur als wij te laat komen.', { c: 'CAMBIO' }]],
        c: [['Cuando me vio, se ___ muy contento.', 'puso', 'Toen hij me zag, werd hij heel blij.', ['puso', 'hizo', 'volvió'], { c: 'CAMBIO', wrong: { hizo: 'CAMBIO', 'volvió': 'CAMBIO' }, why: 'Een stemming van het moment: ponerse.' }],
          ['Desde que vive solo, se ha ___ muy raro.', 'vuelto', 'Sinds hij alleen woont, is hij heel vreemd geworden.', ['vuelto', 'puesto', 'hecho'], { c: 'CAMBIO', wrong: { puesto: 'CAMBIO', hecho: 'CAMBIO' }, why: 'Een blijvende verandering van karakter: volverse.' }],
          ['Comí algo malo y me ___ enfermo.', 'puse', 'Ik at iets verkeerds en werd ziek.', ['puse', 'hice', 'fui'], { c: 'CAMBIO', wrong: { hice: 'CAMBIO', fui: 'CAMBIO' }, why: 'Gezondheid van het moment: ponerse enfermo. Ser kan "worden" niet uitdrukken.' }],
          ['Siempre ___ rojo cuando habla con ella.', 'se pone', 'Hij wordt altijd rood als hij met haar praat.', ['se pone', 'pone', 'se vuelve'], { c: 'CAMBIO', wrong: { pone: 'REFL', 'se vuelve': 'CAMBIO' }, why: 'Rood worden duurt even: ponerse. En het is wederkerend.' }]],
      },
      {
        w: [['hacerse', 'worden (beroep)', { alt: ['worden'], n: 'Door eigen toedoen: hacerse médico, rico, famoso. Se hace tarde = het wordt laat.' }], ['llegar a ser', 'uiteindelijk worden', { alt: ['worden', 'het brengen tot', 'uitgroeien tot'], n: 'Na een lange weg.' }],
          ['vegetariano', 'vegetarisch', { alt: ['vegetariër', 'vegetarische'] }], ['el abogado', 'de advocaat', { n: 'Vrouw: la abogada.' }], ['el éxito', 'het succes', { n: 'Tener éxito = succes hebben.' }],
          ['convertirse', 'veranderen in', { alt: ['veranderen', 'worden', 'zich bekeren'], n: 'Convertirse en + zelfstandig naamwoord.' }]],
        s: [['Mi hermana se hizo abogada.', 'Mijn zus is advocaat geworden.', { c: 'CAMBIO', x: ['abogada'] }], ['Hace dos años me hice vegetariano.', 'Twee jaar geleden ben ik vegetariër geworden.', { c: 'CAMBIO' }],
          ['Se hizo rico con una empresa de ordenadores.', 'Hij werd rijk met een computerbedrijf.', { c: 'CAMBIO' }], ['Con mucho esfuerzo, llegó a ser jefa del departamento.', 'Met veel inspanning werd ze uiteindelijk hoofd van de afdeling.', { c: 'CAMBIO' }],
          ['El pueblo se ha convertido en una ciudad grande.', 'Het dorp is veranderd in een grote stad.', { c: 'CAMBIO' }], ['Se está haciendo tarde, me voy a casa.', 'Het wordt laat, ik ga naar huis.', { c: 'CAMBIO' }],
          ['Esa película tuvo mucho éxito y el actor se hizo famoso.', 'Die film had veel succes en de acteur werd beroemd.', { c: 'CAMBIO' }]],
        c: [['Luis estudió mucho y se ___ médico.', 'hizo', 'Luis studeerde hard en werd dokter.', ['hizo', 'puso', 'volvió'], { c: 'CAMBIO', wrong: { puso: 'CAMBIO', 'volvió': 'CAMBIO' }, why: 'Een beroep waar je zelf voor werkt: hacerse.' }],
          ['Mi tío se ___ rico con su empresa.', 'hizo', 'Mijn oom werd rijk met zijn bedrijf.', ['hizo', 'puso', 'quedó'], { c: 'CAMBIO', wrong: { puso: 'CAMBIO', 'quedó': 'CAMBIO' }, why: 'Rijk worden door eigen inspanning: hacerse rico.' }],
          ['El barrio se ha convertido ___ un sitio muy caro.', 'en', 'De wijk is veranderd in een heel dure plek.', ['en', 'a', 'de'], { c: 'PREP', wrong: { a: 'PREP', de: 'PREP' }, why: 'Veranderen in is convertirse en.' }],
          ['Se ___ tarde, tengo que irme.', 'hace', 'Het wordt laat, ik moet gaan.', ['hace', 'pone', 'vuelve'], { c: 'CAMBIO', wrong: { pone: 'CAMBIO', vuelve: 'CAMBIO' }, why: 'Het wordt laat is een vaste verbinding: se hace tarde.' }]],
      },
      {
        w: [['embarazada', 'zwanger'], ['calvo', 'kaal', { alt: ['kale', 'kaalhoofdig'] }], ['viudo', 'weduwnaar', { alt: ['weduwe', 'verweduwd'], n: 'Vrouw: viuda.' }],
          ['dormido', 'in slaap', { alt: ['slapend', 'slaperig'], n: 'Quedarse dormido = in slaap vallen.' }], ['divorciarse', 'scheiden', { alt: ['uit elkaar gaan', 'gaan scheiden'] }], ['ciego', 'blind', { alt: ['blinde'] }]],
        s: [['Mi hermana se ha quedado embarazada.', 'Mijn zus is zwanger geworden.', { c: 'CAMBIO' }], ['Me quedé dormido en el sofá.', 'Ik viel in slaap op de bank.', { c: 'CAMBIO' }],
          ['Mi padre se quedó calvo muy joven.', 'Mijn vader werd heel jong kaal.', { c: 'CAMBIO' }], ['Mi abuela se quedó viuda a los sesenta años.', 'Mijn oma werd weduwe op haar zestigste.', { c: 'CAMBIO', x: ['viuda'] }],
          ['Cuando cerró la empresa, se quedó en paro.', 'Toen het bedrijf sloot, werd hij werkloos.', { c: 'CAMBIO' }], ['Mis tíos se divorciaron y él se quedó solo.', 'Mijn oom en tante gingen scheiden en hij bleef alleen achter.', { c: 'CAMBIO', x: ['tíos'] }],
          ['Mi abuelo se quedó ciego, pero sigue muy contento.', 'Mijn opa werd blind, maar hij is nog steeds heel opgewekt.', { c: 'CAMBIO' }]],
        c: [['Vi la película y me ___ dormido.', 'quedé', 'Ik keek de film en viel in slaap.', ['quedé', 'puse', 'hice'], { c: 'CAMBIO', wrong: { puse: 'CAMBIO', hice: 'CAMBIO' }, why: 'De toestand waarin je belandt en blijft: quedarse.' }],
          ['Cuando murió su marido, se ___ viuda con tres hijos.', 'quedó', 'Toen haar man stierf, bleef ze als weduwe achter met drie kinderen.', ['quedó', 'volvió', 'hizo'], { c: 'CAMBIO', wrong: { 'volvió': 'CAMBIO', hizo: 'CAMBIO' }, why: 'Je verliest iets en blijft zo achter: quedarse.' }],
          ['Se ___ nerviosa antes del examen.', 'puso', 'Ze werd zenuwachtig voor het examen.', ['puso', 'volvió', 'hizo'], { c: 'CAMBIO', wrong: { 'volvió': 'CAMBIO', hizo: 'CAMBIO' }, why: 'Zenuwen van het moment: ponerse.' }],
          ['Mis padres ___ el año pasado.', 'se divorciaron', 'Mijn ouders zijn vorig jaar gescheiden.', ['se divorciaron', 'divorciaron', 'se han divorciado'], { c: 'REFL', wrong: { divorciaron: 'REFL', 'se han divorciado': 'PAST-CHOICE' }, why: 'Divorciarse is wederkerend, en el año pasado vraagt de indefinido.' }]],
      },
    ],
    dialog: {
      title: 'Wat is er van iedereen geworden?',
      lines: [['Luis', 'María, ¡cuánto tiempo! ¿Qué sabes de la gente del instituto?', 'María, wat lang geleden! Wat weet je van de mensen van de middelbare school?'], ['María', 'Pues Carlos se hizo abogado y se ha vuelto muy serio.', 'Nou, Carlos is advocaat geworden en hij is heel serieus geworden.'],
        ['Luis', '¿Carlos? ¡Pero si era el más divertido de la clase!', 'Carlos? Maar hij was de grappigste van de klas!'], ['María', 'Ya. Y Ana se ha quedado embarazada. Está muy contenta.', 'Ja. En Ana is zwanger geworden. Ze is heel blij.'],
        ['Luis', '¡Qué bien! ¿Y tu hermano? Siempre se ponía rojo cuando hablaba con las chicas.', 'Wat fijn! En je broer? Hij werd altijd rood als hij met meisjes praatte.'], ['María', 'Sigue tan tímido, pero se ha hecho famoso con sus vídeos de cocina.', "Hij is nog even verlegen, maar hij is beroemd geworden met zijn kookvideo's."],
        ['Luis', '¡No me digas! Yo solo me he quedado calvo.', 'Dat meen je niet! Ik ben alleen maar kaal geworden.'], ['María', 'No te pongas triste. ¡Te has vuelto más guapo!', 'Word niet verdrietig. Je bent knapper geworden!']],
      q: [['Wat is er met Carlos gebeurd?', ['Hij is advocaat geworden en erg serieus', 'Hij is beroemd geworden', 'Hij is gescheiden'], 0], ['Waarom zegt María "se ha vuelto serio" en niet "se ha puesto serio"?', ['Het is een blijvende verandering van karakter', 'Het gaat om een beroep', 'Het gaat over de toekomst'], 0]],
    },
  },
  {
    id: 59, title: 'Slim of klaar', goal: 'Karakter en toestand uit elkaar houden bij woorden die met ser en estar iets anders betekenen',
    intro: `<p>Sommige bijvoeglijke naamwoorden betekenen iets anders met <b>ser</b> (wat iemand of iets is) dan met <b>estar</b> (hoe het er nu voor staat):</p>
<table><tr><td></td><td><b>ser</b></td><td><b>estar</b></td></tr><tr><td>listo</td><td>slim</td><td>klaar</td></tr><tr><td>rico</td><td>rijk</td><td>lekker</td></tr><tr><td>verde</td><td>groen</td><td>onrijp</td></tr><tr><td>abierto</td><td>open van karakter</td><td>geopend</td></tr>
<tr><td>atento</td><td>attent</td><td>oplettend</td></tr><tr><td>despierto</td><td>pienter</td><td>wakker</td></tr><tr><td>vivo</td><td>pienter, levendig</td><td>in leven</td></tr></table>
<ul><li>Het Nederlands heeft alleen "zijn" en moet het verschil met een ander woord maken.</li>
<li>Wat je proeft, zeg je met estar: <i>La sopa está rica, está fría, está sosa</i>.</li>
<li>Dood zijn is in het Spaans een toestand: <i>está muerto</i>, net als <i>está vivo</i>.</li>
<li><i>Estar harto de</i> = iets zat zijn.</li></ul>`,
    lessons: [
      {
        w: [['abierto', 'open', { alt: ['geopend', 'extravert'], n: 'Ser abierto = open van karakter. Estar abierto = geopend.' }], ['cerrado', 'gesloten', { alt: ['dicht', 'teruggetrokken'], n: 'Ser cerrado = gesloten van karakter. Estar cerrado = dicht.' }],
          ['despierto', 'wakker', { alt: ['pienter', 'schrander'], n: 'Estar despierto = wakker zijn. Ser despierto = pienter zijn.' }], ['atento', 'attent', { alt: ['oplettend', 'aandachtig', 'voorkomend'], n: 'Ser atento = attent zijn. Estar atento = opletten.' }],
          ['callado', 'stil (persoon)', { alt: ['stil', 'zwijgzaam', 'stille'], n: 'Ser callado = zwijgzaam zijn. Estar callado = nu even zwijgen.' }], ['el carácter', 'het karakter']],
        s: [['Mi vecina es muy abierta y habla con todos.', 'Mijn buurvrouw is heel open en praat met iedereen.', { c: 'SER-ESTAR', x: ['vecina', 'abierta'] }], ['La farmacia está abierta hasta las diez.', 'De apotheek is open tot tien uur.', { c: 'SER-ESTAR', x: ['abierta'] }],
          ['El niño es muy despierto: aprende todo enseguida.', 'De jongen is heel pienter: hij leert alles meteen.', { c: 'SER-ESTAR' }], ['A las tres de la mañana todavía estaba despierto.', "Om drie uur 's nachts was ik nog wakker.", { c: 'SER-ESTAR' }],
          ['Luis es muy atento: siempre pregunta cómo estás.', 'Luis is heel attent: hij vraagt altijd hoe het met je gaat.', { c: 'SER-ESTAR' }], ['Estás muy callado hoy, ¿te pasa algo?', 'Je bent erg stil vandaag, is er iets?', { c: 'SER-ESTAR' }],
          ['Tiene un carácter cerrado y le cuesta hacer amigos.', 'Hij heeft een gesloten karakter en maakt moeilijk vrienden.']],
        c: [['Ana ___ muy lista: lo entiende todo.', 'es', 'Ana is heel slim: ze begrijpt alles.', ['es', 'está'], { c: 'SER-ESTAR', why: 'Ser lista = slim zijn. Estar lista = klaar zijn.' }],
          ['¿___ listos? Nos vamos.', 'Estáis', 'Zijn jullie klaar? Wij gaan.', ['Estáis', 'Sois', 'Tenéis'], { c: 'SER-ESTAR', wrong: { sois: 'SER-ESTAR', 'tenéis': 'TENER-STATE' }, why: 'Klaar zijn is estar listo.' }],
          ['El museo ___ cerrado los lunes.', 'está', 'Het museum is op maandag dicht.', ['está', 'es', 'hay'], { c: 'SER-ESTAR', wrong: { es: 'SER-ESTAR', hay: 'HAY-ESTAR' }, why: 'Dicht zijn is een toestand: está cerrado.' }],
          ['En clase hay que ___ atento.', 'estar', 'In de les moet je opletten.', ['estar', 'ser', 'tener'], { c: 'SER-ESTAR', wrong: { ser: 'SER-ESTAR', tener: 'TENER-STATE' }, why: 'Opletten is estar atento. Ser atento is attent zijn.' }]],
      },
      {
        w: [['maduro', 'rijp', { alt: ['volwassen', 'rijpe'], n: 'Estar maduro = rijp zijn (fruit). Ser maduro = volwassen zijn.' }], ['fresco', 'vers', { alt: ['koel', 'fris', 'verse'], n: 'Hace fresco = het is fris.' }],
          ['soso', 'flauw', { alt: ['smakeloos', 'zouteloos', 'saai'], n: 'Te weinig zout. Bij een persoon: saai.' }], ['el sabor', 'de smaak'], ['la sopa', 'de soep'], ['caliente', 'warm', { alt: ['heet', 'warme'] }]],
        s: [['La sopa está muy rica.', 'De soep is heel lekker.', { c: 'SER-ESTAR' }], ['Estas naranjas están verdes, no las compres.', 'Deze sinaasappels zijn onrijp, koop ze niet.', { c: 'SER-ESTAR' }],
          ['Mi tío es rico: tiene tres casas.', 'Mijn oom is rijk: hij heeft drie huizen.', { c: 'SER-ESTAR' }], ['En este bar el pescado siempre es fresco.', 'In deze bar is de vis altijd vers.', { c: 'SER-ESTAR' }],
          ['La sopa está sosa: échale un poco de sal.', 'De soep is flauw: doe er een beetje zout bij.', { c: 'SER-ESTAR', x: ['sosa'] }], ['El café está frío, ¿me pones otro caliente?', 'De koffie is koud, geef je me een nieuwe warme?', { c: 'SER-ESTAR' }],
          ['Esta fruta ya está madura y tiene mucho sabor.', 'Dit fruit is al rijp en heeft veel smaak.', { c: 'SER-ESTAR', x: ['madura'] }]],
        c: [['¡Qué rica ___ esta tortilla!', 'está', 'Wat is deze tortilla lekker!', ['está', 'es', 'tiene'], { c: 'SER-ESTAR', wrong: { es: 'SER-ESTAR', tiene: 'TENER-STATE' }, why: 'Wat je nu proeft: estar. Está rica = smaakt lekker.' }],
          ['Las naranjas todavía ___ verdes.', 'están', 'De sinaasappels zijn nog onrijp.', ['están', 'son', 'está'], { c: 'SER-ESTAR', wrong: { son: 'SER-ESTAR', 'está': 'AGR-VERB' }, why: 'Estar verde = onrijp zijn. Ser verde = groen van kleur zijn.' }],
          ['Su familia ___ muy rica.', 'es', 'Zijn familie is heel rijk.', ['es', 'está', 'hay'], { c: 'SER-ESTAR', wrong: { 'está': 'SER-ESTAR', hay: 'HAY-ESTAR' }, why: 'Rijk zijn is ser rico. Estar rico zeg je van eten.' }],
          ['La sopa ___ fría.', 'está', 'De soep is koud.', ['está', 'es', 'hace'], { c: 'SER-ESTAR', wrong: { es: 'SER-ESTAR', hace: 'FRASE' }, why: 'De soep is afgekoeld, een toestand: está fría. Hace frío zeg je alleen van het weer.' }]],
      },
      {
        w: [['vivo', 'levend', { alt: ['in leven', 'levendig', 'pienter'], n: 'Estar vivo = in leven zijn. Ser vivo = pienter zijn.' }], ['muerto', 'dood', { alt: ['dode', 'overleden'], n: 'Altijd met estar: está muerto.' }],
          ['preparado', 'voorbereid', { alt: ['klaar', 'gereed', 'bekwaam'] }], ['educado', 'beleefd', { alt: ['welopgevoed', 'goed opgevoed'], n: 'Een valse vriend: opgeleid is formado.' }],
          ['agotado', 'uitgeput', { alt: ['doodmoe', 'op', 'uitverkocht'], n: 'Bij kaartjes of producten: uitverkocht.' }], ['harto', 'zat', { alt: ['beu', 'het zat', 'spuugzat'], n: 'Estar harto de = iets zat zijn.' }]],
        s: [['Mis abuelos todavía están vivos.', 'Mijn grootouders leven nog.', { c: 'SER-ESTAR', x: ['vivos'] }], ['La batería del móvil está muerta.', 'De batterij van de mobiel is leeg.', { c: 'SER-ESTAR', x: ['muerta'] }],
          ['Es un chico muy educado.', 'Het is een heel beleefde jongen.', { c: 'SER-ESTAR' }], ['Estoy agotado: he trabajado doce horas.', 'Ik ben uitgeput: ik heb twaalf uur gewerkt.', { c: 'SER-ESTAR' }],
          ['Estoy harto de esperar.', 'Ik ben het wachten zat.', { c: 'SER-ESTAR' }], ['¿Estás preparada para el examen?', 'Ben je voorbereid op het examen?', { c: 'SER-ESTAR', x: ['preparada'] }],
          ['Las entradas están agotadas desde ayer.', 'De kaartjes zijn sinds gisteren uitverkocht.', { c: 'SER-ESTAR', x: ['agotadas'] }]],
        c: [['Mi abuelo ___ muerto desde hace diez años.', 'está', 'Mijn opa is al tien jaar dood.', ['está', 'es', 'ha'], { c: 'SER-ESTAR', wrong: { es: 'SER-ESTAR', ha: 'AUX' }, why: 'Dood zijn is in het Spaans een toestand: está muerto.' }],
          ['___ harta de este trabajo.', 'Estoy', 'Ik ben dit werk zat.', ['Estoy', 'Soy', 'Tengo'], { c: 'SER-ESTAR', wrong: { soy: 'SER-ESTAR', tengo: 'TENER-STATE' } }],
          ['Tus hijos ___ muy educados.', 'son', 'Je kinderen zijn heel beleefd.', ['son', 'están', 'hay'], { c: 'SER-ESTAR', wrong: { 'están': 'SER-ESTAR', hay: 'HAY-ESTAR' }, why: 'Beleefd zijn is een eigenschap: ser educado.' }],
          ['Después del partido ___ agotados.', 'estábamos', 'Na de wedstrijd waren wij uitgeput.', ['estábamos', 'éramos', 'teníamos'], { c: 'SER-ESTAR', wrong: { 'éramos': 'SER-ESTAR', 'teníamos': 'TENER-STATE' } }]],
      },
    ],
    dialog: {
      title: 'Aan tafel bij oma',
      lines: [['Ana', 'Tom, ¿estás listo? La sopa ya está en la mesa.', 'Tom, ben je klaar? De soep staat al op tafel.'], ['Tom', 'Sí, ya voy. ¡Qué rica está! ¿La ha hecho tu abuela?', 'Ja, ik kom eraan. Wat is die lekker! Heeft je oma hem gemaakt?'],
        ['Ana', 'Sí. Mi abuela es muy lista: sabe que te encanta.', 'Ja. Mijn oma is heel slim: ze weet dat je er dol op bent.'], ['Tom', 'Es muy atenta. Pero está muy callada hoy, ¿no?', 'Ze is heel attent. Maar ze is erg stil vandaag, of niet?'],
        ['Ana', 'Está agotada. Lleva despierta desde las seis para cocinar.', 'Ze is uitgeput. Ze is al sinds zes uur wakker om te koken.'], ['Tom', 'Pues todo está muy rico. Solo la fruta está un poco verde.', 'Nou, alles is heel lekker. Alleen het fruit is een beetje onrijp.'],
        ['Ana', 'No se lo digas, que es muy orgullosa.', 'Zeg dat niet tegen haar, want ze is erg trots.'], ['Tom', 'Tranquila, soy un chico educado.', 'Rustig maar, ik ben een beleefde jongen.']],
      q: [['Waarom is oma stil?', ['Ze is boos', 'Ze is uitgeput', 'Ze is ziek'], 1], ['Wat betekent "la fruta está verde"?', ['Het fruit is groen van kleur', 'Het fruit is onrijp', 'Het fruit is vers'], 1]],
    },
  },
  {
    id: 60, title: 'Aan de ene kant', goal: 'Voor- en nadelen afwegen en je zinnen aan elkaar verbinden',
    intro: `<p>Met verbindingswoorden maak je van losse zinnen een betoog.</p>
<table><tr><td>tegenstelling</td><td>pero, <b>sin embargo</b> (toch), aunque, <b>a pesar de</b> (ondanks)</td></tr><tr><td>vergelijking</td><td><b>en cambio</b> (daarentegen)</td></tr><tr><td>gevolg</td><td>por eso, así que, <b>por lo tanto</b> (dus)</td></tr>
<tr><td>reden</td><td>porque, <b>ya que</b> (aangezien)</td></tr><tr><td>toevoegen</td><td>además, <b>incluso</b> (zelfs)</td></tr></table>
<ul><li><b>A pesar de</b> + zelfstandig naamwoord of infinitief: <i>a pesar del ruido</i>. Met een hele zin: <i>a pesar de que</i>.</li>
<li><b>Aunque</b> + indicatief = hoewel (een feit): <i>aunque llueve</i>. Aunque + subjuntivo = ook al, zelfs als: <i>aunque llueva</i>.</li>
<li><b>Sino</b> is "maar" na een ontkenning die je verbetert: <i>No vivo en Madrid, sino en Barcelona</i>. Het Nederlands heeft daar gewoon "maar".</li>
<li>Sin embargo en por lo tanto beginnen een nieuw zinsdeel, met een komma erna.</li></ul>`,
    lessons: [
      {
        w: [['sin embargo', 'toch', { alt: ['echter', 'niettemin', 'desondanks', 'evenwel'] }], ['en cambio', 'daarentegen', { alt: ['aan de andere kant', 'in plaats daarvan'] }],
          ['a pesar de', 'ondanks', { alt: ['in weerwil van', 'niettegenstaande'], n: 'A pesar de que + zin = ondanks dat.' }], ['la ventaja', 'het voordeel'], ['la desventaja', 'het nadeel'],
          ['por un lado', 'aan de ene kant', { alt: ['enerzijds'], n: 'Por otro lado = aan de andere kant.' }]],
        s: [['La ciudad es cara. Sin embargo, me encanta vivir aquí.', 'De stad is duur. Toch vind ik het heerlijk om hier te wonen.', { c: 'CONN' }], ['El pueblo es barato; en cambio, la ciudad es cara.', 'Het dorp is goedkoop; de stad daarentegen is duur.', { c: 'CONN' }],
          ['A pesar del ruido, duermo bien.', 'Ondanks het lawaai slaap ik goed.', { c: 'CONN' }], ['Vivir en el centro tiene muchas ventajas.', 'In het centrum wonen heeft veel voordelen.', { x: ['ventajas'] }],
          ['La desventaja del campo es que necesitas coche.', 'Het nadeel van het platteland is dat je een auto nodig hebt.'], ['Por un lado me gusta la ciudad, pero echo de menos el campo.', 'Aan de ene kant hou ik van de stad, maar ik mis het platteland.', { c: 'CONN' }],
          ['A pesar de vivir lejos, voy al trabajo en bicicleta.', 'Ondanks dat ik ver weg woon, ga ik met de fiets naar mijn werk.', { c: 'CONN' }]],
        c: [['El piso es pequeño. ___, es muy bonito.', 'Sin embargo', 'Het appartement is klein. Toch is het heel mooi.', ['Sin embargo', 'Por eso', 'Porque'], { c: 'CONN', wrong: { 'por eso': 'CONN', porque: 'CONN' }, why: 'Een tegenstelling: sin embargo. Por eso geeft een gevolg.' }],
          ['___ la lluvia, salimos a pasear.', 'A pesar de', 'Ondanks de regen gingen wij wandelen.', ['A pesar de', 'Aunque', 'Sin embargo'], { c: 'CONN', wrong: { aunque: 'CONN', 'sin embargo': 'CONN' }, why: 'Voor een zelfstandig naamwoord: a pesar de. Aunque heeft een werkwoord nodig.' }],
          ['Yo prefiero el campo; mi mujer, ___, prefiere la ciudad.', 'en cambio', 'Ik heb liever het platteland; mijn vrouw daarentegen heeft liever de stad.', ['en cambio', 'por eso', 'además'], { c: 'CONN', wrong: { 'por eso': 'CONN', 'además': 'CONN' }, why: 'Twee dingen tegenover elkaar zetten: en cambio.' }],
          ['A pesar ___ frío, fuimos a la playa.', 'del', 'Ondanks de kou gingen wij naar het strand.', ['del', 'de', 'el'], { c: 'PREP', wrong: { de: 'PREP', el: 'PREP' }, why: 'A pesar de + el wordt a pesar del.' }]],
      },
      {
        w: [['por lo tanto', 'bijgevolg', { alt: ['dus', 'daarom', 'derhalve', 'daardoor'] }], ['es decir', 'dat wil zeggen', { alt: ['met andere woorden', 'oftewel', 'dat betekent'] }],
          ['en primer lugar', 'ten eerste', { alt: ['in de eerste plaats', 'allereerst', 'om te beginnen'] }], ['el tráfico', 'het verkeer'], ['el transporte público', 'het openbaar vervoer', { alt: ['ov', 'het ov'] }],
          ['la calidad', 'de kwaliteit', { n: 'La calidad de vida = de levenskwaliteit.' }]],
        s: [['En primer lugar, en la ciudad hay más trabajo.', 'Ten eerste is er in de stad meer werk.', { c: 'CONN' }], ['Hay mucho tráfico; por lo tanto, prefiero ir en metro.', 'Er is veel verkeer; daarom ga ik liever met de metro.', { c: 'CONN' }],
          ['El transporte público es bueno, es decir, no necesitas coche.', 'Het openbaar vervoer is goed, dat wil zeggen, je hebt geen auto nodig.', { c: 'CONN' }], ['En el campo la calidad de vida es mejor.', 'Op het platteland is de levenskwaliteit beter.'],
          ['No hay transporte público. Por lo tanto, todos usan el coche.', 'Er is geen openbaar vervoer. Daarom gebruikt iedereen de auto.', { c: 'CONN' }], ['Trabajo desde casa, es decir, no tengo que vivir en la ciudad.', 'Ik werk vanuit huis, dat wil zeggen, ik hoef niet in de stad te wonen.', { c: 'CONN' }],
          ['Aunque haya mucho tráfico, iré en coche.', 'Ook al is er veel verkeer, ik ga met de auto.', { c: 'SUBJ' }]],
        c: [['No hay metro; ___, tengo que ir en coche.', 'por lo tanto', 'Er is geen metro; dus moet ik met de auto.', ['por lo tanto', 'sin embargo', 'aunque'], { c: 'CONN', wrong: { 'sin embargo': 'CONN', aunque: 'CONN' }, why: 'Een gevolg: por lo tanto.' }],
          ['Soy vegetariano, ___, no como carne.', 'es decir', 'Ik ben vegetariër, dat wil zeggen, ik eet geen vlees.', ['es decir', 'en cambio', 'a pesar de'], { c: 'CONN', wrong: { 'en cambio': 'CONN', 'a pesar de': 'CONN' }, why: 'Je legt uit wat je bedoelt: es decir.' }],
          ['___ mañana llueva, iremos al campo.', 'Aunque', 'Ook al regent het morgen, wij gaan naar het platteland.', ['Aunque', 'A pesar de', 'Sin embargo'], { c: 'CONN', wrong: { 'a pesar de': 'CONN', 'sin embargo': 'CONN' }, why: 'Voor een zin met een werkwoord: aunque. Met de subjuntivo betekent het ook al.' }],
          ['Aunque ahora ___, no llevo paraguas.', 'llueve', 'Hoewel het nu regent, heb ik geen paraplu bij me.', ['llueve', 'llueva', 'lloverá'], { c: 'SUBJ', wrong: { llueva: 'SUBJ', 'lloverá': 'SUBJ' }, why: 'Het regent nu echt, het is een feit: aunque + indicatief.' }]],
      },
      {
        w: [['ya que', 'aangezien', { alt: ['omdat', 'daar', 'nu'] }], ['incluso', 'zelfs', { alt: ['zelfs ook', 'tot en met'] }], ['sino', 'maar (na ontkenning)', { alt: ['maar', 'maar juist', 'maar wel'], n: 'Na een ontkenning die je verbetert: no A, sino B.' }],
          ['cada vez más', 'steeds meer', { alt: ['meer en meer', 'almaar meer', 'steeds'] }], ['la naturaleza', 'de natuur'], ['la tranquilidad', 'de rust', { alt: ['de kalmte', 'kalmte', 'de stilte'] }]],
        s: [['No vivo en la ciudad, sino en un pueblo.', 'Ik woon niet in de stad, maar in een dorp.', { c: 'CONN' }], ['Ya que trabajas desde casa, puedes vivir en el campo.', 'Aangezien je vanuit huis werkt, kun je op het platteland wonen.', { c: 'CONN' }],
          ['Cada vez más gente deja la ciudad.', 'Steeds meer mensen verlaten de stad.'], ['En el pueblo todos se conocen, incluso los niños.', 'In het dorp kent iedereen elkaar, zelfs de kinderen.', { c: 'CONN' }],
          ['Lo que busco no es dinero, sino tranquilidad.', 'Wat ik zoek is geen geld, maar rust.', { c: 'CONN' }], ['Me gusta la naturaleza; sin embargo, necesito la ciudad.', 'Ik hou van de natuur; toch heb ik de stad nodig.', { c: 'CONN' }],
          ['Los pisos son cada vez más caros, incluso en las afueras.', 'De appartementen worden steeds duurder, zelfs in de buitenwijken.', { c: 'CONN', x: ['pisos', 'caros'] }]],
        c: [['No es caro, ___ barato.', 'sino', 'Het is niet duur, maar goedkoop.', ['sino', 'pero', 'si no'], { c: 'CONN', wrong: { pero: 'CONN', 'si no': 'CONN' }, why: 'Na een ontkenning die je verbetert is "maar" sino, niet pero.' }],
          ['Es caro, ___ me gusta.', 'pero', 'Het is duur, maar ik vind het mooi.', ['pero', 'sino', 'ya que'], { c: 'CONN', wrong: { sino: 'CONN', 'ya que': 'CONN' }, why: 'Er wordt niets verbeterd, alleen iets tegenover gezet: pero.' }],
          ['___ no tienes coche, ven en tren.', 'Ya que', 'Aangezien je geen auto hebt, kom met de trein.', ['Ya que', 'Aunque', 'Sino'], { c: 'CONN', wrong: { aunque: 'CONN', sino: 'CONN' }, why: 'Een reden die de ander al kent: ya que.' }],
          ['La vida es cada vez ___ cara.', 'más', 'Het leven wordt steeds duurder.', ['más', 'mucho', 'muy'], { c: 'COMPAR', wrong: { mucho: 'COMPAR', muy: 'COMPAR' }, why: 'Steeds duurder is cada vez más cara.' }]],
      },
    ],
    dialog: {
      title: 'Stad of dorp?',
      lines: [['Carlos', 'Ana, me voy a vivir al pueblo de mis abuelos.', 'Ana, ik ga in het dorp van mijn grootouders wonen.'], ['Ana', '¿De verdad? Por un lado te entiendo, pero por otro lado allí no hay nada.', 'Echt waar? Aan de ene kant begrijp ik je, maar aan de andere kant is daar niets.'],
        ['Carlos', 'No es verdad. Hay naturaleza y tranquilidad. En cambio, aquí solo hay tráfico y ruido.', 'Dat is niet waar. Er is natuur en rust. Hier daarentegen is alleen verkeer en lawaai.'], ['Ana', 'Sin embargo, en la ciudad tienes trabajo, cines y transporte público.', 'Toch heb je in de stad werk, bioscopen en openbaar vervoer.'],
        ['Carlos', 'Ya que trabajo desde casa, eso me da igual. Además, los pisos son cada vez más caros.', 'Aangezien ik vanuit huis werk, maakt dat me niet uit. Bovendien worden de appartementen steeds duurder.'], ['Ana', 'Eso sí. Pero a pesar de todo, yo no podría vivir sin mis amigos cerca.', 'Dat is waar. Maar ondanks alles zou ik niet kunnen leven zonder mijn vrienden in de buurt.'],
        ['Carlos', 'No te digo que vengas a vivir, sino que vengas a verme.', 'Ik zeg niet dat je er moet komen wonen, maar dat je me moet komen opzoeken.'], ['Ana', 'Vale. Aunque llueva, iré el primer fin de semana.', 'Oké. Ook al regent het, ik kom het eerste weekend.']],
      q: [['Waarom kan Carlos in het dorp gaan wonen?', ['Omdat hij vanuit huis werkt', 'Omdat hij met pensioen is', 'Omdat hij daar werk heeft gevonden'], 0], ['Wat belooft Ana?', ['Dat ze ook verhuist', 'Dat ze het eerste weekend langskomt', 'Dat ze elke dag belt'], 1]],
    },
  },
  {
    id: 61, title: 'Een klacht indienen', goal: 'Klagen en iets regelen, en daarbij kiezen tussen subjuntivo en indicatief',
    intro: `<p>Bij een klacht komt alles van de subjuntivo samen. De keuze hangt af van wat je met de zin doet:</p>
<table><tr><td>iets <b>willen</b> of eisen</td><td>Quiero que me <b>devuelvan</b> el dinero.</td><td>subjuntivo</td></tr><tr><td>een <b>gevoel</b> of oordeel</td><td>Es increíble que nadie <b>conteste</b>.</td><td>subjuntivo</td></tr>
<tr><td><b>twijfel</b></td><td>No creo que <b>sea</b> mi culpa.</td><td>subjuntivo</td></tr><tr><td><b>nog niet gebeurd</b></td><td>Cuando <b>venga</b> el técnico...</td><td>subjuntivo</td></tr>
<tr><td>een <b>feit</b> melden</td><td>Creo que <b>hay</b> un error.</td><td>indicatief</td></tr></table>
<ul><li>Dezelfde persoon in beide delen: infinitief. <i>Quiero hablar con el encargado.</i></li>
<li>Beleefd blijven doe je met de condicional: <i>¿Podría...?</i>, <i>Me gustaría...</i></li>
<li>Na <b>si</b> nooit de subjuntivo van het presens: <i>Si no lo arreglan, pondré una reclamación</i>.</li>
<li>In het Nederlands hoor je dit verschil niet. Vraag je daarom steeds af: meld ik iets, of wil, voel of betwijfel ik iets?</li></ul>`,
    lessons: [
      {
        w: [['quejarse', 'klagen', { alt: ['zich beklagen', 'zijn beklag doen'], n: 'Quejarse de algo = over iets klagen.' }], ['la queja', 'de klacht'],
          ['la reclamación', 'de officiële klacht', { alt: ['de klacht', 'klacht', 'de reclamatie', 'de claim'], n: 'La hoja de reclamaciones: het klachtenformulier dat elke zaak in Spanje moet hebben.' }], ['el servicio', 'de service', { alt: ['de dienst', 'dienst', 'de bediening', 'het toilet'] }],
          ['atender', 'helpen (klant)', { alt: ['helpen', 'bedienen', 'te woord staan', 'aandacht geven'], n: 'Atiendo, atiendes, atiende.' }], ['el encargado', 'de bedrijfsleider', { alt: ['de manager', 'manager', 'de chef', 'de verantwoordelijke'], n: 'Vrouw: la encargada.' }]],
        s: [['Quiero hablar con el encargado.', 'Ik wil de bedrijfsleider spreken.'], ['Quiero que me atienda otra persona.', 'Ik wil dat iemand anders me helpt.', { c: 'SUBJ' }],
          ['Es increíble que nadie conteste al teléfono.', 'Het is ongelooflijk dat niemand de telefoon opneemt.', { c: 'SUBJ' }], ['Creo que hay un error en la factura.', 'Ik denk dat er een fout in de factuur zit.', { c: 'SUBJ' }],
          ['No creo que el servicio sea tan malo.', 'Ik denk niet dat de service zo slecht is.', { c: 'SUBJ' }], ['Me gustaría poner una reclamación.', 'Ik zou graag een officiële klacht indienen.', { c: 'FUT-COND' }],
          ['Los clientes se quejan de que nadie los atiende.', 'De klanten klagen dat niemand hen helpt.', { x: ['clientes'] }]],
        c: [['Quiero que me ___ el dinero.', 'devuelvan', 'Ik wil dat ze me het geld teruggeven.', ['devuelvan', 'devuelven', 'devolver'], { c: 'SUBJ', wrong: { devuelven: 'SUBJ', devolver: 'SUBJ' }, why: 'Je eist iets van een ander: quiero que + subjuntivo.' }],
          ['Quiero ___ con el encargado.', 'hablar', 'Ik wil met de bedrijfsleider praten.', ['hablar', 'que hable', 'hablo'], { c: 'SUBJ', wrong: { 'que hable': 'SUBJ', hablo: 'SUBJ' }, why: 'Jij wilt en jij praat: infinitief.' }],
          ['Creo que ___ un error en la cuenta.', 'hay', 'Ik denk dat er een fout in de rekening zit.', ['hay', 'haya', 'está'], { c: 'SUBJ', wrong: { haya: 'SUBJ', 'está': 'HAY-ESTAR' }, why: 'Creo que meldt wat volgens jou waar is: indicatief.' }],
          ['Es increíble que el servicio ___ tan malo.', 'sea', 'Het is ongelooflijk dat de service zo slecht is.', ['sea', 'es', 'será'], { c: 'SUBJ', wrong: { es: 'SUBJ', 'será': 'SUBJ' }, why: 'Een oordeel met es increíble que: subjuntivo.' }]],
      },
      {
        w: [['el reembolso', 'de terugbetaling', { alt: ['de restitutie', 'restitutie', 'geld terug'] }], ['estropeado', 'kapot', { alt: ['stuk', 'defect', 'bedorven'] }], ['solucionar', 'oplossen', { alt: ['verhelpen', 'regelen'] }],
          ['exigir', 'eisen', { alt: ['verlangen', 'opeisen'], n: 'Exijo, exiges, exige.' }], ['la disculpa', 'het excuus', { alt: ['de verontschuldiging', 'verontschuldiging'], n: 'Pedir disculpas = excuses aanbieden.' }],
          ['el daño', 'de schade', { n: 'Hacer daño = pijn doen.' }]],
        s: [['El portátil llegó estropeado y exijo un reembolso.', 'De laptop kwam kapot aan en ik eis een terugbetaling.'], ['Espero que solucionen el problema hoy.', 'Ik hoop dat ze het probleem vandaag oplossen.', { c: 'SUBJ' }],
          ['Cuando venga el técnico, le enseñaré los daños.', 'Als de monteur komt, laat ik hem de schade zien.', { c: 'SUBJ', x: ['daños'] }], ['No me parece justo que tenga que pagar yo el envío.', 'Ik vind het niet eerlijk dat ik de verzending moet betalen.', { c: 'SUBJ' }],
          ['Si no lo solucionan, pondré una reclamación.', 'Als ze het niet oplossen, dien ik een officiële klacht in.', { c: 'SI' }], ['Es verdad que el paquete llegó a tiempo, pero estaba roto.', 'Het is waar dat het pakket op tijd kwam, maar het was kapot.', { c: 'SUBJ' }],
          ['Quiero que me pidan disculpas.', 'Ik wil dat ze me hun excuses aanbieden.', { c: 'SUBJ', x: ['disculpas'] }]],
        c: [['Si no me ___ el dinero, llamaré a la policía.', 'devuelven', 'Als ze me het geld niet teruggeven, bel ik de politie.', ['devuelven', 'devuelvan', 'devolverán'], { c: 'SI', wrong: { devuelvan: 'SI', 'devolverán': 'SI' }, why: 'Na si het presens, geen subjuntivo en geen futuro.' }],
          ['Cuando me ___ el reembolso, te avisaré.', 'hagan', 'Als ze me het geld terugbetalen, laat ik het je weten.', ['hagan', 'hacen', 'harán'], { c: 'SUBJ', wrong: { hacen: 'SUBJ', 'harán': 'SUBJ' }, why: 'Nog niet gebeurd: cuando + subjuntivo.' }],
          ['Es verdad que el técnico ___ ayer.', 'vino', 'Het is waar dat de monteur gisteren kwam.', ['vino', 'venga', 'viene'], { c: 'SUBJ', wrong: { venga: 'SUBJ', viene: 'PRET' }, why: 'Es verdad que stelt een feit vast: indicatief, hier in het verleden.' }],
          ['Exijo que me ___ perdón.', 'pidan', 'Ik eis dat ze me hun excuses aanbieden.', ['pidan', 'piden', 'pedan'], { c: 'SUBJ', wrong: { piden: 'SUBJ', pedan: 'CONJ-STEM' }, why: 'Na exigir que de subjuntivo, met de stam van pido.' }]],
      },
      {
        w: [['el malentendido', 'het misverstand'], ['la atención al cliente', 'de klantenservice', { alt: ['de klantendienst', 'klantenservice'] }], ['el derecho', 'het recht', { n: 'Tener derecho a = recht hebben op.' }],
          ['cuanto antes', 'zo snel mogelijk', { alt: ['zo spoedig mogelijk', 'zo gauw mogelijk', 'zsm'] }], ['la molestia', 'de overlast', { alt: ['het ongemak', 'ongemak', 'de hinder', 'de last'], n: 'Perdone las molestias = excuses voor het ongemak.' }],
          ['satisfecho', 'tevreden', { alt: ['voldaan', 'tevreden gesteld'] }]],
        s: [['Seguro que ha sido un malentendido.', 'Het is vast een misverstand geweest.', { c: 'SUBJ' }], ['He llamado a atención al cliente tres veces.', 'Ik heb de klantenservice drie keer gebeld.'],
          ['Tengo derecho a que me devuelvan el dinero.', 'Ik heb er recht op dat ze me het geld teruggeven.', { c: 'SUBJ' }], ['Necesito que lo arreglen cuanto antes.', 'Ik wil dat ze het zo snel mogelijk repareren.', { c: 'SUBJ' }],
          ['Sentimos mucho las molestias.', 'Onze excuses voor het ongemak.', { x: ['molestias'] }], ['No estoy satisfecho con el servicio.', 'Ik ben niet tevreden over de service.'],
          ['No me voy hasta que me atienda el encargado.', 'Ik ga niet weg totdat de bedrijfsleider me helpt.', { c: 'SUBJ' }]],
        c: [['Necesito que lo ___ cuanto antes.', 'arreglen', 'Ik wil dat ze het zo snel mogelijk repareren.', ['arreglen', 'arreglan', 'arreglar'], { c: 'SUBJ', wrong: { arreglan: 'SUBJ', arreglar: 'SUBJ' } }],
          ['Tengo derecho ___ un reembolso.', 'a', 'Ik heb recht op een terugbetaling.', ['a', 'de', 'en'], { c: 'PREP', wrong: { de: 'PREP', en: 'PREP' }, why: 'Recht hebben op is tener derecho a.' }],
          ['Seguro que ___ un malentendido.', 'es', 'Het is vast een misverstand.', ['es', 'sea', 'esté'], { c: 'SUBJ', wrong: { sea: 'SUBJ', 'esté': 'SUBJ' }, why: 'Seguro que drukt zekerheid uit: indicatief.' }],
          ['No me voy hasta que me ___ el encargado.', 'atienda', 'Ik ga niet weg totdat de bedrijfsleider me helpt.', ['atienda', 'atiende', 'atenderá'], { c: 'SUBJ', wrong: { atiende: 'SUBJ', 'atenderá': 'SUBJ' }, why: 'Hasta que over iets wat nog moet gebeuren: subjuntivo.' }]],
      },
    ],
    dialog: {
      title: 'Klacht in het hotel',
      lines: [['María', 'Buenas tardes. Quiero hablar con el encargado, por favor.', 'Goedemiddag. Ik wil de bedrijfsleider spreken, alstublieft.'], ['Luis', 'Soy yo. ¿En qué puedo ayudarla?', 'Dat ben ik. Waarmee kan ik u helpen?'],
        ['María', 'El aire acondicionado de mi habitación está estropeado y nadie viene a arreglarlo.', 'De airco van mijn kamer is kapot en niemand komt hem repareren.'], ['Luis', 'Lo siento mucho. Es raro que el técnico no esté aquí ya.', 'Het spijt me zeer. Het is vreemd dat de monteur er nog niet is.'],
        ['María', 'Llevo dos días esperando. Quiero que me cambien de habitación o que me devuelvan el dinero.', 'Ik wacht al twee dagen. Ik wil dat u me een andere kamer geeft of mijn geld teruggeeft.'], ['Luis', 'Tiene usted razón. En cuanto quede libre una habitación, se la damos.', 'U hebt gelijk. Zodra er een kamer vrijkomt, krijgt u die.'],
        ['María', '¿Y si no queda ninguna libre?', 'En als er geen enkele vrijkomt?'], ['Luis', 'Entonces le hacemos un descuento. Perdone las molestias.', 'Dan geven wij u korting. Excuses voor het ongemak.']],
      q: [['Wat is het probleem?', ['De airco is kapot', 'De kamer is vies', 'De rekening klopt niet'], 0], ['Wat wil María?', ['Een andere kamer of haar geld terug', 'Een gratis diner', 'Met de monteur praten'], 0]],
    },
  },
  {
    id: 62, title: 'Alles samen', goal: 'Terugkijken en vooruitkijken met alles van B1 door elkaar',
    intro: `<p>In B1 heb je drie nieuwe tijden en een nieuwe wijs geleerd. Zo kies je:</p>
<table><tr><td>wat zal gebeuren, of wat je vermoedt</td><td><b>futuro</b></td><td>Iré. Estará en casa.</td></tr><tr><td>wat zou gebeuren, advies, beleefdheid</td><td><b>condicional</b></td><td>Iría. Deberías ir.</td></tr>
<tr><td>wat al gebeurd was</td><td><b>pluscuamperfecto</b></td><td>Ya había ido.</td></tr><tr><td>wens, gevoel, twijfel, doel, later</td><td><b>subjuntivo</b></td><td>Quiero que vayas.</td></tr><tr><td>verbod</td><td><b>no + subjuntivo</b></td><td>No vayas.</td></tr></table>
<ul><li>Na <b>si</b> het presens, na <b>cuando</b> over later de subjuntivo: <i>Si puedo, iré. Cuando pueda, iré.</i></li>
<li>Worden: ponerse, volverse, hacerse, quedarse.</li>
<li>Al, nog steeds, weer, niet meer: llevar, seguir, volver a, dejar de.</li>
<li>Twijfel je tussen indicatief en subjuntivo? Meld je een feit, dan indicatief. Wil, voel of betwijfel je iets, dan subjuntivo.</li></ul>`,
    lessons: [
      {
        w: [['el reto', 'de uitdaging'], ['la etapa', 'de fase', { alt: ['de etappe', 'etappe', 'de periode', 'het stadium'] }], ['superar', 'overwinnen', { alt: ['te boven komen', 'overtreffen', 'doorstaan'] }],
          ['arrepentirse', 'spijt hebben', { alt: ['spijt krijgen', 'berouw hebben'], n: 'Me arrepiento de... = ik heb spijt van...' }], ['valer la pena', 'de moeite waard zijn', { alt: ['de moeite lonen', 'het waard zijn', 'lonen'] }],
          ['la ilusión', 'het enthousiasme', { alt: ['de voorpret', 'de hoop', 'de droom', 'de illusie'], n: 'Me hace ilusión = ik verheug me erop. Typisch Spaans.' }]],
        s: [['Aprender español ha sido un reto, pero ha valido la pena.', 'Spaans leren is een uitdaging geweest, maar het was de moeite waard.'], ['Cuando empecé, nunca había hablado con un español.', 'Toen ik begon, had ik nog nooit met een Spanjaard gepraat.', { c: 'PLUSC' }],
          ['No me arrepiento de nada.', 'Ik heb nergens spijt van.'], ['Empieza una nueva etapa de mi vida.', 'Er begint een nieuwe fase van mijn leven.'],
          ['Me hace mucha ilusión que vengas a verme.', 'Ik verheug me er erg op dat je me komt opzoeken.', { c: 'SUBJ' }], ['Si superas el miedo, hablarás mejor.', 'Als je de angst overwint, ga je beter praten.', { c: 'SI' }],
          ['Yo que tú, lo intentaría: vale la pena.', 'Als ik jou was, zou ik het proberen: het is de moeite waard.', { c: 'FUT-COND' }]],
        c: [['Cuando ___ el examen, lo celebraremos.', 'apruebes', 'Als je slaagt voor het examen, vieren wij dat.', ['apruebes', 'apruebas', 'aprobarás'], { c: 'SUBJ', wrong: { apruebas: 'SUBJ', 'aprobarás': 'SUBJ' }, why: 'Cuando over later: subjuntivo.' }],
          ['Si ___ el examen, lo celebraremos.', 'apruebas', 'Als je slaagt voor het examen, vieren wij dat.', ['apruebas', 'apruebes', 'aprobarás'], { c: 'SI', wrong: { apruebes: 'SI', 'aprobarás': 'SI' }, why: 'Na si blijft het presens, ook over later.' }],
          ['Me hace ilusión que ___ conmigo.', 'vengas', 'Ik vind het heel leuk dat je met me meegaat.', ['vengas', 'vienes', 'vendrás'], { c: 'SUBJ', wrong: { vienes: 'SUBJ', 'vendrás': 'SUBJ' }, why: 'Een gevoel over wat een ander doet: subjuntivo.' }],
          ['Antes de este curso, nunca ___ una novela en español.', 'había leído', 'Voor deze cursus had ik nog nooit een roman in het Spaans gelezen.', ['había leído', 'he leído', 'leía'], { c: 'PLUSC', wrong: { 'he leído': 'PLUSC', 'leía': 'PLUSC' } }]],
      },
      {
        w: [['acordarse', 'zich herinneren', { alt: ['onthouden', 'nog weten', 'denken aan', 'herinneren'], n: 'Me acuerdo de ti. Altijd met de.' }], ['atreverse', 'durven', { alt: ['het aandurven', 'wagen'], n: 'Atreverse a + infinitief.' }],
          ['la confianza', 'het vertrouwen', { alt: ['het zelfvertrouwen', 'zelfvertrouwen'] }], ['la libertad', 'de vrijheid'], ['la felicidad', 'het geluk (gelukkig zijn)', { alt: ['het geluk', 'geluk', 'de blijdschap'], n: 'Geluk hebben is tener suerte.' }],
          ['disfrutar', 'genieten', { alt: ['genieten van', 'plezier hebben'], n: 'Disfrutar de algo.' }]],
        s: [['¿Te acuerdas de tu primera clase de español?', 'Herinner je je je eerste Spaanse les nog?', { x: ['primera'] }], ['Al principio no me atrevía a hablar.', 'In het begin durfde ik niet te praten.', { c: 'IMPF-INDEF' }],
          ['Poco a poco he ganado confianza.', 'Beetje bij beetje heb ik vertrouwen gekregen.'], ['Espero que disfrutes mucho del viaje.', 'Ik hoop dat je erg van de reis geniet.', { c: 'SUBJ' }],
          ['Para mí, la felicidad es tener tiempo libre.', 'Voor mij is geluk vrije tijd hebben.', { c: 'POR-PARA' }], ['No dejes de estudiar aunque estés cansado.', 'Stop niet met studeren, ook al ben je moe.', { c: 'IMPER-NEG' }],
          ['Me encantaría tener más libertad en el trabajo.', 'Ik zou heel graag meer vrijheid in mijn werk hebben.', { c: 'FUT-COND' }]],
        c: [['Al principio no me ___ a hablar.', 'atrevía', 'In het begin durfde ik niet te praten.', ['atrevía', 'atreví', 'atrevería'], { c: 'IMPF-INDEF', wrong: { 'atreví': 'IMPF-INDEF', 'atrevería': 'FUT-COND' }, why: 'Hoe het in die tijd was: imperfecto.' }],
          ['Espero que ___ de las vacaciones.', 'disfrutéis', 'Ik hoop dat jullie van de vakantie genieten.', ['disfrutéis', 'disfrutáis', 'disfrutaréis'], { c: 'SUBJ', wrong: { 'disfrutáis': 'SUBJ', 'disfrutaréis': 'SUBJ' } }],
          ['No ___ miedo, todo irá bien.', 'tengas', 'Wees niet bang, alles komt goed.', ['tengas', 'tienes', 'ten'], { c: 'IMPER-NEG', wrong: { tienes: 'IMPER-NEG', ten: 'IMPER-NEG' }, why: 'Verbod: no + subjuntivo. Ten is de bevestigende vorm.' }],
          ['¿Te acuerdas ___ mí?', 'de', 'Herinner je je mij nog?', ['de', 'a', 'en'], { c: 'PREP', wrong: { a: 'PREP', en: 'PREP' }, why: 'Het is acordarse de.' }]],
      },
      {
        w: [['la meta', 'het einddoel', { alt: ['het doel', 'doel', 'de finish', 'de eindstreep'] }], ['el paso', 'de stap', { alt: ['de pas', 'de doorgang'] }], ['avanzar', 'vooruitgaan', { alt: ['vorderen', 'verder komen', 'vooruitkomen', 'opschieten'] }],
          ['agradecer', 'bedanken voor', { alt: ['bedanken', 'danken', 'dankbaar zijn voor'], n: 'Agradezco, agradeces. Te agradezco la ayuda.' }], ['el apoyo', 'de steun', { alt: ['de ondersteuning', 'ondersteuning'] }],
          ['pase lo que pase', 'wat er ook gebeurt', { alt: ['hoe dan ook', 'wat er ook gebeure'] }]],
        s: [['Mi meta es hablar español sin miedo.', 'Mijn einddoel is Spaans praten zonder angst.'], ['Sigo avanzando paso a paso.', 'Ik ga stap voor stap verder vooruit.', { c: 'PERIF' }],
          ['Te agradezco mucho tu apoyo.', 'Ik bedank je hartelijk voor je steun.'], ['Pase lo que pase, seguiré estudiando.', 'Wat er ook gebeurt, ik blijf studeren.', { c: 'PERIF' }],
          ['Dentro de un año hablaré mucho mejor.', 'Over een jaar spreek ik veel beter.', { c: 'FUT-COND' }], ['Ojalá consigas todas tus metas.', 'Hopelijk bereik je al je doelen.', { c: 'SUBJ', x: ['metas'] }],
          ['Me he vuelto más abierto desde que hablo otro idioma.', 'Ik ben opener geworden sinds ik een andere taal spreek.', { c: 'CAMBIO' }]],
        c: [['___ dos años estudiando español.', 'Llevo', 'Ik leer al twee jaar Spaans.', ['Llevo', 'Sigo', 'Hago'], { c: 'PERIF', wrong: { sigo: 'PERIF', hago: 'PERIF' }, why: 'Hoe lang al: llevar + tijdsduur + gerundio.' }],
          ['Con el español me he ___ más abierto.', 'vuelto', 'Door het Spaans ben ik opener geworden.', ['vuelto', 'puesto', 'quedado'], { c: 'CAMBIO', wrong: { puesto: 'CAMBIO', quedado: 'CAMBIO' }, why: 'Een blijvende verandering van karakter: volverse.' }],
          ['Te agradezco que siempre me ___.', 'ayudes', 'Ik ben je dankbaar dat je me altijd helpt.', ['ayudes', 'ayudas', 'ayudarás'], { c: 'SUBJ', wrong: { ayudas: 'SUBJ', 'ayudarás': 'SUBJ' }, why: 'Agradecer que drukt een gevoel uit: subjuntivo.' }],
          ['Pase lo que pase, no ___ de estudiar.', 'dejes', 'Wat er ook gebeurt, stop niet met studeren.', ['dejes', 'dejas', 'deja'], { c: 'IMPER-NEG', wrong: { dejas: 'IMPER-NEG', deja: 'IMPER-NEG' } }]],
      },
    ],
    dialog: {
      title: 'Twee jaar later',
      lines: [['Ana', 'Tom, ¿te acuerdas de cuando llegaste a España? No te atrevías a pedir un café.', 'Tom, weet je nog toen je in Spanje aankwam? Je durfde geen koffie te bestellen.'], ['Tom', '¡Es verdad! Nunca había hablado con españoles y me ponía muy nervioso.', 'Dat is waar! Ik had nog nooit met Spanjaarden gepraat en ik werd heel zenuwachtig.'],
        ['Ana', 'Y ahora llevas dos años aquí y te has vuelto casi español.', 'En nu ben je hier al twee jaar en ben je bijna een Spanjaard geworden.'], ['Tom', 'Gracias a ti. Te agradezco que siempre tengas paciencia conmigo.', 'Dankzij jou. Ik ben je dankbaar dat je altijd geduld met me hebt.'],
        ['Ana', '¿Y qué harás el año que viene?', 'En wat ga je volgend jaar doen?'], ['Tom', 'Si apruebo el examen, me quedaré. Me gustaría trabajar aquí.', 'Als ik voor het examen slaag, blijf ik. Ik zou hier graag werken.'],
        ['Ana', 'Ojalá lo consigas. Cuando tengas el título, lo celebraremos.', 'Hopelijk lukt het je. Als je het diploma hebt, vieren wij dat.'], ['Tom', 'Pase lo que pase, seguiré hablando español. ¡Ha valido la pena!', 'Wat er ook gebeurt, ik blijf Spaans praten. Het was de moeite waard!']],
      q: [['Wat doet Tom als hij voor het examen slaagt?', ['Hij gaat terug naar Nederland', 'Hij blijft in Spanje', 'Hij gaat een andere taal leren'], 1], ['Waarom is het "si apruebo" maar "cuando tengas"?', ['Na si komt het presens, na cuando over later de subjuntivo', 'Het zijn twee verschillende personen', 'Tengas is verleden tijd'], 0]],
    },
  },
];

// Units 63 tot en met 82 (B2). Zelfde opbouw als a1a.js.
//
// Leerlijn B2. Per unit één hoofdpunt uit de grammatica, gekoppeld aan een thema.
// Bron voor de inhoud: het grammatica- en functie-inventaris B2 van het Plan Curricular del Instituto Cervantes
// en de gangbare volgorde in het onderwijs (eerst de subjuntivo in het verleden en de irreële zinnen,
// dan de bijzinnen, dan zinsbouw en werkwoordgroepen, tot slot register en idioom).
//
// nr  communicatiedoel                               grammatica                                           woordenschat
// 63  zeggen wat iemand van je wilde                 imperfecto de subjuntivo op -ra, na verleden tijd    werk en arbeidsvoorwaarden
// 64  wensen wat niet zo is, doen alsof              onregelmatige vormen; ojalá en como si               gevoelens en karakter
// 65  zeggen wat je zou doen als                     si + imperfecto de subjuntivo, condicional           geld en economie
// 66  reageren op wat al gebeurd is                  pretérito perfecto de subjuntivo (haya venido)       gezondheid en welzijn
// 67  vooruitkijken en vermoeden wat gebeurd is      futuro compuesto en condicional compuesto            wetenschap en technologie
// 68  spijt en gemiste kansen                        pluscuamperfecto de subjuntivo; si hubiera, habría   reizen en pech
// 69  doorgeven wat iemand zei                       indirecte rede in het verleden                       media en nieuws
// 70  toegeven en toch volhouden                     aunque, por mucho que, a pesar de que + subjuntivo   milieu en klimaat
// 71  voorwaarden stellen                            a no ser que, siempre que, con tal de que, en caso   justitie en regels
// 72  beschrijven wat je zoekt                       relatieve zin met subjuntivo                         personeel en vacatures
// 73  zeggen van wie iets is, in geschreven taal     cuyo, el cual, lo cual                               kunst en literatuur
// 74  vertellen wat er met iets gedaan is            lijdende vorm met ser en estar, tegenover se         politiek en samenleving
// 75  vertellen wat er van iemand geworden is        verbos de cambio verdiept                            migratie en integratie
// 76  zeggen hoe iets verloopt of afloopt            perífrasis: estar a punto de, acabar por, ir + ger.  ondernemen
// 77  werkwoorden met hun eigen voorzetsel           soñar con, contar con, insistir en, negarse a        relaties en omgang
// 78  een betoog opbouwen                            connectoren voor betoog                              discussiëren en overtuigen
// 79  zeggen wat opvalt of wat je bedoelt            lo + bijvoeglijk naamwoord, lo que, lo de            films en recensies
// 80  klein, lief, groot en heftig maken             diminutieven en augmentatieven                       thuis en onder vrienden
// 81  formeel schrijven en informeel praten          register: usted en formules tegenover spreektaal     formele brieven en klachten
// 82  het zeggen zoals Spanjaarden                   idiomatische uitdrukkingen; alles van B2 samen       uitdrukkingen
export default [
  {
    id: 63, title: 'Hij wilde dat ik kwam', goal: 'Zeggen wat iemand wilde, vroeg of verwachtte, met de imperfecto de subjuntivo',
    intro: `<p>Staat de hoofdzin in het <b>verleden</b> of in de condicional, dan gaat de subjuntivo mee naar het verleden: de <b>imperfecto de subjuntivo</b>.</p>
<table><tr><td>Quiero que</td><td><b>vengas</b>.</td><td>ik wil dat je komt</td></tr><tr><td>Quería que</td><td><b>vinieras</b>.</td><td>ik wilde dat je kwam</td></tr></table>
<p><b>Vorm:</b> neem de zij-vorm van de indefinido, haal <i>-ron</i> weg en zet er <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> achter.</p>
<table><tr><td>hablaron</td><td>habla<b>ra</b>, habla<b>ras</b>, habla<b>ra</b>, hablá<b>ramos</b>, habla<b>rais</b>, habla<b>ran</b></td></tr><tr><td>comieron</td><td>comie<b>ra</b>, comie<b>ras</b>, comié<b>ramos</b></td></tr></table>
<ul><li>De wij-vorm krijgt een accent: <i>habláramos, comiéramos</i>.</li>
<li>Een stamwissel uit de indefinido blijft in alle personen: <i>pidiera, durmiera, invirtiera</i>.</li>
<li>Ook na <i>me gustaría que</i>.</li>
<li>Het Nederlands gebruikt de gewone verleden tijd ("dat ik kwam"). In het Spaans is <i>quería que venía</i> fout.</li>
<li>Je komt ook <i>hablase, comiese</i> tegen. Dat betekent hetzelfde.</li></ul>`,
    lessons: [
      {
        w: [['el sindicato', 'de vakbond', { alt: ['de bond', 'de vakvereniging'] }], ['la plantilla', 'het personeel', { alt: ['het personeelsbestand', 'de staf'], n: 'Alle werknemers van een bedrijf samen.' }], ['el despido', 'het ontslag'],
          ['negociar', 'onderhandelen', { alt: ['onderhandelen over'] }], ['la jornada', 'de werkdag', { alt: ['de dag', 'de arbeidstijd'], n: 'Jornada completa = voltijd, media jornada = halve dagen.' }], ['aceptar', 'accepteren', { alt: ['aanvaarden', 'aannemen', 'akkoord gaan met'] }]],
        s: [['Mi jefe quería que trabajara los sábados.', 'Mijn baas wilde dat ik op zaterdag werkte.', { c: 'SUBJ-IMPF' }], ['El sindicato pidió que la empresa negociara los despidos.', 'De vakbond vroeg dat het bedrijf over de ontslagen onderhandelde.', { c: 'SUBJ-IMPF', x: ['despidos'] }],
          ['Nos pidieron que aceptáramos una jornada más larga.', 'Ze vroegen ons een langere werkdag te accepteren.', { c: 'SUBJ-IMPF' }], ['No esperaba que aceptaras ese puesto tan pronto.', 'Ik verwachtte niet dat je die baan zo snel zou aannemen.', { c: 'SUBJ-IMPF' }],
          ['Me gustaría que toda la plantilla llegara a tiempo.', 'Ik zou graag willen dat het hele personeel op tijd kwam.', { c: 'SUBJ-IMPF' }], ['Era necesario que habláramos con el sindicato antes de firmar.', 'Het was nodig dat wij met de vakbond praatten voordat wij tekenden.', { c: 'SUBJ-IMPF' }],
          ['Hoy el jefe quiere que negociemos, pero ayer quería que esperáramos.', 'Vandaag wil de baas dat wij onderhandelen, maar gisteren wilde hij dat wij wachtten.', { c: 'SUBJ-IMPF' }]],
        c: [['Mi jefa quería que yo ___ más horas.', 'trabajara', 'Mijn bazin wilde dat ik meer uren werkte.', ['trabajara', 'trabaje', 'trabajaba', 'trabajaría'], { c: 'SUBJ-IMPF', wrong: { trabaje: 'SUBJ-IMPF', trabajaba: 'SUBJ-IMPF', 'trabajaría': 'SUBJ-IMPF' }, why: 'Quería staat in het verleden, dus de subjuntivo ook: trabajara.' }],
          ['Nos pidieron que ___ el contrato ese mismo día.', 'firmáramos', 'Ze vroegen ons het contract diezelfde dag te tekenen.', ['firmáramos', 'firmemos', 'firmamos', 'firmaríamos'], { c: 'SUBJ-IMPF', wrong: { firmemos: 'SUBJ-IMPF', firmamos: 'SUBJ-IMPF', 'firmaríamos': 'SUBJ-IMPF' }, why: 'Na pidieron que de imperfecto de subjuntivo. De wij-vorm heeft een accent.' }],
          ['Quiero que ___ la oferta.', 'aceptes', 'Ik wil dat je het aanbod accepteert.', ['aceptes', 'aceptaras', 'aceptas', 'aceptar'], { c: 'SUBJ-IMPF', wrong: { aceptaras: 'SUBJ-IMPF', aceptas: 'SUBJ', aceptar: 'SUBJ' }, why: 'Quiero staat in het heden, dus de presente de subjuntivo.' }],
          ['El sindicato exigió que la empresa ___ con la plantilla.', 'negociara', 'De vakbond eiste dat het bedrijf met het personeel onderhandelde.', ['negociara', 'negocie', 'negoció', 'negociaba'], { c: 'SUBJ-IMPF', wrong: { negocie: 'SUBJ-IMPF', 'negoció': 'SUBJ-IMPF', negociaba: 'SUBJ-IMPF' } }]],
      },
      {
        w: [['el empresario', 'de ondernemer', { alt: ['de zakenman', 'de werkgever'], n: 'Vrouw: la empresaria.' }], ['el beneficio', 'de winst', { alt: ['het voordeel', 'de opbrengst'] }], ['la pérdida', 'het verlies'],
          ['el autónomo', "de zzp'er", { alt: ['de zelfstandige', 'de freelancer'], n: 'Vrouw: la autónoma. Soy autónomo = ik werk voor mezelf.' }], ['invertir', 'investeren', { alt: ['beleggen', 'omkeren'], n: 'Invierto, inviertes, invierte. Indefinido: invirtió, invirtieron.' }], ['el socio', 'de compagnon', { alt: ['de vennoot', 'het lid', 'de partner'], n: 'Vrouw: la socia.' }]],
        s: [['El empresario pidió a sus socios que invirtieran más dinero.', 'De ondernemer vroeg zijn compagnons meer geld te investeren.', { c: 'SUBJ-IMPF' }], ['Mi padre prefería que no trabajara como autónomo.', "Mijn vader had liever dat ik niet als zzp'er werkte.", { c: 'SUBJ-IMPF' }],
          ['Era importante que la empresa no perdiera dinero ese año.', 'Het was belangrijk dat het bedrijf dat jaar geen geld verloor.', { c: 'SUBJ-IMPF' }], ['Los socios esperaban que los beneficios crecieran cada año.', 'De compagnons verwachtten dat de winst elk jaar zou groeien.', { c: 'SUBJ-IMPF' }],
          ['Me sorprendió que un empresario tan joven ganara tanto.', "Het verbaasde me dat zo'n jonge ondernemer zoveel verdiende.", { c: 'SUBJ-IMPF' }], ['El banco nos recomendó que invirtiéramos poco a poco.', 'De bank raadde ons aan beetje bij beetje te investeren.', { c: 'SUBJ-IMPF' }],
          ['Soy autónomo y este año he tenido más pérdidas que beneficios.', "Ik ben zzp'er en dit jaar heb ik meer verlies dan winst gehad.", { x: ['pérdidas'] }]],
        c: [['El banco quería que nosotros ___ en la empresa.', 'invirtiéramos', 'De bank wilde dat wij in het bedrijf investeerden.', ['invirtiéramos', 'invertiéramos', 'invertimos', 'invirtamos'], { c: 'SUBJ-IMPF', wrong: { 'invertiéramos': 'CONJ-STEM', invertimos: 'SUBJ-IMPF', invirtamos: 'SUBJ-IMPF' }, why: 'De stam komt van invirtieron: invirtiéramos.' }],
          ['Mi socio prefería que yo ___ con los clientes.', 'hablara', 'Mijn compagnon had liever dat ik met de klanten praatte.', ['hablara', 'hable', 'hablaba', 'hablé'], { c: 'SUBJ-IMPF', wrong: { hable: 'SUBJ-IMPF', hablaba: 'SUBJ-IMPF', 'hablé': 'SUBJ-IMPF' } }],
          ['Me sorprendió que la empresa ___ tanto dinero.', 'perdiera', 'Het verbaasde me dat het bedrijf zoveel geld verloor.', ['perdiera', 'pierda', 'perdió', 'perdería'], { c: 'SUBJ-IMPF', wrong: { pierda: 'SUBJ-IMPF', 'perdió': 'SUBJ-IMPF', 'perdería': 'SUBJ-IMPF' }, why: 'Na een gevoel in het verleden: imperfecto de subjuntivo.' }],
          ['Los socios esperan que los beneficios ___ este año.', 'crezcan', 'De compagnons hopen dat de winst dit jaar groeit.', ['crezcan', 'crecieran', 'crecen', 'crecerán'], { c: 'SUBJ-IMPF', wrong: { crecieran: 'SUBJ-IMPF', crecen: 'SUBJ', 'crecerán': 'SUBJ' }, why: 'Esperan staat in het heden: presente de subjuntivo.' }]],
      },
      {
        w: [['el aumento', 'de verhoging', { alt: ['de stijging', 'de toename', 'de opslag'], n: 'Un aumento de sueldo = loonsverhoging.' }], ['rechazar', 'afwijzen', { alt: ['weigeren', 'verwerpen', 'afslaan'] }], ['la propuesta', 'het voorstel'],
          ['proponer', 'voorstellen', { alt: ['een voorstel doen'], n: 'Gaat als poner: propongo, propuse, propuesto.' }], ['el mercado', 'de markt'], ['la competencia', 'de concurrentie', { alt: ['de bevoegdheid'] }]],
        s: [['Propuse que habláramos del aumento de sueldo.', 'Ik stelde voor dat wij over de loonsverhoging zouden praten.', { c: 'SUBJ-IMPF' }], ['El jefe rechazó la propuesta antes de que termináramos de explicarla.', 'De baas wees het voorstel af voordat wij het helemaal hadden uitgelegd.', { c: 'SUBJ-IMPF' }],
          ['Nos pidió que estudiáramos el mercado y la competencia.', 'Hij vroeg ons de markt en de concurrentie te bestuderen.', { c: 'SUBJ-IMPF' }], ['No me gustó que rechazaran mi propuesta sin leerla.', 'Ik vond het niet leuk dat ze mijn voorstel afwezen zonder het te lezen.', { c: 'SUBJ-IMPF' }],
          ['La competencia esperaba que cerráramos la empresa.', 'De concurrentie verwachtte dat wij het bedrijf zouden sluiten.', { c: 'SUBJ-IMPF' }], ['Te propongo que pidas un aumento este mes.', 'Ik stel voor dat je deze maand om opslag vraagt.', { c: 'SUBJ' }],
          ['Dudaba que el mercado cambiara tan pronto.', 'Ik betwijfelde of de markt zo snel zou veranderen.', { c: 'SUBJ-IMPF' }]],
        c: [['Propuse que todos ___ un aumento.', 'pidiéramos', 'Ik stelde voor dat wij allemaal om opslag zouden vragen.', ['pidiéramos', 'pediéramos', 'pedimos', 'pidamos'], { c: 'SUBJ-IMPF', wrong: { 'pediéramos': 'CONJ-STEM', pedimos: 'SUBJ-IMPF', pidamos: 'SUBJ-IMPF' }, why: 'De stam komt van pidieron: pidiéramos.' }],
          ['Me pidieron que ___ la propuesta antes del viernes.', 'enviara', 'Ze vroegen me het voorstel voor vrijdag te sturen.', ['enviara', 'envíe', 'envié', 'enviaba'], { c: 'SUBJ-IMPF', wrong: { 'envíe': 'SUBJ-IMPF', 'envié': 'SUBJ-IMPF', enviaba: 'SUBJ-IMPF' } }],
          ['No esperaba que la competencia ___ tan lejos.', 'llegara', 'Ik verwachtte niet dat de concurrentie zo ver zou komen.', ['llegara', 'llegue', 'llegó', 'llegaba'], { c: 'SUBJ-IMPF', wrong: { llegue: 'SUBJ-IMPF', 'llegó': 'SUBJ-IMPF', llegaba: 'SUBJ-IMPF' } }],
          ['El jefe salió antes de que nosotros ___ la reunión.', 'termináramos', 'De baas ging weg voordat wij de vergadering afmaakten.', ['termináramos', 'terminamos', 'terminemos', 'terminaríamos'], { c: 'SUBJ-IMPF', wrong: { terminamos: 'SUBJ-IMPF', terminemos: 'SUBJ-IMPF', 'terminaríamos': 'SUBJ-IMPF' }, why: 'Antes de que krijgt altijd de subjuntivo, en na salió die van het verleden.' }]],
      },
    ],
    dialog: {
      title: 'Na de vergadering',
      lines: [['Carlos', '¿Qué tal la reunión con el jefe?', 'Hoe was de vergadering met de baas?'], ['Ana', 'Mal. Quería que aceptáramos una jornada más larga sin cobrar más.', 'Slecht. Hij wilde dat wij een langere werkdag accepteerden zonder meer te verdienen.'],
        ['Carlos', '¿Y qué dijo el sindicato?', 'En wat zei de vakbond?'], ['Ana', 'Pidió que la empresa negociara primero un aumento de sueldo.', 'Die vroeg dat het bedrijf eerst over een loonsverhoging onderhandelde.'],
        ['Carlos', 'Me sorprende que el jefe no rechazara la propuesta.', 'Het verbaast me dat de baas het voorstel niet afwees.'], ['Ana', 'A mí también. Nos pidió que esperáramos hasta el lunes.', 'Mij ook. Hij vroeg ons tot maandag te wachten.'],
        ['Carlos', 'Yo propuse que habláramos con los socios, pero nadie me escuchó.', 'Ik stelde voor dat wij met de vennoten zouden praten, maar niemand luisterde naar mij.'], ['Ana', 'Pues te propongo que lo repitas el lunes. Esta vez te apoyo yo.', 'Dan stel ik voor dat je het maandag herhaalt. Deze keer steun ik je.']],
      q: [['Wat wilde de baas?', ['Een langere werkdag voor hetzelfde loon', 'Een loonsverhoging geven', 'Mensen ontslaan'], 0], ['Waarom is het "quería que aceptáramos" en niet "aceptemos"?', ['Quería staat in het verleden', 'Het gaat over de toekomst', 'Aceptemos bestaat niet'], 0]],
    },
  },
  {
    id: 64, title: 'Was het maar zo', goal: 'Wensen wat nu niet zo is en zeggen dat iemand doet alsof, met ojalá en como si',
    intro: `<p>De werkwoorden met een eigen stam in de indefinido houden die in de imperfecto de subjuntivo:</p>
<table><tr><td>ser, ir</td><td><b>fuera</b></td><td>tener</td><td><b>tuviera</b></td></tr><tr><td>estar</td><td><b>estuviera</b></td><td>poder</td><td><b>pudiera</b></td></tr><tr><td>hacer</td><td><b>hiciera</b></td><td>decir</td><td><b>dijera</b></td></tr><tr><td>saber</td><td><b>supiera</b></td><td>venir</td><td><b>viniera</b></td></tr><tr><td>querer</td><td><b>quisiera</b></td><td>haber</td><td><b>hubiera</b></td></tr></table>
<ul><li><b>Ojalá</b> + presente de subjuntivo: het kan nog. <i>Ojalá venga</i> = hopelijk komt hij.</li>
<li><b>Ojalá</b> + imperfecto de subjuntivo: het is nu niet zo. <i>Ojalá estuviera aquí</i> = was hij maar hier.</li>
<li><b>Como si</b> (alsof) krijgt altijd de imperfecto de subjuntivo, ook als de hoofdzin in het heden staat: <i>Habla como si lo supiera todo</i>.</li>
<li>Het Nederlands zegt "was", "had", "wist". Het Spaans gebruikt hier nooit de gewone verleden tijd: <i>como si era</i> is fout.</li>
<li>Na <i>dij-</i> valt de i weg: <i>dijera</i>, niet <i>dijiera</i>.</li></ul>`,
    lessons: [
      {
        w: [['la envidia', 'de jaloezie', { alt: ['de afgunst', 'de nijd'], n: 'Tener envidia = jaloers zijn op wat iemand heeft.' }], ['celoso', 'jaloers', { alt: ['jaloerse'], n: 'In de liefde. Estar celoso, ser celoso.' }], ['el orgullo', 'de trots (gevoel)', { alt: ['de trots', 'de hoogmoed', 'de eigenwaarde'] }],
          ['sensible', 'gevoelig', { alt: ['gevoelige'], n: 'Valse vriend: verstandig is sensato.' }], ['comportarse', 'zich gedragen', { alt: ['gedragen'] }], ['la actitud', 'de houding', { alt: ['de instelling', 'de attitude'] }]],
        s: [['Ojalá tuviera más paciencia con mi hermano.', 'Had ik maar meer geduld met mijn broer.', { c: 'SUBJ-IMPF' }], ['Ojalá no fueras tan celoso.', 'Was je maar niet zo jaloers.', { c: 'SUBJ-IMPF' }],
          ['Me molestó que tuviera esa actitud conmigo.', 'Het stoorde me dat hij die houding tegen mij had.', { c: 'SUBJ-IMPF' }], ['Ojalá pudiera decirle que le tengo envidia.', 'Kon ik hem maar zeggen dat ik jaloers op hem ben.', { c: 'SUBJ-IMPF' }],
          ['Su padre quería que se comportara mejor en clase.', 'Zijn vader wilde dat hij zich in de klas beter gedroeg.', { c: 'SUBJ-IMPF' }], ['Mi hermana es muy sensible y no quería que lo supiera nadie.', 'Mijn zus is erg gevoelig en wilde niet dat iemand het wist.', { c: 'SUBJ-IMPF' }],
          ['Me gustaría que dejaras el orgullo a un lado.', 'Ik zou willen dat je je trots opzij zette.', { c: 'SUBJ-IMPF' }]],
        c: [['Ojalá ___ más tiempo libre.', 'tuviera', 'Had ik maar meer vrije tijd.', ['tuviera', 'tengo', 'tendría', 'tenía'], { c: 'SUBJ-IMPF', wrong: { tengo: 'SUBJ-IMPF', 'tendría': 'SUBJ-IMPF', 'tenía': 'SUBJ-IMPF' }, why: 'Een wens die nu niet waar is: ojalá + imperfecto de subjuntivo.' }],
          ['Ojalá Ana no ___ tan sensible.', 'fuera', 'Was Ana maar niet zo gevoelig.', ['fuera', 'es', 'sería', 'era'], { c: 'SUBJ-IMPF', wrong: { es: 'SUBJ-IMPF', 'sería': 'SUBJ-IMPF', era: 'SUBJ-IMPF' }, why: 'Ojalá krijgt altijd de subjuntivo. Era is de gewone verleden tijd.' }],
          ['Me pidió que le ___ la verdad.', 'dijera', 'Hij vroeg me hem de waarheid te zeggen.', ['dijera', 'dijiera', 'decía', 'diga'], { c: 'SUBJ-IMPF', wrong: { dijiera: 'CONJ-STEM', 'decía': 'SUBJ-IMPF', diga: 'SUBJ-IMPF' }, why: 'Van dijeron: dijera, zonder i.' }],
          ['No quería que nadie ___ que tenía envidia.', 'supiera', 'Hij wilde niet dat iemand wist dat hij jaloers was.', ['supiera', 'sabiera', 'sabía', 'sepa'], { c: 'SUBJ-IMPF', wrong: { sabiera: 'CONJ-STEM', 'sabía': 'SUBJ-IMPF', sepa: 'SUBJ-IMPF' }, why: 'Van supieron: supiera.' }]],
      },
      {
        w: [['fingir', 'doen alsof', { alt: ['veinzen', 'voorwenden', 'simuleren'], n: 'Finjo, finges, finge.' }], ['como si', 'alsof', { alt: ['net alsof'], n: 'Altijd met imperfecto de subjuntivo.' }], ['sincero', 'oprecht', { alt: ['eerlijk', 'oprechte', 'open'] }],
          ['egoísta', 'egoïstisch', { alt: ['egoïstische', 'zelfzuchtig', 'de egoïst'], n: 'Eén vorm voor mannelijk en vrouwelijk.' }], ['generoso', 'gul', { alt: ['vrijgevig', 'royaal', 'genereus', 'gulle'] }], ['ni siquiera', 'niet eens', { alt: ['zelfs niet'] }]],
        s: [['Habla como si lo supiera todo.', 'Hij praat alsof hij alles weet.', { c: 'SUBJ-IMPF' }], ['Finge que no le importa, pero no es sincero.', 'Hij doet alsof het hem niet uitmaakt, maar hij is niet oprecht.'],
          ['Gasta dinero como si fuera rico.', 'Hij geeft geld uit alsof hij rijk is.', { c: 'SUBJ-IMPF' }], ['Se comporta como si la casa fuera suya.', 'Hij gedraagt zich alsof het huis van hem is.', { c: 'SUBJ-IMPF' }],
          ['Ni siquiera me preguntó cómo estaba.', 'Hij vroeg me niet eens hoe het met me ging.'], ['Es tan egoísta que ni siquiera comparte la comida.', 'Hij is zo egoïstisch dat hij niet eens het eten deelt.'],
          ['Ojalá todos fueran tan generosos como tu madre.', 'Was iedereen maar zo gul als jouw moeder.', { c: 'SUBJ-IMPF', x: ['generosos'] }]],
        c: [['Habla español como si ___ de Madrid.', 'fuera', 'Hij spreekt Spaans alsof hij uit Madrid komt.', ['fuera', 'es', 'sea', 'sería'], { c: 'SUBJ-IMPF', wrong: { es: 'SUBJ-IMPF', sea: 'SUBJ-IMPF', 'sería': 'SUBJ-IMPF' }, why: 'Na como si altijd de imperfecto de subjuntivo, ook in het heden.' }],
          ['Pasa a nuestro lado como si no nos ___.', 'conociera', 'Hij loopt langs ons alsof hij ons niet kent.', ['conociera', 'conoce', 'conozca', 'conocía'], { c: 'SUBJ-IMPF', wrong: { conoce: 'SUBJ-IMPF', conozca: 'SUBJ-IMPF', 'conocía': 'SUBJ-IMPF' } }],
          ['Ni ___ me dio las gracias.', 'siquiera', 'Hij bedankte me niet eens.', ['siquiera', 'también', 'nunca', 'nada'], { c: 'FRASE', wrong: { 'también': 'FRASE', nunca: 'FRASE', nada: 'FRASE' }, why: 'Niet eens is ni siquiera.' }],
          ['Me pidió que ___ sincero con él.', 'fuera', 'Hij vroeg me eerlijk tegen hem te zijn.', ['fuera', 'era', 'sería', 'estuviera'], { c: 'SUBJ-IMPF', wrong: { era: 'SUBJ-IMPF', 'sería': 'SUBJ-IMPF', estuviera: 'SER-ESTAR' }, why: 'Na pidió que de imperfecto de subjuntivo. Een karaktertrek is ser.' }]],
      },
      {
        w: [['la soledad', 'de eenzaamheid'], ['demasiado', 'te', { alt: ['te veel', 'te erg', 'al te'], n: 'Voor een bijvoeglijk naamwoord onveranderlijk: demasiado cara. Bij een zelfstandig naamwoord: demasiadas cosas.' }], ['perdonar', 'vergeven', { alt: ['excuseren', 'kwijtschelden'] }],
          ['la esperanza', 'de hoop', { alt: ['de verwachting'] }], ['aguantar', 'uithouden', { alt: ['verdragen', 'volhouden', 'uitstaan', 'tegen iets kunnen'] }], ['tratar', 'behandelen', { alt: ['omgaan met', 'proberen'], n: 'Tratar de + infinitief = proberen te.' }]],
        s: [['Me trata como si fuera un niño.', 'Hij behandelt me alsof ik een kind ben.', { c: 'SUBJ-IMPF' }], ['Ojalá pudiera perdonarle, pero me hizo demasiado daño.', 'Kon ik hem maar vergeven, maar hij heeft me te veel pijn gedaan.', { c: 'SUBJ-IMPF' }],
          ['No aguanto que me traten así.', 'Ik kan er niet tegen dat ze me zo behandelen.', { c: 'SUBJ' }], ['Tenía la esperanza de que su hijo volviera pronto.', 'Ze had de hoop dat haar zoon snel zou terugkomen.', { c: 'SUBJ-IMPF' }],
          ['Ojalá no sintiera tanta soledad en esta ciudad.', 'Voelde ik me maar niet zo eenzaam in deze stad.', { c: 'SUBJ-IMPF', x: ['tanta'] }], ['Trabajas demasiado, ojalá te cuidaras más.', 'Je werkt te veel, zorgde je maar beter voor jezelf.', { c: 'SUBJ-IMPF' }],
          ['Le pedí que me perdonara, pero ni siquiera me contestó.', 'Ik vroeg hem me te vergeven, maar hij antwoordde me niet eens.', { c: 'SUBJ-IMPF' }]],
        c: [['Ojalá ___ aguantar a mi jefe un año más.', 'pudiera', 'Kon ik mijn baas maar nog een jaar verdragen.', ['pudiera', 'podría', 'puedo', 'podía'], { c: 'SUBJ-IMPF', wrong: { 'podría': 'SUBJ-IMPF', puedo: 'SUBJ-IMPF', 'podía': 'SUBJ-IMPF' }, why: 'Ojalá met iets wat nu niet lukt: pudiera.' }],
          ['Tenía la esperanza de que tú me ___.', 'perdonaras', 'Ik had de hoop dat jij me zou vergeven.', ['perdonaras', 'perdonas', 'perdones', 'perdonarías'], { c: 'SUBJ-IMPF', wrong: { perdonas: 'SUBJ-IMPF', perdones: 'SUBJ-IMPF', 'perdonarías': 'SUBJ-IMPF' }, why: 'De hoop lag in het verleden, dus perdonaras. Het Nederlandse "zou" is hier geen condicional.' }],
          ['Este piso es ___ caro para nosotros.', 'demasiado', 'Dit appartement is te duur voor ons.', ['demasiado', 'demasiada', 'demasiados'], { c: 'AGR-ADJ', wrong: { demasiada: 'AGR-ADJ', demasiados: 'AGR-ADJ' }, why: 'Voor een bijvoeglijk naamwoord verandert demasiado niet.' }],
          ['Nos trataba como si ___ sus hijos.', 'fuéramos', 'Hij behandelde ons alsof wij zijn kinderen waren.', ['fuéramos', 'éramos', 'seamos', 'fuimos'], { c: 'SUBJ-IMPF', wrong: { 'éramos': 'SUBJ-IMPF', seamos: 'SUBJ-IMPF', fuimos: 'SUBJ-IMPF' } }]],
      },
    ],
    dialog: {
      title: 'Jaloers op je broer',
      lines: [['María', '¿Qué te pasa con tu hermano? Ni siquiera le has dicho hola.', 'Wat heb je met je broer? Je hebt hem niet eens gedag gezegd.'], ['Luis', 'Se comporta como si fuera el rey de la casa. No lo aguanto.', 'Hij gedraagt zich alsof hij de koning van het huis is. Ik kan er niet tegen.'],
        ['María', '¿No será que le tienes un poco de envidia?', 'Ben je niet gewoon een beetje jaloers op hem?'], ['Luis', 'Puede ser. Ojalá tuviera su suerte. Todo le sale bien.', 'Kan zijn. Had ik zijn geluk maar. Alles lukt hem.'],
        ['María', 'Sé sincero: ¿se lo has dicho alguna vez?', 'Wees eerlijk: heb je hem dat ooit gezegd?'], ['Luis', 'No. Mi orgullo no me deja. Y él finge que no pasa nada.', 'Nee. Mijn trots laat het niet toe. En hij doet alsof er niets aan de hand is.'],
        ['María', 'Ojalá hablarais más. Él es más sensible de lo que parece.', 'Praatten jullie maar meer. Hij is gevoeliger dan hij lijkt.'], ['Luis', 'Tienes razón. Mi madre también me pidió que hablara con él.', 'Je hebt gelijk. Mijn moeder vroeg me ook om met hem te praten.']],
      q: [['Wat is volgens María het echte probleem?', ['Luis is jaloers op zijn broer', 'De broer is egoïstisch', 'Hun moeder bemoeit zich ermee'], 0], ['Wat betekent "ojalá tuviera su suerte"?', ['Hopelijk krijgt hij geluk', 'Had ik zijn geluk maar', 'Hij had geluk'], 1]],
    },
  },
  {
    id: 65, title: 'Als ik rijk was', goal: 'Zeggen wat je zou doen in een situatie die nu niet waar is',
    intro: `<p>Met <b>si</b> kies je de tijd naar hoe echt de voorwaarde is:</p>
<table><tr><td>kan echt</td><td>Si <b>tengo</b> dinero, <b>compraré</b> un coche.</td></tr><tr><td>nu niet waar</td><td>Si <b>tuviera</b> dinero, <b>compraría</b> un coche.</td></tr></table>
<ul><li>Onwaar of onwaarschijnlijk: <b>si + imperfecto de subjuntivo</b>, en in de hoofdzin de <b>condicional</b>.</li>
<li>Na si staat <b>nooit</b> de condicional en nooit de presente de subjuntivo. <i>Si tendría</i> en <i>si tenga</i> zijn fout.</li>
<li>Het Nederlands zegt "als ik geld had" of "als ik geld zou hebben". Het Spaans heeft maar één mogelijkheid: <i>si tuviera</i>.</li>
<li>De volgorde mag om: <i>Compraría un coche si tuviera dinero</i>.</li>
<li>Advies: <i>Si yo fuera tú</i> of <i>yo que tú</i> + condicional.</li>
<li><i>Si hubiera</i> = als er ... was: <i>Si hubiera trabajo, me quedaría</i>.</li></ul>`,
    lessons: [
      {
        w: [['la lotería', 'de loterij', { n: 'Me ha tocado la lotería = ik heb de loterij gewonnen.' }], ['el premio', 'de prijs (gewonnen)', { alt: ['de prijs', 'de beloning', 'de onderscheiding'], n: 'Wat je wint. Wat iets kost is el precio.' }], ['la hipoteca', 'de hypotheek'],
          ['la deuda', 'de schuld (geld)', { alt: ['de schuld', 'de geldschuld'], n: 'Geld dat je moet terugbetalen. Schuld aan iets is la culpa.' }], ['el préstamo', 'de lening'], ['bastante', 'genoeg', { alt: ['behoorlijk', 'tamelijk', 'vrij', 'nogal'], n: 'Bastante dinero = genoeg geld. Bastante caro = vrij duur.' }]],
        s: [['Si me tocara la lotería, dejaría de trabajar.', 'Als ik de loterij won, zou ik stoppen met werken.', { c: 'SI-IRREAL' }], ['Si ganara el premio, pagaría todas mis deudas.', 'Als ik de prijs won, zou ik al mijn schulden betalen.', { c: 'SI-IRREAL', x: ['deudas'] }],
          ['Si no tuviéramos hipoteca, viajaríamos mucho más.', 'Als wij geen hypotheek hadden, zouden wij veel meer reizen.', { c: 'SI-IRREAL' }], ['Si el banco nos diera un préstamo, compraríamos el piso.', 'Als de bank ons een lening gaf, zouden wij het appartement kopen.', { c: 'SI-IRREAL' }],
          ['Si tuviera bastante dinero, no pediría un préstamo.', 'Als ik genoeg geld had, zou ik geen lening aanvragen.', { c: 'SI-IRREAL' }], ['¿Qué harías si te tocara el premio?', 'Wat zou je doen als je de prijs won?', { c: 'SI-IRREAL' }],
          ['Si mañana tengo tiempo, iré al banco a preguntar por la hipoteca.', 'Als ik morgen tijd heb, ga ik naar de bank om naar de hypotheek te vragen.', { c: 'SI' }]],
        c: [['Si ___ más dinero, compraría una casa.', 'tuviera', 'Als ik meer geld had, zou ik een huis kopen.', ['tuviera', 'tendría', 'tengo', 'tenga'], { c: 'SI-IRREAL', wrong: { 'tendría': 'SI-IRREAL', tengo: 'SI-IRREAL', tenga: 'SI-IRREAL' }, why: 'Na si nooit de condicional. Onwaar nu: imperfecto de subjuntivo.' }],
          ['Si me tocara la lotería, ___ la hipoteca.', 'pagaría', 'Als ik de loterij won, zou ik de hypotheek aflossen.', ['pagaría', 'pagara', 'pagaré', 'pago'], { c: 'SI-IRREAL', wrong: { pagara: 'SI-IRREAL', 'pagaré': 'SI-IRREAL', pago: 'SI-IRREAL' }, why: 'In de hoofdzin staat de condicional.' }],
          ['Si el banco me ___ el préstamo, abriría un bar.', 'diera', 'Als de bank me de lening gaf, zou ik een bar openen.', ['diera', 'daría', 'da', 'dé'], { c: 'SI-IRREAL', wrong: { 'daría': 'SI-IRREAL', da: 'SI-IRREAL', 'dé': 'SI-IRREAL' }, why: 'Van dieron: diera.' }],
          ['Si mañana ___ sol, iremos a la playa.', 'hace', 'Als morgen de zon schijnt, gaan wij naar het strand.', ['hace', 'hiciera', 'hará', 'haga'], { c: 'SI', wrong: { hiciera: 'SI-IRREAL', 'hará': 'SI', haga: 'SI' }, why: 'Dit kan echt gebeuren en de hoofdzin staat in de futuro: si + presens.' }]],
      },
      {
        w: [['los ahorros', 'het spaargeld', { alt: ['de spaarcenten'] }], ['la crisis', 'de crisis', { n: 'Meervoud ook: las crisis.' }], ['el lujo', 'de luxe'],
          ['permitirse', 'zich veroorloven', { alt: ['zich permitteren', 'veroorloven'], n: 'No puedo permitírmelo = ik kan het me niet veroorloven.' }], ['el presupuesto', 'het budget', { alt: ['de begroting', 'de offerte'] }], ['heredar', 'erven', { alt: ['overerven'] }]],
        s: [['Si tuviera ahorros, no me preocuparía tanto la crisis.', 'Als ik spaargeld had, zou ik me minder zorgen maken over de crisis.', { c: 'SI-IRREAL' }], ['No puedo permitirme ese lujo con mi sueldo.', 'Die luxe kan ik me met mijn salaris niet veroorloven.'],
          ['Si heredara la casa de mis abuelos, me iría a vivir al pueblo.', 'Als ik het huis van mijn grootouders erfde, zou ik in het dorp gaan wonen.', { c: 'SI-IRREAL' }], ['Si hiciéramos un presupuesto, gastaríamos menos cada mes.', 'Als wij een begroting maakten, zouden wij elke maand minder uitgeven.', { c: 'SI-IRREAL' }],
          ['Si no hubiera crisis, las empresas contratarían a más gente.', 'Als er geen crisis was, zouden de bedrijven meer mensen aannemen.', { c: 'SI-IRREAL' }], ['Si pudiéramos permitírnoslo, comeríamos fuera todos los días.', 'Als wij het ons konden veroorloven, zouden wij elke dag buiten de deur eten.', { c: 'SI-IRREAL' }],
          ['Yo que tú, guardaría los ahorros en otro banco.', 'Als ik jou was, zou ik het spaargeld bij een andere bank zetten.', { c: 'FUT-COND' }]],
        c: [['Si ___ un presupuesto, sabríamos cuánto gastamos.', 'hiciéramos', 'Als wij een begroting maakten, zouden wij weten hoeveel wij uitgeven.', ['hiciéramos', 'haríamos', 'hacemos', 'hagamos'], { c: 'SI-IRREAL', wrong: { 'haríamos': 'SI-IRREAL', hacemos: 'SI-IRREAL', hagamos: 'SI-IRREAL' }, why: 'Na si de imperfecto de subjuntivo, van hicieron.' }],
          ['Si heredaras mucho dinero, ¿___ de trabajar?', 'dejarías', 'Als je veel geld erfde, zou je dan stoppen met werken?', ['dejarías', 'dejaras', 'dejas', 'dejarás'], { c: 'SI-IRREAL', wrong: { dejaras: 'SI-IRREAL', dejas: 'SI-IRREAL', 'dejarás': 'SI-IRREAL' } }],
          ['No puedo ___ ese lujo.', 'permitirme', 'Ik kan me die luxe niet veroorloven.', ['permitirme', 'permitir', 'permitirse', 'me permitir'], { c: 'REFL', wrong: { permitir: 'REFL', permitirse: 'AGR-VERB', 'me permitir': 'OBJ-PRON' }, why: 'Zich veroorloven is permitirse, en bij yo hoort me, vast aan de infinitief.' }],
          ['Si no ___ crisis, habría más trabajo.', 'hubiera', 'Als er geen crisis was, zou er meer werk zijn.', ['hubiera', 'habría', 'hay', 'haya'], { c: 'SI-IRREAL', wrong: { 'habría': 'SI-IRREAL', hay: 'SI-IRREAL', haya: 'SI-IRREAL' }, why: 'Als er was: si hubiera.' }]],
      },
      {
        w: [['donar', 'doneren', { alt: ['schenken', 'geven'] }], ['pobre', 'arm (zonder geld)', { alt: ['arm', 'arme', 'zielig'], n: 'Armoede is la pobreza.' }], ['repartir', 'verdelen', { alt: ['uitdelen', 'bezorgen', 'rondbrengen'] }],
          ['el riesgo', 'het risico', { alt: ['het gevaar'] }], ['arriesgarse', 'een risico nemen', { alt: ['het erop wagen', 'riskeren', 'zich wagen'] }], ['renunciar', 'afzien van', { alt: ['opgeven', 'ontslag nemen', 'afstand doen van'], n: 'Altijd met a: renunciar a un puesto.' }]],
        s: [['Si fuera rico, donaría dinero a los hospitales.', 'Als ik rijk was, zou ik geld aan de ziekenhuizen schenken.', { c: 'SI-IRREAL', x: ['hospitales'] }], ['Si yo fuera tú, no me arriesgaría tanto.', 'Als ik jou was, zou ik niet zoveel risico nemen.', { c: 'SI-IRREAL' }],
          ['Si repartiéramos mejor el trabajo, nadie estaría tan cansado.', 'Als wij het werk beter verdeelden, zou niemand zo moe zijn.', { c: 'SI-IRREAL' }], ['No renunciaría a mi trabajo aunque me tocara la lotería.', 'Ik zou mijn werk niet opgeven, ook al won ik de loterij.', { c: 'SUBJ-IMPF' }],
          ['Si no hubiera tanto riesgo, invertiría todos mis ahorros.', 'Als er niet zoveel risico was, zou ik al mijn spaargeld investeren.', { c: 'SI-IRREAL' }], ['Si los ricos pagaran más impuestos, habría menos gente pobre.', 'Als de rijken meer belasting betaalden, zouden er minder arme mensen zijn.', { c: 'SI-IRREAL', x: ['ricos'] }],
          ['¿Te arriesgarías a dejar tu empleo si tuvieras una buena idea?', 'Zou je het aandurven je baan op te zeggen als je een goed idee had?', { c: 'SI-IRREAL' }]],
        c: [['Si yo ___ tú, aceptaría la oferta.', 'fuera', 'Als ik jou was, zou ik het aanbod accepteren.', ['fuera', 'sería', 'soy', 'era'], { c: 'SI-IRREAL', wrong: { 'sería': 'SI-IRREAL', soy: 'SI-IRREAL', era: 'SI-IRREAL' }, why: 'Si yo fuera tú is de vaste manier om advies te geven.' }],
          ['Si ___ mejor el dinero, nadie sería pobre.', 'repartiéramos', 'Als wij het geld beter verdeelden, zou niemand arm zijn.', ['repartiéramos', 'repartiríamos', 'repartimos', 'repartamos'], { c: 'SI-IRREAL', wrong: { 'repartiríamos': 'SI-IRREAL', repartimos: 'SI-IRREAL', repartamos: 'SI-IRREAL' } }],
          ['No renunciaría ___ mi puesto por nada.', 'a', 'Ik zou mijn baan voor niets opgeven.', ['a', 'de', 'con', 'en'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', con: 'PREP-VERB', en: 'PREP-VERB' }, why: 'Het is renunciar a.' }],
          ['Si tuvieras menos miedo, te ___ más.', 'arriesgarías', 'Als je minder bang was, zou je meer wagen.', ['arriesgarías', 'arriesgaras', 'arriesgas', 'arriesgarás'], { c: 'SI-IRREAL', wrong: { arriesgaras: 'SI-IRREAL', arriesgas: 'SI-IRREAL', 'arriesgarás': 'SI-IRREAL' } }]],
      },
    ],
    dialog: {
      title: 'Als we de loterij wonnen',
      lines: [['Tom', 'He comprado lotería de Navidad. ¿Qué harías si nos tocara?', 'Ik heb een lot voor de kerstloterij gekocht. Wat zou je doen als wij wonnen?'], ['Ana', 'Lo primero, pagaría la hipoteca. Y luego dejaría de preocuparme por las deudas.', 'Eerst zou ik de hypotheek aflossen. En dan zou ik ophouden me zorgen te maken over de schulden.'],
        ['Tom', '¿No renunciarías a tu trabajo?', 'Zou je je baan niet opzeggen?'], ['Ana', 'No. Si no trabajara, me volvería loca. Pero pediría media jornada.', 'Nee. Als ik niet werkte, zou ik gek worden. Maar ik zou halve dagen vragen.'],
        ['Tom', 'Yo, si fuera rico, donaría mucho dinero y viajaría durante un año.', 'Als ik rijk was, zou ik veel geld schenken en een jaar lang reizen.'], ['Ana', '¿Y si invirtiéramos algo? Con la crisis nunca se sabe.', 'En als wij iets investeerden? Met de crisis weet je het nooit.'],
        ['Tom', 'Yo que tú, no me arriesgaría. Mejor tener ahorros en el banco.', 'Als ik jou was, zou ik het risico niet nemen. Beter spaargeld op de bank.'], ['Ana', 'De momento, si mañana tengo tiempo, iré a pagar la luz.', 'Voorlopig ga ik, als ik morgen tijd heb, de elektriciteitsrekening betalen.']],
      q: [['Wat zou Ana als eerste doen met het geld?', ['Een jaar reizen', 'De hypotheek aflossen', 'Haar baan opzeggen'], 1], ['Waarom zegt Ana aan het eind "si mañana tengo tiempo" en niet "tuviera"?', ['Het kan morgen echt gebeuren', 'Het is beleefder', 'Na mañana komt altijd het presens'], 0]],
    },
  },
  {
    id: 66, title: 'Ik hoop dat het goed gegaan is', goal: 'Reageren op wat al gebeurd is, met de voltooide subjuntivo',
    intro: `<p>De <b>pretérito perfecto de subjuntivo</b> is de subjuntivo van <i>he venido</i>. Je maakt hem met de subjuntivo van haber plus het deelwoord:</p>
<table><tr><td>yo</td><td><b>haya</b> venido</td><td>nosotros</td><td><b>hayamos</b> venido</td></tr><tr><td>tú</td><td><b>hayas</b> venido</td><td>vosotros</td><td><b>hayáis</b> venido</td></tr><tr><td>él, ella</td><td><b>haya</b> venido</td><td>ellos</td><td><b>hayan</b> venido</td></tr></table>
<ul><li>Dezelfde zinnen die de subjuntivo vragen, maar nu over iets wat <b>al gebeurd is</b>: <i>Espero que llegues bien</i> (nog onderweg), <i>Espero que hayas llegado bien</i> (al aangekomen).</li>
<li>Na een gevoel of twijfel: <i>Me alegra que hayas venido. No creo que haya llegado.</i></li>
<li>Na <i>cuando</i> over de toekomst, voor wat dan klaar is: <i>Cuando hayas terminado, llámame</i>.</li>
<li>Het Nederlands ziet geen verschil: "ik weet dat hij gekomen is", "ik hoop dat hij gekomen is". Het Spaans wel: <i>ha venido</i> tegenover <i>haya venido</i>.</li>
<li>Het deelwoord verandert nooit na haber.</li></ul>`,
    lessons: [
      {
        w: [['la operación', 'de operatie'], ['el cirujano', 'de chirurg', { n: 'Vrouw: la cirujana.' }], ['la herida', 'de wond', { alt: ['de verwonding'] }],
          ['la prueba', 'de test', { alt: ['het onderzoek', 'het bewijs', 'de proef'], n: 'Hacerse unas pruebas = onderzoeken laten doen.' }], ['el diagnóstico', 'de diagnose'], ['operar', 'opereren', { alt: ['werken'], n: 'Me van a operar = ik word geopereerd.' }]],
        s: [['Espero que la operación haya ido bien.', 'Ik hoop dat de operatie goed gegaan is.', { c: 'SUBJ-COMP' }], ['Me alegra que te hayan operado tan pronto.', 'Ik ben blij dat ze je zo snel geopereerd hebben.', { c: 'SUBJ-COMP' }],
          ['No creo que el cirujano haya llegado todavía.', 'Ik denk niet dat de chirurg al aangekomen is.', { c: 'SUBJ-COMP' }], ['Es posible que la herida se haya abierto.', 'Het is mogelijk dat de wond is opengegaan.', { c: 'SUBJ-COMP' }],
          ['Cuando te hayan hecho las pruebas, sabremos más.', 'Als ze de onderzoeken bij je gedaan hebben, weten wij meer.', { c: 'SUBJ-COMP' }], ['Dudo que le hayan dado ya el diagnóstico.', 'Ik betwijfel of ze hem de diagnose al gegeven hebben.', { c: 'SUBJ-COMP' }],
          ['El cirujano dice que la operación ha ido muy bien.', 'De chirurg zegt dat de operatie heel goed gegaan is.']],
        c: [['Espero que no te ___ dolido mucho.', 'haya', 'Ik hoop dat het je niet veel pijn gedaan heeft.', ['haya', 'ha', 'había', 'hayas'], { c: 'SUBJ-COMP', wrong: { ha: 'SUBJ-COMP', 'había': 'SUBJ-COMP', hayas: 'AGR-VERB' }, why: 'Na espero que de subjuntivo. Wat pijn doet is het onderwerp: haya.' }],
          ['Me alegra que tus padres ya ___ salido del hospital.', 'hayan', 'Ik ben blij dat je ouders al uit het ziekenhuis zijn.', ['hayan', 'han', 'habían', 'haya'], { c: 'SUBJ-COMP', wrong: { han: 'SUBJ-COMP', 'habían': 'SUBJ-COMP', haya: 'AGR-VERB' } }],
          ['Creo que el médico ya ___ visto las pruebas.', 'ha', 'Ik denk dat de dokter de onderzoeken al gezien heeft.', ['ha', 'haya', 'hayan', 'he'], { c: 'SUBJ-COMP', wrong: { haya: 'SUBJ-COMP', hayan: 'AGR-VERB', he: 'AGR-VERB' }, why: 'Creo que is een stellige mening: indicatief.' }],
          ['Llámame cuando te ___ dado el diagnóstico.', 'hayan', 'Bel me als ze je de diagnose gegeven hebben.', ['hayan', 'han', 'habrán', 'habían'], { c: 'SUBJ-COMP', wrong: { han: 'SUBJ-COMP', 'habrán': 'SUBJ-COMP', 'habían': 'SUBJ-COMP' }, why: 'Cuando over de toekomst krijgt de subjuntivo, nooit de futuro.' }]],
      },
      {
        w: [['el tratamiento', 'de behandeling'], ['la vacuna', 'het vaccin', { alt: ['de inenting', 'de prik'], n: 'Ponerse la vacuna = zich laten inenten.' }], ['contagiar', 'besmetten', { alt: ['aansteken', 'overdragen'] }],
          ['el virus', 'het virus'], ['el síntoma', 'het symptoom', { alt: ['het verschijnsel'], n: 'Mannelijk: el síntoma.' }], ['curar', 'genezen', { alt: ['beter maken', 'verzorgen'], n: 'Curarse = beter worden.' }]],
        s: [['Me sorprende que no te hayas puesto la vacuna.', 'Het verbaast me dat je je niet hebt laten inenten.', { c: 'SUBJ-COMP' }], ['Es una lástima que el tratamiento no haya funcionado.', 'Het is jammer dat de behandeling niet gewerkt heeft.', { c: 'SUBJ-COMP' }],
          ['No creo que me hayas contagiado tú.', 'Ik denk niet dat jij me hebt aangestoken.', { c: 'SUBJ-COMP' }], ['Ojalá se haya curado del todo.', 'Hopelijk is hij helemaal genezen.', { c: 'SUBJ-COMP' }],
          ['Es raro que no hayas tenido ningún síntoma.', 'Het is vreemd dat je geen enkel symptoom gehad hebt.', { c: 'SUBJ-COMP' }], ['Espero que el virus no haya llegado a nuestro pueblo.', 'Ik hoop dat het virus ons dorp niet bereikt heeft.', { c: 'SUBJ-COMP' }],
          ['Cuando se haya curado, volverá al trabajo.', 'Als hij genezen is, gaat hij weer aan het werk.', { c: 'SUBJ-COMP' }]],
        c: [['Es una lástima que la vacuna no ___ llegado a tiempo.', 'haya', 'Het is jammer dat het vaccin niet op tijd gekomen is.', ['haya', 'ha', 'había', 'habrá'], { c: 'SUBJ-COMP', wrong: { ha: 'SUBJ-COMP', 'había': 'SUBJ-COMP', 'habrá': 'SUBJ-COMP' } }],
          ['No creo que Luis se ___ del todo.', 'haya curado', 'Ik denk niet dat Luis helemaal genezen is.', ['haya curado', 'ha curado', 'haya curada', 'había curado'], { c: 'SUBJ-COMP', wrong: { 'ha curado': 'SUBJ-COMP', 'haya curada': 'AGR-ADJ', 'había curado': 'SUBJ-COMP' }, why: 'No creo que vraagt de subjuntivo, en het deelwoord verandert niet na haber.' }],
          ['Es verdad que el tratamiento ___ funcionado.', 'ha', 'Het is waar dat de behandeling gewerkt heeft.', ['ha', 'haya', 'hubiera', 'hayan'], { c: 'SUBJ-COMP', wrong: { haya: 'SUBJ-COMP', hubiera: 'SUBJ-COMP', hayan: 'AGR-VERB' }, why: 'Es verdad que stelt een feit vast: indicatief.' }],
          ['Volveré a trabajar cuando me ___ curado.', 'haya', 'Ik ga weer werken als ik genezen ben.', ['haya', 'he', 'habré', 'había'], { c: 'SUBJ-COMP', wrong: { he: 'SUBJ-COMP', 'habré': 'SUBJ-COMP', 'había': 'SUBJ-COMP' }, why: 'Na cuando over de toekomst geen futuro maar de subjuntivo.' }]],
      },
      {
        w: [['la ansiedad', 'de onrust', { alt: ['de angst', 'de spanning', 'de angststoornis', 'de gejaagdheid'] }], ['el bienestar', 'het welzijn', { alt: ['het welbevinden'] }], ['el psicólogo', 'de psycholoog', { n: 'Vrouw: la psicóloga.' }],
          ['adelgazar', 'afvallen', { alt: ['vermageren', 'slanker worden'] }], ['engordar', 'dikker worden', { alt: ['aankomen', 'dik worden', 'zwaarder worden', 'dik maken'] }], ['la dieta', 'het dieet', { n: 'Estar a dieta = op dieet zijn.' }]],
        s: [['Me preocupa que hayas adelgazado tanto en un mes.', 'Het baart me zorgen dat je in één maand zoveel bent afgevallen.', { c: 'SUBJ-COMP' }], ['Me alegra que hayas ido al psicólogo.', 'Ik ben blij dat je naar de psycholoog bent gegaan.', { c: 'SUBJ-COMP' }],
          ['No es raro que haya engordado: ya no hace deporte.', 'Het is niet vreemd dat hij is aangekomen: hij sport niet meer.', { c: 'SUBJ-COMP' }], ['Es posible que la dieta le haya ayudado con la ansiedad.', 'Het is mogelijk dat het dieet hem geholpen heeft met de angst.', { c: 'SUBJ-COMP' }],
          ['Espero que hayáis encontrado tiempo para vuestro bienestar.', 'Ik hoop dat jullie tijd gevonden hebben voor jullie welzijn.', { c: 'SUBJ-COMP' }], ['No creo que haya dejado la dieta, pero ha engordado un poco.', 'Ik denk niet dat hij met het dieet gestopt is, maar hij is een beetje aangekomen.', { c: 'SUBJ-COMP' }],
          ['Es importante que hayas hablado de tu ansiedad con alguien.', 'Het is belangrijk dat je met iemand over je angst gepraat hebt.', { c: 'SUBJ-COMP' }]],
        c: [['Me preocupa que no ___ nada en todo el día.', 'hayas comido', 'Het baart me zorgen dat je de hele dag niets gegeten hebt.', ['hayas comido', 'has comido', 'habías comido', 'comiste'], { c: 'SUBJ-COMP', wrong: { 'has comido': 'SUBJ-COMP', 'habías comido': 'SUBJ-COMP', comiste: 'SUBJ-COMP' }, why: 'Na me preocupa que de subjuntivo, ook voor wat al gebeurd is.' }],
          ['Me alegra que Luis por fin ___ adelgazado.', 'haya', 'Ik ben blij dat Luis eindelijk is afgevallen.', ['haya', 'ha', 'hubiera', 'habrá'], { c: 'SUBJ-COMP', wrong: { ha: 'SUBJ-COMP', hubiera: 'SUBJ-COMP', 'habrá': 'SUBJ-COMP' } }],
          ['Espero que vosotros ___ bien.', 'hayáis descansado', 'Ik hoop dat jullie goed uitgerust zijn.', ['hayáis descansado', 'habéis descansado', 'hayáis descansados', 'hayan descansado'], { c: 'SUBJ-COMP', wrong: { 'habéis descansado': 'SUBJ-COMP', 'hayáis descansados': 'AGR-ADJ', 'hayan descansado': 'AGR-VERB' } }],
          ['No hay duda de que la dieta le ___ ayudado.', 'ha', 'Er is geen twijfel dat het dieet hem geholpen heeft.', ['ha', 'haya', 'hubiera', 'hayan'], { c: 'SUBJ-COMP', wrong: { haya: 'SUBJ-COMP', hubiera: 'SUBJ-COMP', hayan: 'AGR-VERB' }, why: 'Geen twijfel is een zekerheid: indicatief.' }]],
      },
    ],
    dialog: {
      title: 'Na de operatie',
      lines: [['Luis', 'María, ¿sabes algo de tu padre? Espero que la operación haya ido bien.', 'María, weet je iets van je vader? Ik hoop dat de operatie goed gegaan is.'], ['María', 'Todavía no. No creo que hayan terminado.', 'Nog niet. Ik denk niet dat ze klaar zijn.'],
        ['Luis', 'Estas cosas llevan tiempo. ¿Has dormido algo?', 'Zulke dingen kosten tijd. Heb je een beetje geslapen?'], ['María', 'Casi nada. Me preocupa que la herida se haya abierto otra vez.', 'Bijna niet. Ik ben bang dat de wond weer is opengegaan.'],
        ['Luis', 'No pienses eso. El cirujano dijo que era una operación fácil.', 'Denk dat niet. De chirurg zei dat het een makkelijke operatie was.'], ['María', 'Ya. Ojalá le hayan dado el tratamiento a tiempo.', 'Ja. Hopelijk hebben ze hem de behandeling op tijd gegeven.'],
        ['Luis', 'Seguro que sí. Cuando haya salido, te llamarán.', 'Vast wel. Als hij eruit is, bellen ze je.'], ['María', 'Gracias por venir. Me alegra mucho que hayas venido.', 'Bedankt dat je gekomen bent. Ik ben heel blij dat je gekomen bent.']],
      q: [['Waar wacht María op?', ['Op de uitslag van een test', 'Op nieuws over de operatie van haar vader', 'Op de dokter voor zichzelf'], 1], ['Waarom is het "espero que haya ido bien" en niet "ha ido"?', ['Na espero que komt de subjuntivo', 'Het gaat over de toekomst', 'Ha ido is geen bestaande vorm'], 0]],
    },
  },
  {
    id: 67, title: 'Tegen die tijd', goal: 'Zeggen wat dan klaar zal zijn, wat er wel gebeurd zal zijn en wat je gedaan zou hebben',
    intro: `<p>Twee samengestelde tijden met <b>haber</b> plus het deelwoord:</p>
<table><tr><td><b>futuro compuesto</b></td><td>habré, habrás, habrá, habremos, habréis, habrán + hecho</td></tr><tr><td><b>condicional compuesto</b></td><td>habría, habrías, habría, habríamos, habríais, habrían + hecho</td></tr></table>
<ul><li><i>Habré terminado</i> = ik zal klaar zijn, vóór een moment in de toekomst: <i>Para el lunes habré terminado</i>.</li>
<li>Dezelfde vorm is een <b>vermoeden</b> over wat gebeurd is: <i>Habrá perdido el tren</i> = hij zal de trein wel gemist hebben. Het Spaans heeft geen woordje "wel" nodig.</li>
<li><i>Habría terminado</i> = ik zou klaar zijn geweest, ik had het afgemaakt: <i>Yo habría dicho que no</i>.</li>
<li>Het Nederlands zegt vaak "ik had het anders gedaan". In het Spaans is dat <i>habría hecho</i>, niet <i>había hecho</i>.</li>
<li>Para + tijdstip = uiterlijk dan, tegen die tijd.</li></ul>`,
    lessons: [
      {
        w: [['la inteligencia artificial', 'de kunstmatige intelligentie', { alt: ['ai', 'artificiële intelligentie'] }], ['el robot', 'de robot', { n: 'Meervoud: los robots.' }], ['el científico', 'de wetenschapper', { alt: ['de onderzoeker'], n: 'Vrouw: la científica. Ook bijvoeglijk: wetenschappelijk.' }],
          ['la investigación', 'het onderzoek', { alt: ['het speurwerk'] }], ['el invento', 'de uitvinding', { alt: ['het verzinsel'] }], ['inventar', 'uitvinden', { alt: ['verzinnen', 'bedenken'] }]],
        s: [['Dentro de diez años, los robots habrán cambiado nuestro trabajo.', 'Over tien jaar zullen robots ons werk veranderd hebben.', { c: 'COMP-TENSE', x: ['robots'] }], ['Para el año que viene habremos terminado la investigación.', 'Tegen volgend jaar zullen wij het onderzoek afgerond hebben.', { c: 'COMP-TENSE' }],
          ['No contesta: se habrá quedado dormido.', 'Hij neemt niet op: hij zal wel in slaap gevallen zijn.', { c: 'COMP-TENSE' }], ['¿Quién habrá inventado una cosa tan rara?', 'Wie zou zoiets vreemds uitgevonden hebben?', { c: 'COMP-TENSE', x: ['rara'] }],
          ['Dentro de veinte años los científicos habrán solucionado el problema.', 'Over twintig jaar zullen de wetenschappers het probleem opgelost hebben.', { c: 'COMP-TENSE', x: ['científicos'] }], ['Sin ese invento, la vida habría sido muy diferente.', 'Zonder die uitvinding zou het leven heel anders geweest zijn.', { c: 'COMP-TENSE' }],
          ['Yo habría sido científico, pero preferí estudiar idiomas.', 'Ik zou wetenschapper geworden zijn, maar ik studeerde liever talen.', { c: 'COMP-TENSE' }]],
        c: [['Dentro de un año ___ acabado la carrera.', 'habré', 'Over een jaar zal ik mijn studie afgemaakt hebben.', ['habré', 'he', 'habría', 'haya'], { c: 'COMP-TENSE', wrong: { he: 'COMP-TENSE', 'habría': 'COMP-TENSE', haya: 'COMP-TENSE' }, why: 'Klaar vóór een moment in de toekomst: futuro compuesto.' }],
          ['Cuando llegues a casa, nosotros ya ___ cenado.', 'habremos', 'Als je thuiskomt, zullen wij al gegeten hebben.', ['habremos', 'hemos', 'habríamos', 'hayamos'], { c: 'COMP-TENSE', wrong: { hemos: 'COMP-TENSE', 'habríamos': 'COMP-TENSE', hayamos: 'COMP-TENSE' } }],
          ['Sin tu ayuda no ___ terminado a tiempo.', 'habría', 'Zonder jouw hulp was ik niet op tijd klaar geweest.', ['habría', 'habré', 'había', 'he'], { c: 'COMP-TENSE', wrong: { 'habré': 'COMP-TENSE', 'había': 'COMP-TENSE', he: 'COMP-TENSE' }, why: 'Wat gebeurd zou zijn: habría. Het Nederlandse "was" is hier geen había.' }],
          ['Yo que tú, ___ dicho la verdad.', 'habría', 'Als ik jou was, had ik de waarheid gezegd.', ['habría', 'habré', 'he', 'había'], { c: 'COMP-TENSE', wrong: { 'habré': 'COMP-TENSE', he: 'COMP-TENSE', 'había': 'COMP-TENSE' } }]],
      },
      {
        w: [['descubrir', 'ontdekken', { alt: ['erachter komen', 'onthullen'], n: 'Deelwoord: descubierto.' }], ['el descubrimiento', 'de ontdekking'], ['el experimento', 'het experiment', { alt: ['de proef'] }],
          ['el dato', 'het gegeven', { alt: ['het feit'], n: 'Meestal meervoud: los datos = de gegevens, de data.' }], ['el avance', 'de vooruitgang', { alt: ['de doorbraak', 'de vordering'] }], ['desarrollar', 'ontwikkelen', { alt: ['uitwerken'] }]],
        s: [['Sin ese descubrimiento, no habríamos desarrollado la vacuna.', 'Zonder die ontdekking zouden wij het vaccin niet ontwikkeld hebben.', { c: 'COMP-TENSE' }], ['Cuando publiquen los datos, ya habrán repetido el experimento tres veces.', 'Als ze de gegevens publiceren, zullen ze het experiment al drie keer herhaald hebben.', { c: 'COMP-TENSE' }],
          ['Habrán descubierto algo importante, porque están muy contentos.', 'Ze zullen wel iets belangrijks ontdekt hebben, want ze zijn erg blij.', { c: 'COMP-TENSE' }], ['Yo habría hecho el experimento con más datos.', 'Ik had het experiment met meer gegevens gedaan.', { c: 'COMP-TENSE' }],
          ['Con más dinero, habrían desarrollado el proyecto antes.', 'Met meer geld zouden ze het project eerder ontwikkeld hebben.', { c: 'COMP-TENSE' }], ['Dentro de poco habremos visto avances increíbles en este campo.', 'Binnenkort zullen wij ongelooflijke doorbraken op dit gebied gezien hebben.', { c: 'COMP-TENSE', x: ['increíbles'] }],
          ['¿Qué habríamos hecho sin los descubrimientos del siglo pasado?', 'Wat hadden wij gedaan zonder de ontdekkingen van de vorige eeuw?', { c: 'COMP-TENSE', x: ['descubrimientos'] }]],
        c: [['Para diciembre los científicos ya ___ los datos.', 'habrán publicado', 'Tegen december zullen de wetenschappers de gegevens al gepubliceerd hebben.', ['habrán publicado', 'han publicado', 'habrían publicado', 'hayan publicado'], { c: 'COMP-TENSE', wrong: { 'han publicado': 'COMP-TENSE', 'habrían publicado': 'COMP-TENSE', 'hayan publicado': 'COMP-TENSE' }, why: 'Para diciembre is een moment in de toekomst: habrán.' }],
          ['Con más tiempo, yo ___ el experimento.', 'habría repetido', 'Met meer tijd had ik het experiment herhaald.', ['habría repetido', 'habré repetido', 'he repetido', 'haya repetido'], { c: 'COMP-TENSE', wrong: { 'habré repetido': 'COMP-TENSE', 'he repetido': 'COMP-TENSE', 'haya repetido': 'COMP-TENSE' } }],
          ['Habrán ___ algo nuevo.', 'descubierto', 'Ze zullen wel iets nieuws ontdekt hebben.', ['descubierto', 'descubrido', 'descubierta', 'descubrir'], { c: 'CONJ-STEM', wrong: { descubrido: 'CONJ-STEM', descubierta: 'AGR-ADJ', descubrir: 'CONJ-STEM' }, why: 'Descubrir gaat als abrir: descubierto. Na haber verandert het deelwoord niet.' }],
          ['Sin ese avance, la investigación no ___ avanzado tanto.', 'habría', 'Zonder die doorbraak was het onderzoek niet zo ver gekomen.', ['habría', 'habrá', 'ha', 'haya'], { c: 'COMP-TENSE', wrong: { 'habrá': 'COMP-TENSE', ha: 'COMP-TENSE', haya: 'COMP-TENSE' } }]],
      },
      {
        w: [['la herramienta', 'het gereedschap', { alt: ['het hulpmiddel', 'de tool', 'het instrument'] }], ['sustituir', 'vervangen', { alt: ['in de plaats komen van'], n: 'Sustituyo, sustituyes, sustituye. Indefinido: sustituyó.' }], ['el dispositivo', 'het apparaat', { alt: ['het toestel', 'het device'] }],
          ['la red', 'het netwerk', { alt: ['het net', 'het internet'] }], ['digital', 'digitaal', { alt: ['digitale'] }], ['crear', 'maken', { alt: ['scheppen', 'creëren', 'oprichten', 'aanmaken'] }]],
        s: [['Dentro de poco los dispositivos digitales habrán sustituido al papel.', 'Binnenkort zullen digitale apparaten het papier vervangen hebben.', { c: 'COMP-TENSE' }], ['La inteligencia artificial es una herramienta, no creo que sustituya a los profesores.', 'Kunstmatige intelligentie is een hulpmiddel, ik denk niet dat ze de leraren vervangt.', { c: 'SUBJ', x: ['profesores'] }],
          ['¿Quién habría pensado que hablaríamos con un robot?', 'Wie had gedacht dat wij met een robot zouden praten?', { c: 'COMP-TENSE' }], ['En veinte años habremos creado redes mucho más seguras.', 'Over twintig jaar zullen wij veel veiligere netwerken gemaakt hebben.', { c: 'COMP-TENSE', x: ['seguras'] }],
          ['No puedo conectarme: se habrá estropeado la red.', 'Ik kan geen verbinding maken: het netwerk zal wel kapot zijn.', { c: 'COMP-TENSE' }], ['Yo habría creado una herramienta más fácil de usar.', 'Ik had een hulpmiddel gemaakt dat makkelijker te gebruiken is.', { c: 'COMP-TENSE' }],
          ['Cuando tu hijo sea mayor, habrá usado más dispositivos que tú en toda tu vida.', 'Als je zoon groot is, zal hij meer apparaten gebruikt hebben dan jij in je hele leven.', { c: 'COMP-TENSE' }]],
        c: [['Dentro de diez años, los robots ___ a muchos trabajadores.', 'habrán sustituido', 'Over tien jaar zullen robots veel werknemers vervangen hebben.', ['habrán sustituido', 'han sustituido', 'habrían sustituido', 'sustituyeron'], { c: 'COMP-TENSE', wrong: { 'han sustituido': 'COMP-TENSE', 'habrían sustituido': 'COMP-TENSE', sustituyeron: 'COMP-TENSE' } }],
          ['En tu lugar, yo ___ una contraseña más segura.', 'habría creado', 'In jouw plaats had ik een veiliger wachtwoord gemaakt.', ['habría creado', 'habré creado', 'había creado', 'he creado'], { c: 'COMP-TENSE', wrong: { 'habré creado': 'COMP-TENSE', 'había creado': 'COMP-TENSE', 'he creado': 'COMP-TENSE' }, why: 'In jouw plaats had ik: habría + deelwoord.' }],
          ['Mañana a estas horas ya ___ arreglado el dispositivo.', 'habrán', 'Morgen om deze tijd zullen ze het apparaat al gerepareerd hebben.', ['habrán', 'han', 'habrían', 'hubieran'], { c: 'COMP-TENSE', wrong: { han: 'COMP-TENSE', 'habrían': 'COMP-TENSE', hubieran: 'COMP-TENSE' } }],
          ['Los dispositivos ___ son cada vez más baratos.', 'digitales', 'Digitale apparaten worden steeds goedkoper.', ['digitales', 'digital', 'digitalas'], { c: 'AGR-ADJ', wrong: { digital: 'AGR-ADJ', digitalas: 'AGR-ADJ' }, why: 'Digital heeft geen vrouwelijke vorm. Meervoud: digitales.' }]],
      },
    ],
    dialog: {
      title: 'Over twintig jaar',
      lines: [['Carlos', '¿Has leído lo de la inteligencia artificial? Dicen que dentro de veinte años habrá sustituido a los médicos.', 'Heb je dat van de kunstmatige intelligentie gelezen? Ze zeggen dat ze over twintig jaar de dokters vervangen zal hebben.'], ['Ana', 'No creo. Habrá cambiado su trabajo, eso sí.', 'Dat denk ik niet. Ze zal hun werk veranderd hebben, dat wel.'],
        ['Carlos', 'Mi abuelo nunca habría pensado que hablaríamos con un robot.', 'Mijn opa had nooit gedacht dat wij met een robot zouden praten.'], ['Ana', 'Ni el mío. Por cierto, ¿sabes algo de Luis? No contesta.', 'De mijne ook niet. Trouwens, weet jij iets van Luis? Hij neemt niet op.'],
        ['Carlos', 'Se habrá quedado en la universidad. Para el viernes tienen que haber terminado el experimento.', 'Hij zal wel op de universiteit gebleven zijn. Tegen vrijdag moeten ze het experiment af hebben.'], ['Ana', 'Pobre. Yo en su lugar habría pedido más tiempo.', 'Arme jongen. Ik had in zijn plaats meer tijd gevraagd.'],
        ['Carlos', 'Ya, pero si publican los datos primero, habrán hecho un gran descubrimiento.', 'Ja, maar als ze de gegevens als eerste publiceren, hebben ze een grote ontdekking gedaan.'], ['Ana', 'Entonces el sábado lo celebramos. Para entonces ya habrá dormido un poco.', 'Dan vieren wij het zaterdag. Tegen die tijd zal hij wel wat geslapen hebben.']],
      q: [['Waarom neemt Luis niet op, denkt Carlos?', ['Hij is ziek', 'Hij is waarschijnlijk op de universiteit gebleven', 'Hij is op reis'], 1], ['Wat drukt "se habrá quedado" hier uit?', ['Een vermoeden over wat gebeurd is', 'Een plan voor morgen', 'Een wens'], 0]],
    },
  },
  {
    id: 68, title: 'Had ik het maar geweten', goal: 'Zeggen wat er gebeurd zou zijn als het anders was gelopen, en spijt uiten',
    intro: `<p>De <b>pluscuamperfecto de subjuntivo</b> is de subjuntivo van <i>había venido</i>: de imperfecto de subjuntivo van haber plus het deelwoord.</p>
<table><tr><td>hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran</td><td>+ sabido</td></tr></table>
<p>Je gebruikt hem voor wat in het verleden <b>niet gebeurd is</b>:</p>
<table><tr><td>Si <b>hubiera sabido</b> eso,</td><td><b>habría venido</b>.</td></tr><tr><td>als ik dat geweten had,</td><td>was ik gekomen</td></tr></table>
<ul><li>Na si de pluscuamperfecto de subjuntivo, in de hoofdzin de condicional compuesto. <i>Si había sabido</i> en <i>si habría sabido</i> zijn fout.</li>
<li>Gevolg nu: <i>Si hubiera estudiado, ahora <b>tendría</b> trabajo</i>.</li>
<li><b>Ojalá hubiera</b> + deelwoord = had ik maar: <i>Ojalá te hubiera hecho caso</i>.</li>
<li>Ook na een hoofdzin in het verleden, voor wat daarvoor gebeurde: <i>Me sorprendió que hubiera venido</i>.</li>
<li>Het Nederlands zegt "had" en "was". Het Spaans neemt altijd haber.</li></ul>`,
    lessons: [
      {
        w: [['el seguro', 'de verzekering', { n: 'Un seguro de viaje = een reisverzekering. Contratar un seguro = een verzekering afsluiten.' }], ['la tontería', 'de domheid', { alt: ['de onzin', 'de stommiteit', 'iets doms'] }], ['lamentar', 'betreuren', { alt: ['spijt hebben van', 'jammer vinden'] }],
          ['la advertencia', 'de waarschuwing'], ['advertir', 'waarschuwen (voor gevaar)', { alt: ['waarschuwen', 'opmerken', 'attenderen'], n: 'Advierto, adviertes, advierte. Indefinido: advirtió.' }], ['hacer caso', 'luisteren naar', { alt: ['aandacht schenken aan', 'gehoorzamen', 'zich iets aantrekken van'], n: 'Hazme caso = luister naar me. Hacer caso de una advertencia.' }]],
        s: [['Si hubiera contratado un seguro, no habría pagado nada.', 'Als ik een verzekering had afgesloten, had ik niets betaald.', { c: 'SI-IRREAL' }], ['Si me hubieras hecho caso, no habríamos perdido el avión.', 'Als je naar me geluisterd had, hadden wij het vliegtuig niet gemist.', { c: 'SI-IRREAL' }],
          ['Ojalá hubiera hecho caso de tu advertencia.', 'Had ik me maar iets van je waarschuwing aangetrokken.', { c: 'SUBJ-COMP' }], ['Si me hubieras advertido, no habría hecho esa tontería.', 'Als je me gewaarschuwd had, had ik die stommiteit niet begaan.', { c: 'SI-IRREAL' }],
          ['Ojalá no hubiera dicho esa tontería.', 'Had ik die onzin maar niet gezegd.', { c: 'SUBJ-COMP' }], ['Lamento no haber contratado el seguro de viaje.', 'Ik heb er spijt van dat ik de reisverzekering niet heb afgesloten.'],
          ['Me sorprendió que nadie nos hubiera advertido del retraso.', 'Het verbaasde me dat niemand ons voor de vertraging gewaarschuwd had.', { c: 'SUBJ-COMP' }]],
        c: [['Si ___ el seguro, no habría tenido problemas.', 'hubiera contratado', 'Als ik de verzekering had afgesloten, had ik geen problemen gehad.', ['hubiera contratado', 'habría contratado', 'había contratado', 'haya contratado'], { c: 'SI-IRREAL', wrong: { 'habría contratado': 'SI-IRREAL', 'había contratado': 'SI-IRREAL', 'haya contratado': 'SI-IRREAL' }, why: 'Na si nooit de condicional en nooit había: hubiera + deelwoord.' }],
          ['Si me hubieras avisado, yo te ___ ayudado.', 'habría', 'Als je me gewaarschuwd had, had ik je geholpen.', ['habría', 'había', 'habré', 'he'], { c: 'SI-IRREAL', wrong: { 'había': 'SI-IRREAL', 'habré': 'SI-IRREAL', he: 'SI-IRREAL' }, why: 'In de hoofdzin: habría + deelwoord. Het Nederlandse "had" is hier geen había.' }],
          ['Ojalá te ___ hecho caso, ahora es demasiado tarde.', 'hubiera', 'Had ik maar naar je geluisterd, nu is het te laat.', ['hubiera', 'había', 'habría', 'he'], { c: 'SUBJ-COMP', wrong: { 'había': 'SUBJ-COMP', 'habría': 'SUBJ-COMP', he: 'SUBJ-COMP' }, why: 'Had ik maar: ojalá hubiera + deelwoord.' }],
          ['Si no hubiéramos perdido el tren, ahora ___ en Madrid.', 'estaríamos', 'Als wij de trein niet gemist hadden, waren wij nu in Madrid.', ['estaríamos', 'estuviéramos', 'estamos', 'estaremos'], { c: 'SI-IRREAL', wrong: { 'estuviéramos': 'SI-IRREAL', estamos: 'SI-IRREAL', estaremos: 'SI-IRREAL' }, why: 'Het gevolg ligt in het nu: gewone condicional.' }]],
      },
      {
        w: [['el crucero', 'de cruise', { alt: ['het cruiseschip'] }], ['la frontera', 'de grens', { alt: ['de landsgrens'] }], ['el visado', 'het visum'],
          ['la aduana', 'de douane'], ['el imprevisto', 'de onvoorziene omstandigheid', { alt: ['de tegenvaller', 'het onverwachte voorval', 'iets onverwachts'] }], ['la escala', 'de tussenstop', { alt: ['de tussenlanding', 'de overstap', 'de schaal'], n: 'Un vuelo con escala = een vlucht met tussenstop.' }]],
        s: [['Si hubiéramos pedido el visado antes, habríamos cruzado la frontera sin problemas.', 'Als wij het visum eerder hadden aangevraagd, waren wij zonder problemen de grens overgegaan.', { c: 'SI-IRREAL' }], ['Si no hubiera habido un imprevisto, habríamos llegado a tiempo al crucero.', 'Als er geen tegenvaller was geweest, waren wij op tijd bij de cruise aangekomen.', { c: 'SI-IRREAL' }],
          ['Si el vuelo no hubiera tenido escala, habríamos llegado por la mañana.', "Als de vlucht geen tussenstop had gehad, waren wij 's ochtends aangekomen.", { c: 'SI-IRREAL' }], ['Ojalá hubiéramos sabido lo de la aduana antes de comprar tanto vino.', 'Hadden wij dat van de douane maar geweten voordat wij zoveel wijn kochten.', { c: 'SUBJ-COMP' }],
          ['Si hubieras leído el correo, habrías sabido que necesitabas visado.', 'Als je de mail gelezen had, had je geweten dat je een visum nodig had.', { c: 'SI-IRREAL' }], ['Nos habría gustado hacer el crucero, pero era demasiado caro.', 'Wij hadden de cruise graag gemaakt, maar hij was te duur.', { c: 'COMP-TENSE' }],
          ['En la aduana nos preguntaron si habíamos comprado algo.', 'Bij de douane vroegen ze ons of wij iets gekocht hadden.', { c: 'PLUSC' }]],
        c: [['Si hubiéramos tenido visado, ___ la frontera.', 'habríamos cruzado', 'Als wij een visum hadden gehad, waren wij de grens overgegaan.', ['habríamos cruzado', 'habíamos cruzado', 'habremos cruzado', 'cruzamos'], { c: 'SI-IRREAL', wrong: { 'habíamos cruzado': 'SI-IRREAL', 'habremos cruzado': 'SI-IRREAL', cruzamos: 'SI-IRREAL' } }],
          ['Si no ___ un imprevisto, habría llegado a tiempo.', 'hubiera tenido', 'Als ik geen tegenvaller had gehad, was ik op tijd gekomen.', ['hubiera tenido', 'habría tenido', 'había tenido', 'haya tenido'], { c: 'SI-IRREAL', wrong: { 'habría tenido': 'SI-IRREAL', 'había tenido': 'SI-IRREAL', 'haya tenido': 'SI-IRREAL' } }],
          ['Nos preguntaron en la aduana qué ___ comprado.', 'habíamos', 'Ze vroegen ons bij de douane wat wij gekocht hadden.', ['habíamos', 'hubiéramos', 'habríamos', 'hemos'], { c: 'PLUSC', wrong: { 'hubiéramos': 'SUBJ-COMP', 'habríamos': 'COMP-TENSE', hemos: 'INDIR-PAST' }, why: 'Een doorgegeven vraag is een feit: indicatief, dus habíamos.' }],
          ['Si ___ que necesitaba visado, lo habría pedido.', 'hubiera sabido', 'Als ik geweten had dat ik een visum nodig had, had ik het aangevraagd.', ['hubiera sabido', 'habría sabido', 'había sabido', 'he sabido'], { c: 'SI-IRREAL', wrong: { 'habría sabido': 'SI-IRREAL', 'había sabido': 'SI-IRREAL', 'he sabido': 'SI-IRREAL' } }]],
      },
      {
        w: [['aprovechar', 'benutten', { alt: ['gebruikmaken van', 'profiteren van', 'aangrijpen'], n: '¡Que aproveche! = eet smakelijk.' }], ['desperdiciar', 'verspillen', { alt: ['verknoeien', 'laten liggen', 'verkwisten'] }], ['la ocasión', 'de gelegenheid', { alt: ['de kans', 'de keer'] }],
          ['evitar', 'vermijden', { alt: ['voorkomen', 'ontwijken'] }], ['tener en cuenta', 'rekening houden met', { alt: ['in gedachten houden', 'meewegen'] }], ['a última hora', 'op het laatste moment', { alt: ['op het nippertje', 'op de valreep'] }]],
        s: [['Si hubiera aprovechado aquella ocasión, ahora viviría en Barcelona.', 'Als ik die kans benut had, woonde ik nu in Barcelona.', { c: 'SI-IRREAL' }], ['Ojalá no hubiéramos desperdiciado tanto tiempo en el aeropuerto.', 'Hadden wij maar niet zoveel tijd verspild op het vliegveld.', { c: 'SUBJ-COMP' }],
          ['Si hubieras tenido en cuenta el tráfico, habrías salido antes.', 'Als je rekening had gehouden met het verkeer, was je eerder vertrokken.', { c: 'SI-IRREAL' }], ['Podríamos haber evitado el problema si hubiéramos reservado antes.', 'Wij hadden het probleem kunnen voorkomen als wij eerder gereserveerd hadden.', { c: 'SI-IRREAL' }],
          ['Si no lo hubiéramos dejado todo para última hora, habríamos encontrado billetes.', 'Als wij niet alles tot het laatste moment hadden laten liggen, hadden wij kaartjes gevonden.', { c: 'SI-IRREAL', x: ['billetes'] }], ['Me habría gustado aprovechar más las vacaciones.', 'Ik had graag meer van de vakantie gemaakt.', { c: 'COMP-TENSE' }],
          ['Cancelaron el vuelo a última hora y no pudimos evitarlo.', 'Ze annuleerden de vlucht op het laatste moment en wij konden het niet voorkomen.']],
        c: [['Si Luis ___ la ocasión, hoy sería jefe.', 'hubiera aprovechado', 'Als Luis de kans benut had, was hij vandaag baas.', ['hubiera aprovechado', 'habría aprovechado', 'había aprovechado', 'aprovecharía'], { c: 'SI-IRREAL', wrong: { 'habría aprovechado': 'SI-IRREAL', 'había aprovechado': 'SI-IRREAL', 'aprovecharía': 'SI-IRREAL' } }],
          ['Ojalá no ___ tanto dinero en ese viaje, ya no tenemos ahorros.', 'hubiéramos desperdiciado', 'Hadden wij maar niet zoveel geld verspild aan die reis, wij hebben geen spaargeld meer.', ['hubiéramos desperdiciado', 'habíamos desperdiciado', 'habríamos desperdiciado', 'hemos desperdiciado'], { c: 'SUBJ-COMP', wrong: { 'habíamos desperdiciado': 'SUBJ-COMP', 'habríamos desperdiciado': 'SUBJ-COMP', 'hemos desperdiciado': 'SUBJ-COMP' } }],
          ['Tienes que tener ___ cuenta el tiempo.', 'en', 'Je moet rekening houden met het weer.', ['en', 'a', 'de', 'con'], { c: 'PREP', wrong: { a: 'PREP', de: 'PREP', con: 'PREP' }, why: 'Rekening houden met is tener en cuenta, zonder con.' }],
          ['Si hubieras salido antes, ___ el atasco.', 'habrías evitado', 'Als je eerder vertrokken was, had je de file vermeden.', ['habrías evitado', 'habías evitado', 'habrás evitado', 'evitabas'], { c: 'SI-IRREAL', wrong: { 'habías evitado': 'SI-IRREAL', 'habrás evitado': 'SI-IRREAL', evitabas: 'SI-IRREAL' } }]],
      },
    ],
    dialog: {
      title: 'De gemiste vlucht',
      lines: [['María', '¿Qué tal el viaje? ¿Llegasteis bien?', 'Hoe was de reis? Zijn jullie goed aangekomen?'], ['Tom', 'Muy mal. Perdimos el avión en la escala. Si hubiéramos tenido más tiempo, no habría pasado nada.', 'Heel slecht. Wij misten het vliegtuig bij de tussenstop. Als wij meer tijd hadden gehad, was er niets gebeurd.'],
        ['María', '¿Y no teníais seguro de viaje?', 'En hadden jullie geen reisverzekering?'], ['Tom', 'No. Ana me lo advirtió, pero no le hice caso. Ojalá lo hubiera contratado.', 'Nee. Ana waarschuwde me, maar ik luisterde niet naar haar. Had ik hem maar afgesloten.'],
        ['María', '¿Cuánto os costó el billete nuevo?', 'Hoeveel kostte het nieuwe ticket jullie?'], ['Tom', 'Doscientos euros cada uno. Con el seguro no habríamos pagado nada.', 'Tweehonderd euro per persoon. Met de verzekering hadden wij niets betaald.'],
        ['María', 'Yo en tu lugar habría reservado un vuelo sin escala.', 'Ik had in jouw plaats een vlucht zonder tussenstop geboekt.'], ['Tom', 'Ya lo sé. La próxima vez tendré en cuenta tus consejos.', 'Dat weet ik. De volgende keer houd ik rekening met je adviezen.']],
      q: [['Waarom moest Tom een nieuw ticket betalen?', ['Hij had geen reisverzekering', 'Zijn paspoort was verlopen', 'De vlucht was geannuleerd'], 0], ['Wat betekent "ojalá lo hubiera contratado"?', ['Hopelijk sluit hij hem af', 'Had ik hem maar afgesloten', 'Hij heeft hem afgesloten'], 1]],
    },
  },
  {
    id: 69, title: 'Hij zei dat hij zou komen', goal: 'Doorgeven wat iemand gezegd, gevraagd of beloofd heeft',
    intro: `<p>Geef je later door wat iemand zei, dan staat <i>dijo que</i> in het verleden en <b>schuiven de tijden een stap terug</b>:</p>
<table><tr><td>«Estoy cansado.»</td><td>Dijo que <b>estaba</b> cansado.</td></tr><tr><td>«He terminado.»</td><td>Dijo que <b>había terminado</b>.</td></tr><tr><td>«Vendré mañana.»</td><td>Dijo que <b>vendría</b> al día siguiente.</td></tr><tr><td>«Ven.»</td><td>Me dijo que <b>viniera</b>.</td></tr></table>
<ul><li>Een vraag: <i>Preguntó si estaba listo. Preguntó dónde vivía.</i></li>
<li>Ook tijd en plaats schuiven mee: <i>hoy</i> wordt <i>aquel día</i>, <i>mañana</i> wordt <i>al día siguiente</i>, <i>ayer</i> wordt <i>el día anterior</i>, <i>aquí</i> wordt <i>allí</i>.</li>
<li>Het Nederlands is hier losser ("hij zei dat hij moe is"). Het Spaans schuift in verzorgde taal bijna altijd op.</li>
<li>De toekomst vanuit het verleden is de <b>condicional</b>, niet de futuro: <i>dijo que vendría</i>.</li>
<li><i>Negar que</i> en <i>desmentir que</i> krijgen de subjuntivo.</li></ul>`,
    lessons: [
      {
        w: [['el portavoz', 'de woordvoerder', { n: 'Vrouw: la portavoz.' }], ['la rueda de prensa', 'de persconferentie'], ['declarar', 'verklaren', { alt: ['aangeven', 'getuigen'] }],
          ['anunciar', 'aankondigen', { alt: ['bekendmaken', 'adverteren'] }], ['afirmar', 'beweren', { alt: ['bevestigen', 'stellen', 'verzekeren'] }], ['negar', 'ontkennen', { alt: ['weigeren', 'ontzeggen'], n: 'Niego, niegas, niega. Negar que + subjuntivo.' }]],
        s: [['El portavoz dijo que el gobierno estaba preparado.', 'De woordvoerder zei dat de regering er klaar voor was.', { c: 'INDIR-PAST' }], ['El portavoz anunció que el gobierno cambiaría la ley.', 'De woordvoerder kondigde aan dat de regering de wet zou veranderen.', { c: 'INDIR-PAST' }],
          ['En la rueda de prensa afirmó que no había firmado nada.', 'Op de persconferentie beweerde hij dat hij niets getekend had.', { c: 'INDIR-PAST' }], ['La empresa negó que hubiera despidos.', 'Het bedrijf ontkende dat er ontslagen waren.', { c: 'SUBJ-IMPF' }],
          ['Declaró que no sabía nada del accidente.', 'Hij verklaarde dat hij niets van het ongeluk wist.', { c: 'INDIR-PAST' }], ['Los periodistas le preguntaron si iba a dejar el puesto.', 'De journalisten vroegen hem of hij zijn functie ging neerleggen.', { c: 'INDIR-PAST' }],
          ['El portavoz nos pidió que esperáramos fuera.', 'De woordvoerder vroeg ons buiten te wachten.', { c: 'INDIR-PAST' }]],
        c: [['«Cambiaremos la ley.» Dijo que ___ la ley.', 'cambiarían', '"Wij zullen de wet veranderen." Hij zei dat ze de wet zouden veranderen.', ['cambiarían', 'cambiarán', 'cambian', 'cambiaron'], { c: 'INDIR-PAST', wrong: { 'cambiarán': 'INDIR-PAST', cambian: 'INDIR-PAST', cambiaron: 'INDIR-PAST' }, why: 'De futuro wordt na dijo que de condicional.' }],
          ['«No he firmado nada.» Afirmó que no ___ firmado nada.', 'había', '"Ik heb niets getekend." Hij beweerde dat hij niets getekend had.', ['había', 'ha', 'habría', 'hubiera'], { c: 'INDIR-PAST', wrong: { ha: 'INDIR-PAST', 'habría': 'INDIR-PAST', hubiera: 'INDIR-PAST' }, why: 'He firmado schuift op naar había firmado.' }],
          ['«Estoy muy cansado.» Declaró que ___ muy cansado.', 'estaba', '"Ik ben erg moe." Hij verklaarde dat hij erg moe was.', ['estaba', 'está', 'estuvo', 'estaría'], { c: 'INDIR-PAST', wrong: { 'está': 'INDIR-PAST', estuvo: 'INDIR-PAST', 'estaría': 'INDIR-PAST' }, why: 'Het presens wordt de imperfecto, niet de indefinido.' }],
          ['«Esperad aquí.» Nos pidió que ___ allí.', 'esperáramos', '"Wacht hier." Hij vroeg ons daar te wachten.', ['esperáramos', 'esperamos', 'esperaríamos', 'esperábamos'], { c: 'INDIR-PAST', wrong: { esperamos: 'INDIR-PAST', 'esperaríamos': 'INDIR-PAST', 'esperábamos': 'INDIR-PAST' }, why: 'Een doorgegeven opdracht in het verleden: imperfecto de subjuntivo.' }]],
      },
      {
        w: [['siguiente', 'daaropvolgend', { alt: ['volgend', 'volgende', 'daaropvolgende'], n: 'Al día siguiente = de volgende dag.' }], ['anterior', 'vorig', { alt: ['vorige', 'voorafgaand', 'eerder'], n: 'El día anterior = de dag ervoor.' }], ['la fuente', 'de bron', { alt: ['de fontein', 'de schaal'] }],
          ['el reportaje', 'de reportage'], ['sobre', 'over', { alt: ['op', 'boven', 'omstreeks'], n: 'Un libro sobre España = een boek over Spanje.' }], ['reconocer', 'erkennen', { alt: ['toegeven', 'herkennen'], n: 'Reconozco, reconoces, reconoce.' }]],
        s: [['Dijo que publicaría el reportaje al día siguiente.', 'Hij zei dat hij de reportage de volgende dag zou publiceren.', { c: 'INDIR-PAST' }], ['Me contó que había hablado con la fuente el día anterior.', 'Hij vertelde me dat hij de dag ervoor met de bron gesproken had.', { c: 'INDIR-PAST' }],
          ['El periodista reconoció que se había equivocado.', 'De journalist gaf toe dat hij zich vergist had.', { c: 'INDIR-PAST' }], ['Vi un reportaje sobre el paro en España.', 'Ik zag een reportage over de werkloosheid in Spanje.'],
          ['Preguntó quién era la fuente de la noticia.', 'Hij vroeg wie de bron van het nieuws was.', { c: 'INDIR-PAST' }], ['Aseguró que el artículo sobre los impuestos saldría esa semana.', 'Hij verzekerde dat het artikel over de belastingen die week zou verschijnen.', { c: 'INDIR-PAST' }],
          ['Reconoció que no conocía bien el tema.', 'Hij gaf toe dat hij het onderwerp niet goed kende.', { c: 'INDIR-PAST' }]],
        c: [['«Lo publicaré mañana.» Dijo que lo publicaría ___.', 'al día siguiente', '"Ik publiceer het morgen." Hij zei dat hij het de volgende dag zou publiceren.', ['al día siguiente', 'mañana', 'el día anterior', 'ayer'], { c: 'INDIR-PAST', wrong: { 'mañana': 'INDIR-PAST', 'el día anterior': 'INDIR-PAST', ayer: 'INDIR-PAST' }, why: 'Mañana schuift mee: al día siguiente.' }],
          ['«He hablado con él.» Me contó que ___ con él.', 'había hablado', '"Ik heb met hem gesproken." Hij vertelde me dat hij met hem gesproken had.', ['había hablado', 'ha hablado', 'habría hablado', 'hablaría'], { c: 'INDIR-PAST', wrong: { 'ha hablado': 'INDIR-PAST', 'habría hablado': 'INDIR-PAST', 'hablaría': 'INDIR-PAST' } }],
          ['Es un reportaje ___ la crisis.', 'sobre', 'Het is een reportage over de crisis.', ['sobre', 'en', 'por', 'a'], { c: 'PREP', wrong: { en: 'PREP', por: 'PREP', a: 'PREP' }, why: 'Over een onderwerp is sobre.' }],
          ['«¿Quién es tu fuente?» Me preguntó quién ___ mi fuente.', 'era', '"Wie is je bron?" Hij vroeg me wie mijn bron was.', ['era', 'es', 'fue', 'sería'], { c: 'INDIR-PAST', wrong: { es: 'INDIR-PAST', fue: 'INDIR-PAST', 'sería': 'INDIR-PAST' } }]],
      },
      {
        w: [['el bulo', 'het nepbericht', { alt: ['de hoax', 'het nepnieuws', 'het valse gerucht'] }], ['difundir', 'verspreiden', { alt: ['uitzenden', 'bekendmaken'] }], ['la portada', 'de voorpagina', { alt: ['de omslag', 'de cover'] }],
          ['el oyente', 'de luisteraar', { alt: ['de toehoorder'], n: 'Vrouw: la oyente.' }], ['desmentir', 'ontkrachten', { alt: ['tegenspreken', 'weerleggen', 'ontkennen'], n: 'Gaat als mentir: desmiento, desmintió.' }], ['el locutor', 'de presentator', { alt: ['de omroeper', 'de radiopresentator'], n: 'Op de radio. Vrouw: la locutora.' }]],
        s: [['El locutor dijo que la noticia era un bulo.', 'De presentator zei dat het nieuws een nepbericht was.', { c: 'INDIR-PAST' }], ['El gobierno desmintió que fuera a cambiar los impuestos.', 'De regering sprak tegen dat ze de belastingen ging veranderen.', { c: 'SUBJ-IMPF' }],
          ['Un oyente llamó para decir que había visto el accidente.', 'Een luisteraar belde om te zeggen dat hij het ongeluk gezien had.', { c: 'INDIR-PAST' }], ['El periódico anunció que la foto saldría en portada.', 'De krant kondigde aan dat de foto op de voorpagina zou komen.', { c: 'INDIR-PAST' }],
          ['Nos pidieron que no difundiéramos el rumor.', 'Ze vroegen ons het gerucht niet te verspreiden.', { c: 'INDIR-PAST' }], ['Muchos oyentes preguntaron si la noticia era verdad.', 'Veel luisteraars vroegen of het nieuws waar was.', { c: 'INDIR-PAST', x: ['oyentes'] }],
          ['Dijeron que el bulo se había difundido por las redes sociales.', 'Ze zeiden dat het nepbericht zich via sociale media verspreid had.', { c: 'INDIR-PAST' }]],
        c: [['«No difundáis el vídeo.» Nos pidió que no ___ el vídeo.', 'difundiéramos', '"Verspreid de video niet." Hij vroeg ons de video niet te verspreiden.', ['difundiéramos', 'difundimos', 'difundiríamos', 'difundamos'], { c: 'INDIR-PAST', wrong: { difundimos: 'INDIR-PAST', 'difundiríamos': 'INDIR-PAST', difundamos: 'INDIR-PAST' } }],
          ['El gobierno ___ la noticia: dijo que era un bulo.', 'desmintió', 'De regering sprak het nieuws tegen: ze zei dat het een nepbericht was.', ['desmintió', 'desmentió', 'desmintó'], { c: 'CONJ-STEM', wrong: { 'desmentió': 'CONJ-STEM', 'desmintó': 'CONJ-STEM' }, why: 'De hij-vorm wisselt e voor i, net als mintió.' }],
          ['«La foto saldrá en portada.» Anunciaron que la foto ___ en portada.', 'saldría', '"De foto komt op de voorpagina." Ze kondigden aan dat de foto op de voorpagina zou komen.', ['saldría', 'saldrá', 'salía', 'saliría'], { c: 'INDIR-PAST', wrong: { 'saldrá': 'INDIR-PAST', 'salía': 'INDIR-PAST', 'saliría': 'CONJ-STEM' } }],
          ['«¿Es verdad?» Un oyente preguntó ___ era verdad.', 'si', '"Is het waar?" Een luisteraar vroeg of het waar was.', ['si', 'que', 'qué', 'cuál'], { c: 'INDIR', wrong: { que: 'INDIR', 'qué': 'INDIR', 'cuál': 'INDIR' }, why: 'Een ja-neevraag geef je door met si.' }]],
      },
    ],
    dialog: {
      title: 'Wat zei de woordvoerder?',
      lines: [['Ana', '¿Viste ayer la rueda de prensa del ayuntamiento?', 'Heb je gisteren de persconferentie van de gemeente gezien?'], ['Carlos', 'Solo el final. ¿Qué dijo el portavoz?', 'Alleen het einde. Wat zei de woordvoerder?'],
        ['Ana', 'Dijo que no cerrarían la biblioteca y que la noticia era un bulo.', 'Hij zei dat ze de bibliotheek niet zouden sluiten en dat het nieuws een nepbericht was.'], ['Carlos', 'Pues un periodista me contó que había visto los documentos.', 'Nou, een journalist vertelde me dat hij de documenten gezien had.'],
        ['Ana', 'El portavoz negó que hubiera documentos. Y pidió que no difundiéramos rumores.', 'De woordvoerder ontkende dat er documenten waren. En hij vroeg ons geen geruchten te verspreiden.'], ['Carlos', '¿Y le preguntaron de dónde había salido la noticia?', 'En hebben ze hem gevraagd waar het nieuws vandaan kwam?'],
        ['Ana', 'Sí. Contestó que no lo sabía, pero que lo explicaría todo al día siguiente.', 'Ja. Hij antwoordde dat hij het niet wist, maar dat hij de volgende dag alles zou uitleggen.'], ['Carlos', 'O sea, hoy. A ver qué dice esta tarde.', 'Vandaag dus. Eens kijken wat hij vanmiddag zegt.']],
      q: [['Wat zei de woordvoerder over de bibliotheek?', ['Dat ze dichtgaat', 'Dat ze niet dichtgaat', 'Dat hij het niet wist'], 1], ['Waarom zegt Ana "dijo que no cerrarían" en niet "cerrarán"?', ['Na dijo que wordt de futuro een condicional', 'Het is een wens', 'Cerrarán is fout gespeld'], 0]],
    },
  },
  {
    id: 70, title: 'Ook al regent het', goal: 'Iets toegeven en toch je punt maken, met aunque en por mucho que',
    intro: `<p><b>Aunque</b> heeft twee betekenissen, en de wijs maakt het verschil:</p>
<table><tr><td>Aunque <b>llueve</b>, salgo.</td><td>hoewel het regent (feit, nieuw voor de ander)</td></tr><tr><td>Aunque <b>llueva</b>, saldré.</td><td>ook al regent het (weet ik niet, of doet er niet toe)</td></tr><tr><td>Aunque <b>lloviera</b>, saldría.</td><td>zelfs als het zou regenen (onwaarschijnlijk)</td></tr></table>
<ul><li>Het Nederlands kiest een ander woord (hoewel, ook al, zelfs als). Het Spaans houdt <i>aunque</i> en wisselt de wijs.</li>
<li><b>Por mucho que</b> en <b>por más que</b> (hoe ... ook) krijgen de subjuntivo als het om de toekomst of een mogelijkheid gaat: <i>Por mucho que insistas, no iré</i>.</li>
<li><b>A pesar de que</b> + indicatief bij een feit: <i>A pesar de que llovía, salimos</i>. Zonder werkwoord: <i>a pesar de la lluvia</i>.</li>
<li><b>Aun así</b> (toch, desondanks) begint een nieuwe zin. <i>Aun</i> zonder accent = zelfs; <i>aún</i> met accent = nog.</li></ul>`,
    lessons: [
      {
        w: [['el cambio climático', 'de klimaatverandering'], ['la sequía', 'de droogte'], ['la inundación', 'de overstroming'],
          ['el calentamiento global', 'de opwarming van de aarde', { alt: ['de klimaatopwarming'] }], ['por mucho que', 'hoe ... ook', { alt: ['hoezeer ook', 'hoeveel ook'], n: 'Por mucho que estudie = hoe hard hij ook studeert. Hetzelfde: por más que.' }], ['el recurso', 'de hulpbron', { alt: ['het middel', 'het hulpmiddel'], n: 'Los recursos naturales = de natuurlijke hulpbronnen.' }]],
        s: [['Aunque llueve mucho este mes, la sequía no ha terminado.', 'Hoewel het deze maand veel regent, is de droogte niet voorbij.', { c: 'SUBJ-CONJ' }], ['Aunque llueva mañana, la sequía no terminará.', 'Ook al regent het morgen, de droogte zal niet voorbij zijn.', { c: 'SUBJ-CONJ' }],
          ['Por mucho que reciclemos, el cambio climático no desaparecerá.', 'Hoeveel wij ook recyclen, de klimaatverandering zal niet verdwijnen.', { c: 'SUBJ-CONJ' }], ['Por mucho que lo expliquen, hay gente que no cree en el calentamiento global.', 'Hoe vaak ze het ook uitleggen, er zijn mensen die niet in de opwarming van de aarde geloven.', { c: 'SUBJ-CONJ' }],
          ['Aunque tuviéramos más recursos, no sería fácil evitar las inundaciones.', 'Zelfs als wij meer middelen hadden, zou het niet makkelijk zijn de overstromingen te voorkomen.', { c: 'SUBJ-CONJ', x: ['recursos', 'inundaciones'] }], ['A pesar de que hubo una inundación, nadie quiso dejar el pueblo.', 'Ondanks dat er een overstroming was, wilde niemand het dorp verlaten.', { c: 'CONN' }],
          ['Por más que ahorremos agua, la sequía será cada vez más grave.', 'Hoeveel water wij ook besparen, de droogte zal steeds ernstiger worden.', { c: 'SUBJ-CONJ' }]],
        c: [['Aunque ___ rico, no compraría un coche tan grande.', 'fuera', "Zelfs als ik rijk was, zou ik niet zo'n grote auto kopen.", ['fuera', 'es', 'sea', 'sería'], { c: 'SUBJ-CONJ', wrong: { es: 'SUBJ-CONJ', sea: 'SUBJ-CONJ', 'sería': 'SUBJ-CONJ' }, why: 'Onwaar nu, met de condicional in de hoofdzin: imperfecto de subjuntivo.' }],
          ['Por mucho que lo ___, no me vas a convencer.', 'repitas', 'Hoe vaak je het ook herhaalt, je gaat me niet overtuigen.', ['repitas', 'repites', 'repetirás', 'repetir'], { c: 'SUBJ-CONJ', wrong: { repites: 'SUBJ-CONJ', 'repetirás': 'SUBJ-CONJ', repetir: 'SUBJ-CONJ' }, why: 'Por mucho que over wat nog kan komen: subjuntivo.' }],
          ['___ llueva mucho, la sequía seguirá.', 'Aunque', 'Ook al regent het veel, de droogte zal aanhouden.', ['Aunque', 'A pesar de', 'Sin embargo', 'Porque'], { c: 'CONN', wrong: { 'a pesar de': 'CONN', 'sin embargo': 'CONN', porque: 'CONN' }, why: 'Alleen aunque kan direct voor een werkwoord in de subjuntivo staan.' }],
          ['A pesar ___ la sequía, seguimos gastando mucha agua.', 'de', 'Ondanks de droogte blijven wij veel water verbruiken.', ['de', 'que', 'de que', 'a'], { c: 'CONN', wrong: { que: 'CONN', 'de que': 'CONN', a: 'CONN' }, why: 'Voor een zelfstandig naamwoord: a pesar de. Voor een zin: a pesar de que.' }]],
      },
      {
        w: [['renovable', 'hernieuwbaar', { alt: ['hernieuwbare', 'duurzaam'], n: 'Las energías renovables = duurzame energie.' }], ['el residuo', 'de afvalstof', { alt: ['het afval', 'het restant'], n: 'Meestal meervoud: los residuos.' }], ['contaminar', 'vervuilen', { alt: ['verontreinigen', 'besmetten'] }],
          ['aumentar', 'toenemen', { alt: ['stijgen', 'verhogen', 'vergroten', 'groeien'] }], ['sostenible', 'duurzaam', { alt: ['duurzame', 'houdbaar'] }], ['reducir', 'verminderen', { alt: ['verkleinen', 'terugdringen', 'verlagen', 'beperken'], n: 'Reduzco, reduces, reduce. Indefinido: reduje, redujo.' }]],
        s: [['Aunque las energías renovables son más baratas, seguimos usando gasolina.', 'Hoewel duurzame energie goedkoper is, blijven wij benzine gebruiken.', { c: 'SUBJ-CONJ', x: ['baratas'] }], ['Por mucho que aumente la temperatura, algunos no cambiarán de costumbres.', 'Hoezeer de temperatuur ook stijgt, sommigen zullen hun gewoontes niet veranderen.', { c: 'SUBJ-CONJ', x: ['algunos', 'costumbres'] }],
          ['Aunque redujéramos los residuos, las ciudades seguirían contaminando.', 'Zelfs als wij het afval verminderden, zouden de steden blijven vervuilen.', { c: 'SUBJ-CONJ' }], ['Aunque cueste más, prefiero un coche que no contamine.', 'Ook al kost het meer, ik heb liever een auto die niet vervuilt.', { c: 'REL-SUBJ', x: ['cueste'] }],
          ['Por más que lo intentemos, no es fácil llevar una vida sostenible.', 'Hoezeer wij het ook proberen, het is niet makkelijk om duurzaam te leven.', { c: 'SUBJ-CONJ' }], ['A pesar de que reciclamos más, los residuos siguen aumentando.', 'Ondanks dat wij meer recyclen, blijft het afval toenemen.', { c: 'CONN' }],
          ['Hay que reducir los residuos aunque sea difícil al principio.', 'Wij moeten het afval verminderen, ook al is het in het begin moeilijk.', { c: 'SUBJ-CONJ' }]],
        c: [['No sé cuánto cuesta, pero aunque ___ caro, lo compraré.', 'sea', 'Ik weet niet hoeveel het kost, maar ook al is het duur, ik koop het.', ['sea', 'es', 'será', 'fuera'], { c: 'SUBJ-CONJ', wrong: { es: 'SUBJ-CONJ', 'será': 'SUBJ-CONJ', fuera: 'SUBJ-CONJ' }, why: 'Je weet het niet, dus subjuntivo. De futuro kan niet na aunque in deze betekenis.' }],
          ['Aunque ___ los residuos, el problema seguiría.', 'redujéramos', 'Zelfs als wij het afval verminderden, zou het probleem blijven.', ['redujéramos', 'reduciéramos', 'reducimos', 'reduciríamos'], { c: 'SUBJ-CONJ', wrong: { 'reduciéramos': 'CONJ-STEM', reducimos: 'SUBJ-CONJ', 'reduciríamos': 'SUBJ-CONJ' }, why: 'Van redujeron: redujéramos.' }],
          ['Los residuos han ___ mucho este año.', 'aumentado', 'Het afval is dit jaar sterk toegenomen.', ['aumentado', 'aumentados', 'aumentando', 'aumentar'], { c: 'AUX', wrong: { aumentados: 'AGR-ADJ', aumentando: 'GERUND', aumentar: 'AUX' }, why: 'Na haber staat het deelwoord, en dat verandert niet.' }],
          ['Una ciudad ___ usa energías renovables.', 'sostenible', 'Een duurzame stad gebruikt duurzame energie.', ['sostenible', 'sostenibla', 'sostenibles'], { c: 'AGR-ADJ', wrong: { sostenibla: 'AGR-ADJ', sostenibles: 'AGR-ADJ' }, why: 'Woorden op -e hebben geen aparte vrouwelijke vorm.' }]],
      },
      {
        w: [['la especie', 'de soort', { alt: ['de diersoort'], n: 'Una especie en peligro de extinción = een bedreigde soort.' }], ['el peligro', 'het gevaar', { alt: ['het risico'] }], ['proteger', 'beschermen', { alt: ['behoeden', 'beveiligen'], n: 'Protejo, proteges, protege.' }],
          ['la ola de calor', 'de hittegolf', { n: 'La ola = de golf.' }], ['aun así', 'desondanks', { alt: ['toch', 'zelfs dan', 'evengoed'], n: 'Aun zonder accent.' }], ['el consumo', 'het verbruik', { alt: ['de consumptie', 'het gebruik'] }]],
        s: [['Hay muchas especies en peligro; aun así, se hace muy poco.', 'Er zijn veel soorten in gevaar; toch wordt er heel weinig gedaan.', { c: 'CONN' }], ['Por mucho que protejamos los bosques, algunas especies desaparecerán.', 'Hoezeer wij de bossen ook beschermen, sommige soorten zullen verdwijnen.', { c: 'SUBJ-CONJ', x: ['bosques', 'algunas'] }],
          ['Aunque haya otra ola de calor, no pienso poner el aire acondicionado.', 'Ook al komt er nog een hittegolf, ik ben niet van plan de airco aan te zetten.', { c: 'SUBJ-CONJ' }], ['Sabemos que hay peligro de incendio y aun así hacemos fuego en el campo.', 'Wij weten dat er brandgevaar is en toch maken wij vuur op het platteland.', { c: 'CONN' }],
          ['Aunque redujéramos el consumo de carne, no sería bastante.', 'Zelfs als wij minder vlees aten, zou het niet genoeg zijn.', { c: 'SUBJ-CONJ' }], ['Por más que nos avisen del peligro, seguimos sin proteger el mar.', 'Hoe vaak ze ons ook voor het gevaar waarschuwen, wij beschermen de zee nog steeds niet.', { c: 'SUBJ-CONJ' }],
          ['A pesar de la ola de calor, el consumo de energía no aumentó.', 'Ondanks de hittegolf nam het energieverbruik niet toe.', { c: 'CONN' }]],
        c: [['Hace mucho calor; ___, voy a ir a pie.', 'aun así', 'Het is erg warm; toch ga ik lopen.', ['aun así', 'aunque', 'a pesar de', 'por mucho que'], { c: 'CONN', wrong: { aunque: 'CONN', 'a pesar de': 'CONN', 'por mucho que': 'CONN' }, why: 'Aun así staat los aan het begin van een nieuwe zin. De andere drie hebben een vervolg nodig.' }],
          ['Por mucho que ___ el bosque, siempre habrá incendios.', 'protejamos', 'Hoezeer wij het bos ook beschermen, er zullen altijd branden zijn.', ['protejamos', 'protegemos', 'protegeremos', 'protegamos'], { c: 'SUBJ-CONJ', wrong: { protegemos: 'SUBJ-CONJ', protegeremos: 'SUBJ-CONJ', protegamos: 'CONJ-STEM' }, why: 'Subjuntivo, van de ik-vorm protejo.' }],
          ['Aunque ___ en peligro, no dejaría su casa.', 'estuviera', 'Zelfs als hij in gevaar was, zou hij zijn huis niet verlaten.', ['estuviera', 'está', 'esté', 'estaría'], { c: 'SUBJ-CONJ', wrong: { 'está': 'SUBJ-CONJ', 'esté': 'SUBJ-CONJ', 'estaría': 'SUBJ-CONJ' } }],
          ['Muchas especies están ___ peligro.', 'en', 'Veel soorten zijn in gevaar.', ['en', 'a', 'de', 'con'], { c: 'PREP', wrong: { a: 'PREP', de: 'PREP', con: 'PREP' } }]],
      },
    ],
    dialog: {
      title: 'Heeft het nog zin?',
      lines: [['Luis', 'Otra ola de calor. Y dicen que la sequía va a seguir todo el verano.', 'Weer een hittegolf. En ze zeggen dat de droogte de hele zomer aanhoudt.'], ['María', 'Ya. Por mucho que reciclemos, parece que no cambia nada.', 'Ja. Hoeveel wij ook recyclen, het lijkt alsof er niets verandert.'],
        ['Luis', 'Aunque sea poco, algo ayuda. Yo he dejado el coche en casa.', 'Ook al is het weinig, het helpt iets. Ik heb de auto thuis gelaten.'], ['María', '¿Aunque llegues una hora más tarde al trabajo?', 'Ook al kom je een uur later op je werk?'],
        ['Luis', 'Aunque llegara dos horas más tarde. Además, en el tren puedo leer.', 'Zelfs als ik twee uur later kwam. Bovendien kan ik in de trein lezen.'], ['María', 'Yo reduzco el consumo de carne, pero aun así me siento mal.', 'Ik eet minder vlees, maar toch voel ik me er slecht over.'],
        ['Luis', 'A pesar de todo, creo que vamos por buen camino.', 'Ondanks alles denk ik dat wij op de goede weg zijn.'], ['María', 'Ojalá tengas razón. Por más que lo pienso, no lo veo tan claro.', 'Hopelijk heb je gelijk. Hoe ik er ook over nadenk, ik zie het niet zo helder.']],
      q: [['Wat doet Luis voor het klimaat?', ['Hij eet geen vlees meer', 'Hij laat de auto thuis', 'Hij gebruikt geen airco'], 1], ['Wat betekent "aunque llegara dos horas más tarde"?', ['Hoewel ik twee uur later kom', 'Zelfs als ik twee uur later zou komen', 'Omdat ik twee uur later kwam'], 1]],
    },
  },
  {
    id: 71, title: 'Tenzij en mits', goal: 'Voorwaarden stellen en uitzonderingen maken, zoals in regels en afspraken',
    intro: `<p>Naast <i>si</i> heeft het Spaans voegwoorden die een voorwaarde stellen. Ze krijgen <b>altijd de subjuntivo</b>:</p>
<table><tr><td><b>a no ser que</b>, a menos que</td><td>tenzij</td></tr><tr><td><b>siempre que</b></td><td>mits, op voorwaarde dat</td></tr><tr><td><b>con tal de que</b></td><td>als ... maar, zolang ... maar</td></tr><tr><td><b>en caso de que</b></td><td>in het geval dat, mocht</td></tr></table>
<ul><li><i>Iré a no ser que llueva.</i> Het Nederlands gebruikt de gewone vorm ("tenzij het regent").</li>
<li>Hoofdzin in het verleden of de condicional: imperfecto de subjuntivo. <i>Dijo que iría a no ser que lloviera.</i></li>
<li><b>Siempre que</b> + indicatief betekent iets anders: telkens als. <i>Siempre que voy, llueve.</i></li>
<li>Na si komt nooit de presente de subjuntivo, na deze voegwoorden juist wel.</li>
<li>Zelfde onderwerp: <i>en caso de</i> en <i>con tal de</i> + infinitief. <i>Haría cualquier cosa con tal de ganar.</i></li></ul>`,
    lessons: [
      {
        w: [['a no ser que', 'tenzij', { alt: ['behalve als'], n: 'Altijd met subjuntivo. Hetzelfde: a menos que.' }], ['siempre que', 'mits', { alt: ['op voorwaarde dat', 'telkens als', 'zolang'], n: 'Met subjuntivo: mits. Met indicatief: telkens als.' }], ['con tal de que', 'als ... maar', { alt: ['zolang ... maar', 'op voorwaarde dat', 'mits'] }],
          ['en caso de que', 'in het geval dat', { alt: ['mocht', 'voor het geval dat', 'ingeval'] }], ['la condición', 'de voorwaarde', { alt: ['de conditie', 'de toestand'] }], ['el requisito', 'de vereiste', { alt: ['de eis', 'de voorwaarde'] }]],
        s: [['Firmaré el contrato a no ser que cambien las condiciones.', 'Ik teken het contract, tenzij ze de voorwaarden veranderen.', { c: 'SUBJ-CONJ', x: ['condiciones'] }], ['Puedes usar mi coche siempre que lo devuelvas limpio.', 'Je mag mijn auto gebruiken, mits je hem schoon terugbrengt.', { c: 'SUBJ-CONJ' }],
          ['Haré lo que quieras con tal de que me dejes tranquilo.', 'Ik doe wat je wilt, als je me maar met rust laat.', { c: 'SUBJ-CONJ' }], ['En caso de que no cumplas los requisitos, te avisarán por correo.', 'Mocht je niet aan de vereisten voldoen, dan laten ze het je per mail weten.', { c: 'SUBJ-CONJ', x: ['requisitos'] }],
          ['Dijo que firmaría a no ser que cambiaran las condiciones.', 'Hij zei dat hij zou tekenen, tenzij ze de voorwaarden veranderden.', { c: 'SUBJ-CONJ', x: ['condiciones'] }], ['Siempre que voy al ayuntamiento, me piden otro documento.', 'Telkens als ik naar het gemeentehuis ga, vragen ze me om nog een document.'],
          ['Te presto el dinero con la condición de que me lo devuelvas en un mes.', 'Ik leen je het geld op voorwaarde dat je het me binnen een maand teruggeeft.', { c: 'SUBJ-CONJ' }]],
        c: [['No iré a no ser que me ___.', 'inviten', 'Ik ga niet, tenzij ze me uitnodigen.', ['inviten', 'invitan', 'invitarán', 'invitaran'], { c: 'SUBJ-CONJ', wrong: { invitan: 'SUBJ-CONJ', 'invitarán': 'SUBJ-CONJ', invitaran: 'SUBJ-IMPF' }, why: 'A no ser que krijgt altijd de subjuntivo. De hoofdzin staat in de futuro, dus de presente.' }],
          ['Puedes quedarte siempre que ___ las normas.', 'respetes', 'Je mag blijven, mits je je aan de regels houdt.', ['respetes', 'respetas', 'respetarás', 'respetaras'], { c: 'SUBJ-CONJ', wrong: { respetas: 'SUBJ-CONJ', 'respetarás': 'SUBJ-CONJ', respetaras: 'SUBJ-IMPF' }, why: 'Siempre que als voorwaarde: subjuntivo.' }],
          ['En caso de que ___ algún problema, llámame.', 'haya', 'Mocht er een probleem zijn, bel me dan.', ['haya', 'hay', 'habrá', 'habría'], { c: 'SUBJ-CONJ', wrong: { hay: 'SUBJ-CONJ', 'habrá': 'SUBJ-CONJ', 'habría': 'SUBJ-CONJ' } }],
          ['Dijo que vendría con tal de que le ___ el viaje.', 'pagáramos', 'Hij zei dat hij zou komen als wij de reis maar voor hem betaalden.', ['pagáramos', 'paguemos', 'pagamos', 'pagaríamos'], { c: 'SUBJ-CONJ', wrong: { paguemos: 'SUBJ-IMPF', pagamos: 'SUBJ-CONJ', 'pagaríamos': 'SUBJ-CONJ' }, why: 'De hoofdzin staat in het verleden: imperfecto de subjuntivo.' }]],
      },
      {
        w: [['el juez', 'de rechter', { n: 'Vrouw: la jueza. Meervoud: los jueces.' }], ['el juicio', 'de rechtszaak', { alt: ['het proces', 'het oordeel'] }], ['el delito', 'het misdrijf', { alt: ['het strafbare feit', 'het delict'] }],
          ['la cárcel', 'de gevangenis', { alt: ['de cel'] }], ['culpable', 'schuldig', { alt: ['schuldige'] }], ['inocente', 'onschuldig', { alt: ['onschuldige'] }]],
        s: [['El juez no lo mandará a la cárcel a no ser que sea culpable.', 'De rechter stuurt hem niet naar de gevangenis, tenzij hij schuldig is.', { c: 'SUBJ-CONJ' }], ['No habrá juicio a menos que encuentren más pruebas.', 'Er komt geen rechtszaak, tenzij ze meer bewijs vinden.', { c: 'SUBJ-CONJ' }],
          ['Una persona es inocente a no ser que un juez diga otra cosa.', 'Iemand is onschuldig, tenzij een rechter iets anders zegt.', { c: 'SUBJ-CONJ' }], ['En caso de que sea un delito grave, puede ir a la cárcel.', 'Mocht het een ernstig misdrijf zijn, dan kan hij naar de gevangenis gaan.', { c: 'SUBJ-CONJ' }],
          ['El juez dijo que lo dejaría libre siempre que no saliera del país.', 'De rechter zei dat hij hem zou vrijlaten, mits hij het land niet verliet.', { c: 'SUBJ-CONJ' }], ['Hablará en el juicio con tal de que protejan a su familia.', 'Hij zal in de rechtszaak praten, als ze zijn gezin maar beschermen.', { c: 'SUBJ-CONJ' }],
          ['Robar es un delito, aunque sea solo una bicicleta.', 'Stelen is een misdrijf, ook al is het maar een fiets.', { c: 'SUBJ-CONJ' }]],
        c: [['El juicio será mañana a no ser que el juez ___ enfermo.', 'esté', 'De rechtszaak is morgen, tenzij de rechter ziek is.', ['esté', 'está', 'estará', 'sea'], { c: 'SUBJ-CONJ', wrong: { 'está': 'SUBJ-CONJ', 'estará': 'SUBJ-CONJ', sea: 'SER-ESTAR' } }],
          ['No irá a la cárcel siempre que ___ la multa.', 'pague', 'Hij gaat niet naar de gevangenis, mits hij de boete betaalt.', ['pague', 'paga', 'pagará', 'pagara'], { c: 'SUBJ-CONJ', wrong: { paga: 'SUBJ-CONJ', 'pagará': 'SUBJ-CONJ', pagara: 'SUBJ-IMPF' } }],
          ['Dijo que hablaría con tal de que lo ___ libre.', 'dejaran', 'Hij zei dat hij zou praten als ze hem maar vrijlieten.', ['dejaran', 'dejen', 'dejaban', 'dejarían'], { c: 'SUBJ-CONJ', wrong: { dejen: 'SUBJ-IMPF', dejaban: 'SUBJ-CONJ', 'dejarían': 'SUBJ-CONJ' } }],
          ['En caso de ___ culpable, pagará una multa.', 'ser', 'Als hij schuldig is, betaalt hij een boete.', ['ser', 'sea', 'es'], { c: 'SUBJ-CONJ', wrong: { sea: 'SUBJ-CONJ', es: 'SUBJ-CONJ' }, why: 'Zonder que volgt de infinitief: en caso de ser.' }]],
      },
      {
        w: [['la sentencia', 'het vonnis', { alt: ['de uitspraak'] }], ['condenar', 'veroordelen', { alt: ['afkeuren'], n: 'Condenar a alguien a dos años de cárcel.' }], ['el acusado', 'de verdachte', { alt: ['de beklaagde', 'de aangeklaagde'], n: 'Vrouw: la acusada.' }],
          ['demandar', 'aanklagen', { alt: ['een rechtszaak aanspannen tegen', 'voor de rechter slepen', 'eisen'] }], ['la justicia', 'de justitie', { alt: ['de gerechtigheid', 'het recht', 'de rechtvaardigheid'] }], ['obligar', 'verplichten', { alt: ['dwingen', 'noodzaken'], n: 'Obligar a alguien a hacer algo.' }]],
        s: [['Condenarán al acusado a no ser que el testigo cambie su historia.', 'Ze zullen de verdachte veroordelen, tenzij de getuige zijn verhaal verandert.', { c: 'SUBJ-CONJ' }], ['No te demandaré siempre que me devuelvas el dinero esta semana.', 'Ik klaag je niet aan, mits je me deze week het geld teruggeeft.', { c: 'SUBJ-CONJ' }],
          ['La sentencia no cambiará a menos que haya pruebas nuevas.', 'Het vonnis verandert niet, tenzij er nieuw bewijs is.', { c: 'SUBJ-CONJ' }], ['En caso de que la empresa no pague, la demandaremos.', 'Mocht het bedrijf niet betalen, dan klagen wij het aan.', { c: 'SUBJ-CONJ' }],
          ['El acusado dijo que hablaría con tal de que no lo condenaran.', 'De verdachte zei dat hij zou praten als ze hem maar niet veroordeelden.', { c: 'SUBJ-CONJ' }], ['Nadie puede obligarte a firmar, a no ser que lo diga un juez.', 'Niemand kan je dwingen te tekenen, tenzij een rechter het zegt.', { c: 'SUBJ-CONJ' }],
          ['La gente pide justicia, pero todavía no hay sentencia.', 'De mensen vragen om gerechtigheid, maar er is nog geen vonnis.']],
        c: [['Lo demandarán a no ser que ___ lo que debe.', 'pague', 'Ze klagen hem aan, tenzij hij betaalt wat hij schuldig is.', ['pague', 'paga', 'pagará', 'pagaría'], { c: 'SUBJ-CONJ', wrong: { paga: 'SUBJ-CONJ', 'pagará': 'SUBJ-CONJ', 'pagaría': 'SUBJ-CONJ' } }],
          ['El juez lo obligó ___ pagar los daños.', 'a', 'De rechter dwong hem de schade te betalen.', ['a', 'de', 'para', 'que'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', para: 'PREP-VERB', que: 'PREP-VERB' }, why: 'Dwingen om te is obligar a + infinitief.' }],
          ['Aceptaré la sentencia con tal de que no me ___ a la cárcel.', 'manden', 'Ik aanvaard het vonnis, als ze me maar niet naar de gevangenis sturen.', ['manden', 'mandan', 'mandarán', 'mandaran'], { c: 'SUBJ-CONJ', wrong: { mandan: 'SUBJ-CONJ', 'mandarán': 'SUBJ-CONJ', mandaran: 'SUBJ-IMPF' } }],
          ['En caso de que el acusado no ___, el juicio se cancelará.', 'venga', 'Mocht de verdachte niet komen, dan wordt de rechtszaak afgelast.', ['venga', 'viene', 'vendrá', 'vendría'], { c: 'SUBJ-CONJ', wrong: { viene: 'SUBJ-CONJ', 'vendrá': 'SUBJ-CONJ', 'vendría': 'SUBJ-CONJ' } }]],
      },
    ],
    dialog: {
      title: 'Het huurcontract',
      lines: [['Ana', 'Carlos, tú que eres abogado: ¿firmo este contrato de alquiler?', 'Carlos, jij bent advocaat: zal ik dit huurcontract tekenen?'], ['Carlos', 'A ver. Puedes firmarlo siempre que cambien esta condición.', 'Eens kijken. Je kunt het tekenen, mits ze deze voorwaarde veranderen.'],
        ['Ana', '¿Cuál? ¿La de la fianza?', 'Welke? Die van de borg?'], ['Carlos', 'Sí. Dice que no te la devuelven a no ser que dejes el piso como nuevo.', 'Ja. Er staat dat ze hem niet teruggeven, tenzij je het appartement als nieuw achterlaat.'],
        ['Ana', '¿Y en caso de que el dueño no quiera cambiarla?', 'En mocht de eigenaar hem niet willen veranderen?'], ['Carlos', 'Entonces yo no firmaría. Nadie puede obligarte a aceptar eso.', 'Dan zou ik niet tekenen. Niemand kan je dwingen dat te accepteren.'],
        ['Ana', 'Es que el piso me encanta. Haría casi todo con tal de vivir allí.', 'Maar ik vind het appartement geweldig. Ik zou bijna alles doen om daar te wonen.'], ['Carlos', 'Pues habla con él. Y en caso de que haya problemas, me llamas.', 'Praat dan met hem. En mochten er problemen zijn, dan bel je me.']],
      q: [['Welke voorwaarde wil Carlos veranderd zien?', ['De hoogte van de huur', 'De borg die je alleen terugkrijgt als alles als nieuw is', 'De opzegtermijn'], 1], ['Waarom staat er "siempre que cambien" met subjuntivo?', ['Siempre que betekent hier mits', 'Het is verleden tijd', 'Na siempre komt altijd subjuntivo'], 0]],
    },
  },
  {
    id: 72, title: 'Ik zoek iemand die', goal: 'Beschrijven wat voor persoon of ding je zoekt, ook als je niet weet of het bestaat',
    intro: `<p>In een bijzin met <b>que</b> die een persoon of ding beschrijft, kiest het Spaans de wijs naar wat je weet:</p>
<table><tr><td>Conozco a alguien que <b>sabe</b> chino.</td><td>die persoon bestaat, ik ken hem</td></tr><tr><td>Busco a alguien que <b>sepa</b> chino.</td><td>ik weet niet wie, of er zo iemand is</td></tr><tr><td>No hay nadie que <b>sepa</b> chino.</td><td>zo iemand is er niet</td></tr></table>
<ul><li>Het Nederlands zegt in alle drie "die Chinees kent". In het Spaans moet je kiezen.</li>
<li>Subjuntivo na <i>busco, necesito, quiero</i> + iets onbepaalds, na <i>no hay nadie que, no conozco a nadie que</i> en in vragen als <i>¿hay alguien que...?</i></li>
<li>In het verleden: <i>Buscaban a alguien que <b>supiera</b> chino</i>.</li>
<li>De persoonlijke a valt weg bij een onbepaald persoon (<i>busco un médico que...</i>), maar blijft bij <i>alguien</i> en <i>nadie</i>.</li>
<li><b>Cualquier</b> + zelfstandig naamwoord = welke dan ook: <i>cualquier día</i>. Los of erachter: <i>cualquiera</i>.</li></ul>`,
    lessons: [
      {
        w: [['el candidato', 'de kandidaat', { alt: ['de sollicitant'], n: 'Vrouw: la candidata.' }], ['el perfil', 'het profiel'], ['dominar', 'beheersen', { alt: ['domineren', 'overheersen'], n: 'Dominar un idioma = een taal goed beheersen.' }],
          ['la habilidad', 'de vaardigheid', { alt: ['de handigheid', 'de bekwaamheid'] }], ['capaz', 'in staat', { alt: ['bekwaam', 'capabel'], n: 'Ser capaz de = in staat zijn om. Meervoud: capaces.' }], ['la vacante', 'de vacature', { alt: ['de openstaande functie'] }]],
        s: [['Buscamos un candidato que domine el inglés.', 'Wij zoeken een kandidaat die het Engels beheerst.', { c: 'REL-SUBJ' }], ['Tenemos un candidato que domina tres idiomas.', 'Wij hebben een kandidaat die drie talen beheerst.', { c: 'REL-SUBJ' }],
          ['Necesito a alguien que sea capaz de trabajar en equipo.', 'Ik heb iemand nodig die in staat is in een team te werken.', { c: 'REL-SUBJ' }], ['No hay nadie en la plantilla que tenga ese perfil.', 'Er is niemand in het personeel die dat profiel heeft.', { c: 'REL-SUBJ' }],
          ['¿Conoces a alguien que quiera la vacante?', 'Ken je iemand die de vacature wil?', { c: 'REL-SUBJ' }], ['Buscaban una persona que tuviera habilidades digitales.', 'Ze zochten iemand met digitale vaardigheden.', { c: 'REL-SUBJ', x: ['habilidades'] }],
          ['Hay una vacante para alguien que sepa negociar.', 'Er is een vacature voor iemand die kan onderhandelen.', { c: 'REL-SUBJ' }]],
        c: [['Buscamos a alguien que ___ hablar en público.', 'sepa', 'Wij zoeken iemand die in het openbaar kan spreken.', ['sepa', 'sabe', 'sabrá', 'supiera'], { c: 'REL-SUBJ', wrong: { sabe: 'REL-SUBJ', 'sabrá': 'REL-SUBJ', supiera: 'SUBJ-IMPF' }, why: 'Je weet nog niet wie het wordt: subjuntivo.' }],
          ['Tengo un compañero que ___ muy bien el mercado.', 'conoce', 'Ik heb een collega die de markt heel goed kent.', ['conoce', 'conozca', 'conociera', 'sabe'], { c: 'REL-SUBJ', wrong: { conozca: 'REL-SUBJ', conociera: 'REL-SUBJ', sabe: 'LEX-SPLIT' }, why: 'Deze collega bestaat en je kent hem: indicatief.' }],
          ['No hay ningún candidato que ___ todos los requisitos.', 'cumpla', 'Er is geen enkele kandidaat die aan alle vereisten voldoet.', ['cumpla', 'cumple', 'cumplirá', 'cumpliera'], { c: 'REL-SUBJ', wrong: { cumple: 'REL-SUBJ', 'cumplirá': 'REL-SUBJ', cumpliera: 'SUBJ-IMPF' }, why: 'Na no hay ningún ... que: subjuntivo, want zo iemand is er niet.' }],
          ['Necesitaban a alguien que ___ capaz de empezar enseguida.', 'fuera', 'Ze hadden iemand nodig die meteen kon beginnen.', ['fuera', 'sea', 'era', 'sería'], { c: 'REL-SUBJ', wrong: { sea: 'SUBJ-IMPF', era: 'REL-SUBJ', 'sería': 'REL-SUBJ' }, why: 'Subjuntivo, en na necesitaban die van het verleden.' }]],
      },
      {
        w: [['encargarse', 'op zich nemen', { alt: ['zorgen voor', 'zich bezighouden met', 'regelen'], n: 'Encargarse de algo. Yo me encargo = ik regel het.' }], ['dirigir', 'leiden', { alt: ['besturen', 'regisseren', 'richten'], n: 'Dirijo, diriges, dirige.' }], ['flexible', 'flexibel', { alt: ['flexibele', 'soepel', 'buigzaam'] }],
          ['el teletrabajo', 'het thuiswerken', { alt: ['het telewerken', 'werken op afstand'] }], ['el ascenso', 'de promotie', { alt: ['de bevordering', 'de klim'] }], ['cualquier', 'welke dan ook', { alt: ['elke', 'ieder', 'om het even welke'], n: 'Voor een zelfstandig naamwoord: cualquier día. Los: cualquiera.' }]],
        s: [['Necesitamos a alguien que se encargue de los clientes extranjeros.', 'Wij hebben iemand nodig die de buitenlandse klanten op zich neemt.', { c: 'REL-SUBJ', x: ['extranjeros'] }], ['Busco un trabajo que tenga horario flexible.', 'Ik zoek werk met flexibele werktijden.', { c: 'REL-SUBJ' }],
          ['Quiero una empresa que permita el teletrabajo.', 'Ik wil een bedrijf dat thuiswerken toestaat.', { c: 'REL-SUBJ' }], ['Aceptaré cualquier puesto que me den.', 'Ik neem elke baan aan die ze me geven.', { c: 'REL-SUBJ' }],
          ['No conozco a nadie que haya conseguido un ascenso tan pronto.', 'Ik ken niemand die zo snel promotie heeft gekregen.', { c: 'REL-SUBJ' }], ['La persona que dirija el equipo tendrá que viajar mucho.', 'Degene die het team gaat leiden, zal veel moeten reizen.', { c: 'REL-SUBJ' }],
          ['La mujer que dirige mi departamento es muy exigente.', 'De vrouw die mijn afdeling leidt, is erg veeleisend.', { c: 'REL-SUBJ' }]],
        c: [['Quiero un trabajo que me ___ tiempo libre.', 'deje', 'Ik wil werk dat me vrije tijd laat.', ['deje', 'deja', 'dejará', 'dejara'], { c: 'REL-SUBJ', wrong: { deja: 'REL-SUBJ', 'dejará': 'REL-SUBJ', dejara: 'SUBJ-IMPF' } }],
          ['Todavía no sabemos quién será, pero el que ___ el proyecto cobrará más.', 'dirija', 'Wij weten nog niet wie het wordt, maar wie het project leidt, verdient meer.', ['dirija', 'dirige', 'dirigirá', 'diriga'], { c: 'REL-SUBJ', wrong: { dirige: 'REL-SUBJ', 'dirigirá': 'REL-SUBJ', diriga: 'CONJ-STEM' }, why: 'De persoon is nog onbekend: subjuntivo. Voor een a schrijf je j: dirija.' }],
          ['Puedes llamarme a ___ hora.', 'cualquier', 'Je kunt me op elk moment bellen.', ['cualquier', 'cualquiera', 'cualquieras'], { c: 'AGR-ADJ', wrong: { cualquiera: 'AGR-ADJ', cualquieras: 'AGR-ADJ' }, why: 'Voor een zelfstandig naamwoord valt de -a weg: cualquier hora.' }],
          ['No hay nadie que se ___ de los pedidos.', 'encargue', 'Er is niemand die de bestellingen regelt.', ['encargue', 'encarga', 'encargará', 'encarge'], { c: 'REL-SUBJ', wrong: { encarga: 'REL-SUBJ', 'encargará': 'REL-SUBJ', encarge: 'CONJ-STEM' }, why: 'Subjuntivo na no hay nadie que, met gu voor de e.' }]],
      },
      {
        w: [['dispuesto', 'bereid', { alt: ['bereidwillig', 'klaar'], n: 'Estar dispuesto a = bereid zijn om.' }], ['comprometido', 'betrokken', { alt: ['toegewijd', 'geëngageerd', 'verloofd'] }], ['la iniciativa', 'het initiatief', { n: 'Tener iniciativa = initiatief tonen.' }],
          ['el sector', 'de sector', { alt: ['de branche'] }], ['imprescindible', 'onmisbaar', { alt: ['noodzakelijk', 'onontbeerlijk', 'essentieel'] }], ['valorar', 'waarderen', { alt: ['op prijs stellen', 'beoordelen', 'inschatten'] }]],
        s: [['Buscamos gente que esté dispuesta a aprender.', 'Wij zoeken mensen die bereid zijn te leren.', { c: 'REL-SUBJ', x: ['dispuesta'] }], ['Queremos trabajadores que tengan iniciativa.', 'Wij willen werknemers die initiatief tonen.', { c: 'REL-SUBJ' }],
          ['En este sector no hay nadie que cobre bien al principio.', 'In deze sector is er niemand die in het begin goed verdient.', { c: 'REL-SUBJ' }], ['Es imprescindible que el candidato esté comprometido con el proyecto.', 'Het is noodzakelijk dat de kandidaat betrokken is bij het project.', { c: 'SUBJ' }],
          ['Valoramos a las personas que tienen experiencia en el sector.', 'Wij waarderen mensen die ervaring in de sector hebben.', { c: 'REL-SUBJ' }], ['Necesito un jefe que valore mi trabajo.', 'Ik heb een baas nodig die mijn werk waardeert.', { c: 'REL-SUBJ' }],
          ['¿Hay alguien aquí que esté dispuesto a trabajar el domingo?', 'Is er hier iemand die bereid is zondag te werken?', { c: 'REL-SUBJ' }]],
        c: [['Buscan a alguien que ___ dispuesto a viajar.', 'esté', 'Ze zoeken iemand die bereid is te reizen.', ['esté', 'está', 'sea', 'estará'], { c: 'REL-SUBJ', wrong: { 'está': 'REL-SUBJ', sea: 'SER-ESTAR', 'estará': 'REL-SUBJ' } }],
          ['¿Hay alguna empresa que ___ la experiencia más que el título?', 'valore', 'Is er een bedrijf dat ervaring meer waardeert dan een diploma?', ['valore', 'valora', 'valorará', 'valorara'], { c: 'REL-SUBJ', wrong: { valora: 'REL-SUBJ', 'valorará': 'REL-SUBJ', valorara: 'SUBJ-IMPF' }, why: 'Je vraagt of zoiets bestaat: subjuntivo.' }],
          ['Conozco una empresa que ___ gente con iniciativa.', 'busca', 'Ik ken een bedrijf dat mensen met initiatief zoekt.', ['busca', 'busque', 'buscara', 'buscaría'], { c: 'REL-SUBJ', wrong: { busque: 'REL-SUBJ', buscara: 'REL-SUBJ', 'buscaría': 'REL-SUBJ' }, why: 'Je kent het bedrijf, het bestaat: indicatief.' }],
          ['En este puesto es imprescindible ___ inglés.', 'hablar', 'In deze functie is het noodzakelijk Engels te spreken.', ['hablar', 'que hablar', 'hablando', 'habla'], { c: 'SUBJ', wrong: { 'que hablar': 'SUBJ', hablando: 'GERUND', habla: 'SUBJ' }, why: 'Zonder eigen onderwerp volgt de infinitief.' }]],
      },
    ],
    dialog: {
      title: 'Wie nemen we aan?',
      lines: [['María', 'Tenemos que encontrar a alguien para la vacante de Luis. ¿Qué perfil buscamos?', 'Wij moeten iemand vinden voor de vacature van Luis. Wat voor profiel zoeken wij?'], ['Carlos', 'Alguien que domine el inglés y que sea capaz de dirigir un equipo.', 'Iemand die het Engels beheerst en een team kan leiden.'],
        ['María', '¿Y que tenga experiencia en el sector?', 'En die ervaring in de sector heeft?'], ['Carlos', 'No es imprescindible. Prefiero una persona que tenga iniciativa.', 'Dat is niet noodzakelijk. Ik heb liever iemand die initiatief toont.'],
        ['María', 'Ayer vi a una candidata que habla cuatro idiomas.', 'Gisteren heb ik een kandidate gezien die vier talen spreekt.'], ['Carlos', '¿Y está dispuesta a viajar? Necesitamos a alguien que pueda ir a Barcelona cada mes.', 'En is ze bereid te reizen? Wij hebben iemand nodig die elke maand naar Barcelona kan gaan.'],
        ['María', 'Dice que sí, siempre que haya algún día de teletrabajo.', 'Ze zegt van wel, mits er af en toe een thuiswerkdag is.'], ['Carlos', 'Me parece justo. No conozco a nadie que quiera viajar tanto sin nada a cambio.', 'Dat lijkt me redelijk. Ik ken niemand die zoveel wil reizen zonder er iets voor terug te krijgen.']],
      q: [['Wat vindt Carlos het belangrijkst?', ['Ervaring in de sector', 'Initiatief', 'Een diploma'], 1], ['Waarom zegt María "una candidata que habla" en niet "hable"?', ['Ze heeft de kandidate gezien, die bestaat', 'Het is verleden tijd', 'Na ver komt indicatief'], 0]],
    },
  },
  {
    id: 73, title: 'De schrijver wiens boek', goal: 'Zeggen van wie of waarvan iets is, zoals in geschreven taal',
    intro: `<p><b>Cuyo</b> betekent "wiens", "wier" of "waarvan". Het verbindt twee zinnen:</p>
<table><tr><td>Es un escritor. <b>Sus</b> novelas son famosas.</td></tr><tr><td>Es un escritor <b>cuyas</b> novelas son famosas.</td></tr></table>
<ul><li>Cuyo richt zich naar het woord dat <b>erachter</b> staat, niet naar de bezitter: <i>cuyo libro, cuya obra, cuyos libros, cuyas obras</i>.</li>
<li>Er komt <b>geen lidwoord</b> achter. En <i>que su</i> (een schrijver die zijn boeken...) is fout.</li>
<li>Met een voorzetsel: <i>el teatro <b>en cuyo</b> escenario cantó</i>.</li>
<li>Cuyo hoort bij geschreven en verzorgde taal. In een gesprek maakt een Spanjaard liever twee zinnen.</li>
<li><b>El cual, la cual, los cuales, las cuales</b> is de formele variant van <i>el que</i> na een voorzetsel: <i>la exposición en la cual...</i></li>
<li><b>Lo cual</b> slaat op de hele zin ervoor, zoals het Nederlandse "wat": <i>Llegó tarde, lo cual me molestó</i>.</li></ul>`,
    lessons: [
      {
        w: [['cuyo', 'wiens', { alt: ['waarvan', 'van wie', 'wier'], n: 'Cuyo, cuya, cuyos, cuyas: richt zich naar het woord erachter.' }], ['el escritor', 'de schrijver', { alt: ['de auteur'], n: 'Vrouw: la escritora.' }], ['la obra', 'het werk (kunst)', { alt: ['het werk', 'het kunstwerk', 'het toneelstuk', 'de bouwwerkzaamheden'], n: 'Una obra de arte = een kunstwerk.' }],
          ['el personaje', 'het personage', { alt: ['het karakter', 'de figuur'], n: 'Ook voor een vrouw: el personaje.' }], ['el protagonista', 'de hoofdpersoon', { alt: ['de hoofdrolspeler', 'de protagonist'], n: 'Vrouw: la protagonista.' }], ['la trama', 'de plot', { alt: ['het verhaal', 'de intrige', 'de verhaallijn'] }]],
        s: [['Es un escritor cuyas novelas se leen en todo el mundo.', 'Het is een schrijver wiens romans over de hele wereld gelezen worden.', { c: 'CUYO', x: ['cuyas', 'novelas'] }], ['La protagonista es una mujer cuyo marido ha desaparecido.', 'De hoofdpersoon is een vrouw wier man verdwenen is.', { c: 'CUYO' }],
          ['Leí una novela cuya trama ocurre en Madrid.', 'Ik las een roman waarvan het verhaal zich in Madrid afspeelt.', { c: 'CUYO' }], ['Es una obra cuyos personajes hablan muy poco.', 'Het is een werk waarvan de personages heel weinig praten.', { c: 'CUYO', x: ['personajes'] }],
          ['Conocí a la escritora cuyo libro me regalaste.', 'Ik heb de schrijfster ontmoet wier boek je me cadeau gaf.', { c: 'CUYO' }], ['El protagonista, cuyo nombre no recuerdo, era médico.', 'De hoofdpersoon, wiens naam ik me niet herinner, was dokter.', { c: 'CUYO' }],
          ['El escritor que ganó el premio vive en mi barrio.', 'De schrijver die de prijs won, woont in mijn wijk.', { c: 'REL' }]],
        c: [['Es una escritora ___ libros me encantan.', 'cuyos', 'Het is een schrijfster wier boeken ik geweldig vind.', ['cuyos', 'cuyas', 'cuya', 'que sus'], { c: 'CUYO', wrong: { cuyas: 'CUYO', cuya: 'CUYO', 'que sus': 'CUYO' }, why: 'Cuyo richt zich naar libros, niet naar de schrijfster.' }],
          ['La novela, ___ protagonista es un niño, es muy triste.', 'cuyo', 'De roman, waarvan de hoofdpersoon een jongen is, is erg droevig.', ['cuyo', 'cuya', 'que su', 'de que'], { c: 'CUYO', wrong: { cuya: 'CUYO', 'que su': 'CUYO', 'de que': 'CUYO' }, why: 'De hoofdpersoon is hier mannelijk (un niño): cuyo.' }],
          ['Es una obra ___ trama no entiendo.', 'cuya', 'Het is een werk waarvan ik de plot niet begrijp.', ['cuya', 'cuyo', 'cuyas', 'la cual'], { c: 'CUYO', wrong: { cuyo: 'CUYO', cuyas: 'CUYO', 'la cual': 'CUYO' } }],
          ['El escritor ___ ganó el premio es muy simpático.', 'que', 'De schrijver die de prijs won, is erg aardig.', ['que', 'cuyo', 'cuya', 'lo cual'], { c: 'REL', wrong: { cuyo: 'CUYO', cuya: 'CUYO', 'lo cual': 'REL' }, why: 'Er is hier geen bezit, gewoon "die": que.' }]],
      },
      {
        w: [['el cuadro', 'het schilderij', { alt: ['het kader', 'de tabel'] }], ['el pintor', 'de schilder', { alt: ['de kunstschilder'], n: 'Vrouw: la pintora.' }], ['la exposición', 'de tentoonstelling', { alt: ['de expositie', 'de uiteenzetting'] }],
          ['la escultura', 'het beeld', { alt: ['het beeldhouwwerk', 'de sculptuur', 'de beeldhouwkunst'] }], ['el autor', 'de auteur', { alt: ['de schrijver', 'de maker', 'de dader'], n: 'Vrouw: la autora.' }], ['lo cual', 'wat', { alt: ['hetgeen', 'iets wat'], n: 'Slaat op de hele zin ervoor.' }]],
        s: [['Es un pintor cuyos cuadros están en los mejores museos.', 'Het is een schilder wiens schilderijen in de beste musea hangen.', { c: 'CUYO', x: ['museos'] }], ['Vimos una exposición en la cual había esculturas antiguas.', 'Wij zagen een tentoonstelling waarin oude beelden stonden.', { c: 'REL-PREP', x: ['esculturas'] }],
          ['La exposición estaba cerrada, lo cual nos sorprendió mucho.', 'De tentoonstelling was gesloten, wat ons erg verbaasde.', { c: 'REL-PREP', x: ['cerrada'] }], ['El autor, cuya obra conozco bien, vendrá a Madrid.', 'De auteur, wiens werk ik goed ken, komt naar Madrid.', { c: 'CUYO' }],
          ['Es el cuadro por el cual pagaron tanto dinero.', 'Het is het schilderij waarvoor ze zoveel geld betaalden.', { c: 'REL-PREP' }], ['No había cola en el museo, lo cual es muy raro.', 'Er stond geen rij bij het museum, wat heel vreemd is.', { c: 'REL-PREP' }],
          ['La pintora cuya exposición visitamos nació en un pueblo pequeño.', 'De schilderes wier tentoonstelling wij bezochten, is in een klein dorp geboren.', { c: 'CUYO', x: ['pintora'] }]],
        c: [['Llegamos tarde, ___ molestó al pintor.', 'lo cual', 'Wij kwamen te laat, wat de schilder stoorde.', ['lo cual', 'el cual', 'cuyo', 'la cual'], { c: 'REL-PREP', wrong: { 'el cual': 'REL-PREP', cuyo: 'CUYO', 'la cual': 'REL-PREP' }, why: 'Het slaat op de hele zin, niet op één woord: lo cual.' }],
          ['Es el museo en ___ están sus cuadros.', 'el cual', 'Het is het museum waarin zijn schilderijen hangen.', ['el cual', 'lo cual', 'cuyo', 'la cual'], { c: 'REL-PREP', wrong: { 'lo cual': 'REL-PREP', cuyo: 'CUYO', 'la cual': 'AGR-ADJ' }, why: 'El cual richt zich naar el museo.' }],
          ['Es un pintor ___ obra no conozco.', 'cuya', 'Het is een schilder wiens werk ik niet ken.', ['cuya', 'cuyo', 'cuyas', 'quien'], { c: 'CUYO', wrong: { cuyo: 'CUYO', cuyas: 'CUYO', quien: 'CUYO' }, why: 'Obra is vrouwelijk enkelvoud: cuya.' }],
          ['Los autores ___ libros se leen más no siempre son los mejores.', 'cuyos', 'De auteurs wier boeken het meest gelezen worden, zijn niet altijd de beste.', ['cuyos', 'cuyo', 'cuyas', 'los cuales'], { c: 'CUYO', wrong: { cuyo: 'CUYO', cuyas: 'CUYO', 'los cuales': 'CUYO' } }]],
      },
      {
        w: [['el poema', 'het gedicht', { n: 'Mannelijk: el poema.' }], ['el cuento', 'het korte verhaal', { alt: ['het verhaal', 'het sprookje', 'het verhaaltje'] }], ['el capítulo', 'het hoofdstuk', { alt: ['de aflevering'] }],
          ['el escenario', 'het toneel', { alt: ['het podium', 'het decor', 'het scenario'] }], ['el teatro', 'het theater', { alt: ['de schouwburg', 'het toneel'], n: 'Una obra de teatro = een toneelstuk.' }], ['varios', 'verschillende', { alt: ['meerdere', 'een aantal', 'diverse'], n: 'Vrouwelijk: varias.' }]],
        s: [['Leí un cuento cuyo final no entendí.', 'Ik las een verhaal waarvan ik het einde niet begreep.', { c: 'CUYO' }], ['La obra de teatro, cuyos actores son muy jóvenes, ha tenido mucho éxito.', 'Het toneelstuk, waarvan de acteurs erg jong zijn, heeft veel succes gehad.', { c: 'CUYO', x: ['actores'] }],
          ['Escribió varios poemas, lo cual sorprendió a su familia.', 'Hij schreef verschillende gedichten, wat zijn familie verbaasde.', { c: 'REL-PREP', x: ['poemas'] }], ['Es un teatro en cuyo escenario han cantado los mejores.', 'Het is een theater op het podium waarvan de besten gezongen hebben.', { c: 'CUYO' }],
          ['Me quedan varios capítulos por leer.', 'Ik moet nog een aantal hoofdstukken lezen.'], ['El autor cuyos poemas leímos en clase ha muerto.', 'De auteur wiens gedichten wij in de les lazen, is overleden.', { c: 'CUYO', x: ['poemas'] }],
          ['Hay varias escritoras cuyas obras no se han traducido todavía.', 'Er zijn verschillende schrijfsters wier werken nog niet vertaald zijn.', { c: 'CUYO', x: ['varias', 'escritoras', 'obras'] }]],
        c: [['Es un teatro ___ entradas son muy caras.', 'cuyas', 'Het is een theater waarvan de kaartjes erg duur zijn.', ['cuyas', 'cuyos', 'cuya', 'que sus'], { c: 'CUYO', wrong: { cuyos: 'CUYO', cuya: 'CUYO', 'que sus': 'CUYO' } }],
          ['He leído ___ capítulos, pero no todos.', 'varios', 'Ik heb een aantal hoofdstukken gelezen, maar niet alle.', ['varios', 'varias', 'vario'], { c: 'AGR-ADJ', wrong: { varias: 'AGR-ADJ', vario: 'AGR-ADJ' } }],
          ['El poema, ___ autor no se conoce, es del siglo quince.', 'cuyo', 'Het gedicht, waarvan de auteur onbekend is, is uit de vijftiende eeuw.', ['cuyo', 'cuya', 'del cual', 'que su'], { c: 'CUYO', wrong: { cuya: 'CUYO', 'del cual': 'REL-PREP', 'que su': 'CUYO' }, why: 'Na cuyo komt direct het zelfstandig naamwoord: cuyo autor.' }],
          ['Salió al escenario sin miedo, ___ me sorprendió.', 'lo cual', 'Hij kwam zonder angst het toneel op, wat me verbaasde.', ['lo cual', 'la cual', 'cuyo', 'el cual'], { c: 'REL-PREP', wrong: { 'la cual': 'REL-PREP', cuyo: 'CUYO', 'el cual': 'REL-PREP' } }]],
      },
    ],
    dialog: {
      title: 'In de boekhandel',
      lines: [['Ana', 'Busco una novela de un escritor cuyo nombre no recuerdo.', 'Ik zoek een roman van een schrijver wiens naam ik me niet herinner.'], ['Luis', '¿Sabes algo más? ¿De qué trata?', 'Weet je nog iets? Waar gaat het over?'],
        ['Ana', 'La protagonista es una pintora cuyos cuadros desaparecen de un museo.', 'De hoofdpersoon is een schilderes wier schilderijen uit een museum verdwijnen.'], ['Luis', 'Ah, ya sé cuál es. Ganó un premio el año pasado, lo cual no me sorprende.', 'O, ik weet al welke het is. Hij won vorig jaar een prijs, wat me niet verbaast.'],
        ['Ana', '¿La has leído?', 'Heb je hem gelezen?'], ['Luis', 'Sí. La trama es buena, aunque el último capítulo es un poco raro.', 'Ja. De plot is goed, al is het laatste hoofdstuk een beetje vreemd.'],
        ['Ana', 'No me cuentes el final. ¿Tiene más libros el autor?', 'Vertel me het einde niet. Heeft de auteur meer boeken?'], ['Luis', 'Varios. Y hay una obra de teatro cuya entrada cuesta solo diez euros.', 'Verschillende. En er is een toneelstuk waarvan het kaartje maar tien euro kost.']],
      q: [['Wat herinnert Ana zich niet?', ['De naam van de schrijver', 'De titel van het museum', 'Het einde van het boek'], 0], ['Waarom is het "cuyos cuadros" en niet "cuya cuadros"?', ['Cuyo richt zich naar cuadros', 'De schilder is een man', 'Het is meervoud van pintora'], 0]],
    },
  },
  {
    id: 74, title: 'De wet werd aangenomen', goal: 'Vertellen wat er met iemand of iets gedaan is, zoals in het nieuws',
    intro: `<p>De <b>lijdende vorm</b> maak je met <b>ser + deelwoord</b>. Wie het doet, volgt na <b>por</b>:</p>
<table><tr><td>El parlamento aprobó la ley.</td><td>het parlement nam de wet aan</td></tr><tr><td>La ley <b>fue aprobada</b> por el parlamento.</td><td>de wet werd aangenomen door het parlement</td></tr></table>
<ul><li>Het deelwoord richt zich naar het onderwerp: <i>fue aprobad<b>o</b>, fue aprobad<b>a</b>, fueron aprobad<b>os</b>, fueron aprobad<b>as</b></i>.</li>
<li><b>Ser</b> + deelwoord is de handeling (worden): <i>La puerta fue cerrada a las diez</i>. <b>Estar</b> + deelwoord is het resultaat (zijn): <i>La puerta está cerrada</i>.</li>
<li>Het Nederlands gebruikt "worden" overal. Het Spaans bewaart de vorm met ser voor nieuws en formele teksten.</li>
<li>In gewone taal kiest het Spaans <b>se</b>: <i>Se aprobó la ley. Se construyeron muchos pisos.</i> Bij personen: <i>Se detuvo a dos personas.</i></li>
<li>"Mij werd gezegd" kan niet letterlijk: <i>Me dijeron</i>.</li></ul>`,
    lessons: [
      {
        w: [['las elecciones', 'de verkiezingen'], ['el voto', 'de stem (verkiezing)', { alt: ['de stem', 'het stemrecht', 'de gelofte'], n: 'De stem die je uitbrengt. De stem waarmee je praat is la voz.' }], ['votar', 'stemmen', { alt: ['kiezen', 'een stem uitbrengen'] }],
          ['elegir', 'kiezen', { alt: ['verkiezen', 'uitkiezen', 'selecteren'], n: 'Elijo, eliges, elige. Indefinido: eligió.' }], ['el presidente', 'de president', { alt: ['de voorzitter', 'de premier'], n: 'Vrouw: la presidenta.' }], ['el ministro', 'de minister', { n: 'Vrouw: la ministra.' }]],
        s: [['El presidente fue elegido hace dos años.', 'De president werd twee jaar geleden gekozen.', { c: 'PASIVA' }], ['Las elecciones fueron ganadas por un partido nuevo.', 'De verkiezingen werden gewonnen door een nieuwe partij.', { c: 'PASIVA' }],
          ['El ministro fue invitado a la reunión.', 'De minister werd uitgenodigd voor de vergadering.', { c: 'PASIVA' }], ['Los votos ya están contados.', 'De stemmen zijn al geteld.', { c: 'PASIVA' }],
          ['Se eligió al nuevo presidente en mayo.', 'De nieuwe president werd in mei gekozen.', { c: 'SE-IMP' }], ['El nuevo ministro será elegido la semana que viene.', 'De nieuwe minister wordt volgende week gekozen.', { c: 'PASIVA' }],
          ['Voté por primera vez a los dieciocho años.', 'Ik stemde voor het eerst op mijn achttiende.']],
        c: [['El presidente ___ elegido hace un año.', 'fue', 'De president werd een jaar geleden gekozen.', ['fue', 'estuvo', 'era', 'ha'], { c: 'PASIVA', wrong: { estuvo: 'PASIVA', era: 'PASIVA', ha: 'PASIVA' }, why: 'Een handeling op één moment: ser in de indefinido.' }],
          ['Las elecciones fueron ___ por un partido pequeño.', 'ganadas', 'De verkiezingen werden gewonnen door een kleine partij.', ['ganadas', 'ganado', 'ganada', 'ganados'], { c: 'PASIVA', wrong: { ganado: 'PASIVA', ganada: 'PASIVA', ganados: 'PASIVA' }, why: 'Het deelwoord richt zich naar las elecciones: vrouwelijk meervoud.' }],
          ['Los votos ya ___ contados: podemos irnos.', 'están', 'De stemmen zijn al geteld: wij kunnen gaan.', ['están', 'son', 'han', 'hay'], { c: 'PASIVA', wrong: { son: 'PASIVA', han: 'PASIVA', hay: 'PASIVA' }, why: 'Het resultaat, niet de handeling: estar.' }],
          ['La ministra fue ___ por el presidente.', 'elegida', 'De minister werd door de president gekozen.', ['elegida', 'elegido', 'elegir', 'eligida'], { c: 'PASIVA', wrong: { elegido: 'PASIVA', elegir: 'PASIVA', eligida: 'CONJ-STEM' } }]],
      },
      {
        w: [['el parlamento', 'het parlement'], ['la reforma', 'de hervorming', { alt: ['de verbouwing', 'de renovatie'] }], ['el ciudadano', 'de burger', { alt: ['de staatsburger', 'de inwoner'], n: 'Vrouw: la ciudadana.' }],
          ['la manifestación', 'de demonstratie', { alt: ['de betoging', 'de uiting'] }], ['detener', 'arresteren', { alt: ['aanhouden', 'tegenhouden', 'stoppen'], n: 'Gaat als tener: detengo, detuvo.' }], ['la mayoría', 'de meerderheid', { alt: ['de meesten', 'het merendeel'], n: 'La mayoría de la gente = de meeste mensen.' }]],
        s: [['La reforma fue aprobada por el parlamento.', 'De hervorming werd door het parlement aangenomen.', { c: 'PASIVA' }], ['La ley fue rechazada por la mayoría de los ciudadanos.', 'De wet werd door de meerderheid van de burgers verworpen.', { c: 'PASIVA', x: ['ciudadanos'] }],
          ['Varios jóvenes fueron detenidos durante la manifestación.', 'Verschillende jongeren werden tijdens de demonstratie gearresteerd.', { c: 'PASIVA', x: ['detenidos'] }], ['La manifestación estaba prohibida, pero fue mucha gente.', 'De demonstratie was verboden, maar er gingen veel mensen heen.', { c: 'PASIVA', x: ['prohibida'] }],
          ['La reforma ya está aprobada, así que no se puede cambiar.', 'De hervorming is al aangenomen, dus ze kan niet veranderd worden.', { c: 'PASIVA' }], ['Se detuvo a dos personas después de la manifestación.', 'Er werden na de demonstratie twee mensen gearresteerd.', { c: 'SE-IMP' }],
          ['La mayoría de los ciudadanos votó en contra de la reforma.', 'De meerderheid van de burgers stemde tegen de hervorming.', { x: ['ciudadanos'] }]],
        c: [['La reforma fue aprobada ___ el parlamento.', 'por', 'De hervorming werd door het parlement aangenomen.', ['por', 'de', 'para', 'con'], { c: 'PASIVA', wrong: { de: 'PASIVA', para: 'POR-PARA', con: 'PASIVA' }, why: 'Door wie het gedaan wordt, is altijd por.' }],
          ['Dos personas ___ detenidas anoche por la policía.', 'fueron', 'Twee mensen werden gisteravond door de politie gearresteerd.', ['fueron', 'estuvieron', 'eran', 'han'], { c: 'PASIVA', wrong: { estuvieron: 'PASIVA', eran: 'PASIVA', han: 'PASIVA' } }],
          ['La calle ___ cortada desde ayer.', 'está', 'De straat is sinds gisteren afgesloten.', ['está', 'es', 'fue', 'ha'], { c: 'PASIVA', wrong: { es: 'PASIVA', fue: 'PASIVA', ha: 'PASIVA' }, why: 'Een toestand die voortduurt: estar.' }],
          ['La ley fue ___ por la mayoría.', 'rechazada', 'De wet werd door de meerderheid verworpen.', ['rechazada', 'rechazado', 'rechazadas', 'rechazar'], { c: 'PASIVA', wrong: { rechazado: 'PASIVA', rechazadas: 'PASIVA', rechazar: 'PASIVA' } }]],
      },
      {
        w: [['la corrupción', 'de corruptie'], ['el alcalde', 'de burgemeester', { n: 'Vrouw: la alcaldesa.' }], ['construir', 'bouwen', { alt: ['opbouwen', 'construeren'], n: 'Construyo, construyes, construye. Indefinido: construyó.' }],
          ['destruir', 'vernietigen', { alt: ['verwoesten', 'kapotmaken', 'slopen'], n: 'Gaat als construir: destruyo, destruyó.' }], ['fundar', 'stichten', { alt: ['oprichten', 'grondvesten'] }], ['la sociedad', 'de samenleving', { alt: ['de maatschappij', 'de vennootschap'] }]],
        s: [['El puente fue construido hace dos siglos.', 'De brug werd twee eeuwen geleden gebouwd.', { c: 'PASIVA', x: ['siglos'] }], ['La ciudad fue fundada en el siglo quince.', 'De stad werd in de vijftiende eeuw gesticht.', { c: 'PASIVA' }],
          ['El alcalde fue condenado por corrupción.', 'De burgemeester werd veroordeeld wegens corruptie.', { c: 'PASIVA' }], ['El edificio fue destruido por un incendio.', 'Het gebouw werd door een brand verwoest.', { c: 'PASIVA' }],
          ['El nuevo hospital ya está construido, pero todavía no funciona.', 'Het nieuwe ziekenhuis is al gebouwd, maar het werkt nog niet.', { c: 'PASIVA' }], ['Se construyeron muchos pisos en las afueras.', 'Er werden veel appartementen gebouwd in de buitenwijken.', { c: 'SE-IMP' }],
          ['La corrupción es uno de los grandes problemas de nuestra sociedad.', 'Corruptie is een van de grote problemen van onze samenleving.']],
        c: [['El museo ___ construido en el siglo pasado.', 'fue', 'Het museum werd in de vorige eeuw gebouwd.', ['fue', 'estuvo', 'era', 'ha'], { c: 'PASIVA', wrong: { estuvo: 'PASIVA', era: 'PASIVA', ha: 'PASIVA' } }],
          ['La iglesia fue ___ por el fuego.', 'destruida', 'De kerk werd door het vuur verwoest.', ['destruida', 'destruido', 'destruyida', 'destruir'], { c: 'PASIVA', wrong: { destruido: 'PASIVA', destruyida: 'CONJ-STEM', destruir: 'PASIVA' } }],
          ['En esta ciudad ___ muchos edificios nuevos.', 'se construyen', 'In deze stad worden veel nieuwe gebouwen gebouwd.', ['se construyen', 'se construye', 'son construyen', 'construye'], { c: 'SE-IMP', wrong: { 'se construye': 'SE-IMP', 'son construyen': 'PASIVA', construye: 'SE-IMP' }, why: 'Bij een meervoud staat het werkwoord na se in het meervoud.' }],
          ['La empresa fue fundada ___ dos hermanos.', 'por', 'Het bedrijf werd door twee broers opgericht.', ['por', 'de', 'para', 'a'], { c: 'PASIVA', wrong: { de: 'PASIVA', para: 'POR-PARA', a: 'PASIVA' } }]],
      },
    ],
    dialog: {
      title: 'Het nieuws van vandaag',
      lines: [['Carlos', '¿Has visto las noticias? El alcalde ha sido detenido esta mañana.', 'Heb je het nieuws gezien? De burgemeester is vanochtend gearresteerd.'], ['María', '¿En serio? ¿Por qué?', 'Echt waar? Waarom?'],
        ['Carlos', 'Por corrupción. Parece que el nuevo hospital fue construido por la empresa de su hermano.', 'Wegens corruptie. Het schijnt dat het nieuwe ziekenhuis gebouwd is door het bedrijf van zijn broer.'], ['María', 'Pero si fue elegido por la mayoría hace solo un año.', 'Maar hij is pas een jaar geleden door de meerderheid gekozen.'],
        ['Carlos', 'Ya. Y la reforma del centro fue aprobada sin preguntar a los ciudadanos.', 'Ja. En de verbouwing van het centrum werd goedgekeurd zonder de burgers iets te vragen.'], ['María', '¿Y ahora qué? ¿Habrá elecciones?', 'En nu? Komen er verkiezingen?'],
        ['Carlos', 'Todavía no se sabe. Esta tarde hay una manifestación delante del ayuntamiento.', 'Dat is nog niet bekend. Vanmiddag is er een demonstratie voor het gemeentehuis.'], ['María', 'Pues yo voy. Esto no se puede aceptar.', 'Nou, ik ga. Dit is niet te accepteren.']],
      q: [['Waarom is de burgemeester gearresteerd?', ['Wegens corruptie', 'Vanwege een demonstratie', 'Omdat hij de verkiezingen verloor'], 0], ['Waarom is het "fue construido" en niet "estuvo construido"?', ['Het gaat om de handeling, dus ser', 'Hospital is mannelijk', 'Het is toekomst'], 0]],
    },
  },
  {
    id: 75, title: 'Wat er van je wordt', goal: 'Vertellen hoe iemand of iets veranderd is, met het juiste werkwoord voor "worden"',
    intro: `<p>Je kent de werkwoorden voor <b>worden</b>. Hier zet je ze naast elkaar en kies je op gevoel:</p>
<table><tr><td><b>ponerse</b></td><td>even, vanzelf</td><td>Se puso triste.</td></tr><tr><td><b>quedarse</b></td><td>zo achterblijven, vaak een verlies</td><td>Se quedó sin trabajo.</td></tr><tr><td><b>volverse</b></td><td>karakter, blijvend</td><td>Se volvió muy serio.</td></tr><tr><td><b>hacerse</b></td><td>eigen keuze of inspanning</td><td>Se hizo abogado.</td></tr><tr><td><b>llegar a ser</b></td><td>na een lange weg</td><td>Llegó a ser alcalde.</td></tr><tr><td><b>convertirse en</b></td><td>iets heel anders worden</td><td>Se convirtió en un problema.</td></tr></table>
<ul><li>Na <i>convertirse en</i> komt een <b>zelfstandig naamwoord</b>, na <i>ponerse</i> en <i>volverse</i> een bijvoeglijk naamwoord.</li>
<li><i>Quedarse sin</i> = iets kwijtraken: <i>me quedé sin dinero</i>.</li>
<li>Vaak is er een eigen werkwoord: <i>acostumbrarse a</i> (gewend raken aan), <i>adaptarse, integrarse</i>.</li>
<li>"Worden" in de lijdende vorm is iets anders: dat is <i>ser</i>.</li></ul>`,
    lessons: [
      {
        w: [['emigrar', 'emigreren', { alt: ['wegtrekken', 'verhuizen naar het buitenland'] }], ['el inmigrante', 'de immigrant', { alt: ['de migrant'], n: 'Vrouw: la inmigrante.' }], ['el origen', 'de herkomst', { alt: ['de oorsprong', 'de afkomst'], n: 'El país de origen = het land van herkomst.' }],
          ['la nostalgia', 'de heimwee', { alt: ['de nostalgie', 'het verlangen'] }], ['adaptarse', 'zich aanpassen', { alt: ['aanpassen', 'wennen'], n: 'Adaptarse a algo.' }], ['integrarse', 'integreren', { alt: ['zich integreren', 'opgaan in', 'erbij gaan horen'] }]],
        s: [['Mis abuelos emigraron y con los años se hicieron ricos.', 'Mijn grootouders emigreerden en werden met de jaren rijk.', { c: 'CAMBIO' }], ['Vino como inmigrante y llegó a ser alcalde de su ciudad.', 'Hij kwam als immigrant en werd uiteindelijk burgemeester van zijn stad.', { c: 'CAMBIO' }],
          ['Al principio se ponía triste cuando pensaba en su país de origen.', 'In het begin werd hij verdrietig als hij aan zijn land van herkomst dacht.', { c: 'CAMBIO' }], ['La nostalgia se convirtió en un problema para ella.', 'De heimwee werd een probleem voor haar.', { c: 'CAMBIO' }],
          ['Se adaptó tan bien que se ha vuelto más español que yo.', 'Hij paste zich zo goed aan dat hij Spaanser is geworden dan ik.', { c: 'CAMBIO' }], ['Cuando emigró, se quedó sin amigos.', 'Toen hij emigreerde, raakte hij zijn vrienden kwijt.', { c: 'CAMBIO' }],
          ['No es fácil integrarse cuando no hablas el idioma.', 'Het is niet makkelijk te integreren als je de taal niet spreekt.']],
        c: [['Empezó limpiando oficinas y ___ jefa de la empresa.', 'llegó a ser', 'Ze begon met kantoren schoonmaken en werd uiteindelijk baas van het bedrijf.', ['llegó a ser', 'se puso', 'se quedó', 'se volvió'], { c: 'CAMBIO', wrong: { 'se puso': 'CAMBIO', 'se quedó': 'CAMBIO', 'se volvió': 'CAMBIO' }, why: 'Na een lange weg iets bereiken: llegar a ser.' }],
          ['Cuando escucha música de su país, ___ triste.', 'se pone', 'Als hij muziek uit zijn land hoort, wordt hij verdrietig.', ['se pone', 'se hace', 'se convierte', 'llega a ser'], { c: 'CAMBIO', wrong: { 'se hace': 'CAMBIO', 'se convierte': 'CAMBIO', 'llega a ser': 'CAMBIO' }, why: 'Een stemming van het moment: ponerse.' }],
          ['El pequeño bar ___ en el restaurante más famoso de la ciudad.', 'se convirtió', 'De kleine bar werd het beroemdste restaurant van de stad.', ['se convirtió', 'se puso', 'se volvió', 'se quedó'], { c: 'CAMBIO', wrong: { 'se puso': 'CAMBIO', 'se volvió': 'CAMBIO', 'se quedó': 'CAMBIO' }, why: 'Iets anders worden, met en en een zelfstandig naamwoord: convertirse en.' }],
          ['Con los años, mi padre ___ más abierto.', 'se ha vuelto', 'Met de jaren is mijn vader opener geworden.', ['se ha vuelto', 'se ha puesto', 'se ha quedado', 'ha llegado a ser'], { c: 'CAMBIO', wrong: { 'se ha puesto': 'CAMBIO', 'se ha quedado': 'CAMBIO', 'ha llegado a ser': 'CAMBIO' }, why: 'Een blijvende verandering van karakter: volverse.' }]],
      },
      {
        w: [['el refugiado', 'de vluchteling', { n: 'Vrouw: la refugiada.' }], ['escapar', 'ontsnappen', { alt: ['vluchten', 'ontkomen', 'wegvluchten'], n: 'Escapar de un sitio.' }], ['la guerra', 'de oorlog'],
          ['la paz', 'de vrede', { alt: ['de rust'] }], ['el permiso', 'de vergunning', { alt: ['de toestemming', 'het verlof'], n: 'El permiso de trabajo = de werkvergunning.' }], ['acoger', 'opvangen', { alt: ['onthalen', 'opnemen', 'verwelkomen'], n: 'Acojo, acoges, acoge.' }]],
        s: [['Escapó de la guerra y se convirtió en refugiado.', 'Hij vluchtte voor de oorlog en werd vluchteling.', { c: 'CAMBIO' }], ['Después de la guerra, muchos se quedaron sin casa.', 'Na de oorlog raakten velen hun huis kwijt.', { c: 'CAMBIO' }],
          ['El pueblo que los acogió se convirtió en su nueva casa.', 'Het dorp dat hen opving, werd hun nieuwe thuis.', { c: 'CAMBIO' }], ['Cuando por fin le dieron el permiso, se puso muy contento.', 'Toen ze hem eindelijk de vergunning gaven, werd hij heel blij.', { c: 'CAMBIO' }],
          ['Con la paz, el país se convirtió en un destino para turistas.', 'Met de vrede werd het land een bestemming voor toeristen.', { c: 'CAMBIO' }], ['Era refugiada y llegó a ser profesora de universidad.', 'Ze was vluchteling en werd uiteindelijk docent aan de universiteit.', { c: 'CAMBIO', x: ['refugiada'] }],
          ['Se hizo abogado para ayudar a otros refugiados.', 'Hij werd advocaat om andere vluchtelingen te helpen.', { c: 'CAMBIO', x: ['refugiados'] }]],
        c: [['Sin permiso de trabajo, ___ sin empleo.', 'se quedó', 'Zonder werkvergunning raakte hij zijn baan kwijt.', ['se quedó', 'se hizo', 'se volvió', 'llegó a ser'], { c: 'CAMBIO', wrong: { 'se hizo': 'CAMBIO', 'se volvió': 'CAMBIO', 'llegó a ser': 'CAMBIO' }, why: 'Iets kwijtraken is quedarse sin.' }],
          ['Después de la guerra, la ciudad ___ en un lugar de paz.', 'se convirtió', 'Na de oorlog werd de stad een plek van vrede.', ['se convirtió', 'se hizo', 'se puso', 'se quedó'], { c: 'CAMBIO', wrong: { 'se hizo': 'CAMBIO', 'se puso': 'CAMBIO', 'se quedó': 'CAMBIO' } }],
          ['Escapó ___ su país por la guerra.', 'de', 'Hij vluchtte uit zijn land vanwege de oorlog.', ['de', 'a', 'en', 'con'], { c: 'PREP', wrong: { a: 'PREP', en: 'PREP', con: 'PREP' }, why: 'Ergens uit ontsnappen is escapar de.' }],
          ['Estudió mucho y ___ enfermera.', 'se hizo', 'Ze studeerde hard en werd verpleegkundige.', ['se hizo', 'se puso', 'se quedó', 'se volvió'], { c: 'CAMBIO', wrong: { 'se puso': 'CAMBIO', 'se quedó': 'CAMBIO', 'se volvió': 'CAMBIO' }, why: 'Een beroep waar je zelf voor kiest: hacerse.' }]],
      },
      {
        w: [['la raíz', 'de wortel', { alt: ['de oorsprong'], n: 'Meervoud: las raíces. Mis raíces = waar ik vandaan kom.' }], ['acostumbrarse', 'wennen', { alt: ['gewend raken', 'zich aanwennen'], n: 'Acostumbrarse a algo.' }], ['la cultura', 'de cultuur', { alt: ['de beschaving'] }],
          ['la lengua', 'de taal (ook tong)', { alt: ['de taal', 'de tong'], n: 'La lengua materna = de moedertaal.' }], ['bilingüe', 'tweetalig', { alt: ['tweetalige'], n: 'Met trema: de u hoor je.' }], ['mantener', 'behouden', { alt: ['onderhouden', 'in stand houden', 'handhaven', 'volhouden'], n: 'Gaat als tener: mantengo, mantuve.' }]],
        s: [['Me costó acostumbrarme a la cultura, pero ya no me pongo nervioso.', 'Het kostte me moeite om aan de cultuur te wennen, maar ik word niet meer zenuwachtig.', { c: 'CAMBIO' }], ['Se ha vuelto muy abierto desde que conoce otras culturas.', 'Hij is heel open geworden sinds hij andere culturen kent.', { c: 'CAMBIO', x: ['otras', 'culturas'] }],
          ['Quiero mantener mi lengua y no olvidar mis raíces.', 'Ik wil mijn taal behouden en mijn wortels niet vergeten.', { x: ['raíces'] }], ['Con el tiempo, el español se convirtió en mi lengua de cada día.', 'Na verloop van tijd werd het Spaans mijn dagelijkse taal.', { c: 'CAMBIO' }],
          ['Se acostumbró pronto a la comida, pero no al horario.', 'Hij wende snel aan het eten, maar niet aan de tijden.'], ['Mis hijos son bilingües y mantienen las dos culturas.', 'Mijn kinderen zijn tweetalig en houden beide culturen in ere.', { x: ['culturas'] }],
          ['Mi abuelo se hizo español, pero nunca olvidó sus raíces.', 'Mijn opa werd Spanjaard, maar hij vergat nooit zijn wortels.', { c: 'CAMBIO', x: ['raíces'] }]],
        c: [['Todavía no me he acostumbrado ___ cenar tan tarde.', 'a', 'Ik ben er nog niet aan gewend zo laat te eten.', ['a', 'de', 'con', 'en'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', con: 'PREP-VERB', en: 'PREP-VERB' }, why: 'Wennen aan is acostumbrarse a.' }],
          ['Después de veinte años aquí, mi madre ___ española.', 'se hizo', 'Na twintig jaar hier werd mijn moeder Spaanse.', ['se hizo', 'se puso', 'se quedó', 'se convirtió'], { c: 'CAMBIO', wrong: { 'se puso': 'CAMBIO', 'se quedó': 'CAMBIO', 'se convirtió': 'CAMBIO' }, why: 'Een nationaliteit die je zelf aanneemt: hacerse. Convertirse heeft en nodig.' }],
          ['Si ___ tu lengua en casa, tus hijos serán bilingües.', 'mantienes', 'Als je thuis je taal aanhoudt, worden je kinderen tweetalig.', ['mantienes', 'mantengas', 'mantendrás', 'mantenes'], { c: 'SI', wrong: { mantengas: 'SI', 'mantendrás': 'SI', mantenes: 'CONJ-STEM' }, why: 'Na si het presens, en mantener gaat als tener.' }],
          ['Su lengua ___ en un problema en el colegio.', 'se convirtió', 'Zijn taal werd een probleem op school.', ['se convirtió', 'se hizo', 'se volvió', 'se puso'], { c: 'CAMBIO', wrong: { 'se hizo': 'CAMBIO', 'se volvió': 'CAMBIO', 'se puso': 'CAMBIO' } }]],
      },
    ],
    dialog: {
      title: 'Twintig jaar later',
      lines: [['Tom', 'Luis, tus padres emigraron a Madrid hace muchos años, ¿no?', 'Luis, jouw ouders zijn lang geleden naar Madrid geëmigreerd, toch?'], ['Luis', 'Sí, hace treinta. Mi padre vino sin nada y llegó a ser dueño de un restaurante.', 'Ja, dertig jaar geleden. Mijn vader kwam met niets en werd uiteindelijk eigenaar van een restaurant.'],
        ['Tom', '¿Y les costó adaptarse?', 'En kostte het hun moeite zich aan te passen?'], ['Luis', 'A mi madre, mucho. Al principio se ponía triste cada vez que llamaba a casa.', 'Mijn moeder wel, erg. In het begin werd ze verdrietig telkens als ze naar huis belde.'],
        ['Tom', 'Te entiendo. Yo todavía no me he acostumbrado a los horarios de aquí.', 'Ik begrijp je. Ik ben nog niet gewend aan de tijden hier.'], ['Luis', 'Ya te acostumbrarás. Mi madre se ha vuelto más madrileña que nadie.', 'Je went er wel aan. Mijn moeder is Madrileenser geworden dan wie ook.'],
        ['Tom', '¿Y tú? ¿Te sientes de aquí o de allí?', 'En jij? Voel je je van hier of van daar?'], ['Luis', 'De los dos sitios. Soy bilingüe y no quiero perder mis raíces.', 'Van allebei. Ik ben tweetalig en ik wil mijn wortels niet kwijtraken.']],
      q: [['Wat is er van de vader van Luis geworden?', ['Eigenaar van een restaurant', 'Burgemeester', 'Leraar'], 0], ['Waarom zegt Luis "se ha vuelto más madrileña"?', ['Het is een blijvende verandering', 'Het is een beroep', 'Het duurde maar even'], 0]],
    },
  },
  {
    id: 76, title: 'Bijna, uiteindelijk, steeds meer', goal: 'Zeggen dat iets bijna gebeurt, geleidelijk gaat of ergens op uitloopt',
    intro: `<p>Met een hulpwerkwoord plus infinitief of gerundio zegt het Spaans in welke fase iets zit. Het Nederlands gebruikt daar meestal een bijwoord voor.</p>
<table><tr><td><b>estar a punto de</b> + inf.</td><td>op het punt staan, bijna</td><td>Estoy a punto de salir.</td></tr><tr><td><b>ir</b> + gerundio</td><td>geleidelijk, steeds meer</td><td>Va mejorando.</td></tr><tr><td><b>acabar</b> + gerundio, <b>acabar por</b> + inf.</td><td>uiteindelijk</td><td>Acabó aceptando.</td></tr><tr><td><b>llegar a</b> + inf.</td><td>zelfs, zover komen dat</td><td>Llegué a pensar que...</td></tr><tr><td><b>soler</b> + inf.</td><td>gewoonlijk, meestal</td><td>Suelo cenar tarde.</td></tr><tr><td><b>echarse a</b> + inf.</td><td>plotseling beginnen</td><td>Se echó a llorar.</td></tr></table>
<ul><li><i>Soler</i> bestaat alleen in het presens en de imperfecto: <i>suelo, solía</i>.</li>
<li>Let op: <i>acabar de</i> + infinitief betekent "net gedaan hebben".</li>
<li><i>Estuve a punto de</i> = het scheelde weinig of ik had...</li></ul>`,
    lessons: [
      {
        w: [['estar a punto de', 'op het punt staan', { alt: ['bijna', 'op het punt staan om'], n: 'Estuve a punto de llamarte = ik had je bijna gebeld.' }], ['el negocio', 'de zaak', { alt: ['het bedrijf', 'de handel', 'de business'] }], ['la quiebra', 'het faillissement', { alt: ['het bankroet'], n: 'Ir a la quiebra = failliet gaan.' }],
          ['montar', 'opzetten', { alt: ['beginnen', 'monteren', 'in elkaar zetten', 'rijden'], n: 'Montar un negocio = een zaak beginnen.' }], ['fracasar', 'mislukken', { alt: ['falen', 'stranden'], n: 'De mislukking: el fracaso.' }], ['la situación', 'de situatie', { alt: ['de toestand', 'de ligging'] }]],
        s: [['Estuve a punto de montar un negocio con mi hermano.', 'Ik had bijna een zaak opgezet met mijn broer.', { c: 'PERIF' }], ['La empresa estuvo a punto de ir a la quiebra.', 'Het bedrijf ging bijna failliet.', { c: 'PERIF' }],
          ['El negocio acabó fracasando por la crisis.', 'De zaak is uiteindelijk mislukt door de crisis.', { c: 'PERIF' }], ['Al final acabaron por cerrar la tienda.', 'Uiteindelijk sloten ze de winkel.', { c: 'PERIF' }],
          ['La situación va mejorando poco a poco.', 'De situatie wordt beetje bij beetje beter.', { c: 'PERIF' }], ['Llegué a pensar que todo estaba perdido.', 'Ik dacht op een gegeven moment zelfs dat alles verloren was.', { c: 'PERIF' }],
          ['Estábamos a punto de firmar cuando cambió la situación.', 'Wij stonden op het punt te tekenen toen de situatie veranderde.', { c: 'PERIF' }]],
        c: [['Estaba a punto ___ salir cuando sonó el teléfono.', 'de', 'Ik stond op het punt weg te gaan toen de telefoon ging.', ['de', 'a', 'por', 'para'], { c: 'PERIF', wrong: { a: 'PERIF', por: 'PERIF', para: 'PERIF' }, why: 'Het is estar a punto de + infinitief.' }],
          ['La situación va ___ poco a poco.', 'mejorando', 'De situatie wordt beetje bij beetje beter.', ['mejorando', 'mejorar', 'mejorado', 'mejora'], { c: 'PERIF', wrong: { mejorar: 'PERIF', mejorado: 'PERIF', mejora: 'PERIF' }, why: 'Ir + gerundio: iets gaat geleidelijk.' }],
          ['Después de muchos problemas, acabó ___ el negocio.', 'cerrando', 'Na veel problemen sloot hij uiteindelijk de zaak.', ['cerrando', 'cerrar', 'cerrado', 'cierra'], { c: 'PERIF', wrong: { cerrar: 'PERIF', cerrado: 'PERIF', cierra: 'PERIF' }, why: 'Uiteindelijk doen: acabar + gerundio, of acabar por + infinitief.' }],
          ['Tenía tantas deudas que ___ a pensar en cerrar.', 'llegó', 'Hij had zoveel schulden dat hij er zelfs aan dacht te sluiten.', ['llegó', 'estuvo', 'acabó', 'fue'], { c: 'PERIF', wrong: { estuvo: 'PERIF', 'acabó': 'PERIF', fue: 'PERIF' }, why: 'Zover komen dat: llegar a + infinitief.' }]],
      },
      {
        w: [['soler', 'gewoon zijn', { alt: ['plegen', 'gewoonlijk doen', 'meestal doen'], n: 'Suelo, sueles, suele. Suelo cenar tarde = ik eet meestal laat.' }], ['llorar', 'huilen', { alt: ['wenen', 'janken'] }], ['el crecimiento', 'de groei', { alt: ['de toename'] }],
          ['la inversión', 'de investering', { alt: ['de belegging'] }], ['rentable', 'winstgevend', { alt: ['rendabel', 'lonend'] }], ['rendirse', 'opgeven', { alt: ['zich overgeven', 'capituleren'], n: 'Me rindo, te rindes, se rinde. Indefinido: se rindió.' }]],
        s: [['Suelo levantarme a las seis para abrir la tienda.', 'Ik sta meestal om zes uur op om de winkel te openen.', { c: 'PERIF' }], ['Los primeros años no suelen ser rentables.', 'De eerste jaren zijn meestal niet winstgevend.', { c: 'PERIF', x: ['primeros', 'rentables'] }],
          ['Cuando vio las cuentas, se echó a llorar.', 'Toen hij de cijfers zag, barstte hij in huilen uit.', { c: 'PERIF' }], ['Estuvo a punto de rendirse, pero siguió trabajando.', 'Hij had het bijna opgegeven, maar hij bleef doorwerken.', { c: 'PERIF' }],
          ['Las inversiones van llegando poco a poco.', 'De investeringen komen beetje bij beetje binnen.', { c: 'PERIF', x: ['inversiones'] }], ['Solíamos cerrar en agosto, pero ya no podemos permitírnoslo.', 'Wij sloten gewoonlijk in augustus, maar dat kunnen wij ons niet meer veroorloven.', { c: 'PERIF' }],
          ['Con esa inversión, el negocio llegó a ser muy rentable.', 'Met die investering werd de zaak uiteindelijk heel winstgevend.', { c: 'PERIF' }]],
        c: [['Los domingos ___ comer con mis padres.', 'suelo', 'Op zondag eet ik meestal bij mijn ouders.', ['suelo', 'uso', 'solo', 'soler'], { c: 'PERIF', wrong: { uso: 'PERIF', solo: 'CONJ-STEM', soler: 'AGR-VERB' }, why: 'Meestal iets doen is soler + infinitief. Solo betekent alleen.' }],
          ['Cuando le dieron la noticia, se echó ___ llorar.', 'a', 'Toen ze hem het nieuws vertelden, barstte hij in huilen uit.', ['a', 'de', 'en', 'por'], { c: 'PERIF', wrong: { de: 'PERIF', en: 'PERIF', por: 'PERIF' } }],
          ['No te ___: el negocio va mejorando.', 'rindas', 'Geef niet op: de zaak gaat steeds beter.', ['rindas', 'rindes', 'rendas', 'rendir'], { c: 'IMPER-NEG', wrong: { rindes: 'IMPER-NEG', rendas: 'CONJ-STEM', rendir: 'IMPER-NEG' }, why: 'Een verbod krijgt de subjuntivo, met de stam van rindo.' }],
          ['Antes ___ invertir más, pero ahora tenemos miedo.', 'solíamos', 'Vroeger investeerden wij meestal meer, maar nu zijn wij bang.', ['solíamos', 'solemos', 'solimos', 'solamos'], { c: 'PERIF', wrong: { solemos: 'PERIF', solimos: 'CONJ-STEM', solamos: 'CONJ-STEM' }, why: 'Een gewoonte van vroeger: de imperfecto van soler.' }]],
      },
      {
        w: [['lograr', 'erin slagen', { alt: ['bereiken', 'voor elkaar krijgen', 'behalen'], n: 'Lograr + infinitief = erin slagen om.' }], ['el emprendedor', 'de ondernemer (starter)', { alt: ['de ondernemer', 'de starter', 'ondernemend'], n: 'Vrouw: la emprendedora. Iemand die iets nieuws begint.' }], ['la marca', 'het merk', { alt: ['het teken', 'het record'] }],
          ['el producto', 'het product'], ['ampliar', 'uitbreiden', { alt: ['vergroten', 'verruimen'], n: 'Amplío, amplías, amplía.' }], ['propio', 'eigen', { alt: ['zelf', 'typisch'], n: 'Mi propia empresa = mijn eigen bedrijf.' }]],
        s: [['Después de años de esfuerzo, logró montar su propio negocio.', 'Na jaren van inspanning slaagde hij erin zijn eigen zaak op te zetten.', { c: 'PERIF' }], ['Los jóvenes emprendedores suelen empezar con poco dinero.', 'Jonge ondernemers beginnen meestal met weinig geld.', { c: 'PERIF', x: ['emprendedores'] }],
          ['La marca fue creciendo hasta llegar a todo el país.', 'Het merk groeide gestaag tot het het hele land bereikte.', { c: 'PERIF' }], ['Estamos a punto de ampliar la tienda.', 'Wij staan op het punt de winkel uit te breiden.', { c: 'PERIF' }],
          ['Acabó creando su propia marca de ropa.', 'Ze begon uiteindelijk haar eigen kledingmerk.', { c: 'PERIF' }], ['Llegó a tener veinte tiendas en toda España.', 'Hij had op een gegeven moment zelfs twintig winkels in heel Spanje.', { c: 'PERIF' }],
          ['El producto se fue haciendo famoso gracias a las redes sociales.', 'Het product werd gaandeweg beroemd dankzij sociale media.', { c: 'PERIF' }]],
        c: [['La emprendedora logró ___ su negocio en dos años.', 'ampliar', 'De onderneemster slaagde erin haar zaak in twee jaar uit te breiden.', ['ampliar', 'ampliando', 'ampliado', 'que ampliar'], { c: 'PERIF', wrong: { ampliando: 'PERIF', ampliado: 'PERIF', 'que ampliar': 'PERIF' }, why: 'Lograr krijgt direct de infinitief.' }],
          ['La marca ha ido ___ cada año.', 'creciendo', 'Het merk is elk jaar verder gegroeid.', ['creciendo', 'crecer', 'crecido', 'crece'], { c: 'PERIF', wrong: { crecer: 'PERIF', crecido: 'PERIF', crece: 'PERIF' } }],
          ['Quiere tener su ___ empresa.', 'propia', 'Ze wil haar eigen bedrijf hebben.', ['propia', 'propio', 'propias'], { c: 'AGR-ADJ', wrong: { propio: 'AGR-ADJ', propias: 'AGR-ADJ' } }],
          ['Empezó con un producto y ___ a tener diez tiendas.', 'llegó', 'Hij begon met één product en had uiteindelijk wel tien winkels.', ['llegó', 'acabó', 'estuvo', 'fue'], { c: 'PERIF', wrong: { 'acabó': 'PERIF', estuvo: 'PERIF', fue: 'PERIF' }, why: 'Zover komen: llegar a + infinitief. Acabar krijgt por of het gerundio.' }]],
      },
    ],
    dialog: {
      title: 'Een eigen zaak',
      lines: [['Ana', 'María, ¿cómo va la tienda? Me dijeron que estuviste a punto de cerrar.', 'María, hoe gaat het met de winkel? Ik hoorde dat je bijna dichtging.'], ['María', 'Sí, el primer año fue muy difícil. Llegué a pensar que había fracasado.', 'Ja, het eerste jaar was erg moeilijk. Ik dacht zelfs dat ik gefaald had.'],
        ['Ana', '¿Y qué pasó?', 'En wat gebeurde er?'], ['María', 'Un día me eché a llorar delante de un cliente. Pero no me rendí.', 'Op een dag barstte ik in huilen uit waar een klant bij was. Maar ik gaf niet op.'],
        ['Ana', '¿Y ahora?', 'En nu?'], ['María', 'Va mejorando. Los clientes van volviendo y la marca se va conociendo.', 'Het gaat steeds beter. De klanten komen langzaam terug en het merk wordt steeds bekender.'],
        ['Ana', 'Me alegro. Los negocios suelen necesitar unos años para ser rentables.', 'Daar ben ik blij om. Zaken hebben meestal een paar jaar nodig om winstgevend te worden.'], ['María', 'Eso dicen. Y si todo va bien, estoy a punto de ampliar la tienda.', 'Dat zeggen ze. En als alles goed gaat, sta ik op het punt de winkel uit te breiden.']],
      q: [['Hoe gaat het nu met de winkel van María?', ['Ze heeft hem gesloten', 'Het gaat steeds beter', 'Ze heeft hem verkocht'], 1], ['Wat betekent "llegué a pensar que había fracasado"?', ['Ik dacht zelfs dat ik gefaald had', 'Ik kwam te laat', 'Ik stopte met denken'], 0]],
    },
  },
  {
    id: 77, title: 'Dromen van, rekenen op', goal: 'Werkwoorden gebruiken met het voorzetsel dat erbij hoort',
    intro: `<p>Veel werkwoorden hebben een <b>vast voorzetsel</b>, en dat is vaak een ander dan in het Nederlands. Leer ze als één geheel:</p>
<table><tr><td>soñar <b>con</b></td><td>dromen van</td><td>insistir <b>en</b></td><td>aandringen op</td></tr><tr><td>contar <b>con</b></td><td>rekenen op</td><td>fijarse <b>en</b></td><td>letten op</td></tr><tr><td>casarse <b>con</b></td><td>trouwen met</td><td>tardar <b>en</b></td><td>doen over</td></tr><tr><td>depender <b>de</b></td><td>afhangen van</td><td>negarse <b>a</b></td><td>weigeren te</td></tr><tr><td>enamorarse <b>de</b></td><td>verliefd worden op</td><td>oponerse <b>a</b></td><td>zich verzetten tegen</td></tr><tr><td>darse cuenta <b>de</b></td><td>merken</td><td>dedicarse <b>a</b></td><td>doen als werk</td></tr></table>
<ul><li>Na het voorzetsel staat een <b>infinitief</b>: <i>Sueño con viajar</i>.</li>
<li>Voor een zin blijft het voorzetsel staan: <i>Me di cuenta <b>de que</b> era tarde. Insiste <b>en que</b> vaya.</i> Het Nederlands laat het weg.</li>
<li><i>Confiar en</i> maar <i>fiarse de</i>: allebei vertrouwen.</li></ul>`,
    lessons: [
      {
        w: [['soñar', 'dromen', { alt: ['droom'], n: 'Sueño, sueñas, sueña. Soñar con = dromen van.' }], ['contar con', 'rekenen op', { alt: ['beschikken over', 'kunnen rekenen op'], n: 'Cuento contigo = ik reken op je.' }], ['insistir', 'aandringen', { alt: ['volhouden', 'blijven hameren', 'erop staan'], n: 'Insistir en algo, insistir en que + subjuntivo.' }],
          ['fijarse', 'letten op', { alt: ['opmerken', 'zien', 'opletten'], n: 'Fijarse en algo. ¡Fíjate! = moet je zien!' }], ['tardar', 'erover doen', { alt: ['lang duren', 'op zich laten wachten', 'lang wegblijven'], n: 'Tardo una hora en llegar = ik doe er een uur over.' }], ['consistir', 'bestaan uit', { alt: ['inhouden', 'neerkomen op'], n: 'Consistir en.' }]],
        s: [['Sueño con vivir cerca del mar.', 'Ik droom ervan dicht bij de zee te wonen.', { c: 'PREP-VERB' }], ['Puedes contar conmigo para lo que necesites.', 'Je kunt op me rekenen voor wat je ook nodig hebt.', { c: 'PREP-VERB' }],
          ['Mi madre insiste en que la llame cada día.', 'Mijn moeder staat erop dat ik haar elke dag bel.', { c: 'PREP-VERB' }], ['No me fijé en la hora y llegué tarde.', 'Ik lette niet op de tijd en kwam te laat.', { c: 'PREP-VERB' }],
          ['Tardé dos años en darme cuenta de que lo quería.', 'Ik deed er twee jaar over om te beseffen dat ik van hem hield.', { c: 'PREP-VERB' }], ['La amistad consiste en estar cuando te necesitan.', 'Vriendschap bestaat eruit dat je er bent als ze je nodig hebben.', { c: 'PREP-VERB' }],
          ['Anoche soñé contigo.', 'Vannacht heb ik van je gedroomd.', { c: 'PREP-VERB' }]],
        c: [['Sueño ___ ti todas las noches.', 'con', 'Ik droom elke nacht van je.', ['con', 'de', 'en', 'a'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', en: 'PREP-VERB', a: 'PREP-VERB' }, why: 'Dromen van is soñar con.' }],
          ['Me di cuenta ___ que estaba enamorado.', 'de', 'Ik merkte dat ik verliefd was.', ['de', 'en', 'a', 'por'], { c: 'PREP-VERB', wrong: { en: 'PREP-VERB', a: 'PREP-VERB', por: 'PREP-VERB' }, why: 'Darse cuenta de, ook voor que.' }],
          ['Insistió ___ pagar la cena.', 'en', 'Hij stond erop het eten te betalen.', ['en', 'a', 'de', 'por'], { c: 'PREP-VERB', wrong: { a: 'PREP-VERB', de: 'PREP-VERB', por: 'PREP-VERB' }, why: 'Aandringen op is insistir en.' }],
          ['¿Cuánto tardas ___ llegar a casa?', 'en', 'Hoe lang doe je erover om thuis te komen?', ['en', 'a', 'de', 'para'], { c: 'PREP-VERB', wrong: { a: 'PREP-VERB', de: 'PREP-VERB', para: 'POR-PARA' } }]],
      },
      {
        w: [['despedirse', 'afscheid nemen', { alt: ['gedag zeggen', 'vaarwel zeggen'], n: 'Despedirse de alguien. Me despido, se despidió.' }], ['burlarse', 'spotten', { alt: ['uitlachen', 'de draak steken', 'belachelijk maken'], n: 'Burlarse de alguien.' }], ['disculparse', 'zich verontschuldigen', { alt: ['excuses aanbieden', 'sorry zeggen'], n: 'Disculparse por algo.' }],
          ['pelearse', 'ruzie krijgen', { alt: ['ruziemaken', 'vechten', 'bonje krijgen'], n: 'Pelearse con alguien.' }], ['fiarse', 'vertrouwen op', { alt: ['vertrouwen', 'geloven'], n: 'Fiarse de alguien. Me fío, te fías, se fía.' }], ['el cariño', 'de genegenheid', { alt: ['de liefde', 'de tederheid', 'schat'], n: 'Tenerle cariño a alguien = op iemand gesteld zijn.' }]],
        s: [['Se fue sin despedirse de nadie.', 'Hij ging weg zonder van iemand afscheid te nemen.', { c: 'PREP-VERB' }], ['No te burles de tu hermano.', 'Lach je broer niet uit.', { c: 'PREP-VERB' }],
          ['Se disculpó por lo que había dicho.', 'Hij verontschuldigde zich voor wat hij gezegd had.', { c: 'PREP-VERB' }], ['Me peleé con mi mejor amigo por una tontería.', 'Ik kreeg ruzie met mijn beste vriend om iets onbenulligs.', { c: 'PREP-VERB' }],
          ['No me fío de la gente que nunca se disculpa.', 'Ik vertrouw mensen niet die zich nooit verontschuldigen.', { c: 'PREP-VERB' }], ['Le tengo mucho cariño a mi abuela.', 'Ik ben erg gesteld op mijn oma.'],
          ['Se enamoró de una chica de su clase y se casó con ella.', 'Hij werd verliefd op een meisje uit zijn klas en trouwde met haar.', { c: 'PREP-VERB' }]],
        c: [['No me fío ___ él.', 'de', 'Ik vertrouw hem niet.', ['de', 'en', 'con', 'a'], { c: 'PREP-VERB', wrong: { en: 'PREP-VERB', con: 'PREP-VERB', a: 'PREP-VERB' }, why: 'Fiarse de, maar confiar en.' }],
          ['Se despidió ___ sus compañeros con cariño.', 'de', "Hij nam hartelijk afscheid van zijn collega's.", ['de', 'a', 'con', 'por'], { c: 'PREP-VERB', wrong: { a: 'PREP-VERB', con: 'PREP-VERB', por: 'PREP-VERB' } }],
          ['Se casó ___ su novia de siempre.', 'con', 'Hij trouwde met zijn jeugdliefde.', ['con', 'a', 'de', 'en'], { c: 'PREP-VERB', wrong: { a: 'PREP-VERB', de: 'PREP-VERB', en: 'PREP-VERB' } }],
          ['Deberías disculparte ___ llegar tarde.', 'por', 'Je zou je moeten verontschuldigen voor het te laat komen.', ['por', 'de', 'para', 'en'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', para: 'POR-PARA', en: 'PREP-VERB' }, why: 'De reden waarvoor je sorry zegt, is por.' }]],
      },
      {
        w: [['enfrentarse', 'het hoofd bieden', { alt: ['geconfronteerd worden met', 'de confrontatie aangaan', 'het opnemen tegen'], n: 'Enfrentarse a algo.' }], ['negarse', 'weigeren', { alt: ['vertikken'], n: 'Negarse a + infinitief. Me niego = ik weiger.' }], ['oponerse', 'zich verzetten', { alt: ['tegen zijn', 'zich kanten tegen'], n: 'Oponerse a algo. Me opongo, se opuso.' }],
          ['referirse', 'bedoelen', { alt: ['verwijzen naar', 'doelen op', 'het hebben over'], n: 'Referirse a. ¿A qué te refieres? = wat bedoel je?' }], ['dedicarse', 'zich bezighouden met', { alt: ['doen als werk', 'zich wijden aan'], n: 'Dedicarse a. Me dedico a la música.' }], ['conformarse', 'genoegen nemen', { alt: ['tevreden zijn', 'zich neerleggen bij'], n: 'Conformarse con algo.' }]],
        s: [['Se negó a hablar conmigo.', 'Hij weigerde met me te praten.', { c: 'PREP-VERB' }], ['Tarde o temprano tendrás que enfrentarte a tus padres.', 'Vroeg of laat zul je de confrontatie met je ouders moeten aangaan.', { c: 'PREP-VERB' }],
          ['Mis padres se oponen a que deje la carrera.', 'Mijn ouders zijn ertegen dat ik met mijn studie stop.', { c: 'PREP-VERB' }], ['¿A qué te refieres con eso?', 'Wat bedoel je daarmee?', { c: 'PREP-VERB' }],
          ['Se dedica a cuidar a personas mayores.', 'Hij verzorgt ouderen voor zijn werk.', { c: 'PREP-VERB', x: ['mayores'] }], ['No me conformo con verte una vez al mes.', 'Ik neem er geen genoegen mee je één keer per maand te zien.', { c: 'PREP-VERB' }],
          ['Depende de ti: yo no me opongo a nada.', 'Het hangt van jou af: ik verzet me nergens tegen.', { c: 'PREP-VERB' }]],
        c: [['Se negó ___ pedir perdón.', 'a', 'Hij weigerde sorry te zeggen.', ['a', 'de', 'en', 'por'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', en: 'PREP-VERB', por: 'PREP-VERB' }, why: 'Weigeren te is negarse a + infinitief.' }],
          ['No me conformo ___ tan poco.', 'con', 'Ik neem geen genoegen met zo weinig.', ['con', 'de', 'a', 'en'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', a: 'PREP-VERB', en: 'PREP-VERB' } }],
          ['No sé ___ qué te refieres.', 'a', 'Ik weet niet wat je bedoelt.', ['a', 'de', 'con', 'en'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', con: 'PREP-VERB', en: 'PREP-VERB' }, why: 'Referirse a: het voorzetsel staat voor qué.' }],
          ['Me opongo ___ que cierren el colegio.', 'a', 'Ik ben ertegen dat ze de school sluiten.', ['a', 'de', 'en', 'contra'], { c: 'PREP-VERB', wrong: { de: 'PREP-VERB', en: 'PREP-VERB', contra: 'PREP-VERB' }, why: 'Oponerse a, ook voor que.' }]],
      },
    ],
    dialog: {
      title: 'Ruzie met een vriend',
      lines: [['Luis', 'Ana, ¿puedo contar contigo? Necesito un consejo.', 'Ana, kan ik op je rekenen? Ik heb advies nodig.'], ['Ana', 'Claro. ¿Qué pasa?', 'Natuurlijk. Wat is er?'],
        ['Luis', 'Me he peleado con Carlos. Se burló de mí delante de todos.', 'Ik heb ruzie gekregen met Carlos. Hij lachte me uit waar iedereen bij was.'], ['Ana', '¿Y se ha disculpado?', 'En heeft hij zich verontschuldigd?'],
        ['Luis', 'No. Se niega a hablar del tema. Dice que no se dio cuenta de que me molestaba.', 'Nee. Hij weigert erover te praten. Hij zegt dat hij niet merkte dat het me stoorde.'], ['Ana', 'Carlos no suele fijarse en esas cosas. Pero te tiene mucho cariño.', 'Carlos let meestal niet op zulke dingen. Maar hij is erg op je gesteld.'],
        ['Luis', 'Ya, pero no me conformo con eso. Insisto en que me pida perdón.', 'Ja, maar daar neem ik geen genoegen mee. Ik sta erop dat hij sorry zegt.'], ['Ana', 'Pues díselo. Una amistad de tantos años no depende de una tontería.', 'Zeg het hem dan. Een vriendschap van zoveel jaar hangt niet af van iets onbenulligs.']],
      q: [['Waarom is Luis boos op Carlos?', ['Carlos lachte hem uit waar iedereen bij was', 'Carlos kwam te laat', 'Carlos leende geld'], 0], ['Welk voorzetsel hoort bij "darse cuenta"?', ['en', 'de', 'con'], 1]],
    },
  },
  {
    id: 78, title: 'Kortom', goal: 'Een betoog opbouwen: redenen geven, tegenwerpen, toevoegen en afsluiten',
    intro: `<p>In een betoog of een formele tekst gebruik je andere verbindingswoorden dan in een gesprek. Ze zeggen wat de volgende zin doet:</p>
<table><tr><td>reden</td><td><b>dado que, puesto que</b>, ya que</td><td>aangezien</td></tr><tr><td>gevolg</td><td>por lo tanto, <b>por consiguiente</b></td><td>dus, bijgevolg</td></tr><tr><td>tegenstelling</td><td><b>no obstante</b>, sin embargo, <b>por el contrario</b></td><td>echter, integendeel</td></tr><tr><td>toevoegen</td><td>además, <b>asimismo</b></td><td>bovendien, tevens</td></tr><tr><td>onderwerp</td><td><b>en cuanto a</b></td><td>wat betreft</td></tr><tr><td>afsluiten</td><td><b>en definitiva, en resumen</b></td><td>kortom</td></tr></table>
<ul><li><i>Dado que</i> en <i>puesto que</i> kunnen een zin beginnen. Met <i>porque</i> doet het Spaans dat liever niet.</li>
<li>Na <i>no obstante, por consiguiente, en definitiva</i> komt een komma, en ervoor een punt of puntkomma.</li>
<li>Ze krijgen allemaal de indicatief.</li>
<li>Na "dus" of "daarom" draait het Nederlands de volgorde om (dus gaan wij). Het Spaans verandert de volgorde niet.</li></ul>`,
    lessons: [
      {
        w: [['no obstante', 'echter', { alt: ['niettemin', 'desondanks', 'toch', 'evenwel'], n: 'Formeler dan sin embargo.' }], ['dado que', 'gezien het feit dat', { alt: ['aangezien', 'omdat', 'gezien'] }], ['puesto que', 'aangezien (formeel)', { alt: ['aangezien', 'omdat', 'daar'] }],
          ['en definitiva', 'kortom', { alt: ['al met al', 'uiteindelijk', 'per slot van rekening'] }], ['por consiguiente', 'derhalve', { alt: ['bijgevolg', 'dus', 'dientengevolge'] }], ['el debate', 'het debat', { alt: ['de discussie'] }]],
        s: [['Dado que no hay acuerdo, el debate seguirá mañana.', 'Aangezien er geen akkoord is, gaat het debat morgen verder.', { c: 'CONN' }], ['La idea es buena; no obstante, cuesta demasiado.', 'Het idee is goed; het kost echter te veel.', { c: 'CONN' }],
          ['Puesto que todos estamos aquí, podemos empezar.', 'Aangezien wij er allemaal zijn, kunnen wij beginnen.', { c: 'CONN' }], ['No tenemos dinero; por consiguiente, hay que cancelar el proyecto.', 'Wij hebben geen geld; bijgevolg moeten wij het project afblazen.', { c: 'CONN' }],
          ['En definitiva, nadie ganó el debate.', 'Kortom, niemand won het debat.', { c: 'CONN' }], ['El debate fue largo; no obstante, nadie cambió de opinión.', 'Het debat was lang; niemand veranderde echter van mening.', { c: 'CONN' }],
          ['Dado que llueve, el partido se jugará mañana.', 'Aangezien het regent, wordt de wedstrijd morgen gespeeld.', { c: 'CONN' }]],
        c: [['___ no tenemos tiempo, lo dejaremos para mañana.', 'Dado que', 'Aangezien wij geen tijd hebben, laten wij het voor morgen.', ['Dado que', 'No obstante', 'Por consiguiente', 'En definitiva'], { c: 'CONN', wrong: { 'no obstante': 'CONN', 'por consiguiente': 'CONN', 'en definitiva': 'CONN' }, why: 'Je geeft een reden: dado que.' }],
          ['Es caro; ___, lo voy a comprar.', 'no obstante', 'Het is duur; toch ga ik het kopen.', ['no obstante', 'por consiguiente', 'puesto que', 'es decir'], { c: 'CONN', wrong: { 'por consiguiente': 'CONN', 'puesto que': 'CONN', 'es decir': 'CONN' }, why: 'Een tegenstelling: no obstante.' }],
          ['No estudió nada; ___, suspendió.', 'por consiguiente', 'Hij studeerde niets; bijgevolg zakte hij.', ['por consiguiente', 'no obstante', 'dado que', 'en cambio'], { c: 'CONN', wrong: { 'no obstante': 'CONN', 'dado que': 'CONN', 'en cambio': 'CONN' }, why: 'Een gevolg: por consiguiente.' }],
          ['Hemos hablado dos horas. ___, no estamos de acuerdo.', 'En definitiva', 'Wij hebben twee uur gepraat. Kortom, wij zijn het niet eens.', ['En definitiva', 'Dado que', 'Puesto que', 'Ya que'], { c: 'CONN', wrong: { 'dado que': 'CONN', 'puesto que': 'CONN', 'ya que': 'CONN' }, why: 'Je sluit af met een conclusie. De andere drie leiden een reden in.' }]],
      },
      {
        w: [['en cuanto a', 'wat betreft', { alt: ['met betrekking tot', 'wat ... aangaat'], n: 'Met el: en cuanto al precio.' }], ['por el contrario', 'integendeel', { alt: ['daarentegen', 'in tegendeel'] }], ['asimismo', 'eveneens', { alt: ['tevens', 'ook', 'evenzo'], n: 'Formeel, in geschreven taal.' }],
          ['en resumen', 'samengevat', { alt: ['kortom', 'samenvattend', 'in het kort'] }], ['defender', 'verdedigen', { alt: ['opkomen voor', 'beschermen'], n: 'Defiendo, defiendes, defiende.' }], ['la manera', 'de manier', { alt: ['de wijze'], n: 'De esta manera = op deze manier.' }]],
        s: [['En cuanto al precio, todavía no hemos decidido nada.', 'Wat de prijs betreft, wij hebben nog niets besloten.', { c: 'CONN' }], ['No estoy enfadado; por el contrario, me alegro por ti.', 'Ik ben niet boos; integendeel, ik ben blij voor je.', { c: 'CONN' }],
          ['El alcalde habló del tráfico y, asimismo, de la contaminación.', 'De burgemeester sprak over het verkeer en tevens over de vervuiling.', { c: 'CONN' }], ['En resumen, hay dos maneras de solucionar el problema.', 'Samengevat zijn er twee manieren om het probleem op te lossen.', { c: 'CONN', x: ['maneras'] }],
          ['Cada uno defendió su opinión de manera educada.', 'Ieder verdedigde zijn mening op een beleefde manier.', { x: ['educada'] }], ['En cuanto a tu propuesta, me parece la mejor manera de empezar.', 'Wat jouw voorstel betreft, het lijkt me de beste manier om te beginnen.', { c: 'CONN' }],
          ['No defendió a su socio; por el contrario, le echó la culpa.', 'Hij verdedigde zijn compagnon niet; integendeel, hij gaf hem de schuld.', { c: 'CONN' }]],
        c: [['En cuanto ___ sueldo, hablaremos mañana.', 'al', 'Wat het salaris betreft, daar praten wij morgen over.', ['al', 'a', 'del', 'el'], { c: 'CONN', wrong: { a: 'CONN', del: 'CONN', el: 'CONN' }, why: 'En cuanto a, en a + el wordt al.' }],
          ['No es tímido; ___, habla con todo el mundo.', 'por el contrario', 'Hij is niet verlegen; integendeel, hij praat met iedereen.', ['por el contrario', 'por consiguiente', 'asimismo', 'puesto que'], { c: 'CONN', wrong: { 'por consiguiente': 'CONN', asimismo: 'CONN', 'puesto que': 'CONN' } }],
          ['___, el proyecto es caro, difícil y llega tarde.', 'En resumen', 'Samengevat: het project is duur, moeilijk en komt te laat.', ['En resumen', 'En cuanto a', 'Dado que', 'Puesto que'], { c: 'CONN', wrong: { 'en cuanto a': 'CONN', 'dado que': 'CONN', 'puesto que': 'CONN' }, why: 'Je vat samen. De andere drie hebben een vervolg nodig.' }],
          ['Defendió ___ su amigo delante de todos.', 'a', 'Hij verdedigde zijn vriend waar iedereen bij was.', ['a', 'de', 'con', 'por'], { c: 'PERS-A', wrong: { de: 'PERS-A', con: 'PERS-A', por: 'PERS-A' }, why: 'Een persoon als lijdend voorwerp krijgt a.' }]],
      },
      {
        w: [['demostrar', 'aantonen', { alt: ['bewijzen', 'laten zien', 'demonstreren'], n: 'Demuestro, demuestras, demuestra.' }], ['el punto de vista', 'het standpunt', { alt: ['het gezichtspunt', 'de invalshoek'], n: 'Desde mi punto de vista = vanuit mijn standpunt.' }], ['el ejemplo', 'het voorbeeld', { n: 'Por ejemplo = bijvoorbeeld.' }],
          ['la conclusión', 'de conclusie', { alt: ['de slotsom'], n: 'Llegar a una conclusión = tot een conclusie komen.' }], ['admitir', 'toegeven', { alt: ['erkennen', 'toelaten', 'aannemen'] }], ['coincidir', 'het eens zijn', { alt: ['samenvallen', 'overeenkomen', 'elkaar treffen'], n: 'Coincido contigo = ik ben het met je eens.' }]],
        s: [['Desde mi punto de vista, los datos demuestran lo contrario.', 'Vanuit mijn standpunt tonen de gegevens het tegendeel aan.', { c: 'CONN' }], ['Por ejemplo, en mi barrio ya no quedan tiendas pequeñas.', 'In mijn wijk zijn er bijvoorbeeld geen kleine winkels meer.'],
          ['Admito que tienes razón; no obstante, no voy a cambiar de opinión.', 'Ik geef toe dat je gelijk hebt; toch ga ik niet van mening veranderen.', { c: 'CONN' }], ['Coincido contigo en casi todo.', 'Ik ben het bijna overal met je eens.'],
          ['Dado que no coincidimos, es mejor llegar a una conclusión mañana.', 'Aangezien wij het niet eens zijn, is het beter morgen tot een conclusie te komen.', { c: 'CONN' }], ['En conclusión, nadie pudo demostrar nada.', 'Concluderend: niemand kon iets bewijzen.'],
          ['Puesto que lo admites, no hay nada más que discutir.', 'Aangezien je het toegeeft, valt er niets meer te bespreken.', { c: 'CONN' }]],
        c: [['Coincido ___ en ese punto.', 'contigo', 'Op dat punt ben ik het met je eens.', ['contigo', 'con ti', 'con tú', 'a ti'], { c: 'PREP', wrong: { 'con ti': 'PREP', 'con tú': 'PREP', 'a ti': 'PREP' }, why: 'Met jou is één woord: contigo.' }],
          ['___ mi punto de vista, es un error.', 'Desde', 'Vanuit mijn standpunt is het een fout.', ['Desde', 'De', 'En', 'Sobre'], { c: 'PREP', wrong: { de: 'PREP', en: 'PREP', sobre: 'PREP' }, why: 'Vanuit een standpunt is desde.' }],
          ['Los datos ___ que el paro ha aumentado.', 'demuestran', 'De gegevens tonen aan dat de werkloosheid is toegenomen.', ['demuestran', 'demostran', 'demuestren', 'demuestra'], { c: 'CONJ-STEM', wrong: { demostran: 'CONJ-STEM', demuestren: 'SUBJ', demuestra: 'AGR-VERB' }, why: 'Demostrar wisselt o voor ue: demuestran.' }],
          ['Hay muchos casos; ___, el de mi propia empresa.', 'por ejemplo', 'Er zijn veel gevallen; bijvoorbeeld dat van mijn eigen bedrijf.', ['por ejemplo', 'para ejemplo', 'en ejemplo', 'de ejemplo'], { c: 'FRASE', wrong: { 'para ejemplo': 'POR-PARA', 'en ejemplo': 'FRASE', 'de ejemplo': 'FRASE' } }]],
      },
    ],
    dialog: {
      title: 'Het debat over de auto',
      lines: [['María', 'Hoy el debate es sobre los coches en el centro. Carlos, tu punto de vista.', "Vandaag gaat het debat over auto's in het centrum. Carlos, jouw standpunt."], ['Carlos', 'Dado que la contaminación sigue aumentando, hay que prohibirlos.', 'Aangezien de vervuiling blijft toenemen, moeten wij ze verbieden.'],
        ['Ana', 'Admito que hay un problema. No obstante, mucha gente necesita el coche para trabajar.', 'Ik geef toe dat er een probleem is. Veel mensen hebben de auto echter nodig voor hun werk.'], ['Carlos', 'Por eso hay que mejorar el transporte público. Por ejemplo, con más autobuses.', 'Daarom moeten wij het openbaar vervoer verbeteren. Bijvoorbeeld met meer bussen.'],
        ['Ana', 'En cuanto al transporte, coincido contigo. Pero eso cuesta dinero.', 'Wat het vervoer betreft, ben ik het met je eens. Maar dat kost geld.'], ['Carlos', 'Puesto que todos pagamos impuestos, el dinero ya está.', 'Aangezien wij allemaal belasting betalen, is het geld er al.'],
        ['Ana', 'No es tan fácil. Por el contrario, cada año hay menos dinero para la ciudad.', 'Zo makkelijk is het niet. Integendeel, elk jaar is er minder geld voor de stad.'], ['María', 'En definitiva, estáis de acuerdo en el problema, pero no en la manera de solucionarlo.', 'Kortom, jullie zijn het eens over het probleem, maar niet over de manier om het op te lossen.']],
      q: [['Waarover zijn Ana en Carlos het eens?', ['Dat het openbaar vervoer beter moet', "Dat auto's verboden moeten worden", 'Dat er genoeg geld is'], 0], ['Wat doet "no obstante" in de zin van Ana?', ['Het geeft een reden', 'Het leidt een tegenwerping in', 'Het sluit af'], 1]],
    },
  },
  {
    id: 79, title: 'Het mooie is', goal: 'Zeggen wat opvalt, wat het beste is en hoe erg iets is, met lo',
    intro: `<p><b>Lo</b> is een onzijdig lidwoord. Het maakt van een bijvoeglijk naamwoord een begrip:</p>
<table><tr><td><b>lo bueno</b></td><td>het goede, het mooie eraan</td></tr><tr><td><b>lo mejor, lo peor</b></td><td>het beste, het ergste</td></tr><tr><td><b>lo que</b> dices</td><td>wat je zegt</td></tr><tr><td><b>lo de</b> ayer</td><td>dat van gisteren</td></tr></table>
<ul><li>Na lo staat het bijvoeglijk naamwoord in de mannelijke vorm enkelvoud: <i>lo importante, lo raro</i>.</li>
<li>Het Nederlands zegt "het mooie is dat...". In het Spaans is dat nooit <i>el bueno</i>: dat betekent "de goede (man)".</li>
<li><b>Lo + bijvoeglijk naamwoord + que</b> betekent "hoe": <i>No sabes lo difícil que es</i> (je weet niet hoe moeilijk het is). Hier past het woord zich wel aan: <i>lo caras que son las entradas</i>.</li>
<li>Met een bijwoord: <i>lo bien que canta</i>.</li>
<li><b>Lo de</b> verwijst naar iets wat allebei kennen: <i>¿Sabes lo de Ana?</i></li></ul>`,
    lessons: [
      {
        w: [['lo mejor', 'het beste', { alt: ['het mooiste', 'het fijnste'] }], ['lo peor', 'het ergste', { alt: ['het slechtste', 'het vervelendste'] }], ['lo de', 'dat van', { alt: ['het gedoe met', 'de kwestie van'], n: 'Lo de ayer = dat van gisteren.' }],
          ['la crítica', 'de kritiek', { alt: ['de recensie', 'de critici'] }], ['decepcionar', 'teleurstellen', { alt: ['tegenvallen'], n: 'Me decepcionó = het viel me tegen.' }], ['emocionante', 'spannend', { alt: ['ontroerend', 'aangrijpend', 'opwindend'] }]],
        s: [['Lo mejor de la película es el final.', 'Het beste van de film is het einde.', { c: 'LO' }], ['Lo peor fue que no entendí nada.', 'Het ergste was dat ik er niets van begreep.', { c: 'LO' }],
          ['Lo que más me gustó fue la música.', 'Wat ik het mooist vond, was de muziek.', { c: 'LO' }], ['¿Has leído lo de la crítica en el periódico?', 'Heb je dat van de recensie in de krant gelezen?', { c: 'LO' }],
          ['La película me decepcionó, aunque la crítica era muy buena.', 'De film viel me tegen, hoewel de recensies erg goed waren.'], ['Lo emocionante es no saber qué va a pasar.', 'Het spannende is dat je niet weet wat er gaat gebeuren.', { c: 'LO' }],
          ['Lo bueno de esta serie es que cada capítulo es corto.', 'Het mooie van deze serie is dat elke aflevering kort is.', { c: 'LO' }]],
        c: [['___ mejor del libro es el primer capítulo.', 'Lo', 'Het beste van het boek is het eerste hoofdstuk.', ['Lo', 'El', 'La', 'Le'], { c: 'LO', wrong: { el: 'LO', la: 'LO', le: 'LO' }, why: 'Een begrip zonder zelfstandig naamwoord: lo.' }],
          ['___ que dices no es verdad.', 'Lo', 'Wat je zegt is niet waar.', ['Lo', 'El', 'Qué', 'La'], { c: 'LO', wrong: { el: 'LO', 'qué': 'LO', la: 'LO' }, why: 'Wat, datgene wat: lo que.' }],
          ['¿Te has enterado de lo ___ Ana?', 'de', 'Heb je dat van Ana gehoord?', ['de', 'que', 'del', 'a'], { c: 'LO', wrong: { que: 'LO', del: 'LO', a: 'LO' }, why: 'Dat van iemand: lo de.' }],
          ['Lo ___ de la película fueron los actores.', 'mejor', 'Het beste van de film waren de acteurs.', ['mejor', 'mejores', 'el mejor'], { c: 'LO', wrong: { mejores: 'AGR-ADJ', 'el mejor': 'LO' }, why: 'Na lo blijft het woord enkelvoud.' }]],
      },
      {
        w: [['destacar', 'opvallen', { alt: ['eruit springen', 'benadrukken', 'uitblinken'] }], ['el guion', 'het script', { alt: ['het scenario', 'het draaiboek'] }], ['la banda sonora', 'de soundtrack', { alt: ['de filmmuziek'] }],
          ['el estreno', 'de première', { alt: ['de eerste vertoning'] }], ['previsible', 'voorspelbaar', { alt: ['voorspelbare', 'te verwachten'] }], ['sobrar', 'over zijn', { alt: ['te veel zijn', 'overblijven', 'overbodig zijn'], n: 'Werkt als gustar: me sobra tiempo = ik heb tijd over.' }]],
        s: [['Lo que destaca de la película es la banda sonora.', 'Wat opvalt aan de film is de soundtrack.', { c: 'LO' }], ['No sabes lo previsible que es el guion.', 'Je weet niet hoe voorspelbaar het script is.', { c: 'LO' }],
          ['Lo raro es que el estreno fue un éxito.', 'Het vreemde is dat de première een succes was.', { c: 'LO' }], ['A la película le sobra media hora.', 'De film duurt een half uur te lang.'],
          ['Lo que sobra en esta serie son personajes.', 'Wat er te veel is in deze serie, zijn personages.', { c: 'LO' }], ['Lo mejor del estreno fue conocer al actor.', 'Het mooiste van de première was de acteur ontmoeten.', { c: 'LO' }],
          ['Hay que ver lo bien que canta la protagonista.', 'Je moet eens zien hoe goed de hoofdrolspeelster zingt.', { c: 'LO' }]],
        c: [['No sabes lo ___ que son las entradas.', 'caras', 'Je weet niet hoe duur de kaartjes zijn.', ['caras', 'caro', 'cara', 'caros'], { c: 'LO', wrong: { caro: 'LO', cara: 'LO', caros: 'LO' }, why: 'In lo ... que richt het woord zich naar las entradas.' }],
          ['___ que más destaca es el guion.', 'Lo', 'Wat het meest opvalt, is het script.', ['Lo', 'El', 'La', 'Los'], { c: 'LO', wrong: { el: 'LO', la: 'LO', los: 'LO' } }],
          ['Me sorprendió lo ___ que habla español.', 'bien', 'Het verbaasde me hoe goed hij Spaans spreekt.', ['bien', 'bueno', 'buen', 'mejor'], { c: 'LO', wrong: { bueno: 'LO', buen: 'LO', mejor: 'LO' }, why: 'Bij een werkwoord hoort het bijwoord bien.' }],
          ['A esta película le ___ veinte minutos.', 'sobran', 'Deze film duurt twintig minuten te lang.', ['sobran', 'sobra', 'sobras', 'sobrar'], { c: 'AGR-VERB', wrong: { sobra: 'AGR-VERB', sobras: 'AGR-VERB', sobrar: 'AGR-VERB' }, why: 'Het onderwerp is veinte minutos: meervoud.' }]],
      },
      {
        w: [['el espectador', 'de toeschouwer', { alt: ['de kijker', 'het publiek'], n: 'Vrouw: la espectadora.' }], ['la reseña', 'de recensie', { alt: ['de bespreking', 'de review'] }], ['entretenido', 'onderhoudend', { alt: ['vermakelijk', 'amusant', 'leuk'] }],
          ['original', 'origineel', { alt: ['originele', 'oorspronkelijk'] }], ['el detalle', 'het detail', { alt: ['de attentie', 'het aardige gebaar'], n: '¡Qué detalle! = wat attent!' }], ['impresionar', 'indruk maken', { alt: ['imponeren', 'onder de indruk brengen'], n: 'Me impresionó = ik was onder de indruk.' }]],
        s: [['Lo que impresiona a los espectadores es el final.', 'Wat indruk maakt op de kijkers, is het einde.', { c: 'LO', x: ['espectadores'] }], ['Leí una reseña que destacaba lo original de la trama.', 'Ik las een recensie die het originele van de plot benadrukte.', { c: 'LO' }],
          ['Lo importante es que la película sea entretenida.', 'Het belangrijkste is dat de film onderhoudend is.', { c: 'LO' }], ['Lo de los detalles no me parece tan importante.', 'Dat van de details lijkt me niet zo belangrijk.', { c: 'LO', x: ['detalles'] }],
          ['Me impresionó lo joven que es el protagonista.', 'Ik was onder de indruk van hoe jong de hoofdrolspeler is.', { c: 'LO' }], ['La serie no es original, pero es muy entretenida.', 'De serie is niet origineel, maar wel erg onderhoudend.'],
          ['Lo que no dice la reseña es el precio de la entrada.', 'Wat de recensie niet vermeldt, is de prijs van het kaartje.', { c: 'LO' }]],
        c: [['Lo ___ es que te guste a ti.', 'importante', 'Het belangrijkste is dat jij het leuk vindt.', ['importante', 'importantes', 'importanta'], { c: 'LO', wrong: { importantes: 'AGR-ADJ', importanta: 'AGR-ADJ' } }],
          ['No me acordaba de lo ___ que era esta película.', 'entretenida', 'Ik wist niet meer hoe onderhoudend deze film was.', ['entretenida', 'entretenido', 'entretenidas', 'entretener'], { c: 'LO', wrong: { entretenido: 'LO', entretenidas: 'LO', entretener: 'LO' }, why: 'Het richt zich naar esta película: vrouwelijk enkelvoud.' }],
          ['___ de ayer fue un malentendido.', 'Lo', 'Dat van gisteren was een misverstand.', ['Lo', 'El', 'La', 'Le'], { c: 'LO', wrong: { el: 'LO', la: 'LO', le: 'LO' } }],
          ['¿Sabes ___ que más me impresionó?', 'lo', 'Weet je wat de meeste indruk op me maakte?', ['lo', 'el', 'qué', 'le'], { c: 'LO', wrong: { el: 'LO', 'qué': 'LO', le: 'LO' } }]],
      },
    ],
    dialog: {
      title: 'Na de film',
      lines: [['Tom', '¿Qué te ha parecido la película?', 'Wat vond je van de film?'], ['Ana', 'Lo mejor, la banda sonora. Lo peor, el guion: demasiado previsible.', 'Het beste: de soundtrack. Het slechtste: het script, te voorspelbaar.'],
        ['Tom', '¿En serio? A mí me ha parecido muy emocionante.', 'Echt? Ik vond hem heel spannend.'], ['Ana', 'Lo que pasa es que tú no has leído la novela.', 'Het punt is dat jij de roman niet gelezen hebt.'],
        ['Tom', 'Puede ser. Pero no sabes lo bien que lo he pasado.', 'Kan zijn. Maar je weet niet hoe leuk ik het gehad heb.'], ['Ana', 'Eso es lo importante. Por cierto, ¿has leído lo de la crítica?', 'Dat is het belangrijkste. Trouwens, heb je dat van de recensie gelezen?'],
        ['Tom', 'No. ¿Qué dice?', 'Nee. Wat staat erin?'], ['Ana', 'Que le sobra media hora. Y en eso coincido.', 'Dat hij een half uur te lang duurt. En daar ben ik het mee eens.']],
      q: [['Wat vond Ana het slechtst aan de film?', ['De muziek', 'Het script', 'De acteurs'], 1], ['Wat betekent "no sabes lo bien que lo he pasado"?', ['Je weet niet hoe leuk ik het gehad heb', 'Je weet niet of het goed ging', 'Je weet het goede niet'], 0]],
    },
  },
  {
    id: 80, title: 'Klein en groot', goal: 'Woorden klein, lief, groot of heftig maken, zoals Spanjaarden de hele dag doen',
    intro: `<p>Het Spaans plakt gevoel aan een woord met een uitgang.</p>
<table><tr><td><b>-ito, -ita</b></td><td>klein of lief</td><td>casa, <b>casita</b>; rato, <b>ratito</b></td></tr><tr><td><b>-cito, -cita</b></td><td>na n, r of e</td><td>joven, <b>jovencito</b>; pobre, <b>pobrecito</b></td></tr><tr><td><b>-illo, -illa</b></td><td>klein; vaak een eigen woord</td><td>ventana, <b>ventanilla</b> (loket)</td></tr><tr><td><b>-ón, -azo</b></td><td>groot, geweldig</td><td>película, <b>peliculón</b>; coche, <b>cochazo</b></td></tr><tr><td><b>-ísimo</b></td><td>heel erg</td><td>grande, <b>grandísimo</b></td></tr></table>
<ul><li>Het Nederlandse -je maakt alleen klein. De Spaanse verkleining is vaak vooral vriendelijk: <i>un momentito, un cafelito</i>.</li>
<li>Ook bijwoorden en bijvoeglijke naamwoorden doen mee: <i>cerquita, despacito, solito</i>.</li>
<li>De spelling bewaart de klank: <i>poco, poquito</i>; <i>amigo, amiguito</i>; <i>trozo, trocito</i>.</li>
<li><b>-azo</b> is ook een klap: <i>portazo</i> (klap met de deur).</li></ul>`,
    lessons: [
      {
        w: [['el rato', 'de poos', { alt: ['het tijdje', 'de tijd'], n: 'Un ratito = een poosje. Pasar un buen rato = een leuke tijd hebben.' }], ['el beso', 'de kus', { alt: ['de zoen'], n: 'Un besito = een kusje.' }], ['el abrazo', 'de knuffel', { alt: ['de omhelzing'], n: 'Un abrazo: zo sluit je een bericht aan een vriend af.' }],
          ['el trozo', 'het stuk', { alt: ['de brok', 'het deel'], n: 'Un trocito = een stukje.' }], ['poquito', 'een klein beetje', { alt: ['heel weinig', 'een tikje'], n: 'Van poco. Un poquito de = een klein beetje.' }], ['el pájaro', 'de vogel', { n: 'Un pajarito = een vogeltje.' }]],
        s: [['Espera un ratito, que ya casi termino.', 'Wacht even, ik ben bijna klaar.', { c: 'DIMIN' }], ['Dame un besito antes de irte.', 'Geef me een kusje voordat je gaat.', { c: 'DIMIN', x: ['besito'] }],
          ['¿Quieres un trocito de tarta?', 'Wil je een stukje taart?', { c: 'DIMIN' }], ['Mi abuelita siempre me daba un abrazo al llegar.', 'Mijn omaatje gaf me altijd een knuffel als ik aankwam.', { c: 'DIMIN', x: ['abuelita'] }],
          ['Habla más despacito, por favor.', 'Praat wat langzamer, alsjeblieft.', { c: 'DIMIN', x: ['despacito'] }], ['Solo quiero un poquito de leche en el café.', 'Ik wil maar een klein beetje melk in de koffie.', { c: 'DIMIN' }],
          ['Hay un pajarito en la ventana.', 'Er zit een vogeltje op het raam.', { c: 'DIMIN', x: ['pajarito'] }]],
        c: [['Solo quiero un ___ de vino.', 'poquito', 'Ik wil maar een klein beetje wijn.', ['poquito', 'pocito', 'pocoito'], { c: 'DIMIN', wrong: { pocito: 'DIMIN', pocoito: 'DIMIN' }, why: 'De c wordt qu voor de i: poquito.' }],
          ['Dame un ___ de pan.', 'trocito', 'Geef me een stukje brood.', ['trocito', 'trozito', 'trozcito'], { c: 'DIMIN', wrong: { trozito: 'DIMIN', trozcito: 'DIMIN' }, why: 'De z wordt c voor de i: trocito.' }],
          ['Vuelvo en un ___.', 'ratito', 'Ik ben zo terug.', ['ratito', 'ratocito', 'ratoito'], { c: 'DIMIN', wrong: { ratocito: 'DIMIN', ratoito: 'DIMIN' }, why: 'De -o valt weg en er komt -ito: ratito.' }],
          ['Vive muy ___ de aquí.', 'cerquita', 'Hij woont hier vlakbij.', ['cerquita', 'cercita', 'cercaita'], { c: 'DIMIN', wrong: { cercita: 'DIMIN', cercaita: 'DIMIN' }, why: 'Ook een bijwoord kan klein: cerca wordt cerquita.' }]],
      },
      {
        w: [['la ventanilla', 'het loket', { alt: ['het raampje', 'de balie'] }], ['la mesilla', 'het nachtkastje', { n: 'Ook: la mesilla de noche.' }], ['el bolsillo', 'de broekzak', { alt: ['de zak', 'de jaszak'], n: 'In je kleren. Een tas is el bolso.' }],
          ['el cigarrillo', 'de sigaret'], ['la mascarilla', 'het mondkapje', { alt: ['het masker', 'het gezichtsmasker'] }], ['el chiquillo', 'het kind', { alt: ['het jochie', 'de kleine jongen', 'de kleine'], n: 'Vrouw: la chiquilla.' }]],
        s: [['Tiene que pagar en la ventanilla número tres.', 'U moet betalen bij loket nummer drie.'], ['Dejé las llaves en la mesilla.', 'Ik heb de sleutels op het nachtkastje laten liggen.'],
          ['Llevo el móvil en el bolsillo de la chaqueta.', 'Ik heb mijn mobiel in de zak van mijn jas.'], ['Salió a fumar un cigarrillo.', 'Hij ging naar buiten om een sigaret te roken.'],
          ['En el hospital hay que llevar mascarilla.', 'In het ziekenhuis moet je een mondkapje dragen.'], ['Los chiquillos del barrio juegan en la plaza.', 'De kinderen uit de wijk spelen op het plein.', { x: ['chiquillos'] }],
          ['Una mesilla no es una mesa pequeña: está al lado de la cama.', 'Een nachtkastje is geen kleine tafel: het staat naast het bed.', { c: 'DIMIN' }]],
        c: [['Las gafas están en la ___, al lado de la cama.', 'mesilla', 'De bril ligt op het nachtkastje, naast het bed.', ['mesilla', 'ventanilla', 'mascarilla', 'mantequilla'], { c: 'DIMIN', wrong: { ventanilla: 'DIMIN', mascarilla: 'DIMIN', mantequilla: 'DIMIN' }, why: 'Het kastje naast je bed is la mesilla.' }],
          ['Guarda el dinero en el ___ del pantalón.', 'bolsillo', 'Stop het geld in je broekzak.', ['bolsillo', 'bolsilla', 'cigarrillo', 'pasillo'], { c: 'DIMIN', wrong: { bolsilla: 'GEN-ART', cigarrillo: 'DIMIN', pasillo: 'DIMIN' } }],
          ['Compre el billete en la ___ de la estación.', 'ventanilla', 'Koop het kaartje aan het loket van het station.', ['ventanilla', 'ventana', 'mesilla', 'mascarilla'], { c: 'DIMIN', wrong: { ventana: 'DIMIN', mesilla: 'DIMIN', mascarilla: 'DIMIN' }, why: 'Een loket is la ventanilla, een woord op zichzelf.' }],
          ['Un ___ es un niño pequeño.', 'chiquillo', 'Een chiquillo is een klein kind.', ['chiquillo', 'cigarrillo', 'bolsillo', 'pasillo'], { c: 'DIMIN', wrong: { cigarrillo: 'DIMIN', bolsillo: 'DIMIN', pasillo: 'DIMIN' } }]],
      },
      {
        w: [['el sillón', 'de fauteuil', { alt: ['de leunstoel', 'de luie stoel'], n: 'Van silla: een grote stoel.' }], ['el portazo', 'de klap met de deur', { alt: ['de dichtslaande deur'], n: 'Dar un portazo = de deur dichtsmijten.' }], ['el golpe', 'de klap', { alt: ['de slag', 'de stoot', 'de dreun'] }],
          ['el cochazo', 'de dikke auto', { alt: ['de bak', 'de slee'], n: 'Van coche.' }], ['el peliculón', 'de topfilm', { alt: ['de geweldige film'], n: 'Van película.' }], ['cabezota', 'koppig', { alt: ['eigenwijs', 'de stijfkop'], n: 'Van cabeza. Eén vorm voor mannelijk en vrouwelijk.' }]],
        s: [['Se fue enfadado y dio un portazo.', 'Hij ging boos weg en smeet de deur dicht.', { c: 'DIMIN' }], ['¡Qué cochazo se ha comprado tu jefe!', 'Wat een bak heeft jouw baas gekocht!', { c: 'DIMIN' }],
          ['Anoche vimos un peliculón en el cine.', 'Gisteravond zagen wij een topfilm in de bioscoop.', { c: 'DIMIN' }], ['Mi abuelo se queda dormido en su sillón.', 'Mijn opa valt in slaap in zijn fauteuil.'],
          ['Me di un golpe en la cabeza con la puerta.', 'Ik stootte mijn hoofd tegen de deur.'], ['No seas cabezota y pide perdón.', 'Wees niet zo koppig en zeg sorry.', { c: 'DIMIN' }],
          ['Tiene una casa grandísima en las afueras.', 'Hij heeft een enorm huis in de buitenwijken.', { c: 'DIMIN', x: ['grandísima'] }]],
        c: [['¡Qué ___! Es la mejor película del año.', 'peliculón', 'Wat een topfilm! Het is de beste film van het jaar.', ['peliculón', 'peliculita', 'peliculilla'], { c: 'DIMIN', wrong: { peliculita: 'DIMIN', peliculilla: 'DIMIN' }, why: 'Groot en geweldig is -ón. De andere twee maken klein.' }],
          ['Estaba tan enfadado que dio un ___.', 'portazo', 'Hij was zo boos dat hij de deur dichtsmeet.', ['portazo', 'puertazo', 'puertita'], { c: 'DIMIN', wrong: { puertazo: 'DIMIN', puertita: 'DIMIN' }, why: 'Van puerta komt portazo, zonder ue.' }],
          ['El examen fue ___: lo aprobó todo el mundo.', 'facilísimo', 'Het examen was heel erg makkelijk: iedereen haalde het.', ['facilísimo', 'muy facilísimo', 'facilísima', 'fácilisimo'], { c: 'DIMIN', wrong: { 'muy facilísimo': 'DIMIN', 'facilísima': 'AGR-ADJ', 'fácilisimo': 'ACCENT' }, why: '-ísimo betekent al heel erg, dus zonder muy. Het accent verhuist naar de í.' }],
          ['Un ___ es un coche grande y caro.', 'cochazo', 'Een cochazo is een grote, dure auto.', ['cochazo', 'cochecito', 'cochito'], { c: 'DIMIN', wrong: { cochecito: 'DIMIN', cochito: 'DIMIN' } }]],
      },
    ],
    dialog: {
      title: 'Bij oma op bezoek',
      lines: [['Ana', '¡Abuela! Dame un besito. ¿Cómo estás?', 'Oma! Geef me een kusje. Hoe gaat het?'], ['María', 'Muy bien, hija. Quédate en el sillón, que te traigo un cafelito.', 'Heel goed, kind. Blijf lekker in de fauteuil zitten, dan breng ik je een kopje koffie.'],
        ['Ana', 'Solo un poquito, que ya he tomado dos.', 'Maar een klein beetje, ik heb er al twee gehad.'], ['María', '¿Y un trocito de tarta? La he hecho esta mañana.', 'En een stukje taart? Ik heb hem vanochtend gemaakt.'],
        ['Ana', 'Bueno, pero pequeñito. Oye, ¿has visto el cochazo del vecino?', 'Vooruit, maar een kleintje. Zeg, heb je de bak van de buurman gezien?'], ['María', 'Sí, hija. Y ayer dio un portazo que lo escuchó todo el edificio.', 'Ja, kind. En gisteren smeet hij de deur dicht dat je het in het hele gebouw hoorde.'],
        ['Ana', 'Es un poco cabezota, pero es buena gente.', 'Hij is een beetje koppig, maar het is een goed mens.'], ['María', 'Quédate un ratito más. Estás muy delgadita, tienes que comer.', 'Blijf nog even. Je bent zo mager, je moet eten.']],
      q: [['Wat biedt oma aan?', ['Koffie en taart', 'Soep en brood', 'Wijn en kaas'], 0], ['Wat betekent "un cochazo"?', ['Een klein autootje', 'Een grote, dure auto', 'Een kapotte auto'], 1]],
    },
  },
  {
    id: 81, title: 'Geachte heer, hoi tío', goal: 'Formeel schrijven en informeel praten, en die twee niet door elkaar halen',
    intro: `<p>Het Spaans kent een groter verschil tussen <b>formeel</b> en <b>informeel</b> dan het Nederlands. In een brief, een klacht of een sollicitatie:</p>
<ul><li>Aanhef met dubbele punt: <i>Estimado señor García:</i> of <i>Estimada señora:</i>.</li>
<li><b>Usted</b>, met le en su: <i>Le escribo para...</i>, <i>Me dirijo a usted para...</i></li>
<li>Vragen met de condicional of met <b>le ruego que</b> + subjuntivo: <i>Le ruego que me conteste. Le agradecería que me enviara...</i></li>
<li>Vaste formules: <i>Adjunto la factura. Quedo a la espera de su respuesta. Atentamente. Un cordial saludo.</i></li></ul>
<p>Onder vrienden is het omgekeerd: <b>tú</b>, korte zinnen en spreektaal.</p>
<table><tr><td>el trabajo</td><td><b>el curro</b></td></tr><tr><td>el dinero</td><td><b>la pasta</b></td></tr><tr><td>me gusta</td><td><b>me mola</b></td></tr><tr><td>muy bien, bonito</td><td><b>guay</b></td></tr></table>
<p>In Spanje zeg je sneller tú dan je in Nederland jij zegt, maar in een brief aan een onbekende blijft het usted. <i>Tío</i> en <i>tía</i> zijn onder vrienden "gast" en "meid".</p>`,
    lessons: [
      {
        w: [['estimado', 'geachte', { alt: ['beste', 'gewaardeerd'], n: 'Aanhef van een formele brief: Estimado señor, Estimada señora.' }], ['atentamente', 'hoogachtend', { alt: ['met vriendelijke groet', 'aandachtig'], n: 'Slot van een formele brief.' }], ['dirigirse', 'zich richten tot', { alt: ['zich wenden tot', 'zich begeven naar'], n: 'Me dirijo a usted para... = ik richt me tot u om...' }],
          ['rogar', 'verzoeken', { alt: ['smeken', 'dringend vragen'], n: 'Ruego, ruegas, ruega. Le ruego que + subjuntivo.' }], ['adjuntar', 'bijvoegen', { alt: ['meesturen', 'insluiten'], n: 'Adjunto la factura = bijgaand de factuur.' }], ['el asunto', 'de kwestie', { alt: ['het onderwerp', 'de zaak', 'de aangelegenheid'], n: 'Ook de onderwerpregel van een mail.' }]],
        s: [['Me dirijo a usted para solicitar el reembolso.', 'Ik richt me tot u om de terugbetaling aan te vragen.', { c: 'REGISTRO' }], ['Le ruego que me conteste cuanto antes.', 'Ik verzoek u me zo snel mogelijk te antwoorden.', { c: 'REGISTRO' }],
          ['Adjunto la factura y el recibo.', 'Bijgaand stuur ik de factuur en de bon.', { c: 'REGISTRO' }], ['Estimada señora: le escribo por el asunto del pedido.', 'Geachte mevrouw, ik schrijf u over de kwestie van de bestelling.', { c: 'REGISTRO', x: ['estimada'] }],
          ['Le agradecería que me enviara el documento.', 'Ik zou het op prijs stellen als u me het document stuurde.', { c: 'REGISTRO' }], ['Quedo a la espera de su respuesta. Atentamente, Ana.', 'Ik zie uw antwoord tegemoet. Hoogachtend, Ana.', { c: 'REGISTRO' }],
          ['¿Podría decirme a quién debo dirigirme?', 'Zou u me kunnen zeggen tot wie ik me moet wenden?', { c: 'REGISTRO' }]],
        c: [['Le ruego que me ___ el dinero.', 'devuelva', 'Ik verzoek u me het geld terug te geven.', ['devuelva', 'devuelve', 'devuelvas', 'devolver'], { c: 'REGISTRO', wrong: { devuelve: 'SUBJ', devuelvas: 'TU-USTED', devolver: 'SUBJ' }, why: 'Na le ruego que de subjuntivo, in de vorm van usted.' }],
          ['Estimado señor: ___ escribo para hacer una reclamación.', 'le', 'Geachte heer, ik schrijf u om een klacht in te dienen.', ['le', 'te', 'lo', 'se'], { c: 'REGISTRO', wrong: { te: 'TU-USTED', lo: 'IND-OBJ', se: 'IND-OBJ' }, why: 'Aan u is le.' }],
          ['Le agradecería que me ___ cuanto antes.', 'contestara', 'Ik zou het op prijs stellen als u me zo snel mogelijk antwoordde.', ['contestara', 'conteste', 'contestaras', 'contestaría'], { c: 'REGISTRO', wrong: { conteste: 'SUBJ-IMPF', contestaras: 'TU-USTED', 'contestaría': 'SUBJ-IMPF' }, why: 'Na de condicional agradecería volgt de imperfecto de subjuntivo.' }],
          ['Me ___ a usted para solicitar una beca.', 'dirijo', 'Ik richt me tot u om een beurs aan te vragen.', ['dirijo', 'dirigo', 'dirige', 'dirija'], { c: 'CONJ-STEM', wrong: { dirigo: 'CONJ-STEM', dirige: 'AGR-VERB', dirija: 'SUBJ' }, why: 'Voor de o schrijf je j: dirijo.' }]],
      },
      {
        w: [['la solicitud', 'de aanvraag', { alt: ['het verzoek', 'de sollicitatie'] }], ['comunicar', 'meedelen', { alt: ['mededelen', 'communiceren', 'doorgeven'], n: 'Le comunicamos que... = wij delen u mee dat...' }], ['el saludo', 'de groet', { alt: ['de begroeting'], n: 'Un saludo: slot van een mail.' }],
          ['cordial', 'hartelijk', { alt: ['vriendelijk', 'hartelijke'] }], ['a la mayor brevedad', 'zo spoedig mogelijk', { alt: ['zo snel mogelijk', 'op zeer korte termijn'], n: 'Formeel. Gewoon: cuanto antes.' }], ['el destinatario', 'de geadresseerde', { alt: ['de ontvanger'], n: 'Vrouw: la destinataria.' }]],
        s: [['Le comunicamos que su solicitud ha sido aceptada.', 'Wij delen u mee dat uw aanvraag is goedgekeurd.', { c: 'REGISTRO' }], ['Le envío un cordial saludo.', 'Ik stuur u een hartelijke groet.', { c: 'REGISTRO' }],
          ['Le ruego que me conteste a la mayor brevedad.', 'Ik verzoek u me zo spoedig mogelijk te antwoorden.', { c: 'REGISTRO' }], ['No está el nombre del destinatario en el paquete.', 'De naam van de geadresseerde staat niet op het pakket.'],
          ['Lamentamos comunicarle que no hay vacantes.', 'Het spijt ons u te moeten meedelen dat er geen vacatures zijn.', { c: 'REGISTRO', x: ['vacantes'] }], ['Adjunto mi solicitud para el puesto de camarero.', 'Bijgaand stuur ik mijn sollicitatie voor de functie van ober.', { c: 'REGISTRO' }],
          ['Les agradecería que solucionaran el problema a la mayor brevedad.', 'Ik zou het op prijs stellen als u het probleem zo spoedig mogelijk oploste.', { c: 'REGISTRO' }]],
        c: [['Le ruego que lo solucione a la mayor ___.', 'brevedad', 'Ik verzoek u het zo spoedig mogelijk op te lossen.', ['brevedad', 'tiempo', 'pronto', 'antes'], { c: 'FRASE', wrong: { tiempo: 'FRASE', pronto: 'FRASE', antes: 'FRASE' }, why: 'De vaste formule is a la mayor brevedad.' }],
          ['Lamentamos ___ que el vuelo ha sido cancelado.', 'comunicarle', 'Het spijt ons u te moeten meedelen dat de vlucht geannuleerd is.', ['comunicarle', 'comunicarte', 'comunicarlo'], { c: 'REGISTRO', wrong: { comunicarte: 'TU-USTED', comunicarlo: 'IND-OBJ' }, why: 'In een formeel bericht usted, en aan u is le.' }],
          ['Un cordial ___, María.', 'saludo', 'Met hartelijke groet, María.', ['saludo', 'beso', 'hola', 'adiós'], { c: 'REGISTRO', wrong: { beso: 'REGISTRO', hola: 'REGISTRO', 'adiós': 'REGISTRO' }, why: 'Een formeel bericht sluit je af met un cordial saludo.' }],
          ['Su solicitud ha sido ___.', 'aceptada', 'Uw aanvraag is goedgekeurd.', ['aceptada', 'aceptado', 'aceptadas', 'aceptar'], { c: 'PASIVA', wrong: { aceptado: 'PASIVA', aceptadas: 'PASIVA', aceptar: 'PASIVA' }, why: 'Het deelwoord richt zich naar la solicitud.' }]],
      },
      {
        w: [['guay', 'gaaf', { alt: ['tof', 'cool', 'leuk', 'vet'], n: 'Spreektaal. Verandert niet: una casa guay.' }], ['molar', 'tof zijn', { alt: ['gaaf zijn', 'bevallen', 'leuk vinden'], n: 'Spreektaal, werkt als gustar: me mola = ik vind het tof.' }], ['el curro', 'het werk (spreektaal)', { alt: ['het werk', 'de baan', 'het baantje'], n: 'Spreektaal voor el trabajo.' }],
          ['la pasta', 'de poen', { alt: ['het geld', 'de pasta'], n: 'Spreektaal voor el dinero.' }], ['flipar', 'versteld staan', { alt: ['uit je dak gaan', 'het niet geloven', 'gek zijn op'], n: 'Spreektaal. Vas a flipar = je gaat het niet geloven.' }], ['majo', 'sympathiek', { alt: ['aardig', 'leuk', 'aardige'], n: 'Spreektaal, veel gebruikt in Spanje.' }]],
        s: [['¡Qué guay tu móvil nuevo!', 'Wat een gave nieuwe mobiel heb je!', { c: 'REGISTRO' }], ['Me mola mucho tu chaqueta.', 'Ik vind je jas heel tof.', { c: 'REGISTRO' }],
          ['Estoy harto del curro, tío.', 'Ik ben het werk zat, gast.', { c: 'REGISTRO' }], ['No tengo pasta para salir esta noche.', 'Ik heb geen poen om vanavond uit te gaan.', { c: 'REGISTRO' }],
          ['Vas a flipar cuando veas el piso.', 'Je gaat het niet geloven als je het appartement ziet.', { c: 'REGISTRO' }], ['Tu compañero de piso es muy majo.', 'Je huisgenoot is erg aardig.', { c: 'REGISTRO' }],
          ['Con mis amigos digo curro, pero con mi jefa digo trabajo.', 'Tegen mijn vrienden zeg ik curro, maar tegen mijn bazin zeg ik trabajo.', { c: 'REGISTRO' }]],
        c: [['¡Qué ___ tu casa, tía!', 'guay', 'Tegen een vriendin: wat een gaaf huis heb je, meid!', ['guay', 'estimada', 'cordial', 'atentamente'], { c: 'REGISTRO', wrong: { estimada: 'REGISTRO', cordial: 'REGISTRO', atentamente: 'REGISTRO' }, why: 'Onder vrienden: guay. De andere drie horen in een brief.' }],
          ['___ señora García:', 'Estimada', 'Aanhef van een formele brief: Geachte mevrouw García,', ['Estimada', 'Hola', 'Oye', 'Tía'], { c: 'REGISTRO', wrong: { hola: 'REGISTRO', oye: 'REGISTRO', 'tía': 'REGISTRO' }, why: 'Een formele brief begint met Estimado of Estimada.' }],
          ['A mí me ___ los coches antiguos.', 'molan', "Ik vind oude auto's tof.", ['molan', 'mola', 'molo', 'molamos'], { c: 'GUSTAR', wrong: { mola: 'GUSTAR', molo: 'GUSTAR', molamos: 'GUSTAR' }, why: 'Molar werkt als gustar: bij een meervoud molan.' }],
          ['¿___ darme un día libre, por favor?', 'Podría', 'Tegen een baas die je met u aanspreekt: zou u me een vrije dag kunnen geven?', ['Podría', 'Puedes', 'Podrías', 'Podéis'], { c: 'REGISTRO', wrong: { puedes: 'TU-USTED', 'podrías': 'TU-USTED', 'podéis': 'TU-USTED' }, why: 'Beleefd en met usted: podría.' }]],
      },
    ],
    dialog: {
      title: 'Een klachtbrief',
      lines: [['Tom', 'Ana, échame una mano. Tengo que escribir una reclamación y no sé cómo empezar.', 'Ana, help me even. Ik moet een klacht schrijven en ik weet niet hoe ik moet beginnen.'], ['Ana', 'A ver qué tienes. «Hola, mi maleta no ha llegado y estoy flipando.» ¡Tom, no!', 'Laat eens zien wat je hebt. "Hoi, mijn koffer is niet aangekomen en ik weet niet wat ik meemaak." Tom, nee!'],
        ['Tom', '¿Qué pasa? Así hablas tú.', 'Wat is er? Zo praat jij ook.'], ['Ana', 'Contigo, sí. En una carta a una empresa se empieza con «Estimados señores:».', 'Met jou wel. Een brief aan een bedrijf begin je met "Geachte heer, mevrouw".'],
        ['Tom', 'Vale. ¿Y luego?', 'Oké. En dan?'], ['Ana', '«Me dirijo a ustedes para comunicarles que mi maleta no ha llegado. Adjunto el billete.»', '"Ik richt me tot u om u mee te delen dat mijn koffer niet is aangekomen. Bijgaand het ticket."'],
        ['Tom', '¿Y cómo pido la pasta? Perdón, el dinero.', 'En hoe vraag ik om de poen? Sorry, het geld.'], ['Ana', '«Les ruego que me devuelvan el dinero a la mayor brevedad. Atentamente, Tom.»', '"Ik verzoek u me het geld zo spoedig mogelijk terug te betalen. Hoogachtend, Tom."']],
      q: [['Wat is er mis met de eerste versie van Tom?', ['Hij is te informeel voor een brief', 'Er staan spelfouten in', 'Hij is te lang'], 0], ['Hoe sluit je een formele brief af?', ['Un abrazo', 'Atentamente', 'Hasta luego'], 1]],
    },
  },
  {
    id: 82, title: 'Zo zeg je dat', goal: 'Uitdrukkingen gebruiken die je niet letterlijk kunt vertalen, met alles van B2 erbij',
    intro: `<p>Een <b>uitdrukking</b> leer je als geheel. Woord voor woord vertalen levert onzin op, in beide richtingen.</p>
<table><tr><td>meter la pata</td><td>"de poot erin steken"</td><td>een blunder begaan</td></tr><tr><td>tomar el pelo</td><td>"het haar nemen"</td><td>voor de gek houden</td></tr><tr><td>ser pan comido</td><td>"gegeten brood zijn"</td><td>een eitje zijn</td></tr><tr><td>ir al grano</td><td>"naar de korrel gaan"</td><td>ter zake komen</td></tr></table>
<ul><li>Het werkwoord vervoeg je gewoon: <i>metí la pata, no me tomes el pelo</i>.</li>
<li>Het bijvoeglijk naamwoord past zich aan: <i>Ana está hecha polvo</i>.</li>
<li>De rest ligt vast. <i>Meter el pie</i> bestaat niet.</li>
<li>De meeste uitdrukkingen zijn informeel. In een formele brief gebruik je ze niet.</li></ul>
<p>In deze unit komt ook de grammatica van B2 terug: de subjuntivo in het verleden, de zinnen met si, de indirecte rede en de samengestelde tijden.</p>`,
    lessons: [
      {
        w: [['meter la pata', 'een blunder begaan', { alt: ['een flater slaan', 'de mist ingaan', 'het verknallen'], n: 'Letterlijk: de poot erin steken.' }], ['tomar el pelo', 'voor de gek houden', { alt: ['in de maling nemen', 'beetnemen', 'voor de mal houden'], n: 'Me estás tomando el pelo = je houdt me voor de gek.' }], ['echar una mano', 'een handje helpen', { alt: ['helpen', 'bijspringen', 'een handje toesteken'] }],
          ['estar hecho polvo', 'kapot zijn', { alt: ['bekaf zijn', 'doodop zijn', 'er helemaal doorheen zitten'], n: 'Een vrouw zegt: estoy hecha polvo.' }], ['costar un ojo de la cara', 'een fortuin kosten', { alt: ['een rib uit je lijf kosten', 'peperduur zijn'], n: 'Letterlijk: een oog uit je gezicht kosten.' }], ['dar la lata', 'zeuren', { alt: ['lastigvallen', 'vervelend doen', 'aan je hoofd zeuren'] }]],
        s: [['Metí la pata: le pregunté por su marido y se han divorciado.', 'Ik heb een blunder begaan: ik vroeg naar haar man en ze zijn gescheiden.', { c: 'FRASE' }], ['¿Me estás tomando el pelo?', 'Hou je me voor de gek?', { c: 'FRASE' }],
          ['Si me hubieras echado una mano, habríamos terminado antes.', 'Als je me een handje geholpen had, waren wij eerder klaar geweest.', { c: 'SI-IRREAL' }], ['Estoy hecho polvo: he trabajado doce horas.', 'Ik ben kapot: ik heb twaalf uur gewerkt.', { c: 'FRASE' }],
          ['Ese cochazo le habrá costado un ojo de la cara.', 'Die bak zal hem wel een fortuin gekost hebben.', { c: 'COMP-TENSE' }], ['Los niños llevan toda la tarde dando la lata.', 'De kinderen zijn de hele middag al aan het zeuren.', { c: 'FRASE' }],
          ['Ojalá no hubiera metido la pata en la entrevista.', 'Had ik maar geen blunder begaan in het sollicitatiegesprek.', { c: 'SUBJ-COMP' }]],
        c: [['Creo que he metido la ___.', 'pata', 'Ik geloof dat ik een blunder heb begaan.', ['pata', 'pierna', 'mano', 'cabeza'], { c: 'FRASE', wrong: { pierna: 'FRASE', mano: 'FRASE', cabeza: 'FRASE' } }],
          ['No me tomes el ___.', 'pelo', 'Hou me niet voor de gek.', ['pelo', 'ojo', 'brazo', 'pie'], { c: 'FRASE', wrong: { ojo: 'FRASE', brazo: 'FRASE', pie: 'FRASE' } }],
          ['¿Me echas una ___ con la mudanza?', 'mano', 'Help je me een handje met de verhuizing?', ['mano', 'pata', 'pierna', 'cabeza'], { c: 'FRASE', wrong: { pata: 'FRASE', pierna: 'FRASE', cabeza: 'FRASE' } }],
          ['El piso nos costó un ___ de la cara.', 'ojo', 'Het appartement kostte ons een fortuin.', ['ojo', 'pelo', 'brazo', 'pie'], { c: 'FRASE', wrong: { pelo: 'FRASE', brazo: 'FRASE', pie: 'FRASE' } }]],
      },
      {
        w: [['no tener pelos en la lengua', 'geen blad voor de mond nemen', { alt: ['zeggen waar het op staat', 'er geen doekjes om winden'] }], ['ser pan comido', 'een eitje zijn', { alt: ['een fluitje van een cent zijn', 'heel makkelijk zijn', 'kinderspel zijn'] }], ['estar en las nubes', 'met je hoofd in de wolken zitten', { alt: ['er niet bij zijn', 'zitten te dromen', 'afwezig zijn'] }],
          ['quedarse en blanco', 'een black-out krijgen', { alt: ['het niet meer weten', 'dichtklappen', 'blokkeren'] }], ['ir al grano', 'ter zake komen', { alt: ['to the point komen', 'er niet omheen draaien'] }], ['tener mala pata', 'pech hebben', { alt: ['ongeluk hebben', 'een pechvogel zijn'], n: '¡Qué mala pata! = wat een pech!' }]],
        s: [['Mi abuela no tiene pelos en la lengua: dice lo que piensa.', 'Mijn oma neemt geen blad voor de mond: ze zegt wat ze denkt.', { c: 'FRASE' }], ['El examen fue pan comido.', 'Het examen was een eitje.', { c: 'FRASE' }],
          ['Perdona, estaba en las nubes. ¿Qué decías?', 'Sorry, ik was er even niet bij. Wat zei je?', { c: 'FRASE' }], ['Me quedé en blanco en la entrevista.', 'Ik kreeg een black-out tijdens het sollicitatiegesprek.', { c: 'FRASE' }],
          ['Vamos al grano: ¿cuánto cuesta?', 'Laten wij ter zake komen: hoeveel kost het?', { c: 'FRASE' }], ['¡Qué mala pata! Se ha puesto a llover justo ahora.', 'Wat een pech! Het is net nu gaan regenen.', { c: 'FRASE' }],
          ['Si no hubiera estado en las nubes, no me habría quedado en blanco.', 'Als ik er met mijn hoofd bij was geweest, had ik geen black-out gekregen.', { c: 'SI-IRREAL' }]],
        c: [['Dice todo lo que piensa: no tiene pelos en la ___.', 'lengua', 'Ze zegt alles wat ze denkt: ze neemt geen blad voor de mond.', ['lengua', 'cabeza', 'mano', 'garganta'], { c: 'FRASE', wrong: { cabeza: 'FRASE', mano: 'FRASE', garganta: 'FRASE' } }],
          ['Para ella, el inglés es pan ___.', 'comido', 'Voor haar is Engels een eitje.', ['comido', 'comer', 'caliente', 'fresco'], { c: 'FRASE', wrong: { comer: 'FRASE', caliente: 'FRASE', fresco: 'FRASE' } }],
          ['En el examen me quedé en ___.', 'blanco', 'Bij het examen kreeg ik een black-out.', ['blanco', 'negro', 'nada', 'las nubes'], { c: 'FRASE', wrong: { negro: 'FRASE', nada: 'FRASE', 'las nubes': 'FRASE' } }],
          ['No tengo tiempo: ve al ___.', 'grano', 'Ik heb geen tijd: kom ter zake.', ['grano', 'punto', 'final', 'camino'], { c: 'FRASE', wrong: { punto: 'FRASE', final: 'FRASE', camino: 'FRASE' } }]],
      },
      {
        w: [['ponerse las pilas', 'aan de slag gaan', { alt: ['de handen uit de mouwen steken', 'er vaart achter zetten', 'wakker worden'], n: 'Letterlijk: je batterijen erin doen.' }], ['pasarlo bien', 'het naar je zin hebben', { alt: ['het leuk hebben', 'plezier hebben', 'zich vermaken'], n: 'Lo pasé genial = ik had het geweldig.' }], ['hacer la vista gorda', 'door de vingers zien', { alt: ['een oogje dichtknijpen', 'doen alsof je niets ziet'] }],
          ['dar en el clavo', 'de spijker op de kop slaan', { alt: ['raak schieten', 'het bij het rechte eind hebben'] }], ['estar hasta las narices', 'het spuugzat zijn', { alt: ['er schoon genoeg van hebben', 'het helemaal zat zijn'], n: 'Estar hasta las narices de algo.' }], ['a lo hecho, pecho', 'gedane zaken nemen geen keer', { alt: ['wat gebeurd is, is gebeurd', 'niet zeuren, doorgaan'] }]],
        s: [['Si quieres aprobar, tendrás que ponerte las pilas.', 'Als je wilt slagen, zul je aan de slag moeten.', { c: 'FRASE' }], ['Lo pasamos muy bien en tu fiesta.', 'Wij hebben het erg naar onze zin gehad op je feest.', { c: 'FRASE' }],
          ['El profesor hizo la vista gorda cuando llegué tarde.', 'De leraar zag het door de vingers toen ik te laat kwam.', { c: 'FRASE' }], ['Has dado en el clavo: ese era el problema.', 'Je hebt de spijker op de kop geslagen: dat was het probleem.', { c: 'FRASE' }],
          ['Estoy hasta las narices de que me tomen el pelo.', 'Ik ben het spuugzat dat ze me voor de gek houden.', { c: 'SUBJ' }], ['Metí la pata, pero a lo hecho, pecho.', 'Ik heb een blunder begaan, maar gedane zaken nemen geen keer.', { c: 'FRASE' }],
          ['Me dijo que me pusiera las pilas o me quedaría sin trabajo.', 'Hij zei me dat ik aan de slag moest of dat ik mijn baan zou kwijtraken.', { c: 'INDIR-PAST' }]],
        c: [['Tienes que ponerte las ___.', 'pilas', 'Je moet aan de slag.', ['pilas', 'baterías', 'luces', 'manos'], { c: 'FRASE', wrong: { 'baterías': 'FRASE', luces: 'FRASE', manos: 'FRASE' } }],
          ['Estoy hasta las ___ de este ruido.', 'narices', 'Ik ben dit lawaai spuugzat.', ['narices', 'ojos', 'manos', 'piernas'], { c: 'FRASE', wrong: { ojos: 'FRASE', manos: 'FRASE', piernas: 'FRASE' } }],
          ['¡Que lo ___ bien en la fiesta!', 'paséis', 'Veel plezier op het feest!', ['paséis', 'pasáis', 'pasad', 'pasaréis'], { c: 'SUBJ', wrong: { 'pasáis': 'SUBJ', pasad: 'IMPER', 'pasaréis': 'SUBJ' }, why: 'Een wens met que krijgt de subjuntivo.' }],
          ['A lo hecho, ___.', 'pecho', 'Gedane zaken nemen geen keer.', ['pecho', 'hecho', 'derecho', 'corazón'], { c: 'FRASE', wrong: { hecho: 'FRASE', derecho: 'FRASE', 'corazón': 'FRASE' } }]],
      },
    ],
    dialog: {
      title: 'Wat een dag',
      lines: [['Luis', 'Estoy hecho polvo. Hoy he metido la pata en el curro.', 'Ik ben kapot. Vandaag heb ik een blunder begaan op het werk.'], ['María', '¿Qué ha pasado? Ve al grano.', 'Wat is er gebeurd? Kom ter zake.'],
        ['Luis', 'Tenía que hablar delante de los socios y me quedé en blanco.', 'Ik moest praten voor de vennoten en ik kreeg een black-out.'], ['María', '¡Qué mala pata! ¿Y tu jefa qué dijo?', 'Wat een pech! En wat zei je bazin?'],
        ['Luis', 'Que no pasaba nada, pero que me pusiera las pilas para la próxima vez.', 'Dat het niet erg was, maar dat ik voor de volgende keer aan de slag moest.'], ['María', 'Entonces ha hecho la vista gorda. Si hubiera sido mi jefe, me habría despedido.', 'Dan heeft ze het door de vingers gezien. Als het mijn baas was geweest, had hij me ontslagen.'],
        ['Luis', 'Ojalá lo hubiera preparado mejor. Estaba en las nubes toda la semana.', 'Had ik het maar beter voorbereid. Ik was er de hele week niet bij met mijn hoofd.'], ['María', 'A lo hecho, pecho. Vamos a tomar algo y lo pasamos bien un rato.', 'Gedane zaken nemen geen keer. Wij gaan iets drinken en maken het even gezellig.']],
      q: [['Wat ging er mis bij Luis?', ['Hij kwam te laat', 'Hij kreeg een black-out tijdens zijn praatje', 'Hij werd ontslagen'], 1], ['Wat betekent "a lo hecho, pecho"?', ['Gedane zaken nemen geen keer', 'Doe je best', 'Dat heb je goed gedaan'], 0]],
    },
  },
];

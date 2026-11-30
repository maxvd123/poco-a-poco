// Units 23 tot en met 40 (A2). Zelfde opbouw als a1a.js.
export default [
  {
    id: 23, title: 'Leren en volhouden', goal: 'Vertellen hoe lang je al Spaans leert en wat je lastig vindt',
    intro: `<p>Eerst het presens opfrissen. Twee soorten onregelmatige vormen moet je paraat hebben:</p>
<ul><li>De klinker van de stam verandert: <i>rep<b>i</b>to</i> (repetir), <i>rec<b>ue</b>rdo</i> (recordar). Niet bij nosotros en vosotros: <i>repetimos, recordamos</i>.</li>
<li>Alleen de ik-vorm wijkt af: <i>digo</i> (decir), <i>doy</i> (dar), <i>traduzco</i> (traducir).</li></ul>
<p><b>Desde hace</b> + tijdsduur zegt hoe lang iets al bezig is. Het werkwoord staat in het presens, net als in het Nederlands: <i>Estudio español desde hace un año</i> (ik leer al een jaar Spaans).</p>
<p><b>Me cuesta</b> betekent "het kost mij moeite". Het werkt als gustar: <i>me cuesta la gramática</i>, <i>me cuestan las preguntas</i>, <i>a Tom le cuesta hablar</i>.</p>`,
    lessons: [
      {
        w: [['el idioma', 'de taal', { n: 'Eindigt op -a, maar is mannelijk.' }], ['la gramática', 'de grammatica'], ['el ejercicio', 'de oefening', { alt: ['de opgave', 'opgave', 'de opdracht'] }],
          ['repetir', 'herhalen', { n: 'Repito, repites, repite.' }], ['recordar', 'onthouden', { alt: ['zich herinneren', 'herinneren', 'nog weten'], n: 'Recuerdo, recuerdas, recuerda.' }], ['difícil', 'moeilijk', { alt: ['lastig', 'moeilijke'] }]],
        s: [['Aprendo un idioma nuevo.', 'Ik leer een nieuwe taal.'], ['La gramática española es difícil.', 'De Spaanse grammatica is moeilijk.'], ['Hago un ejercicio todos los días.', 'Ik maak elke dag een oefening.'],
          ['Repito las palabras nuevas.', 'Ik herhaal de nieuwe woorden.', { c: 'CONJ-STEM', x: ['palabras', 'nuevas'] }], ['No recuerdo la palabra.', 'Ik weet het woord niet meer.', { c: 'CONJ-STEM' }],
          ['¿Puedes repetir la pregunta?', 'Kun je de vraag herhalen?'], ['Recordamos muchas palabras.', 'Wij onthouden veel woorden.', { x: ['muchas', 'palabras'] }]],
        c: [['Yo ___ la palabra.', 'repito', 'Ik herhaal het woord.', ['repito', 'repeto', 'repite'], { c: 'CONJ-STEM', wrong: { repeto: 'CONJ-STEM', repite: 'AGR-VERB' }, why: 'Bij repetir wordt de e een i: repito, repites, repite.' }],
          ['¿Tú ___ mi nombre?', 'recuerdas', 'Weet jij mijn naam nog?', ['recuerdas', 'recordas', 'recuerda'], { c: 'CONJ-STEM', wrong: { recordas: 'CONJ-STEM', recuerda: 'AGR-VERB' }, why: 'Bij recordar wordt de o een ue: recuerdo, recuerdas.' }],
          ['Nosotros ___ el ejercicio.', 'repetimos', 'Wij herhalen de oefening.', ['repetimos', 'repitimos', 'repiten'], { c: 'CONJ-STEM', wrong: { repitimos: 'CONJ-STEM', repiten: 'AGR-VERB' }, why: 'Bij nosotros verandert de stam niet: repetimos.' }],
          ['___ idioma es bonito.', 'El', 'De taal is mooi.', ['El', 'La'], { c: 'GEN-ART', why: 'Idioma eindigt op -a, maar is mannelijk: el idioma.' }]],
      },
      {
        w: [['desde hace', 'sinds (zo lang al)', { alt: ['sinds', 'al', 'sedert'], n: 'Met een tijdsduur: desde hace un año = al een jaar.' }], ['¿cuánto tiempo?', 'hoe lang?', { alt: ['hoe lang', 'hoeveel tijd'] }], ['el mes', 'de maand'],
          ['me cuesta', 'ik vind het moeilijk', { alt: ['het kost me moeite', 'het kost mij moeite', 'ik heb er moeite mee', 'ik heb moeite met'], n: 'Werkt als gustar: me cuesta, te cuesta, le cuesta.' }],
          ['fácil', 'makkelijk', { alt: ['gemakkelijk', 'eenvoudig', 'makkelijke'] }], ['la pronunciación', 'de uitspraak']],
        s: [['Estudio español desde hace un año.', 'Ik leer al een jaar Spaans.', { c: 'PREP' }], ['¿Desde hace cuánto tiempo vives aquí?', 'Hoe lang woon je hier al?'],
          ['Vivo en Madrid desde hace seis meses.', 'Ik woon al zes maanden in Madrid.', { c: 'PREP', x: ['meses'] }], ['Me cuesta la pronunciación.', 'Ik vind de uitspraak moeilijk.', { c: 'GUSTAR' }],
          ['Me cuesta entender a la gente.', 'Ik heb moeite om de mensen te verstaan.', { c: 'GUSTAR' }], ['El español es fácil para mí.', 'Spaans is makkelijk voor mij.'],
          ['¿Te cuesta la gramática?', 'Vind je de grammatica moeilijk?', { c: 'GUSTAR' }]],
        c: [['Vivo aquí ___ dos años.', 'desde hace', 'Ik woon hier al twee jaar.', ['desde hace', 'desde', 'por'], { c: 'PREP', wrong: { desde: 'PREP', por: 'PREP' }, why: 'Bij een tijdsduur is het desde hace. Desde alleen hoort bij een beginpunt: desde el lunes.' }],
          ['Me ___ las preguntas.', 'cuestan', 'Ik vind de vragen moeilijk.', ['cuestan', 'cuesta', 'cuesto'], { c: 'GUSTAR', wrong: { cuesta: 'GUSTAR', cuesto: 'GUSTAR' }, why: 'Net als bij gustar: er staat een meervoud achter, dus cuestan.' }],
          ['A Tom ___ cuesta hablar.', 'le', 'Tom vindt praten moeilijk.', ['le', 'se', 'lo'], { c: 'GUSTAR', wrong: { se: 'GUSTAR', lo: 'GUSTAR' }, why: 'De persoon is me, te of le: a Tom le cuesta.' }],
          ['Me cuesta ___ español.', 'hablar', 'Ik vind Spaans praten moeilijk.', ['hablar', 'hablo', 'hablando'], { c: 'GUSTAR', wrong: { hablo: 'GUSTAR', hablando: 'GUSTAR' }, why: 'Na me cuesta komt het hele werkwoord.' }]],
      },
      {
        w: [['decir', 'zeggen', { n: 'Digo, dices, dice, decimos, decís, dicen.' }], ['dar', 'geven', { n: 'Doy, das, da, damos, dais, dan.' }], ['traducir', 'vertalen', { n: 'Traduzco, traduces, traduce.' }],
          ['la frase', 'de zin'], ['el error', 'de fout', { alt: ['de vergissing', 'vergissing'] }], ['la duda', 'de twijfel', { alt: ['de vraag', 'vraag'], n: 'Tengo una duda = ik heb een vraag.' }]],
        s: [['¿Qué dices? No entiendo.', 'Wat zeg je? Ik begrijp het niet.'], ['Digo la frase otra vez.', 'Ik zeg de zin nog een keer.', { c: 'CONJ-STEM' }], ['El profesor da la clase en español.', 'De leraar geeft de les in het Spaans.'],
          ['No traduzco las frases, pienso en español.', 'Ik vertaal de zinnen niet, ik denk in het Spaans.', { c: 'CONJ-STEM', x: ['frases'] }], ['Tengo una duda.', 'Ik heb een vraag.'],
          ['¿Me das tu número?', 'Geef je me je nummer?'], ['Hay dos errores en la frase.', 'Er staan twee fouten in de zin.', { x: ['errores'] }]],
        c: [['Yo ___ la respuesta.', 'digo', 'Ik zeg het antwoord.', ['digo', 'dico', 'dice'], { c: 'CONJ-STEM', wrong: { dico: 'CONJ-STEM', dice: 'AGR-VERB' } }],
          ['Yo ___ la frase.', 'traduzco', 'Ik vertaal de zin.', ['traduzco', 'traduco', 'traduce'], { c: 'CONJ-STEM', wrong: { traduco: 'CONJ-STEM', traduce: 'AGR-VERB' }, why: 'Werkwoorden op -ducir krijgen bij yo -zco: traduzco, conduzco.' }],
          ['Yo te ___ mi libro.', 'doy', 'Ik geef jou mijn boek.', ['doy', 'do', 'da'], { c: 'CONJ-STEM', wrong: { do: 'CONJ-STEM', da: 'AGR-VERB' } }],
          ['¿Qué ___ tú?', 'dices', 'Wat zeg jij?', ['dices', 'deces', 'dice'], { c: 'CONJ-STEM', wrong: { deces: 'CONJ-STEM', dice: 'AGR-VERB' } }]],
      },
      {
        w: [['trece', 'dertien', { alt: ['13'] }], ['catorce', 'veertien', { alt: ['14'] }], ['quince', 'vijftien', { alt: ['15'] }], ['dieciséis', 'zestien', { alt: ['16'] }],
          ['diecisiete', 'zeventien', { alt: ['17'] }], ['dieciocho', 'achttien', { alt: ['18'] }], ['diecinueve', 'negentien', { alt: ['19'] }]],
        s: [['Diez y tres son trece.', 'Tien en drie is dertien.', { c: 'NUM' }], ['Mi hermana tiene dieciocho años.', 'Mijn zus is achttien jaar.', { c: 'NUM' }],
          ['Hay catorce estudiantes en la clase.', 'Er zitten veertien studenten in de klas.', { c: 'NUM', x: ['estudiantes'] }], ['Vivo en el número dieciséis.', 'Ik woon op nummer zestien.', { c: 'NUM' }],
          ['El autobús diecinueve va al centro.', 'Bus negentien gaat naar het centrum.', { c: 'NUM' }], ['Tengo quince ejercicios para mañana.', 'Ik heb vijftien oefeningen voor morgen.', { c: 'NUM', x: ['ejercicios'] }],
          ['Mi hijo tiene diecisiete años.', 'Mijn zoon is zeventien jaar.', { c: 'NUM' }]],
        c: [['Diez y cinco son ___.', 'quince', 'Tien en vijf is vijftien.', ['quince', 'cincuenta', 'cinco'], { c: 'NUM', wrong: { cincuenta: 'NUM', cinco: 'NUM' }, why: 'Quince = 15, cincuenta = 50.' }],
          ['Mi hijo tiene ___ años.', 'trece', 'Mijn zoon is dertien jaar.', ['trece', 'treinta', 'tres'], { c: 'NUM', wrong: { treinta: 'NUM', tres: 'NUM' }, why: 'Trece = 13, treinta = 30.' }],
          ['Doce y dos son ___.', 'catorce', 'Twaalf en twee is veertien.', ['catorce', 'cuarenta', 'cuatro'], { c: 'NUM', wrong: { cuarenta: 'NUM', cuatro: 'NUM' } }],
          ['Diez y seis son ___.', 'dieciséis', 'Tien en zes is zestien.', ['dieciséis', 'diez y seis', 'diecisiete'], { c: 'NUM', wrong: { 'diez y seis': 'NUM', diecisiete: 'NUM' }, why: 'Zestien tot en met negentien schrijf je aan elkaar: dieciséis, met accent.' }]],
      },
    ],
    dialog: {
      title: 'Al een jaar Spaans',
      lines: [['María', 'Tom, ¿desde hace cuánto tiempo estudias español?', 'Tom, hoe lang leer je al Spaans?'], ['Tom', 'Desde hace un año. Hago ejercicios todos los días.', 'Al een jaar. Ik maak elke dag oefeningen.'],
        ['María', '¡Hablas muy bien! ¿Qué te cuesta más?', 'Je spreekt heel goed! Wat vind je het moeilijkst?'], ['Tom', 'Me cuesta la pronunciación. Y no recuerdo todas las palabras.', 'Ik vind de uitspraak moeilijk. En ik onthoud niet alle woorden.'],
        ['María', '¿Traduces las frases?', 'Vertaal je de zinnen?'], ['Tom', 'A veces. Pero mi profesor dice: «Piensa en español».', 'Soms. Maar mijn leraar zegt: "Denk in het Spaans."'],
        ['María', 'Vale. Si tienes una duda, te ayudo.', 'Oké. Als je een vraag hebt, help ik je.']],
      q: [['Hoe lang leert Tom al Spaans?', ['Een maand', 'Een jaar', 'Twee jaar'], 1], ['Wat vindt Tom het moeilijkst?', ['De grammatica', 'De uitspraak', 'Vertalen'], 1]],
    },
  },
  {
    id: 24, title: 'Levensverhalen 1', goal: 'Vertellen wat je gisteren of vorig jaar deed, met de indefinido',
    intro: `<p>De <b>indefinido</b> is de verleden tijd voor wat afgesloten is: gisteren, vorige week, vorig jaar.</p>
<table><tr><td></td><td>hablar</td><td>comer, vivir</td></tr><tr><td>yo</td><td>habl<b>é</b></td><td>com<b>í</b></td></tr><tr><td>tú</td><td>habl<b>aste</b></td><td>com<b>iste</b></td></tr><tr><td>él, ella</td><td>habl<b>ó</b></td><td>com<b>ió</b></td></tr>
<tr><td>nosotros</td><td>habl<b>amos</b></td><td>com<b>imos</b></td></tr><tr><td>vosotros</td><td>habl<b>asteis</b></td><td>com<b>isteis</b></td></tr><tr><td>ellos</td><td>habl<b>aron</b></td><td>com<b>ieron</b></td></tr></table>
<ul><li>Het accent maakt het verschil: <i>hablo</i> = ik praat, <i>habló</i> = hij praatte.</li>
<li>Bij nosotros zijn -ar en -ir gelijk aan het presens: <i>hablamos, vivimos</i>. De tijdsbepaling zegt welke tijd het is.</li>
<li>Om de klank te houden verandert de spelling bij yo: <i>llegué, busqué, empecé</i>.</li>
<li><b>Hace</b> + tijd = geleden: <i>hace un mes</i>.</li></ul>`,
    lessons: [
      {
        w: [['ayer', 'gisteren'], ['anoche', 'gisteravond', { alt: ['vannacht', 'afgelopen nacht', 'gisternacht'] }], ['la semana pasada', 'vorige week', { alt: ['afgelopen week'] }], ['el año pasado', 'vorig jaar', { alt: ['afgelopen jaar'] }],
          ['hace un mes', 'een maand geleden'], ['llegar', 'aankomen', { alt: ['komen', 'arriveren'], n: 'Indefinido: llegué, llegaste, llegó.' }], ['el día', 'de dag', { n: 'Eindigt op -a, maar is mannelijk.' }]],
        s: [['Ayer trabajé mucho.', 'Gisteren heb ik veel gewerkt.', { c: 'PRET' }], ['Anoche cenamos en casa.', 'Gisteravond hebben wij thuis gegeten.', { c: 'PRET' }], ['El año pasado viajé a España.', 'Vorig jaar ben ik naar Spanje gereisd.', { c: 'PRET' }],
          ['¿Estudiaste ayer?', 'Heb je gisteren gestudeerd?', { c: 'PRET' }], ['Ana compró un coche la semana pasada.', 'Ana heeft vorige week een auto gekocht.', { c: 'PRET' }],
          ['Mis padres visitaron Madrid hace un mes.', 'Mijn ouders hebben een maand geleden Madrid bezocht.', { c: 'PRET' }], ['Ayer llegué tarde a la oficina.', 'Gisteren kwam ik laat op kantoor.', { c: 'PRET' }]],
        c: [['Ayer yo ___ en casa.', 'trabajé', 'Gisteren heb ik thuis gewerkt.', ['trabajé', 'trabajo', 'trabajó'], { c: 'PRET', wrong: { trabajo: 'PRET', 'trabajó': 'AGR-VERB' }, why: 'Yo krijgt -é: trabajé. Trabajó is de vorm voor él en ella.' }],
          ['Ana ___ un libro ayer.', 'compró', 'Ana heeft gisteren een boek gekocht.', ['compró', 'compro', 'compré'], { c: 'PRET', wrong: { compro: 'ACCENT', 'compré': 'AGR-VERB' }, why: 'Compró met accent is "zij kocht". Compro zonder accent is "ik koop".' }],
          ['¿Vosotros ___ a María ayer?', 'llamasteis', 'Hebben jullie María gisteren gebeld?', ['llamasteis', 'llamáis', 'llamaste'], { c: 'PRET', wrong: { 'llamáis': 'PRET', llamaste: 'AGR-VERB' } }],
          ['Yo ___ a las diez.', 'llegué', 'Ik kwam om tien uur aan.', ['llegué', 'llegé', 'llegó'], { c: 'PRET', wrong: { 'llegé': 'PRET', 'llegó': 'AGR-VERB' }, why: 'Voor de é komt een u om de g hard te houden: llegué.' }]],
      },
      {
        w: [['nacer', 'geboren worden', { n: 'Nací = ik ben geboren.' }], ['crecer', 'opgroeien', { alt: ['groeien'] }], ['la universidad', 'de universiteit'], ['el pueblo', 'het dorp'],
          ['mudarse', 'verhuizen', { n: 'Me mudé = ik ben verhuisd.' }], ['la vida', 'het leven']],
        s: [['Nací en un pueblo pequeño.', 'Ik ben in een klein dorp geboren.', { c: 'PRET' }], ['Crecí en Madrid.', 'Ik ben in Madrid opgegroeid.', { c: 'PRET' }], ['¿Dónde naciste?', 'Waar ben je geboren?', { c: 'PRET' }],
          ['Mi abuelo vivió en Barcelona.', 'Mijn opa heeft in Barcelona gewoond.', { c: 'PRET' }], ['Aprendí inglés en la universidad.', 'Ik heb Engels geleerd op de universiteit.', { c: 'PRET' }],
          ['Nos mudamos a España el año pasado.', 'Wij zijn vorig jaar naar Spanje verhuisd.', { c: 'REFL' }], ['Mis abuelos vivieron aquí toda la vida.', 'Mijn grootouders hebben hier hun hele leven gewoond.', { c: 'PRET', x: ['toda'] }]],
        c: [['Yo ___ en España.', 'nací', 'Ik ben in Spanje geboren.', ['nací', 'nació', 'nazco'], { c: 'PRET', wrong: { 'nació': 'AGR-VERB', nazco: 'PRET' }, why: 'Werkwoorden op -er en -ir krijgen bij yo -í: nací.' }],
          ['Mi madre ___ en Madrid.', 'creció', 'Mijn moeder is in Madrid opgegroeid.', ['creció', 'crecí', 'crecó'], { c: 'PRET', wrong: { 'crecí': 'AGR-VERB', 'crecó': 'PRET' }, why: 'Werkwoorden op -er en -ir krijgen bij él en ella -ió.' }],
          ['Ellos ___ en un pueblo.', 'vivieron', 'Zij hebben in een dorp gewoond.', ['vivieron', 'vivaron', 'viven'], { c: 'PRET', wrong: { vivaron: 'PRET', viven: 'PRET' }, why: 'Werkwoorden op -er en -ir krijgen -ieron. Alleen -ar krijgt -aron.' }],
          ['Ana ___ mudó a Barcelona.', 'se', 'Ana is naar Barcelona verhuisd.', ['se', 'le', 'me'], { c: 'REFL', wrong: { le: 'REFL', me: 'REFL' } }]],
      },
      {
        w: [['veintiuno', 'eenentwintig', { alt: ['21'], n: 'Voor een mannelijk woord: veintiún años.' }], ['veintidós', 'tweeëntwintig', { alt: ['22', 'tweeentwintig'] }], ['veintitrés', 'drieëntwintig', { alt: ['23', 'drieentwintig'] }],
          ['veinticuatro', 'vierentwintig', { alt: ['24'] }], ['veinticinco', 'vijfentwintig', { alt: ['25'] }], ['veintiséis', 'zesentwintig', { alt: ['26'] }], ['veintisiete', 'zevenentwintig', { alt: ['27'] }]],
        s: [['Tengo veinticinco años.', 'Ik ben vijfentwintig jaar.', { c: 'NUM' }], ['Luis tiene veintiún años.', 'Luis is eenentwintig jaar.', { c: 'NUM', x: ['veintiún'] }],
          ['Mi hermano nació hace veintidós años.', 'Mijn broer is tweeëntwintig jaar geleden geboren.', { c: 'NUM' }], ['Vivimos en el número veintitrés.', 'Wij wonen op nummer drieëntwintig.', { c: 'NUM' }],
          ['El día tiene veinticuatro horas.', 'De dag heeft vierentwintig uur.', { c: 'NUM' }], ['Hay veintiséis estudiantes en mi clase.', 'Er zitten zesentwintig studenten in mijn klas.', { c: 'NUM' }],
          ['Compré veintisiete libros el año pasado.', 'Ik heb vorig jaar zevenentwintig boeken gekocht.', { c: 'NUM' }]],
        c: [['Veinte y dos son ___.', 'veintidós', 'Twintig en twee is tweeëntwintig.', ['veintidós', 'veinte y dos', 'dos y veinte'], { c: 'NUM', wrong: { 'veinte y dos': 'NUM', 'dos y veinte': 'NUM' }, why: 'Van 21 tot en met 29 is het één woord en het tiental komt eerst: veintidós.' }],
          ['Tengo ___ años.', 'veintiún', 'Ik ben eenentwintig jaar.', ['veintiún', 'veintiuno', 'veintiuna'], { c: 'NUM', wrong: { veintiuno: 'NUM', veintiuna: 'NUM' }, why: 'Voor een mannelijk woord verliest veintiuno de -o: veintiún años.' }],
          ['Veinte y cinco son ___.', 'veinticinco', 'Twintig en vijf is vijfentwintig.', ['veinticinco', 'veinticuatro', 'quince'], { c: 'NUM', wrong: { veinticuatro: 'NUM', quince: 'NUM' } }],
          ['Veinte y seis son ___.', 'veintiséis', 'Twintig en zes is zesentwintig.', ['veintiséis', 'dieciséis', 'veintisiete'], { c: 'NUM', wrong: { 'dieciséis': 'NUM', veintisiete: 'NUM' } }]],
      },
      {
        w: [['veintiocho', 'achtentwintig', { alt: ['28'] }], ['veintinueve', 'negenentwintig', { alt: ['29'] }], ['sesenta', 'zestig', { alt: ['60'] }], ['setenta', 'zeventig', { alt: ['70'] }],
          ['ochenta', 'tachtig', { alt: ['80'] }], ['noventa', 'negentig', { alt: ['90'] }]],
        s: [['Mi abuela tiene ochenta años.', 'Mijn oma is tachtig jaar.', { c: 'NUM' }], ['Mi abuelo nació hace noventa años.', 'Mijn opa is negentig jaar geleden geboren.', { c: 'NUM' }],
          ['El libro costó veintinueve euros.', 'Het boek kostte negenentwintig euro.', { c: 'NUM', x: ['costó'] }], ['Pagué sesenta euros por los zapatos.', 'Ik heb zestig euro voor de schoenen betaald.', { c: 'NUM' }],
          ['Mi tío vivió setenta años en el pueblo.', 'Mijn oom heeft zeventig jaar in het dorp gewoond.', { c: 'NUM' }], ['Hay veintiocho sillas en la clase.', 'Er staan achtentwintig stoelen in het lokaal.', { c: 'NUM' }],
          ['Sesenta y cuarenta son cien.', 'Zestig en veertig is honderd.', { c: 'NUM' }]],
        c: [['Mi abuelo tiene ___ años.', 'setenta', 'Mijn opa is zeventig jaar.', ['setenta', 'sesenta', 'siete'], { c: 'NUM', wrong: { sesenta: 'NUM', siete: 'NUM' }, why: 'Sesenta = 60 (van seis), setenta = 70 (van siete).' }],
          ['Cincuenta y diez son ___.', 'sesenta', 'Vijftig en tien is zestig.', ['sesenta', 'setenta', 'seis'], { c: 'NUM', wrong: { setenta: 'NUM', seis: 'NUM' } }],
          ['Cien menos diez son ___.', 'noventa', 'Honderd min tien is negentig.', ['noventa', 'nueventa', 'nueve'], { c: 'NUM', wrong: { nueventa: 'NUM', nueve: 'NUM' }, why: 'Noventa, niet nueventa: de ue van nueve wordt hier o.' }],
          ['Tiene ochenta ___ dos años.', 'y', 'Hij is tweeëntachtig jaar.', ['y', 'e', 'con'], { c: 'NUM', wrong: { e: 'NUM', con: 'NUM' }, why: 'Vanaf 31 schrijf je het tiental en de eenheid los, met y ertussen: ochenta y dos.' }]],
      },
    ],
    dialog: {
      title: 'Het leven van oma',
      lines: [['Tom', 'María, ¿dónde nació tu abuela?', 'María, waar is je oma geboren?'], ['María', 'Nació en un pueblo pequeño, hace ochenta años.', 'Ze is tachtig jaar geleden in een klein dorp geboren.'],
        ['Tom', '¿Y vivió siempre allí?', 'En heeft ze daar altijd gewoond?'], ['María', 'No. Se mudó a Madrid y trabajó en una tienda.', 'Nee. Ze is naar Madrid verhuisd en heeft in een winkel gewerkt.'],
        ['Tom', '¿Estudió en la universidad?', 'Heeft ze aan de universiteit gestudeerd?'], ['María', 'No, pero aprendió inglés a los sesenta años.', 'Nee, maar ze heeft op haar zestigste Engels geleerd.'],
        ['Tom', '¡Qué bien! Yo empecé con el español el año pasado.', 'Wat goed! Ik ben vorig jaar met Spaans begonnen.']],
      q: [['Waar is de oma van María geboren?', ['In Madrid', 'In een klein dorp', 'In Barcelona'], 1], ['Wanneer leerde ze Engels?', ['Op de universiteit', 'Op haar zestigste', 'Vorig jaar'], 1]],
    },
  },
  {
    id: 25, title: 'Levensverhalen 2', goal: 'Over gebeurtenissen in je leven vertellen, met de onregelmatige indefinido',
    intro: `<p>De meest gebruikte werkwoorden hebben in de indefinido een eigen stam. Ze krijgen <b>geen accent</b>.</p>
<table><tr><td>ser, ir</td><td>fui, fuiste, fue, fuimos, fuisteis, fueron</td></tr><tr><td>tener</td><td>tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron</td></tr><tr><td>estar</td><td>estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron</td></tr>
<tr><td>hacer</td><td>hice, hiciste, hi<b>z</b>o, hicimos, hicisteis, hicieron</td></tr><tr><td>ver</td><td>vi, viste, vio, vimos, visteis, vieron</td></tr><tr><td>dar</td><td>di, diste, dio, dimos, disteis, dieron</td></tr></table>
<ul><li><b>Ser en ir zijn hier gelijk.</b> <i>Fui a Madrid</i> = ik ging naar Madrid. <i>Fue genial</i> = het was geweldig. De rest van de zin zegt welke het is.</li>
<li>Een datum krijgt <b>el</b> en tussen dag en maand staat <b>de</b>: <i>el tres de marzo</i>. In een maand of jaar is <b>en</b>: <i>en enero, en 2015</i>.</li>
<li>Een jaartal lees je als een gewoon getal: 1992 is <i>mil novecientos noventa y dos</i>.</li></ul>`,
    lessons: [
      {
        w: [['las vacaciones', 'de vakantie', { n: 'Altijd meervoud.' }], ['el avión', 'het vliegtuig'], ['la boda', 'de bruiloft', { alt: ['het huwelijk', 'de trouwerij', 'trouwerij'] }], ['casarse', 'trouwen', { n: 'Me casé = ik ben getrouwd.' }],
          ['el novio', 'de vriend (partner)', { alt: ['vriend', 'vriendje', 'verloofde', 'bruidegom'], n: 'Vrouw: la novia.' }], ['genial', 'geweldig', { alt: ['fantastisch', 'super', 'te gek'] }]],
        s: [['El año pasado fui a Barcelona.', 'Vorig jaar ben ik naar Barcelona gegaan.', { c: 'PRET' }], ['¿Adónde fuiste de vacaciones?', 'Waar ben je op vakantie heen gegaan?', { c: 'PRET' }], ['Fuimos en avión.', 'Wij zijn met het vliegtuig gegaan.', { c: 'PRET' }],
          ['La boda fue genial.', 'De bruiloft was geweldig.', { c: 'PRET' }], ['Mis padres se casaron hace treinta años.', 'Mijn ouders zijn dertig jaar geleden getrouwd.', { c: 'REFL' }],
          ['¿Fuisteis a la boda de Luis?', 'Zijn jullie naar de bruiloft van Luis gegaan?', { c: 'PRET' }], ['Ayer fui al cine con mi novio.', 'Gisteren ben ik met mijn vriend naar de bioscoop gegaan.', { c: 'PRET' }]],
        c: [['Ayer yo ___ al cine.', 'fui', 'Gisteren ging ik naar de bioscoop.', ['fui', 'fue', 'voy'], { c: 'PRET', wrong: { fue: 'AGR-VERB', voy: 'PRET' } }],
          ['La fiesta ___ muy divertida.', 'fue', 'Het feest was heel leuk.', ['fue', 'fui', 'fué'], { c: 'PRET', wrong: { fui: 'AGR-VERB', 'fué': 'ACCENT' }, why: 'Fue krijgt geen accent. Het is de vorm van ser en ook van ir.' }],
          ['Nosotros ___ a España en avión.', 'fuimos', 'Wij gingen met het vliegtuig naar Spanje.', ['fuimos', 'fueron', 'vamos'], { c: 'PRET', wrong: { fueron: 'AGR-VERB', vamos: 'PRET' } }],
          ['¿Adónde ___ vosotros?', 'fuisteis', 'Waar gingen jullie heen?', ['fuisteis', 'fuiste', 'fueron'], { c: 'AGR-VERB', wrong: { fuiste: 'AGR-VERB', fueron: 'AGR-VERB' } }]],
      },
      {
        w: [['el examen', 'het examen', { alt: ['het tentamen', 'tentamen', 'de toets', 'toets'] }], ['la suerte', 'het geluk', { alt: ['geluk', 'mazzel'], n: 'Tener suerte = geluk hebben.' }], ['el cumpleaños', 'de verjaardag'],
          ['la tarta', 'de taart'], ['el trabajo', 'het werk', { alt: ['de baan', 'baan', 'werk'] }], ['cambiar', 'veranderen', { alt: ['wisselen', 'ruilen'], n: 'Cambiar de trabajo = van baan veranderen.' }]],
        s: [['Ayer tuve un examen.', 'Gisteren had ik een examen.', { c: 'CONJ-STEM' }], ['Tuvimos mucha suerte.', 'Wij hebben veel geluk gehad.', { c: 'CONJ-STEM' }], ['¿Qué hiciste ayer?', 'Wat heb je gisteren gedaan?', { c: 'CONJ-STEM' }],
          ['Hice una tarta para el cumpleaños de mi madre.', 'Ik heb een taart gemaakt voor de verjaardag van mijn moeder.', { c: 'CONJ-STEM' }], ['Estuve en casa todo el día.', 'Ik was de hele dag thuis.', { c: 'CONJ-STEM' }],
          ['Estuvimos dos semanas en España.', 'Wij waren twee weken in Spanje.', { c: 'CONJ-STEM', x: ['semanas'] }], ['El año pasado cambié de trabajo.', 'Vorig jaar ben ik van baan veranderd.', { c: 'PRET' }]],
        c: [['Ayer yo ___ un examen.', 'tuve', 'Gisteren had ik een examen.', ['tuve', 'tení', 'tuvo'], { c: 'CONJ-STEM', wrong: { 'tení': 'CONJ-STEM', tuvo: 'AGR-VERB' }, why: 'Tener heeft in de indefinido de stam tuv-: tuve, tuviste, tuvo.' }],
          ['Ana ___ una tarta.', 'hizo', 'Ana heeft een taart gemaakt.', ['hizo', 'hico', 'hació'], { c: 'CONJ-STEM', wrong: { hico: 'CONJ-STEM', 'hació': 'CONJ-STEM' }, why: 'Hice, hiciste, maar hizo met een z. Met een c zou je een k horen.' }],
          ['Nosotros ___ en Madrid la semana pasada.', 'estuvimos', 'Wij waren vorige week in Madrid.', ['estuvimos', 'estamos', 'estuvieron'], { c: 'CONJ-STEM', wrong: { estamos: 'PRET', estuvieron: 'AGR-VERB' } }],
          ['¿Qué ___ tú ayer?', 'hiciste', 'Wat heb jij gisteren gedaan?', ['hiciste', 'haciste', 'hizo'], { c: 'CONJ-STEM', wrong: { haciste: 'CONJ-STEM', hizo: 'AGR-VERB' } }]],
      },
      {
        w: [['morir', 'sterven', { alt: ['doodgaan', 'overlijden'], n: 'Murió = hij of zij stierf.' }], ['el nieto', 'de kleinzoon', { alt: ['het kleinkind', 'kleinkind'], n: 'Vrouw: la nieta.' }], ['jubilarse', 'met pensioen gaan'],
          ['la noticia', 'het nieuws', { alt: ['het bericht', 'nieuwtje', 'het nieuwtje'] }], ['ganar', 'winnen', { alt: ['verdienen'] }], ['el partido', 'de wedstrijd']],
        s: [['Ayer vi a María en el parque.', 'Gisteren zag ik María in het park.', { c: 'PERS-A' }], ['Vimos el partido en un bar.', 'Wij hebben de wedstrijd in een bar gezien.', { c: 'PRET' }],
          ['Mi abuelo murió hace diez años.', 'Mijn opa is tien jaar geleden gestorven.', { c: 'CONJ-STEM' }], ['Mi padre se jubiló el año pasado.', 'Mijn vader is vorig jaar met pensioen gegaan.', { c: 'REFL' }],
          ['Luis me dio una buena noticia.', 'Luis gaf me goed nieuws.', { c: 'CONJ-STEM', x: ['buena'] }], ['Ganamos el partido.', 'Wij hebben de wedstrijd gewonnen.'],
          ['Mis abuelos le dieron dinero a su nieto.', 'Mijn grootouders gaven geld aan hun kleinzoon.', { c: 'CONJ-STEM' }]],
        c: [['Ayer yo ___ una película.', 'vi', 'Gisteren zag ik een film.', ['vi', 'ví', 'vio'], { c: 'PRET', wrong: { 'ví': 'ACCENT', vio: 'AGR-VERB' }, why: 'Vi en vio zijn één lettergreep en krijgen geen accent.' }],
          ['Ellos me ___ la noticia.', 'dieron', 'Zij gaven me het nieuws.', ['dieron', 'daron', 'dan'], { c: 'CONJ-STEM', wrong: { daron: 'CONJ-STEM', dan: 'PRET' }, why: 'Dar krijgt in de indefinido de uitgangen van -er: di, diste, dio, dieron.' }],
          ['Mi abuela ___ hace dos años.', 'murió', 'Mijn oma is twee jaar geleden gestorven.', ['murió', 'morió', 'murí'], { c: 'CONJ-STEM', wrong: { 'morió': 'CONJ-STEM', 'murí': 'CONJ-STEM' }, why: 'Bij morir en dormir wordt de o een u bij él en ellos: murió, durmieron.' }],
          ['Ayer vi ___ tu hermano.', 'a', 'Gisteren zag ik je broer.', ['a', 'al', 'el'], { c: 'PERS-A', wrong: { al: 'PERS-A', el: 'PERS-A' }, why: 'Een persoon als lijdend voorwerp krijgt a: vi a tu hermano.' }]],
      },
      {
        w: [['mil', 'duizend', { alt: ['1000'] }], ['novecientos', 'negenhonderd', { alt: ['900'] }], ['la fecha', 'de datum'], ['¿cuándo?', 'wanneer?', { alt: ['wanneer'] }],
          ['enero', 'januari'], ['febrero', 'februari'], ['marzo', 'maart']],
        s: [['Nací en mil novecientos noventa y dos.', 'Ik ben in negentienhonderdtweeënnegentig geboren.', { c: 'NUM' }], ['¿Cuál es la fecha de hoy?', 'Wat is de datum van vandaag?'],
          ['¿Cuándo es tu cumpleaños?', 'Wanneer is je verjaardag?'], ['Mi cumpleaños es en enero.', 'Mijn verjaardag is in januari.', { c: 'PREP' }], ['En febrero fuimos a la montaña.', 'In februari zijn wij naar de bergen gegaan.'],
          ['Me casé en marzo de dos mil quince.', 'Ik ben in maart tweeduizend vijftien getrouwd.', { c: 'NUM' }], ['Mi hija nació el tres de marzo.', 'Mijn dochter is op drie maart geboren.', { c: 'PREP' }]],
        c: [['Nací ___ dos de enero.', 'el', 'Ik ben op twee januari geboren.', ['el', 'en', 'a'], { c: 'PREP', wrong: { en: 'PREP', a: 'PREP' }, why: 'Een datum krijgt el en geen voorzetsel: el dos de enero.' }],
          ['Mi cumpleaños es ___ febrero.', 'en', 'Mijn verjaardag is in februari.', ['en', 'el', 'a'], { c: 'PREP', wrong: { el: 'PREP', a: 'PREP' } }],
          ['Nací en mil ___ ochenta.', 'novecientos', 'Ik ben in negentienhonderdtachtig geboren.', ['novecientos', 'nuevecientos', 'nueve cientos'], { c: 'NUM', wrong: { nuevecientos: 'NUM', 'nueve cientos': 'NUM' }, why: 'Negenhonderd is novecientos, één woord en met o.' }],
          ['Me casé en dos ___ diez.', 'mil', 'Ik ben in tweeduizend tien getrouwd.', ['mil', 'miles', 'cien'], { c: 'NUM', wrong: { miles: 'NUM', cien: 'NUM' }, why: 'Mil krijgt in een getal geen meervoud: dos mil.' }]],
      },
    ],
    dialog: {
      title: 'De opa van Luis',
      lines: [['Ana', 'Luis, ¿tu abuelo fue profesor?', 'Luis, was je opa leraar?'], ['Luis', 'Sí. Nació en mil novecientos treinta y dio clases cuarenta años.', 'Ja. Hij is in negentienhonderddertig geboren en heeft veertig jaar lesgegeven.'],
        ['Ana', '¿Siempre estuvo en Madrid?', 'Is hij altijd in Madrid geweest?'], ['Luis', 'No. Fue a Barcelona y allí conoció a mi abuela.', 'Nee. Hij ging naar Barcelona en leerde daar mijn oma kennen.'],
        ['Ana', '¿Cuándo se casaron?', 'Wanneer zijn ze getrouwd?'], ['Luis', 'El dos de marzo de mil novecientos sesenta. Tuvieron tres hijos.', 'Op twee maart negentienhonderdzestig. Ze kregen drie kinderen.'],
        ['Ana', 'Tuvo una vida muy bonita.', 'Hij heeft een heel mooi leven gehad.']],
      q: [['Wat was het beroep van de opa van Luis?', ['Dokter', 'Leraar', 'Ober'], 1], ['In welk jaar trouwden de grootouders?', ['In 1930', 'In 1960', 'In 1990'], 1]],
    },
  },
  {
    id: 26, title: 'Vandaag of gisteren', goal: 'Kiezen tussen "he comido" en "comí" op basis van de tijdsbepaling',
    intro: `<p>Het Spaans van Spanje kiest de verleden tijd op de <b>tijdsbepaling</b>. De vraag is: loopt die periode nog?</p>
<table><tr><td><b>Loopt nog: perfecto</b></td><td><b>Is voorbij: indefinido</b></td></tr><tr><td>hoy, esta mañana, esta semana, este mes, este año</td><td>ayer, anoche, anteayer, la semana pasada, el año pasado, en 2019, hace un mes</td></tr>
<tr><td>ya, todavía no, alguna vez, nunca</td><td>el otro día, la última vez</td></tr><tr><td><i>Hoy he comido pescado.</i></td><td><i>Ayer comí pescado.</i></td></tr></table>
<ul><li>Het Nederlands zegt in beide gevallen "ik heb gegeten". In Spanje klinkt <i>ayer he comido</i> fout.</li>
<li>Staat er geen tijdsbepaling, vraag je dan af of het bij vandaag of deze week hoort (perfecto) of bij een afgesloten moment (indefinido).</li>
<li>Maanden en seizoenen krijgen geen hoofdletter: <i>en agosto, en verano</i>.</li></ul>`,
    lessons: [
      {
        w: [['este año', 'dit jaar'], ['este mes', 'deze maand'], ['esta mañana', 'vanochtend', { alt: ['vanmorgen'] }], ['hace un rato', 'daarnet', { alt: ['zojuist', 'zonet', 'net', 'een tijdje geleden'] }],
          ['últimamente', 'de laatste tijd', { alt: ['onlangs', 'tegenwoordig'] }], ['anteayer', 'eergisteren']],
        s: [['Esta mañana he desayunado en un bar.', 'Vanochtend heb ik in een bar ontbeten.', { c: 'PAST-CHOICE' }], ['Ayer desayuné en casa.', 'Gisteren heb ik thuis ontbeten.', { c: 'PAST-CHOICE' }],
          ['Este año he viajado mucho.', 'Dit jaar heb ik veel gereisd.', { c: 'PAST-CHOICE' }], ['El año pasado viajé poco.', 'Vorig jaar heb ik weinig gereisd.', { c: 'PAST-CHOICE' }],
          ['He visto a Luis hace un rato.', 'Ik heb Luis daarnet gezien.', { c: 'PAST-CHOICE' }], ['Anteayer fui al médico.', 'Eergisteren ben ik naar de dokter gegaan.', { c: 'PAST-CHOICE' }],
          ['Últimamente he dormido poco.', 'De laatste tijd heb ik weinig geslapen.', { c: 'PAST-CHOICE' }]],
        c: [['Hoy ___ mucho.', 'he trabajado', 'Vandaag heb ik veel gewerkt.', ['he trabajado', 'trabajé', 'trabajo'], { c: 'PAST-CHOICE', wrong: { 'trabajé': 'PAST-CHOICE', trabajo: 'PAST-CHOICE' }, why: 'Hoy is nog niet voorbij, dus perfecto: he trabajado.' }],
          ['Ayer ___ a Ana.', 'vi', 'Gisteren heb ik Ana gezien.', ['vi', 'he visto', 'veo'], { c: 'PAST-CHOICE', wrong: { 'he visto': 'PAST-CHOICE', veo: 'PAST-CHOICE' }, why: 'Ayer is afgesloten, dus indefinido: vi.' }],
          ['Esta semana no ___ deporte.', 'he hecho', 'Deze week heb ik niet gesport.', ['he hecho', 'hice', 'hago'], { c: 'PAST-CHOICE', wrong: { hice: 'PAST-CHOICE', hago: 'PAST-CHOICE' }, why: 'Esta semana loopt nog, dus perfecto.' }],
          ['El año pasado ___ a España.', 'fuimos', 'Vorig jaar zijn wij naar Spanje gegaan.', ['fuimos', 'hemos ido', 'vamos'], { c: 'PAST-CHOICE', wrong: { 'hemos ido': 'PAST-CHOICE', vamos: 'PAST-CHOICE' } }]],
      },
      {
        w: [['abril', 'april'], ['mayo', 'mei'], ['junio', 'juni'], ['julio', 'juli'], ['agosto', 'augustus'], ['septiembre', 'september']],
        s: [['En abril llueve mucho.', 'In april regent het veel.'], ['Mi cumpleaños es en mayo.', 'Mijn verjaardag is in mei.'], ['En junio terminé la universidad.', 'In juni heb ik de universiteit afgemaakt.', { c: 'PAST-CHOICE' }],
          ['En julio hace mucho calor.', 'In juli is het erg warm.'], ['En agosto fuimos a la playa.', 'In augustus zijn wij naar het strand gegaan.', { c: 'PAST-CHOICE' }],
          ['En septiembre empecé un trabajo nuevo.', 'In september ben ik aan een nieuwe baan begonnen.', { c: 'PAST-CHOICE' }], ['Este mes he ido dos veces al cine.', 'Deze maand ben ik twee keer naar de bioscoop gegaan.', { c: 'PAST-CHOICE' }]],
        c: [['En agosto del año pasado ___ en Barcelona.', 'estuvimos', 'In augustus vorig jaar waren wij in Barcelona.', ['estuvimos', 'hemos estado', 'estamos'], { c: 'PAST-CHOICE', wrong: { 'hemos estado': 'PAST-CHOICE', estamos: 'PAST-CHOICE' } }],
          ['Nací el diez ___ mayo.', 'de', 'Ik ben op tien mei geboren.', ['de', 'en', 'del'], { c: 'PREP', wrong: { en: 'PREP', del: 'PREP' }, why: 'Tussen dag en maand staat de: el diez de mayo.' }],
          ['___ julio hace calor.', 'En', 'In juli is het warm.', ['En', 'El', 'A'], { c: 'PREP', wrong: { el: 'PREP', a: 'PREP' } }],
          ['En septiembre yo ___ a estudiar.', 'empecé', 'In september ben ik begonnen met studeren.', ['empecé', 'empezé', 'empezó'], { c: 'PRET', wrong: { 'empezé': 'PRET', 'empezó': 'AGR-VERB' }, why: 'Voor een e wordt de z een c: empecé.' }]],
      },
      {
        w: [['octubre', 'oktober'], ['noviembre', 'november'], ['diciembre', 'december'], ['el verano', 'de zomer'], ['el invierno', 'de winter'], ['la primavera', 'de lente', { alt: ['het voorjaar', 'voorjaar'] }],
          ['el otoño', 'de herfst', { alt: ['het najaar', 'najaar'] }]],
        s: [['En diciembre vamos a casa de mis padres.', 'In december gaan wij naar mijn ouders.'], ['El verano pasado estuvimos en España.', 'Afgelopen zomer waren wij in Spanje.', { c: 'PAST-CHOICE' }],
          ['Este invierno ha hecho mucho frío.', 'Deze winter is het erg koud geweest.', { c: 'PAST-CHOICE' }], ['En octubre empezaron las clases.', 'In oktober zijn de lessen begonnen.', { c: 'PAST-CHOICE', x: ['clases'] }],
          ['En primavera hace sol.', 'In de lente schijnt de zon.'], ['En noviembre fui a Madrid con Tom.', 'In november ben ik met Tom naar Madrid gegaan.', { c: 'PAST-CHOICE' }],
          ['Este otoño ha llovido mucho.', 'Deze herfst heeft het veel geregend.', { c: 'PAST-CHOICE', x: ['llovido'] }]],
        c: [['Este invierno ___ mucho frío.', 'ha hecho', 'Deze winter is het erg koud geweest.', ['ha hecho', 'hizo', 'hace'], { c: 'PAST-CHOICE', wrong: { hizo: 'PAST-CHOICE', hace: 'PAST-CHOICE' }, why: 'Este invierno loopt nog, dus perfecto.' }],
          ['El verano pasado ___ a nadar.', 'aprendí', 'Afgelopen zomer heb ik leren zwemmen.', ['aprendí', 'he aprendido', 'aprendo'], { c: 'PAST-CHOICE', wrong: { 'he aprendido': 'PAST-CHOICE', aprendo: 'PAST-CHOICE' } }],
          ['___ invierno hace frío.', 'En', "'s Winters is het koud.", ['En', 'A', 'De'], { c: 'PREP', wrong: { a: 'PREP', de: 'PREP' } }],
          ['Todavía no ___ el libro.', 'he leído', 'Ik heb het boek nog niet gelezen.', ['he leído', 'leí', 'leo'], { c: 'PAST-CHOICE', wrong: { 'leí': 'PAST-CHOICE', leo: 'PAST-CHOICE' }, why: 'Todavía no hoort bij de perfecto: het kan nog gebeuren.' }]],
      },
      {
        w: [['una vez', 'één keer', { alt: ['een keer', 'eens', 'eenmaal'] }], ['muchas veces', 'vaak', { alt: ['veel keren', 'heel vaak', 'dikwijls'] }], ['por fin', 'eindelijk'], ['ya no', 'niet meer'],
          ['el otro día', 'laatst', { alt: ['onlangs', 'pas geleden', 'een paar dagen geleden'] }], ['la última vez', 'de laatste keer', { alt: ['de vorige keer', 'laatste keer'] }]],
        s: [['He estado una vez en Barcelona.', 'Ik ben één keer in Barcelona geweest.', { c: 'PAST-CHOICE' }], ['He visto la película muchas veces.', 'Ik heb de film vaak gezien.', { c: 'PAST-CHOICE' }],
          ['¡Por fin he terminado!', 'Eindelijk ben ik klaar!'], ['El otro día vi a tu hermano.', 'Laatst zag ik je broer.', { c: 'PAST-CHOICE' }], ['Ya no trabajo en el hospital.', 'Ik werk niet meer in het ziekenhuis.'],
          ['La última vez fuimos en tren.', 'De laatste keer zijn wij met de trein gegaan.', { c: 'PAST-CHOICE' }], ['¿Has comido alguna vez tortilla?', 'Heb je ooit tortilla gegeten?', { c: 'PAST-CHOICE' }]],
        c: [['¿___ alguna vez en España?', 'Has estado', 'Ben je ooit in Spanje geweest?', ['Has estado', 'Estuviste', 'Estás'], { c: 'PAST-CHOICE', wrong: { estuviste: 'PAST-CHOICE', 'estás': 'PAST-CHOICE' }, why: 'Alguna vez vraagt naar een ervaring tot nu toe: perfecto.' }],
          ['El otro día ___ con Ana.', 'hablé', 'Laatst heb ik met Ana gepraat.', ['hablé', 'he hablado', 'hablo'], { c: 'PAST-CHOICE', wrong: { 'he hablado': 'PAST-CHOICE', hablo: 'PAST-CHOICE' } }],
          ['Todavía no ___.', 'hemos comido', 'Wij hebben nog niet gegeten.', ['hemos comido', 'comimos', 'comemos'], { c: 'PAST-CHOICE', wrong: { comimos: 'PAST-CHOICE', comemos: 'PAST-CHOICE' } }],
          ['La semana pasada no ___.', 'trabajé', 'Vorige week heb ik niet gewerkt.', ['trabajé', 'he trabajado', 'trabajó'], { c: 'PAST-CHOICE', wrong: { 'he trabajado': 'PAST-CHOICE', 'trabajó': 'AGR-VERB' } }]],
      },
    ],
    dialog: {
      title: 'Een druk jaar',
      lines: [['Carlos', '¡Ana! ¿Qué tal? ¿Has viajado mucho este año?', 'Ana! Hoe gaat het? Heb je dit jaar veel gereisd?'], ['Ana', 'Sí. En abril fui a Barcelona y en agosto estuve en la playa.', 'Ja. In april ben ik naar Barcelona gegaan en in augustus was ik aan het strand.'],
        ['Carlos', 'Yo todavía no he tenido vacaciones.', 'Ik heb nog geen vakantie gehad.'], ['Ana', '¿No? ¿Y el año pasado?', 'Nee? En vorig jaar?'],
        ['Carlos', 'El año pasado fui a los Países Bajos en diciembre. ¡Hizo mucho frío!', 'Vorig jaar ben ik in december naar Nederland gegaan. Het was erg koud!'],
        ['Ana', 'Yo he estado muchas veces allí. Mis padres viven en un pueblo pequeño.', 'Ik ben daar vaak geweest. Mijn ouders wonen in een klein dorp.'], ['Carlos', 'Yo he estado una vez. ¡Quiero volver!', 'Ik ben er één keer geweest. Ik wil terug!']],
      q: [['Wanneer was Ana aan het strand?', ['In april', 'In augustus', 'In december'], 1], ['Waarom zegt Carlos "fui" en niet "he ido" over zijn reis naar Nederland?', ['Vorig jaar is voorbij', 'Het was daar koud', 'Ir heeft geen perfecto'], 0]],
    },
  },
  {
    id: 27, title: 'Wonen', goal: 'Je huis beschrijven, vergelijken en zeggen van wie iets is',
    intro: `<p><b>Vergelijken</b> doe je met más of menos, en "dan" is <b>que</b>:</p>
<table><tr><td>más ... que</td><td>Mi piso es <b>más</b> grande <b>que</b> tu piso.</td></tr><tr><td>menos ... que</td><td>Este barrio es <b>menos</b> caro <b>que</b> el centro.</td></tr><tr><td>tan ... como</td><td>La cocina es <b>tan</b> grande <b>como</b> el salón.</td></tr></table>
<ul><li>Het Spaans plakt geen -er achter het woord: groter is altijd <i>más grande</i>.</li>
<li>Even groot <b>als</b> is <i>como</i>, groter <b>dan</b> is <i>que</i>. "Groter als" kan in het Spaans niet.</li>
<li>Vier vormen zijn onregelmatig: <b>mejor</b> (beter), <b>peor</b> (slechter), <b>mayor</b> (ouder), <b>menor</b> (jonger). Dus niet <i>más bueno</i>.</li>
<li><b>Mío, tuyo, suyo</b> (van mij, van jou, van hem of haar) staan los of achter het woord en passen zich aan: <i>la casa es mía</i>, <i>un amigo mío</i>. Voor het woord blijft het <i>mi casa</i>.</li></ul>`,
    lessons: [
      {
        w: [['el piso', 'het appartement', { alt: ['de flat', 'flat', 'de woning', 'de verdieping'], n: 'Zo heet een appartement in Spanje.' }], ['la habitación', 'de kamer', { alt: ['de slaapkamer', 'slaapkamer'] }], ['la cocina', 'de keuken'],
          ['el salón', 'de woonkamer', { alt: ['de huiskamer', 'huiskamer', 'de zitkamer'] }], ['el baño', 'de badkamer', { alt: ['het toilet', 'toilet', 'de wc', 'wc'] }], ['el alquiler', 'de huur'],
          ['el vecino', 'de buurman', { alt: ['de buur', 'buur'], n: 'Vrouw: la vecina.' }]],
        s: [['Mi piso es más grande que tu piso.', 'Mijn appartement is groter dan jouw appartement.', { c: 'COMPAR' }], ['El salón es más grande que la cocina.', 'De woonkamer is groter dan de keuken.', { c: 'COMPAR' }],
          ['Este piso es menos caro que ese.', 'Dit appartement is minder duur dan dat.', { c: 'COMPAR' }], ['El alquiler es más caro en Madrid que en mi pueblo.', 'De huur is in Madrid duurder dan in mijn dorp.', { c: 'COMPAR' }],
          ['El piso tiene tres habitaciones y dos baños.', 'Het appartement heeft drie kamers en twee badkamers.', { x: ['habitaciones', 'baños'] }], ['Mi vecino es más joven que yo.', 'Mijn buurman is jonger dan ik.', { c: 'COMPAR' }],
          ['Vivimos en un piso pequeño en el centro.', 'Wij wonen in een klein appartement in het centrum.']],
        c: [['Mi piso es más grande ___ tu piso.', 'que', 'Mijn appartement is groter dan jouw appartement.', ['que', 'como', 'de'], { c: 'COMPAR', wrong: { como: 'COMPAR', de: 'COMPAR' }, why: 'Dan is que: más grande que.' }],
          ['Madrid es ___ grande que mi pueblo.', 'más', 'Madrid is groter dan mijn dorp.', ['más', 'muy', 'mucho'], { c: 'COMPAR', wrong: { muy: 'COMPAR', mucho: 'COMPAR' }, why: 'Groter is más grande. Muy grande is heel groot.' }],
          ['Este piso tiene dos ___.', 'habitaciones', 'Dit appartement heeft twee kamers.', ['habitaciones', 'habitaciónes', 'habitacións'], { c: 'ACCENT', wrong: { 'habitaciónes': 'ACCENT', 'habitacións': 'ACCENT' }, why: 'In het meervoud vervalt het accent: habitación, habitaciones.' }],
          ['___ alquiler es muy caro.', 'El', 'De huur is heel duur.', ['El', 'La'], { c: 'GEN-ART' }]],
      },
      {
        w: [['tan', 'zo', { alt: ['even'], n: 'Tan grande como = even groot als.' }], ['mejor', 'beter', { alt: ['best', 'beste'] }], ['peor', 'slechter', { alt: ['erger'] }],
          ['mayor', 'ouder', { alt: ['oudere', 'oudste', 'groter'], n: 'Voor leeftijd: mi hermano mayor.' }], ['menor', 'jonger', { alt: ['jongere', 'jongste', 'kleiner'] }], ['el barrio', 'de wijk', { alt: ['de buurt', 'buurt'] }],
          ['tranquilo', 'rustig', { alt: ['kalm', 'rustige'] }]],
        s: [['La cocina es tan grande como el salón.', 'De keuken is even groot als de woonkamer.', { c: 'COMPAR' }], ['Este barrio es mejor que el centro.', 'Deze wijk is beter dan het centrum.', { c: 'COMPAR' }],
          ['Esta habitación es peor que esa.', 'Deze kamer is slechter dan die.', { c: 'COMPAR' }], ['Mi hermano mayor vive en Barcelona.', 'Mijn oudere broer woont in Barcelona.'],
          ['Mi hermana es menor que yo.', 'Mijn zus is jonger dan ik.', { c: 'COMPAR' }], ['Vivo en un barrio muy tranquilo.', 'Ik woon in een heel rustige wijk.'],
          ['Mi barrio no es tan caro como el centro.', 'Mijn wijk is niet zo duur als het centrum.', { c: 'COMPAR' }]],
        c: [['Mi piso es tan grande ___ tu piso.', 'como', 'Mijn appartement is even groot als jouw appartement.', ['como', 'que', 'de'], { c: 'COMPAR', wrong: { que: 'COMPAR', de: 'COMPAR' }, why: 'Na tan komt como: tan grande como. Que hoort bij más en menos.' }],
          ['Este barrio es ___ que el centro.', 'mejor', 'Deze wijk is beter dan het centrum.', ['mejor', 'más bueno', 'más bien'], { c: 'COMPAR', wrong: { 'más bueno': 'COMPAR', 'más bien': 'COMPAR' }, why: 'Beter is mejor, niet más bueno.' }],
          ['Mi hermana es mayor ___ yo.', 'que', 'Mijn zus is ouder dan ik.', ['que', 'de', 'como'], { c: 'COMPAR', wrong: { de: 'COMPAR', como: 'COMPAR' } }],
          ['Estas casas son ___ que esas.', 'mejores', 'Deze huizen zijn beter dan die.', ['mejores', 'mejor', 'mejoras'], { c: 'AGR-ADJ', wrong: { mejor: 'AGR-ADJ', mejoras: 'AGR-ADJ' }, why: 'Mejor heeft één vorm voor mannelijk en vrouwelijk. Het meervoud is mejores.' }]],
      },
      {
        w: [['mío', 'van mij', { alt: ['de mijne', 'het mijne'], n: 'Mía, míos, mías.' }], ['tuyo', 'van jou', { alt: ['de jouwe', 'het jouwe'], n: 'Tuya, tuyos, tuyas.' }],
          ['suyo', 'van hem', { alt: ['van haar', 'van hen', 'van u', 'de zijne', 'de hare'], n: 'Suya, suyos, suyas.' }], ['el sofá', 'de zitbank', { alt: ['de bank', 'bank', 'de sofa', 'sofa'] }],
          ['el armario', 'de kast', { alt: ['de kleerkast', 'kleerkast', 'de kledingkast'] }], ['la nevera', 'de koelkast', { alt: ['de ijskast', 'ijskast'] }]],
        s: [['Este libro es mío.', 'Dit boek is van mij.', { c: 'POSS' }], ['¿Es tuyo este móvil?', 'Is deze mobiel van jou?', { c: 'POSS' }], ['La casa es suya.', 'Het huis is van hem.', { c: 'POSS', x: ['suya'] }],
          ['El sofá nuevo es muy grande.', 'De nieuwe zitbank is heel groot.'], ['La nevera está en la cocina.', 'De koelkast staat in de keuken.'],
          ['Pongo las camisas en el armario.', 'Ik leg de overhemden in de kast.', { x: ['camisas'] }], ['Un amigo mío vive en este barrio.', 'Een vriend van mij woont in deze wijk.', { c: 'POSS' }]],
        c: [['Este sofá es ___.', 'mío', 'Deze zitbank is van mij.', ['mío', 'mi', 'me'], { c: 'POSS', wrong: { mi: 'POSS', me: 'POSS' }, why: 'Los, zonder zelfstandig naamwoord erachter, is het mío. Mi staat altijd voor een woord.' }],
          ['La casa es ___.', 'mía', 'Het huis is van mij.', ['mía', 'mío', 'mi'], { c: 'POSS', wrong: { 'mío': 'AGR-ADJ', mi: 'POSS' }, why: 'Mío richt zich naar wat je bezit: la casa, dus mía.' }],
          ['¿Las gafas son ___?', 'tuyas', 'Is de bril van jou?', ['tuyas', 'tuyos', 'tus'], { c: 'POSS', wrong: { tuyos: 'AGR-ADJ', tus: 'POSS' } }],
          ['El coche es de Ana. Es ___.', 'suyo', 'De auto is van Ana. Hij is van haar.', ['suyo', 'su', 'suya'], { c: 'POSS', wrong: { su: 'POSS', suya: 'AGR-ADJ' }, why: 'Suyo richt zich naar het ding (el coche), niet naar de eigenaar.' }]],
      },
    ],
    dialog: {
      title: 'Het nieuwe appartement',
      lines: [['Tom', 'Hola, María. ¿Este es tu piso nuevo?', 'Hallo, María. Is dit je nieuwe appartement?'], ['María', 'Sí. Es más pequeño que tu piso, pero el barrio es muy tranquilo.', 'Ja. Het is kleiner dan jouw appartement, maar de wijk is heel rustig.'],
        ['Tom', '¿Cuántas habitaciones tiene?', 'Hoeveel kamers heeft het?'], ['María', 'Dos. Y la cocina es tan grande como el salón.', 'Twee. En de keuken is even groot als de woonkamer.'],
        ['Tom', '¿Y el alquiler? ¿Es más caro que en el centro?', 'En de huur? Is die hoger dan in het centrum?'], ['María', 'No, es menos caro. Y los vecinos son muy simpáticos.', 'Nee, die is lager. En de buren zijn heel aardig.'],
        ['Tom', '¡Qué bien! Es mejor que mi piso.', 'Wat fijn! Het is beter dan mijn appartement.']],
      q: [['Hoe is de wijk van María?', ['Duur', 'Rustig', 'Ver weg'], 1], ['Hoe is de huur vergeleken met het centrum?', ['Hoger', 'Even hoog', 'Lager'], 2]],
    },
  },
  {
    id: 28, title: 'Wat er nu gebeurt', goal: 'Zeggen waar je mee bezig bent, ook aan de telefoon',
    intro: `<p>Wat op dit moment bezig is, zeg je met <b>estar + gerundio</b>. Het gerundio verandert nooit:</p>
<table><tr><td>-ar wordt <b>-ando</b></td><td>hablar: habl<b>ando</b></td><td>Estoy hablando.</td></tr><tr><td>-er, -ir worden <b>-iendo</b></td><td>comer: com<b>iendo</b></td><td>Está comiendo.</td></tr></table>
<ul><li>Onregelmatig: <i>durmiendo</i> (dormir), <i>pidiendo</i> (pedir), <i>diciendo</i> (decir), <i>leyendo</i> (leer).</li>
<li>Nederlands "ik ben aan het werken" is <i>estoy trabajando</i>. Nooit met ser en nooit met de infinitief: niet <i>estoy trabajar</i>.</li>
<li>Het gewone presens kan ook: <i>¿Qué haces?</i> Met estar + gerundio benadruk je dat het nu bezig is.</li>
<li><b>Lo, la, me, te</b> staan voor estar, of vast aan het gerundio. Dan komt er een accent: <i>Lo estoy buscando</i> of <i>Estoy buscándolo</i>. Nooit ertussenin.</li></ul>`,
    lessons: [
      {
        w: [['el mensaje', 'het bericht', { alt: ['het berichtje', 'berichtje', 'de boodschap'] }], ['mandar', 'sturen', { alt: ['versturen', 'verzenden', 'opsturen'] }], ['la llamada', 'het telefoontje', { alt: ['de oproep', 'oproep', 'het telefoongesprek', 'telefoongesprek'] }],
          ['contestar', 'antwoorden', { alt: ['opnemen', 'beantwoorden', 'reageren'] }], ['ahora mismo', 'op dit moment', { alt: ['nu meteen', 'nu direct', 'meteen', 'nu'] }], ['mientras', 'terwijl']],
        s: [['Estoy trabajando.', 'Ik ben aan het werk.', { c: 'GERUND' }], ['¿Qué estás haciendo?', 'Wat ben je aan het doen?', { c: 'GERUND' }], ['Ana está hablando por el móvil.', 'Ana is aan het bellen met haar mobiel.', { c: 'GERUND' }],
          ['Estamos cenando ahora mismo.', 'Wij zijn op dit moment aan het eten.', { c: 'GERUND' }], ['Los niños están jugando en el parque.', 'De kinderen zijn in het park aan het spelen.', { c: 'GERUND' }],
          ['Luis no contesta, está durmiendo.', 'Luis neemt niet op, hij slaapt.', { c: 'GERUND' }], ['Te mando un mensaje mientras espero el autobús.', 'Ik stuur je een bericht terwijl ik op de bus wacht.']],
        c: [['Estoy ___.', 'trabajando', 'Ik ben aan het werk.', ['trabajando', 'trabajar', 'trabajado'], { c: 'GERUND', wrong: { trabajar: 'GERUND', trabajado: 'GERUND' }, why: 'Na estar komt het gerundio: -ar wordt -ando.' }],
          ['Ana está ___ un libro.', 'leyendo', 'Ana is een boek aan het lezen.', ['leyendo', 'leiendo', 'leendo'], { c: 'GERUND', wrong: { leiendo: 'GERUND', leendo: 'GERUND' }, why: 'Tussen twee klinkers wordt de i een y: leyendo.' }],
          ['Los niños ___ jugando.', 'están', 'De kinderen zijn aan het spelen.', ['están', 'son', 'estar'], { c: 'GERUND', wrong: { son: 'SER-ESTAR', estar: 'AGR-VERB' }, why: 'Het gerundio gaat altijd met estar, nooit met ser.' }],
          ['¿Qué estás ___?', 'haciendo', 'Wat ben je aan het doen?', ['haciendo', 'hacendo', 'hecho'], { c: 'GERUND', wrong: { hacendo: 'GERUND', hecho: 'GERUND' }, why: 'Werkwoorden op -er en -ir krijgen -iendo: haciendo.' }]],
      },
      {
        w: [['la foto', 'de foto', { n: 'Vrouwelijk, al eindigt het op -o.' }], ['el vídeo', 'de video', { alt: ['het filmpje', 'filmpje'] }], ['la batería', 'de batterij', { alt: ['de accu', 'accu'] }], ['cargar', 'opladen', { alt: ['laden'] }],
          ['sonar', 'overgaan (telefoon)', { alt: ['overgaan', 'klinken', 'rinkelen', 'afgaan'], n: 'Suena = hij gaat over.' }], ['la pantalla', 'het scherm', { alt: ['het beeldscherm', 'beeldscherm'] }]],
        s: [['Estoy cargando el móvil.', 'Ik ben mijn mobiel aan het opladen.', { c: 'GERUND' }], ['El móvil está sonando.', 'De mobiel gaat over.', { c: 'GERUND' }], ['No tengo batería.', 'Ik heb geen batterij meer.'],
          ['Estamos viendo un vídeo.', 'Wij zijn een video aan het kijken.', { c: 'GERUND' }], ['Tom está haciendo fotos.', "Tom is foto's aan het maken.", { c: 'GERUND', x: ['fotos'] }],
          ['La pantalla de mi móvil es muy pequeña.', 'Het scherm van mijn mobiel is heel klein.'], ['Tengo una llamada de mi madre.', 'Ik heb een telefoontje van mijn moeder.']],
        c: [['Estamos ___ un vídeo.', 'viendo', 'Wij zijn een video aan het kijken.', ['viendo', 'veyendo', 'visto'], { c: 'GERUND', wrong: { veyendo: 'GERUND', visto: 'GERUND' } }],
          ['El niño está ___.', 'durmiendo', 'Het kind slaapt.', ['durmiendo', 'dormiendo', 'dormido'], { c: 'GERUND', wrong: { dormiendo: 'CONJ-STEM', dormido: 'GERUND' }, why: 'Bij dormir wordt de o een u in het gerundio: durmiendo.' }],
          ['Ahora ___ comiendo.', 'estoy', 'Ik ben nu aan het eten.', ['estoy', 'soy', 'he'], { c: 'GERUND', wrong: { soy: 'SER-ESTAR', he: 'GERUND' } }],
          ['Ana está ___ un zumo.', 'pidiendo', 'Ana is een sap aan het bestellen.', ['pidiendo', 'pediendo', 'pedido'], { c: 'GERUND', wrong: { pediendo: 'CONJ-STEM', pedido: 'GERUND' }, why: 'Pedir verandert e in i, ook in het gerundio: pidiendo.' }]],
      },
      {
        w: [['la llave', 'de sleutel'], ['encontrar', 'vinden', { n: 'Encuentro, encuentras, encuentra.' }], ['perder', 'verliezen', { alt: ['kwijtraken', 'missen'], n: 'Pierdo, pierdes, pierde.' }],
          ['dejar', 'laten', { alt: ['achterlaten', 'laten liggen', 'neerleggen'] }], ['el bolso', 'de tas', { alt: ['de handtas', 'handtas'] }], ['el cargador', 'de oplader', { alt: ['de lader', 'lader'] }]],
        s: [['Estoy buscando las llaves.', 'Ik ben de sleutels aan het zoeken.', { c: 'GERUND', x: ['llaves'] }], ['Las estoy buscando.', 'Ik ben ze aan het zoeken.', { c: 'OBJ-PRON', alt: ['Estoy buscándolas.'] }],
          ['No encuentro el cargador.', 'Ik kan de oplader niet vinden.', { c: 'CONJ-STEM' }], ['¿El mensaje? Estoy escribiéndolo.', 'Het bericht? Ik ben het aan het schrijven.', { c: 'OBJ-PRON', alt: ['¿El mensaje? Lo estoy escribiendo.'] }],
          ['Siempre pierdo las llaves.', 'Ik raak altijd mijn sleutels kwijt.', { c: 'CONJ-STEM' }], ['He dejado el móvil en casa.', 'Ik heb mijn mobiel thuis laten liggen.'], ['Las llaves están en mi bolso.', 'De sleutels zitten in mijn tas.']],
        c: [['¿El libro? ___ estoy leyendo.', 'Lo', 'Het boek? Ik ben het aan het lezen.', ['Lo', 'Le', 'El'], { c: 'OBJ-PRON', wrong: { le: 'OBJ-PRON', el: 'OBJ-PRON' } }],
          ['___', 'Lo estoy buscando', 'Ik ben het aan het zoeken.', ['Lo estoy buscando', 'Estoy lo buscando', 'Estoy buscando lo'], { c: 'OBJ-PRON', wrong: { 'estoy lo buscando': 'OBJ-PRON', 'estoy buscando lo': 'OBJ-PRON' }, why: 'Lo staat voor estar of vast aan het gerundio (buscándolo), nooit ertussenin.' }],
          ['Estoy ___.', 'buscándolas', 'Ik ben ze aan het zoeken.', ['buscándolas', 'buscando las', 'buscandolas'], { c: 'OBJ-PRON', wrong: { 'buscando las': 'OBJ-PRON', buscandolas: 'ACCENT' }, why: 'Las komt vast aan het gerundio, en dan krijgt de a een accent: buscándolas.' }],
          ['No ___ las llaves.', 'encuentro', 'Ik kan de sleutels niet vinden.', ['encuentro', 'encontro', 'encuentra'], { c: 'CONJ-STEM', wrong: { encontro: 'CONJ-STEM', encuentra: 'AGR-VERB' } }]],
      },
    ],
    dialog: {
      title: 'Wat ben je aan het doen?',
      lines: [['Luis', 'Hola, Ana. ¿Qué estás haciendo?', 'Hallo, Ana. Wat ben je aan het doen?'], ['Ana', 'Estoy buscando las llaves. No las encuentro.', 'Ik ben mijn sleutels aan het zoeken. Ik kan ze niet vinden.'],
        ['Luis', '¿Las has dejado en el bolso?', 'Heb je ze in je tas laten zitten?'], ['Ana', 'No. Tom también las está buscando. ¿Y tú?', 'Nee. Tom is ze ook aan het zoeken. En jij?'],
        ['Luis', 'Estoy esperando el autobús. Te llamo porque no contestas los mensajes.', 'Ik sta op de bus te wachten. Ik bel je omdat je niet op mijn berichten reageert.'],
        ['Ana', 'Perdona. No tengo batería y estoy cargando el móvil.', 'Sorry. Mijn batterij is leeg en ik ben mijn mobiel aan het opladen.'], ['Luis', 'Ana, ¿las llaves no están en la puerta?', 'Ana, zitten de sleutels niet in de deur?']],
      q: [['Wat zoekt Ana?', ['Haar mobiel', 'Haar sleutels', 'Haar tas'], 1], ['Waarom reageert Ana niet op de berichten?', ['Ze slaapt', 'Haar batterij is leeg', 'Ze is aan het werk'], 1]],
    },
  },
  {
    id: 29, title: 'Vragen en toestemming', goal: 'Iemand iets vragen, beleefd met usted, en zeggen aan wie',
    intro: `<p><b>Iets vragen</b> doe je in het Spaans kort, met het presens en een vraagtoon:</p>
<ul><li><i>¿Puedes ayudarme?</i> (kun je me helpen?), <i>¿Puedo abrir la ventana?</i> (mag ik?). Poder is kunnen en mogen.</li>
<li><i>¿Me pasas la sal?</i> Letterlijk "geef je mij het zout aan". Dat is niet onbeleefd; por favor erbij is genoeg.</li></ul>
<p><b>Usted</b> (u) gebruik je in formele situaties en tegen ouderen die je niet kent. Het krijgt de vorm van <b>él en ella</b>, en ustedes die van ellos:</p>
<table><tr><td>tú</td><td>¿Puedes repetir?</td><td>tu coche</td><td>perdona</td></tr><tr><td>usted</td><td>¿Puede repetir?</td><td>su coche</td><td>disculpe</td></tr></table>
<p>In Spanje zeg je veel eerder tú dan je in Nederland jij zegt: in winkels en bars is tú heel gewoon.</p>
<p><b>Le, les</b> betekenen "aan hem, haar, u" en "aan hen". Ook voor een vrouw is het le. De persoon wordt vaak dubbel genoemd: <i><b>Le</b> escribo <b>a María</b></i>.</p>`,
    lessons: [
      {
        w: [['usted', 'u', { n: 'Krijgt de werkwoordsvorm van él en ella.' }], ['ustedes', 'u (meervoud)', { alt: ['u', 'jullie'], n: 'Krijgt de vorm van ellos.' }], ['el señor', 'de meneer', { alt: ['meneer', 'de heer', 'heer'] }],
          ['la señora', 'de mevrouw', { alt: ['mevrouw', 'de dame', 'dame'] }], ['disculpe', 'pardon (tegen u)', { alt: ['pardon', 'sorry', 'neemt u me niet kwalijk', 'excuseert u mij'] }], ['el cliente', 'de klant', { n: 'Vrouw: la clienta.' }],
          ['tomar', 'nemen (eten of drinken)', { alt: ['nemen', 'drinken', 'gebruiken'], n: 'Tomar un café = een koffie drinken.' }]],
        s: [['¿Cómo está usted?', 'Hoe gaat het met u?', { c: 'TU-USTED' }], ['¿Puede repetir, por favor?', 'Kunt u dat herhalen, alstublieft?', { c: 'TU-USTED' }], ['Disculpe, ¿puede ayudarme?', 'Pardon, kunt u mij helpen?', { c: 'TU-USTED' }],
          ['¿De dónde son ustedes?', 'Waar komt u vandaan?', { c: 'TU-USTED' }], ['Buenos días, señora. ¿Qué quiere tomar?', 'Goedemorgen, mevrouw. Wat wilt u drinken?', { c: 'TU-USTED' }],
          ['El cliente quiere pagar con tarjeta.', 'De klant wil met de pinpas betalen.'], ['Señor, ¿tiene usted su entrada?', 'Meneer, heeft u uw kaartje?', { c: 'TU-USTED' }]],
        c: [['¿Cómo ___ usted?', 'está', 'Hoe gaat het met u?', ['está', 'estás', 'estáis'], { c: 'TU-USTED', wrong: { 'estás': 'TU-USTED', 'estáis': 'TU-USTED' }, why: 'Usted krijgt de vorm van él en ella: está.' }],
          ['¿Ustedes ___ de España?', 'son', 'Komt u uit Spanje?', ['son', 'sois', 'es'], { c: 'TU-USTED', wrong: { sois: 'TU-USTED', es: 'AGR-VERB' }, why: 'Ustedes krijgt de vorm van ellos: son. Sois hoort bij vosotros.' }],
          ['Señora, ¿___ ayudarme?', 'puede', 'Mevrouw, kunt u mij helpen?', ['puede', 'puedes', 'podéis'], { c: 'TU-USTED', wrong: { puedes: 'TU-USTED', 'podéis': 'TU-USTED' } }],
          ['Disculpe, ¿es este ___ coche?', 'su', 'Pardon, is dit uw auto?', ['su', 'tu', 'vuestro'], { c: 'TU-USTED', wrong: { tu: 'TU-USTED', vuestro: 'TU-USTED' }, why: 'Bij usted hoort su, niet tu.' }]],
      },
      {
        w: [['prestar', 'uitlenen', { alt: ['lenen', 'lenen aan'], n: '¿Me prestas tu libro? = mag ik je boek lenen?' }], ['pasar', 'aangeven', { alt: ['doorgeven', 'langskomen', 'voorbijgaan', 'gebeuren'], n: 'Ook gebeuren: ¿qué pasa?' }],
          ['el favor', 'de gunst', { alt: ['het plezier', 'plezier', 'de dienst'], n: 'Hacer un favor = een plezier doen.' }], ['¿te importa?', 'vind je het erg?', { alt: ['vind je het erg', 'vind je het vervelend', 'heb je er bezwaar tegen'] }],
          ['por supuesto', 'uiteraard', { alt: ['natuurlijk', 'vanzelfsprekend', 'zeker'] }], ['la sal', 'het zout']],
        s: [['¿Me pasas la sal, por favor?', 'Geef je me het zout even aan, alsjeblieft?', { c: 'IND-OBJ' }], ['¿Me prestas tu bolígrafo?', 'Mag ik je pen lenen?', { c: 'IND-OBJ' }], ['¿Puedo usar tu ordenador?', 'Mag ik je computer gebruiken?'],
          ['¿Puedes hacerme un favor?', 'Kun je me een plezier doen?'], ['¿Te importa cerrar la puerta?', 'Vind je het erg om de deur dicht te doen?'], ['Sí, por supuesto.', 'Ja, natuurlijk.'],
          ['¿Podemos pagar con tarjeta?', 'Kunnen wij met de pinpas betalen?']],
        c: [['¿Me ___ la sal?', 'pasas', 'Geef je me het zout aan?', ['pasas', 'paso', 'pasar'], { c: 'AGR-VERB', wrong: { paso: 'AGR-VERB', pasar: 'AGR-VERB' }, why: 'Je vraagt het aan tú: ¿me pasas?' }],
          ['¿___ abrir la ventana?', 'Puedo', 'Mag ik het raam opendoen?', ['Puedo', 'Puedes', 'Poder'], { c: 'AGR-VERB', wrong: { puedes: 'AGR-VERB', poder: 'AGR-VERB' }, why: 'Mag ik is puedo. Poder is kunnen en mogen.' }],
          ['¿___ prestas tu libro?', 'Me', 'Mag ik je boek lenen?', ['Me', 'Yo', 'Mi'], { c: 'IND-OBJ', wrong: { yo: 'IND-OBJ', mi: 'IND-OBJ' }, why: 'Aan mij is me, en dat staat voor het werkwoord.' }],
          ['¿Te importa ___ la puerta?', 'cerrar', 'Vind je het erg om de deur dicht te doen?', ['cerrar', 'cierras', 'cerrando'], { c: 'FRASE', wrong: { cierras: 'FRASE', cerrando: 'FRASE' }, why: 'Na ¿te importa? komt het hele werkwoord.' }]],
      },
      {
        w: [['les', 'hun', { alt: ['hen', 'aan hen', 'aan jullie'], n: 'Meervoud van le.' }], ['el paquete', 'het pakket', { alt: ['het pakje', 'pakje'] }], ['devolver', 'terugbrengen', { alt: ['teruggeven', 'terugsturen', 'retourneren'], n: 'Devuelvo, devuelves, devuelve.' }],
          ['preguntar', 'vragen', { alt: ['een vraag stellen', 'navragen'], n: 'Iets willen weten. Om iets vragen is pedir.' }], ['explicar', 'uitleggen', { alt: ['verklaren', 'toelichten'] }],
          ['el recibo', 'de bon', { alt: ['het bonnetje', 'bonnetje', 'de kassabon', 'kassabon', 'het ontvangstbewijs'] }]],
        s: [['Le pregunto al camarero.', 'Ik vraag het aan de ober.', { c: 'IND-OBJ' }], ['Les explico el ejercicio a los estudiantes.', 'Ik leg de oefening uit aan de studenten.', { c: 'IND-OBJ' }], ['¿Le doy el recibo?', 'Zal ik u de bon geven?', { c: 'IND-OBJ' }],
          ['Quiero devolver esta camisa.', 'Ik wil dit overhemd terugbrengen.'], ['Le mando un paquete a mi madre.', 'Ik stuur een pakket naar mijn moeder.', { c: 'IND-OBJ' }],
          ['Les he preguntado el precio.', 'Ik heb hun de prijs gevraagd.', { c: 'IND-OBJ' }], ['¿Puede explicarme el menú?', 'Kunt u mij het menu uitleggen?', { c: 'TU-USTED' }]],
        c: [['___ doy el libro a Luis.', 'Le', 'Ik geef het boek aan Luis.', ['Le', 'Lo', 'La'], { c: 'IND-OBJ', wrong: { lo: 'IND-OBJ', la: 'IND-OBJ' }, why: 'Aan iemand is le. Lo is het ding dat je geeft.' }],
          ['___ escribo a mis padres.', 'Les', 'Ik schrijf mijn ouders.', ['Les', 'Los', 'Le'], { c: 'IND-OBJ', wrong: { los: 'IND-OBJ', le: 'IND-OBJ' }, why: 'Aan meer personen is les.' }],
          ['Le pregunto ___ profesor.', 'al', 'Ik vraag het aan de leraar.', ['al', 'el', 'a el'], { c: 'PREP', wrong: { el: 'PREP', 'a el': 'PREP' }, why: 'Aan de leraar is a + el, en dat wordt al.' }],
          ['A María ___ mando un mensaje.', 'le', 'Ik stuur María een bericht.', ['le', 'la', 'lo'], { c: 'IND-OBJ', wrong: { la: 'IND-OBJ', lo: 'IND-OBJ' }, why: 'Le is ook voor een vrouw: a María le mando.' }]],
      },
    ],
    dialog: {
      title: 'Een overhemd terugbrengen',
      lines: [['Tom', 'Buenos días. Disculpe, ¿puede ayudarme?', 'Goedemorgen. Pardon, kunt u mij helpen?'], ['Carlos', 'Por supuesto, señor. ¿Qué necesita?', 'Natuurlijk, meneer. Wat heeft u nodig?'],
        ['Tom', 'Quiero devolver esta camisa. Es muy pequeña.', 'Ik wil dit overhemd terugbrengen. Het is heel klein.'], ['Carlos', '¿Tiene usted el recibo?', 'Heeft u de bon?'],
        ['Tom', 'Sí, aquí está. ¿Me da una talla más grande?', 'Ja, hier is hij. Geeft u mij een grotere maat?'], ['Carlos', 'Claro. Le traigo una enseguida.', 'Natuurlijk. Ik breng u er meteen een.'],
        ['Tom', 'Muchas gracias. Es usted muy amable.', 'Hartelijk dank. U bent heel vriendelijk.']],
      q: [['Wat wil Tom?', ['Een overhemd kopen', 'Een overhemd terugbrengen', 'De prijs weten'], 1], ['Hoe spreekt Tom de verkoper aan?', ['Met tú', 'Met usted', 'Met vosotros'], 1]],
    },
  },
  {
    id: 30, title: 'Iemand iets geven', goal: 'Zeggen wat je aan wie geeft, met twee voornaamwoorden',
    intro: `<p>Bij geven zijn er twee voorwerpen: het ding (<b>lo, la, los, las</b>) en de persoon (<b>me, te, le, nos, os, les</b>).</p>
<ul><li>Staan ze samen, dan komt <b>eerst de persoon, dan het ding</b>: <i>Te lo doy</i> (ik geef het jou). In het Nederlands is het andersom.</li>
<li>Le of les voor lo, la, los, las wordt <b>se</b>: niet <i>le lo doy</i> maar <i>se lo doy</i> (ik geef het hem, haar of hun).</li>
<li>Ze staan samen voor het vervoegde werkwoord, ook in de voltooide tijd: <i>Se lo he dado</i>.</li></ul>
<p><b>Verdubbeling.</b> Noem je de persoon met a, dan blijft het voornaamwoord toch staan: <i><b>A</b> mi madre <b>le</b> regalo flores</i>. Dat voelt dubbel, maar zonder le klopt de zin niet. Omdat se van alles kan zijn, zet je er vaak bij wie je bedoelt: <i>Se lo doy <b>a Ana</b></i>.</p>`,
    lessons: [
      {
        w: [['el regalo', 'het cadeau', { alt: ['het cadeautje', 'cadeautje', 'het geschenk', 'geschenk', 'kado'] }], ['regalar', 'cadeau geven', { alt: ['schenken', 'cadeau doen', 'geven'] }], ['la flor', 'de bloem'],
          ['el reloj', 'het horloge', { alt: ['de klok', 'klok'] }], ['la sorpresa', 'de verrassing'], ['el juguete', 'het speelgoed', { alt: ['het speeltje', 'speeltje'] }]],
        s: [['Le regalo flores a mi madre.', 'Ik geef mijn moeder bloemen cadeau.', { c: 'IND-OBJ', x: ['flores'] }], ['Mis padres me han regalado un reloj.', 'Mijn ouders hebben mij een horloge cadeau gegeven.', { c: 'IND-OBJ' }],
          ['¿Qué le regalas a tu hermano?', 'Wat geef je je broer cadeau?', { c: 'IND-OBJ' }], ['Es una sorpresa para Ana.', 'Het is een verrassing voor Ana.'],
          ['Les compramos juguetes a los niños.', 'Wij kopen speelgoed voor de kinderen.', { c: 'IND-OBJ', x: ['juguetes'] }], ['A mí me gustan los regalos pequeños.', 'Ik houd van kleine cadeaus.', { c: 'GUSTAR', x: ['regalos', 'pequeños'] }],
          ['A Luis le hemos comprado un libro.', 'Voor Luis hebben wij een boek gekocht.', { c: 'IND-OBJ' }]],
        c: [['A mi madre ___ regalo flores.', 'le', 'Ik geef mijn moeder bloemen.', ['le', 'la', 'ella'], { c: 'IND-OBJ', wrong: { la: 'IND-OBJ', ella: 'IND-OBJ' }, why: 'Ook als a mi madre er al staat, blijft le verplicht.' }],
          ['___ Luis le doy un reloj.', 'A', 'Ik geef Luis een horloge.', ['A', 'Para', 'El'], { c: 'IND-OBJ', wrong: { para: 'IND-OBJ', el: 'IND-OBJ' }, why: 'De persoon die iets krijgt, krijgt a: a Luis le doy.' }],
          ['A mis hijos ___ compro juguetes.', 'les', 'Ik koop speelgoed voor mijn kinderen.', ['les', 'le', 'los'], { c: 'IND-OBJ', wrong: { le: 'IND-OBJ', los: 'IND-OBJ' } }],
          ['¿___ ti te gusta el regalo?', 'A', 'Vind jij het cadeau mooi?', ['A', 'Para', 'De'], { c: 'IND-OBJ', wrong: { para: 'IND-OBJ', de: 'IND-OBJ' } }]],
      },
      {
        w: [['enseñar', 'laten zien', { alt: ['tonen', 'onderwijzen', 'lesgeven', 'leren (aan iemand)'] }], ['guardar', 'bewaren', { alt: ['opbergen', 'wegleggen', 'opslaan'] }], ['la caja', 'de doos', { alt: ['de kassa', 'kassa'] }],
          ['el anillo', 'de ring'], ['el collar', 'de ketting', { alt: ['de halsketting', 'halsketting'] }], ['precioso', 'prachtig', { alt: ['schitterend', 'heel mooi', 'beeldschoon'] }]],
        s: [['¿Me lo enseñas?', 'Laat je het me zien?', { c: 'IND-OBJ' }], ['Te lo doy mañana.', 'Ik geef het je morgen.', { c: 'IND-OBJ' }], ['El anillo me lo ha regalado mi marido.', 'De ring heb ik van mijn man gekregen.', { c: 'IND-OBJ' }],
          ['¿Las fotos? Te las mando esta noche.', "De foto's? Ik stuur ze je vanavond.", { c: 'IND-OBJ' }], ['Nos lo ha dicho Ana.', 'Ana heeft het ons gezegd.', { c: 'IND-OBJ' }],
          ['Guardo las cartas en una caja.', 'Ik bewaar de brieven in een doos.', { x: ['cartas'] }], ['¡Qué collar tan precioso!', 'Wat een prachtige ketting!']],
        c: [['___', 'Te lo doy', 'Ik geef het jou.', ['Te lo doy', 'Lo te doy', 'Doy te lo'], { c: 'IND-OBJ', wrong: { 'lo te doy': 'IND-OBJ', 'doy te lo': 'IND-OBJ' }, why: 'Eerst de persoon (te), dan het ding (lo), en allebei voor het werkwoord.' }],
          ['¿El libro? ___ lo doy mañana.', 'Te', 'Het boek? Ik geef het je morgen.', ['Te', 'Tú', 'Ti'], { c: 'IND-OBJ', wrong: { 'tú': 'IND-OBJ', ti: 'IND-OBJ' } }],
          ['¿La caja? Me ___ ha dado Ana.', 'la', 'De doos? Die heeft Ana mij gegeven.', ['la', 'lo', 'le'], { c: 'IND-OBJ', wrong: { lo: 'GEN-ART', le: 'IND-OBJ' }, why: 'La caja is vrouwelijk, dus la.' }],
          ['¿Las flores? Te ___ traigo yo.', 'las', 'De bloemen? Die breng ik voor je mee.', ['las', 'los', 'les'], { c: 'IND-OBJ', wrong: { los: 'GEN-ART', les: 'IND-OBJ' } }]],
      },
      {
        w: [['envolver', 'inpakken', { alt: ['verpakken', 'inwikkelen'], n: 'Envuelvo, envuelves, envuelve.' }], ['el papel', 'het papier'], ['la bolsa', 'de zak', { alt: ['de tas', 'het tasje', 'tasje', 'de plastic tas'] }],
          ['el dependiente', 'de verkoper', { alt: ['de winkelbediende', 'winkelbediende'], n: 'Vrouw: la dependienta.' }], ['el cambio', 'het wisselgeld', { alt: ['het kleingeld', 'de verandering', 'verandering'] }],
          ['contar', 'vertellen', { alt: ['tellen'], n: 'Cuento, cuentas, cuenta.' }]],
        s: [['Se lo doy a Ana.', 'Ik geef het aan Ana.', { c: 'IND-OBJ' }], ['¿El regalo? Se lo he dado a mi padre.', 'Het cadeau? Dat heb ik aan mijn vader gegeven.', { c: 'IND-OBJ' }],
          ['La carta se la mando a mis abuelos.', 'De brief stuur ik naar mijn grootouders.', { c: 'IND-OBJ' }], ['¿Me lo envuelve para regalo, por favor?', 'Kunt u het als cadeau inpakken, alstublieft?', { c: 'IND-OBJ' }],
          ['Se lo cuento todo a mi hermana.', 'Ik vertel alles aan mijn zus.', { c: 'IND-OBJ' }], ['El dependiente envuelve el regalo con papel rojo.', 'De verkoper pakt het cadeau in met rood papier.'],
          ['¿Se lo has dicho a tus padres?', 'Heb je het tegen je ouders gezegd?', { c: 'IND-OBJ' }]],
        c: [['___ lo doy a Luis.', 'Se', 'Ik geef het aan Luis.', ['Se', 'Le', 'Lo'], { c: 'IND-OBJ', wrong: { le: 'IND-OBJ', lo: 'IND-OBJ' }, why: 'Le voor lo wordt se: se lo doy.' }],
          ['¿Las flores? ___ las regalo a mi madre.', 'Se', 'De bloemen? Die geef ik aan mijn moeder.', ['Se', 'Le', 'La'], { c: 'IND-OBJ', wrong: { le: 'IND-OBJ', la: 'IND-OBJ' }, why: 'Ook voor las wordt le se: se las regalo.' }],
          ['___', 'Se lo he dicho', 'Ik heb het hem gezegd.', ['Se lo he dicho', 'Le lo he dicho', 'He se lo dicho'], { c: 'IND-OBJ', wrong: { 'le lo he dicho': 'IND-OBJ', 'he se lo dicho': 'OBJ-PRON' }, why: 'Se lo staat samen voor he. Tussen he en het deelwoord komt niets.' }],
          ['¿Me da ___ bolsa, por favor?', 'una', 'Geeft u mij een zak, alstublieft?', ['una', 'un'], { c: 'GEN-ART' }]],
      },
    ],
    dialog: {
      title: 'Een cadeau voor oma',
      lines: [['Ana', 'Luis, mañana es el cumpleaños de mi abuela. ¿Qué le regalo?', 'Luis, morgen is mijn oma jarig. Wat geef ik haar?'], ['Luis', '¿Le gustan las flores?', 'Houdt ze van bloemen?'],
        ['Ana', 'Sí, pero se las regalo siempre. Quiero una sorpresa.', 'Ja, maar die geef ik haar altijd. Ik wil een verrassing.'], ['Luis', '¿Y este collar? Es precioso.', 'En deze ketting? Die is prachtig.'],
        ['Ana', '¡Sí! Se lo compro. Disculpe, ¿me lo envuelve para regalo?', 'Ja! Die koop ik voor haar. Pardon, kunt u hem als cadeau inpakken?'],
        ['Carlos', 'Por supuesto. Se lo pongo en una caja y le doy una bolsa.', 'Natuurlijk. Ik doe hem voor u in een doos en ik geef u een zak.'], ['Ana', 'Gracias. ¿Tiene cambio de cincuenta euros?', 'Bedankt. Heeft u wisselgeld van vijftig euro?']],
      q: [['Waarom wil Ana geen bloemen geven?', ['Oma houdt er niet van', 'Die geeft ze altijd al', 'Ze zijn te duur'], 1], ['Wat koopt Ana?', ['Een ring', 'Een ketting', 'Een horloge'], 1]],
    },
  },
  {
    id: 31, title: 'Gezondheid', goal: 'Zeggen wat er pijn doet en wat je moet doen om beter te worden',
    intro: `<p><b>Doler</b> (pijn doen) werkt als gustar: wat pijn doet is het onderwerp.</p>
<table><tr><td>Me <b>duele</b> la cabeza.</td><td>Ik heb hoofdpijn.</td></tr><tr><td>Me <b>duelen</b> los pies.</td><td>Mijn voeten doen pijn.</td></tr><tr><td>A Ana <b>le</b> duele la espalda.</td><td>Ana heeft rugpijn.</td></tr></table>
<ul><li>Bij lichaamsdelen staat <b>el, la</b> en niet mi, tu: <i>me duele <b>la</b> cabeza</i>. Me zegt al van wie het hoofd is.</li>
<li><b>Hay que</b> + infinitief = je moet, in het algemeen: <i>Hay que descansar</i>. Voor één persoon gebruik je tener que.</li>
<li>Koorts en hoest <b>heb</b> je: <i>tengo fiebre</i>. Verkouden <b>ben</b> je: <i>estoy resfriado</i>.</li></ul>
<p>Sommige bijvoeglijke naamwoorden betekenen iets anders met ser dan met estar:</p>
<table><tr><td></td><td>ser</td><td>estar</td></tr><tr><td>malo</td><td>slecht</td><td>ziek</td></tr><tr><td>bueno</td><td>goed</td><td>lekker</td></tr><tr><td>listo</td><td>slim</td><td>klaar</td></tr><tr><td>aburrido</td><td>saai</td><td>verveeld</td></tr></table>`,
    lessons: [
      {
        w: [['doler', 'pijn doen', { alt: ['zeer doen'], n: 'Me duele, me duelen. Werkt als gustar.' }], ['la cabeza', 'het hoofd'], ['la espalda', 'de rug'], ['la garganta', 'de keel'],
          ['la mano', 'de hand', { n: 'Vrouwelijk, al eindigt het op -o.' }], ['el pie', 'de voet']],
        s: [['Me duele la cabeza.', 'Ik heb hoofdpijn.', { c: 'GUSTAR' }], ['Me duelen los pies.', 'Mijn voeten doen pijn.', { c: 'GUSTAR', x: ['pies'] }], ['¿Te duele la espalda?', 'Heb je pijn in je rug?', { c: 'GUSTAR' }],
          ['A Ana le duele la garganta.', 'Ana heeft keelpijn.', { c: 'GUSTAR' }], ['A mi padre le duelen las manos.', 'Mijn vader heeft pijn aan zijn handen.', { c: 'GUSTAR', x: ['manos'] }],
          ['¿Qué te duele?', 'Wat doet er pijn?'], ['Hoy no me duele nada.', 'Vandaag doet er niets pijn.', { c: 'NEG' }]],
        c: [['Me ___ la cabeza.', 'duele', 'Ik heb hoofdpijn.', ['duele', 'duelo', 'duelen'], { c: 'GUSTAR', wrong: { duelo: 'GUSTAR', duelen: 'GUSTAR' }, why: 'La cabeza is het onderwerp en enkelvoud, dus duele.' }],
          ['Me ___ los pies.', 'duelen', 'Mijn voeten doen pijn.', ['duelen', 'duele', 'duelo'], { c: 'GUSTAR', wrong: { duele: 'GUSTAR', duelo: 'GUSTAR' } }],
          ['Me duele ___ espalda.', 'la', 'Mijn rug doet pijn.', ['la', 'mi', 'el'], { c: 'GEN-ART', wrong: { mi: 'POSS', el: 'GEN-ART' }, why: 'Bij lichaamsdelen staat het lidwoord. Me zegt al van wie de rug is.' }],
          ['Me duele ___ mano.', 'la', 'Mijn hand doet pijn.', ['la', 'el'], { c: 'GEN-ART', why: 'Mano eindigt op -o, maar is vrouwelijk: la mano.' }]],
      },
      {
        w: [['la fiebre', 'de koorts'], ['el dolor', 'de pijn'], ['la pastilla', 'de pil', { alt: ['het pilletje', 'pilletje', 'het tablet', 'tablet'] }], ['la tos', 'de hoest'],
          ['hay que', 'je moet', { alt: ['men moet', 'er moet', 'het is nodig om'], n: 'Algemeen, zonder persoon: hay que descansar.' }], ['mal', 'niet goed', { alt: ['slecht', 'beroerd', 'ziek'], n: 'Bijwoord: me encuentro mal = ik voel me niet goed.' }],
          ['resfriado', 'verkouden']],
        s: [['Tengo fiebre.', 'Ik heb koorts.', { c: 'TENER-STATE' }], ['Tengo dolor de cabeza.', 'Ik heb hoofdpijn.'], ['Hay que beber mucha agua.', 'Je moet veel water drinken.'], ['Tienes que tomar una pastilla.', 'Je moet een pil nemen.'],
          ['Estoy resfriado y tengo tos.', 'Ik ben verkouden en ik hoest.'], ['Me encuentro mal.', 'Ik voel me niet goed.', { c: 'REFL' }], ['Hay que ir al médico.', 'Je moet naar de dokter.']],
        c: [['___ que descansar.', 'Hay', 'Je moet rusten.', ['Hay', 'Tiene', 'Es'], { c: 'FRASE', wrong: { tiene: 'FRASE', es: 'FRASE' }, why: 'Zonder persoon is het hay que. Tener que hoort bij een persoon: tienes que.' }],
          ['___ fiebre.', 'Tengo', 'Ik heb koorts.', ['Tengo', 'Estoy', 'Soy'], { c: 'TENER-STATE' }],
          ['Hay que ___ agua.', 'beber', 'Je moet water drinken.', ['beber', 'bebe', 'bebes'], { c: 'FRASE', wrong: { bebe: 'FRASE', bebes: 'FRASE' }, why: 'Na hay que komt altijd het hele werkwoord.' }],
          ['Ana está ___.', 'resfriada', 'Ana is verkouden.', ['resfriada', 'resfriado', 'un resfriado'], { c: 'AGR-ADJ', wrong: { resfriado: 'AGR-ADJ', 'un resfriado': 'AGR-ADJ' } }]],
      },
      {
        w: [['malo', 'slecht', { alt: ['slechte', 'stout'], n: 'Estar malo = ziek zijn.' }], ['bueno', 'goed (bijvoeglijk)', { alt: ['goed', 'goede', 'braaf'], n: 'Estar bueno = lekker zijn. Voor een mannelijk woord: un buen libro.' }],
          ['listo', 'klaar', { alt: ['slim', 'gereed'], n: 'Estar listo = klaar zijn. Ser listo = slim zijn.' }], ['aburrido', 'saai', { alt: ['verveeld', 'vervelend'], n: 'Ser aburrido = saai zijn. Estar aburrido = zich vervelen.' }],
          ['sano', 'gezond'], ['la salud', 'de gezondheid']],
        s: [['Ana es muy lista.', 'Ana is heel slim.', { c: 'SER-ESTAR', x: ['lista'] }], ['La película es aburrida.', 'De film is saai.', { c: 'SER-ESTAR', x: ['aburrida'] }], ['Estoy aburrido en casa.', 'Ik verveel me thuis.', { c: 'SER-ESTAR' }],
          ['El niño está malo, tiene fiebre.', 'Het kind is ziek, het heeft koorts.', { c: 'SER-ESTAR' }], ['La fruta es buena para la salud.', 'Fruit is goed voor de gezondheid.', { c: 'SER-ESTAR' }],
          ['La tortilla está muy buena.', 'De tortilla is heel lekker.', { c: 'SER-ESTAR' }], ['Mi abuelo tiene noventa años y está sano.', 'Mijn opa is negentig en hij is gezond.']],
        c: [['La película ___ aburrida.', 'es', 'De film is saai.', ['es', 'está', 'hay'], { c: 'SER-ESTAR', wrong: { hay: 'SER-ESTAR' }, why: 'Saai zijn is een eigenschap: ser aburrido. Estar aburrido is zich vervelen.' }],
          ['Tom ___ aburrido, no tiene nada que hacer.', 'está', 'Tom verveelt zich, hij heeft niets te doen.', ['está', 'es', 'tiene'], { c: 'SER-ESTAR', wrong: { tiene: 'SER-ESTAR' } }],
          ['¿___ listos? Salimos ahora.', 'Estáis', 'Zijn jullie klaar? We gaan nu weg.', ['Estáis', 'Sois', 'Tenéis'], { c: 'SER-ESTAR', wrong: { 'tenéis': 'SER-ESTAR' }, why: 'Klaar zijn is estar listo. Ser listo betekent slim zijn.' }],
          ['Esta tarta ___ muy buena.', 'está', 'Deze taart is heel lekker.', ['está', 'es', 'hay'], { c: 'SER-ESTAR', wrong: { hay: 'SER-ESTAR' }, why: 'Lekker smaken is estar bueno.' }]],
      },
    ],
    dialog: {
      title: 'Bij de dokter',
      lines: [['Carlos', 'Buenos días. ¿Qué le pasa?', 'Goedemorgen. Wat scheelt eraan?'], ['Tom', 'Me encuentro mal. Me duele la garganta y tengo tos.', 'Ik voel me niet goed. Ik heb keelpijn en ik hoest.'],
        ['Carlos', '¿Tiene fiebre?', 'Heeft u koorts?'], ['Tom', 'Sí, un poco. Y me duele mucho la cabeza.', 'Ja, een beetje. En ik heb erge hoofdpijn.'],
        ['Carlos', 'Está usted resfriado. Hay que descansar y beber mucha agua.', 'U bent verkouden. U moet rusten en veel water drinken.'], ['Tom', '¿Tengo que tomar pastillas?', 'Moet ik pillen nemen?'],
        ['Carlos', 'Sí, una por la mañana y una por la noche. En tres días va a estar mejor.', "Ja, één 's ochtends en één 's avonds. Over drie dagen voelt u zich beter."]],
      q: [['Wat doet er pijn bij Tom?', ['Zijn rug en zijn voeten', 'Zijn keel en zijn hoofd', 'Zijn handen'], 1], ['Wat moet Tom doen?', ['Rusten en veel water drinken', 'Naar het ziekenhuis gaan', 'Meer sporten'], 0]],
    },
  },
  {
    id: 32, title: 'Instructies en advies', goal: 'Iemand zeggen wat hij moet doen: een recept of de weg',
    intro: `<p>Met de <b>gebiedende wijs</b> geef je een instructie of advies. Wie je aanspreekt bepaalt de vorm:</p>
<table><tr><td></td><td>hablar</td><td>comer</td><td>abrir</td></tr><tr><td>tú</td><td>habl<b>a</b></td><td>com<b>e</b></td><td>abr<b>e</b></td></tr><tr><td>vosotros</td><td>habl<b>ad</b></td><td>com<b>ed</b></td><td>abr<b>id</b></td></tr><tr><td>usted</td><td>habl<b>e</b></td><td>com<b>a</b></td><td>abr<b>a</b></td></tr></table>
<ul><li>De tú-vorm is gelijk aan de hij-vorm van het presens: <i>habla, come, cierra</i>.</li>
<li>Vosotros: de -r van de infinitief wordt -d. Altijd regelmatig.</li>
<li>Usted wisselt van klinker: -ar krijgt -e, -er en -ir krijgen -a. De basis is de ik-vorm: <i>gire, siga, cruce</i>.</li>
<li>Vijf korte vormen voor tú: <b>di</b> (decir), <b>haz</b> (hacer), <b>pon</b> (poner), <b>sal</b> (salir), <b>ven</b> (venir).</li>
<li>Een voornaamwoord komt eraan vast: <i>dime</i> (zeg me), <i>pruébala</i> (proef haar).</li></ul>
<p>In het Nederlands klinkt een bevel snel bot. In het Spaans is het gewoon, zeker met por favor.</p>`,
    lessons: [
      {
        w: [['cortar', 'snijden', { alt: ['knippen', 'afsnijden'] }], ['añadir', 'toevoegen', { alt: ['erbij doen', 'bijvoegen'] }], ['mezclar', 'mengen', { alt: ['mixen', 'door elkaar roeren'] }], ['el huevo', 'het ei'],
          ['la cebolla', 'de ui'], ['el aceite', 'de olie']],
        s: [['Corta las patatas.', 'Snijd de aardappels.', { c: 'IMPER' }], ['Añade un poco de aceite.', 'Voeg een beetje olie toe.', { c: 'IMPER' }], ['Mezcla los huevos con la cebolla.', 'Meng de eieren met de ui.', { c: 'IMPER', x: ['huevos'] }],
          ['Compra seis huevos, por favor.', 'Koop zes eieren, alsjeblieft.', { c: 'IMPER', x: ['huevos'] }], ['Abre la ventana, por favor.', 'Doe het raam open, alsjeblieft.', { c: 'IMPER' }], ['Bebe mucha agua.', 'Drink veel water.', { c: 'IMPER' }],
          ['Come más verdura.', 'Eet meer groente.', { c: 'IMPER' }]],
        c: [['___ la cebolla.', 'Corta', 'Snijd de ui.', ['Corta', 'Cortas', 'Cortar'], { c: 'IMPER', wrong: { cortas: 'IMPER', cortar: 'IMPER' }, why: 'De gebiedende wijs voor tú is de hij-vorm van het presens, zonder -s: corta.' }],
          ['___ más fruta.', 'Come', 'Eet meer fruit.', ['Come', 'Comes', 'Comer'], { c: 'IMPER', wrong: { comes: 'IMPER', comer: 'IMPER' } }],
          ['___ la puerta, por favor.', 'Abre', 'Doe de deur open, alsjeblieft.', ['Abre', 'Abres', 'Abri'], { c: 'IMPER', wrong: { abres: 'IMPER', abri: 'IMPER' } }],
          ['___ aceite está en la cocina.', 'El', 'De olie staat in de keuken.', ['El', 'La'], { c: 'GEN-ART' }]],
      },
      {
        w: [['la receta', 'het recept'], ['la sartén', 'de koekenpan', { alt: ['de pan', 'pan'] }], ['calentar', 'verwarmen', { alt: ['opwarmen', 'verhitten', 'warm maken'], n: 'Caliento, calientas, calienta.' }],
          ['probar', 'proeven', { alt: ['proberen', 'uitproberen', 'passen'], n: 'Pruebo, pruebas, prueba.' }], ['el minuto', 'de minuut'], ['echar', 'erbij doen', { alt: ['gooien', 'schenken', 'toevoegen', 'ingooien'] }]],
        s: [['Pon aceite en la sartén.', 'Doe olie in de koekenpan.', { c: 'IMPER' }], ['Haz la receta de mi abuela.', 'Maak het recept van mijn oma.', { c: 'IMPER' }], ['Ven aquí y prueba la tortilla.', 'Kom hier en proef de tortilla.', { c: 'IMPER' }],
          ['Dime, ¿qué necesitas?', 'Zeg het maar, wat heb je nodig?', { c: 'IMPER' }], ['Sal de la cocina, por favor.', 'Ga de keuken uit, alsjeblieft.', { c: 'IMPER' }],
          ['Calienta el aceite dos minutos.', 'Verwarm de olie twee minuten.', { c: 'IMPER', x: ['minutos'] }], ['Echa sal a las patatas.', 'Doe zout op de aardappels.', { c: 'IMPER' }]],
        c: [['___ la mesa, por favor.', 'Pon', 'Dek de tafel, alsjeblieft.', ['Pon', 'Pone', 'Pones'], { c: 'IMPER', wrong: { pone: 'IMPER', pones: 'IMPER' }, why: 'Poner heeft een korte vorm voor tú: pon.' }],
          ['___ los deberes.', 'Haz', 'Maak je huiswerk.', ['Haz', 'Hace', 'Haces'], { c: 'IMPER', wrong: { hace: 'IMPER', haces: 'IMPER' }, why: 'Hacer heeft een korte vorm voor tú: haz.' }],
          ['___ aquí, por favor.', 'Ven', 'Kom hier, alsjeblieft.', ['Ven', 'Viene', 'Vienes'], { c: 'IMPER', wrong: { viene: 'IMPER', vienes: 'IMPER' }, why: 'Venir heeft een korte vorm voor tú: ven.' }],
          ['___ de casa a las ocho.', 'Sal', 'Ga om acht uur de deur uit.', ['Sal', 'Sale', 'Sales'], { c: 'IMPER', wrong: { sale: 'IMPER', sales: 'IMPER' }, why: 'Salir heeft een korte vorm voor tú: sal.' }]],
      },
      {
        w: [['seguir', 'doorgaan', { alt: ['volgen', 'verdergaan', 'doorlopen'], n: 'Sigo, sigues, sigue.' }], ['cruzar', 'oversteken', { alt: ['kruisen'] }], ['la esquina', 'de hoek'],
          ['el semáforo', 'het stoplicht', { alt: ['het verkeerslicht', 'verkeerslicht'] }], ['hasta', 'tot', { alt: ['tot aan', 'totdat'] }], ['primero', 'eerst', { alt: ['ten eerste', 'als eerste'] }]],
        s: [['Sigue todo recto hasta el semáforo.', 'Ga rechtdoor tot het stoplicht.', { c: 'IMPER' }], ['Cruza la calle y gira a la derecha.', 'Steek de straat over en sla rechtsaf.', { c: 'IMPER' }],
          ['Gire a la izquierda en la esquina.', 'Slaat u linksaf op de hoek.', { c: 'TU-USTED' }], ['Siga todo recto, señora.', 'Gaat u rechtdoor, mevrouw.', { c: 'TU-USTED' }],
          ['Coged el autobús en la plaza.', 'Neem de bus op het plein.', { c: 'IMPER' }], ['Esperad aquí, por favor.', 'Wacht hier, alsjeblieft.', { c: 'IMPER' }], ['Primero cruce la plaza.', 'Steekt u eerst het plein over.', { c: 'TU-USTED' }]],
        c: [['Chicos, ___ aquí.', 'esperad', 'Jongens, wacht hier.', ['esperad', 'espera', 'esperáis'], { c: 'IMPER', wrong: { espera: 'IMPER', 'esperáis': 'IMPER' }, why: 'Voor vosotros wordt de -r van de infinitief een -d: esperad.' }],
          ['Señor, ___ a la derecha.', 'gire', 'Meneer, slaat u rechtsaf.', ['gire', 'gira', 'giras'], { c: 'TU-USTED', wrong: { gira: 'TU-USTED', giras: 'TU-USTED' }, why: 'Voor usted krijgt een werkwoord op -ar een -e: gire.' }],
          ['___ todo recto.', 'Sigue', 'Ga rechtdoor.', ['Sigue', 'Segue', 'Sigues'], { c: 'IMPER', wrong: { segue: 'CONJ-STEM', sigues: 'IMPER' } }],
          ['Señora, ___ la calle.', 'cruce', 'Mevrouw, steekt u de straat over.', ['cruce', 'cruza', 'cruze'], { c: 'TU-USTED', wrong: { cruza: 'TU-USTED', cruze: 'TU-USTED' }, why: 'Voor usted krijgt cruzar een -e, en de z wordt een c voor de e: cruce.' }]],
      },
    ],
    dialog: {
      title: 'Tortilla maken',
      lines: [['Ana', 'Luis, quiero hacer una tortilla. ¿Me ayudas?', 'Luis, ik wil een tortilla maken. Help je me?'], ['Luis', 'Claro. Primero corta las patatas y la cebolla.', 'Natuurlijk. Snijd eerst de aardappels en de ui.'],
        ['Ana', 'Vale. ¿Y ahora?', 'Oké. En nu?'], ['Luis', 'Pon mucho aceite en la sartén y calienta el aceite.', 'Doe veel olie in de koekenpan en verwarm de olie.'],
        ['Ana', '¿Echo sal?', 'Doe ik er zout bij?'], ['Luis', 'Sí, un poco. Ahora mezcla los huevos con las patatas.', 'Ja, een beetje. Meng nu de eieren met de aardappels.'],
        ['Ana', '¡Ven y pruébala! Está muy buena.', 'Kom en proef hem! Hij is heel lekker.']],
      q: [['Wat moet Ana als eerste doen?', ['De olie verwarmen', 'De aardappels en de ui snijden', 'De eieren mengen'], 1], ['Welke vorm gebruikt Luis voor zijn instructies?', ['De gebiedende wijs voor tú', 'De gebiedende wijs voor usted', 'De infinitief'], 0]],
    },
  },
  {
    id: 33, title: 'Mening geven', goal: 'Zeggen wat je van een film of restaurant vindt',
    intro: `<p><b>Encantar</b> (geweldig vinden), <b>interesar</b> (interesseren) en <b>parecer</b> (lijken, vinden) werken als gustar: het ding is het onderwerp.</p>
<table><tr><td>Me <b>encanta</b> esta serie.</td><td>Ik vind deze serie geweldig.</td></tr><tr><td>Me <b>encantan</b> las series.</td><td>Ik ben dol op series.</td></tr><tr><td>¿Qué <b>te parece</b>?</td><td>Wat vind je ervan?</td></tr><tr><td>Me <b>parece</b> caro.</td><td>Ik vind het duur.</td></tr></table>
<ul><li>Encantar is al heel sterk. Zeg dus niet <i>me encanta mucho</i>.</li>
<li>"Ik denk dat" is <b>creo que</b>. Que mag niet weg: <i>Creo <b>que</b> es caro</i>.</li>
<li>Over iets van gisteren gebruik je de indefinido: <i>Me gust<b>ó</b> la película</i>, <i>me gust<b>aron</b> las tapas</i>. Niet <i>me gusté</i>: de film is het onderwerp.</li>
<li><b>Me gustaría</b> + infinitief = ik zou graag willen: <i>Me gustaría ver esa serie</i>.</li></ul>`,
    lessons: [
      {
        w: [['encantar', 'geweldig vinden', { alt: ['dol zijn op', 'gek zijn op', 'heel leuk vinden', 'heerlijk vinden'], n: 'Me encanta, me encantan. Werkt als gustar.' }],
          ['interesar', 'interesseren', { alt: ['interessant vinden', 'boeien'], n: 'Me interesa = het interesseert mij.' }], ['el arte', 'de kunst'], ['la serie', 'de serie'], ['el actor', 'de acteur', { n: 'Vrouw: la actriz.' }],
          ['la novela', 'de roman']],
        s: [['Me encanta esta serie.', 'Ik vind deze serie geweldig.', { c: 'GUSTAR' }], ['Me encantan las películas españolas.', 'Ik ben dol op Spaanse films.', { c: 'GUSTAR', x: ['películas', 'españolas'] }],
          ['¿Te interesa el arte?', 'Interesseert kunst je?', { c: 'GUSTAR' }], ['A Luis le interesan los idiomas.', 'Luis is geïnteresseerd in talen.', { c: 'GUSTAR', x: ['idiomas'] }],
          ['No me interesa el fútbol.', 'Voetbal interesseert me niet.', { c: 'GUSTAR' }], ['Nos encanta cocinar.', 'Wij vinden koken heerlijk.', { c: 'GUSTAR' }], ['Estoy leyendo una novela muy bonita.', 'Ik ben een heel mooie roman aan het lezen.']],
        c: [['Me ___ las series.', 'encantan', 'Ik ben dol op series.', ['encantan', 'encanta', 'encanto'], { c: 'GUSTAR', wrong: { encanta: 'GUSTAR', encanto: 'GUSTAR' } }],
          ['___ encanta bailar.', 'Nos', 'Wij vinden dansen heerlijk.', ['Nos', 'Nosotros', 'Nuestro'], { c: 'GUSTAR', wrong: { nosotros: 'GUSTAR', nuestro: 'GUSTAR' } }],
          ['___ el chocolate.', 'Me encanta', 'Ik ben gek op chocolade.', ['Me encanta', 'Me encanta mucho', 'Yo encanto'], { c: 'GUSTAR', wrong: { 'me encanta mucho': 'GUSTAR', 'yo encanto': 'GUSTAR' }, why: 'Encantar is al heel sterk, dus zonder mucho.' }],
          ['A mis padres ___ interesa el arte.', 'les', 'Mijn ouders zijn geïnteresseerd in kunst.', ['les', 'le', 'se'], { c: 'GUSTAR', wrong: { le: 'GUSTAR', se: 'GUSTAR' } }]],
      },
      {
        w: [['parecer', 'lijken', { alt: ['vinden', 'schijnen'], n: 'Me parece caro = ik vind het duur.' }], ['creer', 'geloven', { alt: ['denken', 'vinden'], n: 'Creo que = ik denk dat.' }], ['la opinión', 'de mening', { alt: ['de opinie', 'opinie'] }],
          ['de acuerdo', 'akkoord', { alt: ['het eens', 'mee eens', 'eens', 'afgesproken'], n: 'Estar de acuerdo = het eens zijn.' }], ['interesante', 'interessant'], ['la comida', 'het eten', { alt: ['de maaltijd', 'maaltijd', 'het voedsel', 'de lunch'] }]],
        s: [['¿Qué te parece la película?', 'Wat vind je van de film?', { c: 'GUSTAR' }], ['Me parece muy interesante.', 'Ik vind het heel interessant.', { c: 'GUSTAR' }], ['Creo que es un buen restaurante.', 'Ik denk dat het een goed restaurant is.', { x: ['buen'] }],
          ['La comida me parece cara.', 'Ik vind het eten duur.', { c: 'GUSTAR' }], ['No estoy de acuerdo.', 'Ik ben het er niet mee eens.', { c: 'SER-ESTAR' }], ['En mi opinión, la serie es aburrida.', 'Naar mijn mening is de serie saai.'],
          ['El actor me parece muy bueno.', 'Ik vind de acteur heel goed.', { c: 'GUSTAR' }]],
        c: [['Me ___ interesante.', 'parece', 'Ik vind het interessant.', ['parece', 'parezco', 'parecen'], { c: 'GUSTAR', wrong: { parezco: 'GUSTAR', parecen: 'GUSTAR' } }],
          ['Las tapas me ___ caras.', 'parecen', 'Ik vind de tapas duur.', ['parecen', 'parece', 'parecemos'], { c: 'GUSTAR', wrong: { parece: 'GUSTAR', parecemos: 'GUSTAR' } }],
          ['Creo ___ es caro.', 'que', 'Ik denk dat het duur is.', ['que', 'qué', 'de'], { c: 'REL', wrong: { 'qué': 'ACCENT', de: 'REL' }, why: 'Dat is que, zonder accent, en het mag niet weg.' }],
          ['___ de acuerdo contigo.', 'Estoy', 'Ik ben het met je eens.', ['Estoy', 'Soy', 'Tengo'], { c: 'SER-ESTAR', wrong: { tengo: 'SER-ESTAR' }, why: 'Het eens zijn is estar de acuerdo.' }]],
      },
      {
        w: [['me gustaría', 'ik zou graag willen', { alt: ['ik zou graag', 'ik zou willen', 'ik zou het leuk vinden'] }], ['el final', 'het einde', { alt: ['het slot', 'slot', 'de afloop'] }], ['la historia', 'het verhaal', { alt: ['de geschiedenis', 'geschiedenis'] }],
          ['recomendar', 'aanraden', { alt: ['aanbevelen'], n: 'Recomiendo, recomiendas, recomienda.' }], ['el postre', 'het toetje', { alt: ['het nagerecht', 'nagerecht', 'het dessert', 'dessert'] }], ['el sitio', 'de plek', { alt: ['de plaats', 'plaats', 'de ruimte'] }]],
        s: [['Me gustó mucho la película.', 'Ik vond de film erg mooi.', { c: 'PRET' }], ['No me gustó el final.', 'Ik vond het einde niet goed.', { c: 'PRET' }], ['¿Te gustaron las tapas?', 'Vond je de tapas lekker?', { c: 'PRET' }],
          ['Me gustaría ver esa serie.', 'Ik zou die serie graag willen zien.'], ['Te recomiendo este sitio.', 'Ik raad je deze plek aan.', { c: 'CONJ-STEM' }], ['Nos encantó el postre.', 'Wij vonden het toetje heerlijk.', { c: 'PRET' }],
          ['La historia me pareció muy triste.', 'Ik vond het verhaal heel verdrietig.', { c: 'PRET' }]],
        c: [['Ayer vi la película y me ___ mucho.', 'gustó', 'Gisteren zag ik de film en ik vond hem erg mooi.', ['gustó', 'gusta', 'gusté'], { c: 'PRET', wrong: { gusta: 'PRET', 'gusté': 'GUSTAR' }, why: 'De film is het onderwerp, dus gustó. En ayer vraagt om de indefinido.' }],
          ['Me ___ las tapas de ayer.', 'gustaron', 'Ik vond de tapas van gisteren lekker.', ['gustaron', 'gustó', 'gustan'], { c: 'GUSTAR', wrong: { 'gustó': 'GUSTAR', gustan: 'PRET' } }],
          ['Me ___ ir a España.', 'gustaría', 'Ik zou graag naar Spanje willen gaan.', ['gustaría', 'gusta', 'gusto'], { c: 'FRASE', wrong: { gusta: 'FRASE', gusto: 'GUSTAR' }, why: 'Ik zou graag willen is me gustaría. Me gusta ir betekent: ik ga graag.' }],
          ['Te ___ este restaurante.', 'recomiendo', 'Ik raad je dit restaurant aan.', ['recomiendo', 'recomendo', 'recomienda'], { c: 'CONJ-STEM', wrong: { recomendo: 'CONJ-STEM', recomienda: 'AGR-VERB' } }]],
      },
    ],
    dialog: {
      title: 'Na de film',
      lines: [['María', '¿Qué te pareció la película?', 'Wat vond je van de film?'], ['Tom', 'Me encantó. La historia me pareció muy interesante.', 'Ik vond hem geweldig. Ik vond het verhaal heel interessant.'],
        ['María', '¿Sí? A mí no me gustó el final. Creo que fue muy triste.', 'Ja? Ik vond het einde niet goed. Ik denk dat het heel verdrietig was.'], ['Tom', 'No estoy de acuerdo. Y los actores me parecieron muy buenos.', 'Daar ben ik het niet mee eens. En ik vond de acteurs heel goed.'],
        ['María', 'Eso sí. ¿Te apetece cenar? Te recomiendo un sitio aquí cerca.', 'Dat wel. Heb je zin om te eten? Ik raad je een plek hier vlakbij aan.'], ['Tom', 'Vale. Me gustaría probar el pescado.', 'Oké. Ik zou graag de vis willen proeven.'],
        ['María', '¡Y el postre! Te va a encantar.', 'En het toetje! Dat ga je heerlijk vinden.']],
      q: [['Wat vond María niet goed aan de film?', ['De acteurs', 'Het einde', 'Het verhaal'], 1], ['Wat wil Tom graag proeven?', ['De vis', 'Het vlees', 'De tapas'], 0]],
    },
  },
  {
    id: 34, title: 'Hoe het vroeger was', goal: 'Vertellen over je jeugd en over wat veranderd is',
    intro: `<p>De <b>imperfecto</b> beschrijft hoe het vroeger was: gewoontes, situaties, leeftijd. In het Nederlands zeg je er vaak "vroeger" of "altijd" bij.</p>
<table><tr><td></td><td>hablar</td><td>comer, vivir</td></tr><tr><td>yo</td><td>habl<b>aba</b></td><td>com<b>ía</b></td></tr><tr><td>tú</td><td>habl<b>abas</b></td><td>com<b>ías</b></td></tr><tr><td>él, ella</td><td>habl<b>aba</b></td><td>com<b>ía</b></td></tr>
<tr><td>nosotros</td><td>habl<b>ábamos</b></td><td>com<b>íamos</b></td></tr><tr><td>vosotros</td><td>habl<b>abais</b></td><td>com<b>íais</b></td></tr><tr><td>ellos</td><td>habl<b>aban</b></td><td>com<b>ían</b></td></tr></table>
<ul><li>Yo en él zijn gelijk. De zin maakt duidelijk wie het is.</li>
<li>Maar drie werkwoorden zijn onregelmatig: <b>ser</b> (era, eras, era, éramos, erais, eran), <b>ir</b> (iba, ibas, iba, íbamos, ibais, iban) en <b>ver</b> (veía, veías, veía).</li>
<li><b>Había</b> = er was, er waren. Het blijft enkelvoud: <i>había dos cines</i>.</li>
<li>Als kind: <i>de pequeño</i> of <i>cuando era pequeño</i>.</li></ul>`,
    lessons: [
      {
        w: [['antes', 'vroeger', { alt: ['eerder', 'daarvoor', 'eerst'] }], ['cuando', 'toen', { alt: ['wanneer', 'als'], n: 'Zonder accent. Met accent is het een vraag: ¿cuándo?' }],
          ['de pequeño', 'als kind', { alt: ['toen ik klein was', 'als klein kind'], n: 'Een vrouw zegt de pequeña.' }], ['el campo', 'het platteland', { alt: ['het veld', 'veld', 'het land'] }], ['la bicicleta', 'de fiets'],
          ['el colegio', 'de basisschool', { alt: ['de school', 'school'] }]],
        s: [['Antes trabajaba en un banco.', 'Vroeger werkte ik bij een bank.', { c: 'IMPF-INDEF' }], ['De pequeño jugaba mucho al fútbol.', 'Als kind voetbalde ik veel.', { c: 'IMPF-INDEF' }],
          ['Cuando estudiaba, trabajaba en un bar.', 'Toen ik studeerde, werkte ik in een bar.', { c: 'IMPF-INDEF' }], ['Mi padre me llevaba al colegio en bicicleta.', 'Mijn vader bracht me met de fiets naar school.', { c: 'IMPF-INDEF' }],
          ['Todos los días jugábamos en el campo.', 'Elke dag speelden wij buiten op het land.', { c: 'IMPF-INDEF' }], ['Mi abuela cocinaba muy bien.', 'Mijn oma kookte heel goed.', { c: 'IMPF-INDEF' }],
          ['¿Estudiabas mucho en el colegio?', 'Leerde je veel op school?', { c: 'IMPF-INDEF' }]],
        c: [['Antes yo ___ en un hospital.', 'trabajaba', 'Vroeger werkte ik in een ziekenhuis.', ['trabajaba', 'trabajo', 'trabajabas'], { c: 'IMPF-INDEF', wrong: { trabajo: 'IMPF-INDEF', trabajabas: 'AGR-VERB' }, why: 'Antes vraagt om de imperfecto: trabajaba.' }],
          ['Nosotros ___ en el parque todos los días.', 'jugábamos', 'Wij speelden elke dag in het park.', ['jugábamos', 'jugabamos', 'jugaban'], { c: 'IMPF-INDEF', wrong: { jugabamos: 'ACCENT', jugaban: 'AGR-VERB' }, why: 'Alleen de nosotros-vorm krijgt een accent: jugábamos.' }],
          ['De pequeño, Luis ___ mucho.', 'cantaba', 'Als kind zong Luis veel.', ['cantaba', 'cantabas', 'canta'], { c: 'IMPF-INDEF', wrong: { cantabas: 'AGR-VERB', canta: 'IMPF-INDEF' } }],
          ['Mis padres ___ los domingos.', 'descansaban', 'Mijn ouders rustten op zondag uit.', ['descansaban', 'descansaba', 'descansan'], { c: 'IMPF-INDEF', wrong: { descansaba: 'AGR-VERB', descansan: 'IMPF-INDEF' } }]],
      },
      {
        w: [['había', 'er was', { alt: ['er waren', 'was er', 'waren er'], n: 'Verleden tijd van hay. Blijft enkelvoud.' }], ['la época', 'de tijd (periode)', { alt: ['de tijd', 'de periode', 'periode', 'het tijdperk'] }],
          ['el recuerdo', 'de herinnering', { alt: ['het aandenken', 'het souvenir'] }], ['feliz', 'gelukkig', { n: 'Meervoud: felices.' }], ['el caramelo', 'het snoepje', { alt: ['het snoep', 'snoep'] }], ['el juego', 'het spel', { alt: ['het spelletje', 'spelletje'] }]],
        s: [['Vivíamos en un piso pequeño.', 'Wij woonden in een klein appartement.', { c: 'IMPF-INDEF' }], ['Mi abuelo leía el periódico todas las mañanas.', 'Mijn opa las elke ochtend de krant.', { c: 'IMPF-INDEF', x: ['todas', 'mañanas'] }],
          ['De pequeño comía muchos caramelos.', 'Als kind at ik veel snoepjes.', { c: 'IMPF-INDEF', x: ['caramelos'] }], ['No había móviles.', 'Er waren geen mobieltjes.', { x: ['móviles'] }], ['En mi barrio había un cine.', 'In mijn wijk was een bioscoop.'],
          ['Teníamos muchos juegos en casa.', 'Wij hadden thuis veel spelletjes.', { c: 'IMPF-INDEF', x: ['juegos'] }], ['Tengo muy buenos recuerdos de esa época.', 'Ik heb heel goede herinneringen aan die tijd.', { x: ['recuerdos'] }]],
        c: [['En mi pueblo ___ dos tiendas.', 'había', 'In mijn dorp waren twee winkels.', ['había', 'habían', 'hay'], { c: 'IMPF-INDEF', wrong: { 'habían': 'AGR-VERB', hay: 'IMPF-INDEF' }, why: 'Había blijft enkelvoud, ook bij een meervoud: había dos tiendas.' }],
          ['De pequeña, Ana ___ en Madrid.', 'vivía', 'Als kind woonde Ana in Madrid.', ['vivía', 'vivia', 'vivaba'], { c: 'IMPF-INDEF', wrong: { vivia: 'ACCENT', vivaba: 'IMPF-INDEF' }, why: 'Werkwoorden op -er en -ir krijgen -ía, met accent.' }],
          ['Nosotros ___ mucha fruta.', 'comíamos', 'Wij aten veel fruit.', ['comíamos', 'comábamos', 'comían'], { c: 'IMPF-INDEF', wrong: { 'comábamos': 'IMPF-INDEF', 'comían': 'AGR-VERB' } }],
          ['Cuando yo ___ diez años, vivía en un pueblo.', 'tenía', 'Toen ik tien jaar was, woonde ik in een dorp.', ['tenía', 'era', 'tuve'], { c: 'IMPF-INDEF', wrong: { era: 'TENER-STATE', tuve: 'IMPF-INDEF' }, why: 'Leeftijd heb je, ook in het verleden: tenía diez años.' }]],
      },
      {
        w: [['el mundo', 'de wereld'], ['diferente', 'anders', { alt: ['verschillend', 'andere'] }], ['la costumbre', 'de gewoonte'], ['todavía', 'nog', { alt: ['nog steeds', 'nog altijd'] }],
          ['mismo', 'zelfde', { alt: ['dezelfde', 'hetzelfde'] }], ['cada', 'elk', { alt: ['elke', 'ieder', 'iedere'], n: 'Verandert nooit: cada día, cada semana.' }]],
        s: [['Cuando era pequeño, quería ser médico.', 'Toen ik klein was, wilde ik dokter worden.', { c: 'IMPF-INDEF' }], ['Íbamos a la playa cada verano.', 'Wij gingen elke zomer naar het strand.', { c: 'IMPF-INDEF' }],
          ['Mis abuelos veían la televisión por la noche.', "Mijn grootouders keken 's avonds televisie.", { c: 'IMPF-INDEF' }], ['Antes el mundo era diferente.', 'Vroeger was de wereld anders.', { c: 'IMPF-INDEF' }],
          ['Era una costumbre de mi familia.', 'Het was een gewoonte van mijn familie.'], ['Éramos muy felices.', 'Wij waren heel gelukkig.', { c: 'IMPF-INDEF', x: ['felices'] }],
          ['Todavía vivo en el mismo barrio.', 'Ik woon nog steeds in dezelfde wijk.']],
        c: [['Cuando yo ___ pequeño, vivía en el campo.', 'era', 'Toen ik klein was, woonde ik op het platteland.', ['era', 'estaba', 'iba'], { c: 'IMPF-INDEF', wrong: { estaba: 'SER-ESTAR', iba: 'IMPF-INDEF' } }],
          ['Nosotros ___ al colegio en autobús.', 'íbamos', 'Wij gingen met de bus naar school.', ['íbamos', 'ibamos', 'iban'], { c: 'IMPF-INDEF', wrong: { ibamos: 'ACCENT', iban: 'AGR-VERB' } }],
          ['Mi abuela ___ la televisión todas las noches.', 'veía', 'Mijn oma keek elke avond televisie.', ['veía', 'vía', 'veia'], { c: 'IMPF-INDEF', wrong: { 'vía': 'CONJ-STEM', veia: 'ACCENT' }, why: 'Ver houdt in de imperfecto de e: veía.' }],
          ['Antes mis padres ___ jóvenes.', 'eran', 'Vroeger waren mijn ouders jong.', ['eran', 'era', 'estaban'], { c: 'IMPF-INDEF', wrong: { era: 'AGR-VERB', estaban: 'SER-ESTAR' } }]],
      },
    ],
    dialog: {
      title: 'Hoe het vroeger was',
      lines: [['Tom', 'Carlos, ¿cómo era tu vida de pequeño?', 'Carlos, hoe was je leven als kind?'], ['Carlos', 'Muy diferente. Vivíamos en el campo y no había televisión.', 'Heel anders. Wij woonden op het platteland en er was geen televisie.'],
        ['Tom', '¿Y qué hacíais por la tarde?', "En wat deden jullie 's middags?"], ['Carlos', 'Jugábamos en la calle. Yo iba al colegio en bicicleta.', 'Wij speelden op straat. Ik ging met de fiets naar school.'],
        ['Tom', '¿Eras feliz?', 'Was je gelukkig?'], ['Carlos', 'Sí, mucho. Mi abuela cocinaba cada domingo para toda la familia.', 'Ja, heel erg. Mijn oma kookte elke zondag voor de hele familie.'],
        ['Tom', '¡Qué buena costumbre!', 'Wat een goede gewoonte!']],
      q: [['Waar woonde Carlos als kind?', ['In de stad', 'Op het platteland', 'Aan het strand'], 1], ['Hoe ging Carlos naar school?', ['Lopend', 'Met de bus', 'Met de fiets'], 2]],
    },
  },
  {
    id: 35, title: 'Een verhaal vertellen', goal: 'Vertellen wat er gebeurde en hoe de situatie was',
    intro: `<p>In een verhaal gebruik je de twee verleden tijden door elkaar. Ze doen elk iets anders:</p>
<table><tr><td><b>Imperfecto: het decor</b></td><td><b>Indefinido: wat er gebeurde</b></td></tr><tr><td>hoe het was, wat er bezig was, gewoontes</td><td>een gebeurtenis op één moment, een reeks acties</td></tr><tr><td><i>Dormía...</i> (ik sliep, was aan het slapen)</td><td><i>...cuando sonó el móvil.</i> (toen de mobiel ging)</td></tr></table>
<ul><li>Het Nederlands heeft voor allebei één vorm: "ik sliep", "hij belde". Vraag je daarom steeds af: is dit achtergrond (was aan het, altijd) of gebeurt er iets (toen, ineens)?</li>
<li><b>Mientras</b> (terwijl) trekt de imperfecto aan, <b>de repente</b> (plotseling) de indefinido.</li>
<li>Tijd, weer en gevoel als achtergrond: imperfecto. <i>Eran las diez. Hacía frío. Estaba cansado.</i></li>
<li>Verbind je zinnen met <i>por eso</i> (daarom), <i>así que</i> (dus), <i>aunque</i> (hoewel) en <i>al final</i> (uiteindelijk).</li></ul>`,
    lessons: [
      {
        w: [['de repente', 'plotseling', { alt: ['opeens', 'ineens', 'plots'] }], ['entonces', 'dan', { alt: ['toen', 'dus', 'op dat moment'] }], ['un día', 'op een dag', { alt: ['een dag', 'eens'] }],
          ['al final', 'uiteindelijk', { alt: ['aan het eind', 'op het einde', 'ten slotte'] }], ['el ruido', 'het lawaai', { alt: ['het geluid', 'geluid', 'de herrie', 'herrie'] }], ['entrar', 'binnenkomen', { alt: ['naar binnen gaan', 'binnengaan'] }]],
        s: [['Estaba en casa cuando llamó Ana.', 'Ik was thuis toen Ana belde.', { c: 'IMPF-INDEF' }], ['Dormía cuando sonó el móvil.', 'Ik sliep toen de mobiel ging.', { c: 'IMPF-INDEF' }],
          ['Mientras cocinaba, llegó mi hermano.', 'Terwijl ik kookte, kwam mijn broer aan.', { c: 'IMPF-INDEF' }], ['De repente entró un perro.', 'Plotseling kwam er een hond binnen.', { c: 'IMPF-INDEF' }],
          ['Un día fuimos a la playa y hacía mucho sol.', 'Op een dag gingen wij naar het strand en de zon scheen fel.', { c: 'IMPF-INDEF' }], ['Hacía frío y entonces volvimos a casa.', 'Het was koud en toen gingen wij terug naar huis.', { c: 'IMPF-INDEF' }],
          ['Al final encontré las llaves.', 'Uiteindelijk vond ik de sleutels.']],
        c: [['Yo ___ la televisión cuando llegó Luis.', 'veía', 'Ik keek televisie toen Luis aankwam.', ['veía', 'vi', 'veo'], { c: 'IMPF-INDEF', wrong: { vi: 'IMPF-INDEF', veo: 'IMPF-INDEF' }, why: 'Wat al bezig was, staat in de imperfecto: veía.' }],
          ['Mientras cenábamos, ___ Luis.', 'llegó', 'Terwijl wij aten, kwam Luis aan.', ['llegó', 'llegaba', 'llega'], { c: 'IMPF-INDEF', wrong: { llegaba: 'IMPF-INDEF', llega: 'IMPF-INDEF' }, why: 'Wat er op één moment gebeurt, staat in de indefinido: llegó.' }],
          ['___ las diez cuando llegué a casa.', 'Eran', 'Het was tien uur toen ik thuiskwam.', ['Eran', 'Fueron', 'Son'], { c: 'IMPF-INDEF', wrong: { fueron: 'IMPF-INDEF', son: 'IMPF-INDEF' }, why: 'De tijd is achtergrond en staat in de imperfecto: eran las diez.' }],
          ['De repente ___ el móvil.', 'sonó', 'Plotseling ging de mobiel.', ['sonó', 'sonaba', 'suena'], { c: 'IMPF-INDEF', wrong: { sonaba: 'IMPF-INDEF', suena: 'IMPF-INDEF' }, why: 'De repente kondigt een gebeurtenis aan: indefinido.' }]],
      },
      {
        w: [['olvidar', 'vergeten'], ['romper', 'breken', { alt: ['kapotmaken', 'stukmaken', 'scheuren'], n: 'Deelwoord: roto.' }], ['gracioso', 'grappig (om te lachen)', { alt: ['grappig', 'komisch', 'lollig', 'geestig'] }],
          ['el paraguas', 'de paraplu', { n: 'Enkelvoud en meervoud zijn gelijk.' }], ['la cartera', 'de portemonnee', { alt: ['de portefeuille', 'portefeuille', 'de beurs'] }], ['el miedo', 'de angst', { alt: ['de schrik', 'schrik'], n: 'Tener miedo = bang zijn.' }]],
        s: [['Llovía mucho y no tenía paraguas.', 'Het regende hard en ik had geen paraplu.', { c: 'IMPF-INDEF', x: ['llovía'] }], ['Olvidé la cartera en casa.', 'Ik heb mijn portemonnee thuis vergeten.'],
          ['Estaba nervioso porque tenía un examen.', 'Ik was zenuwachtig omdat ik een examen had.', { c: 'IMPF-INDEF' }], ['Tenía miedo porque había mucho ruido.', 'Ik was bang omdat er veel lawaai was.', { c: 'IMPF-INDEF' }],
          ['Rompí las gafas mientras jugaba al fútbol.', 'Ik brak mijn bril terwijl ik aan het voetballen was.', { c: 'IMPF-INDEF' }], ['Fue muy gracioso.', 'Het was heel grappig.'],
          ['Cuando llegamos, el restaurante estaba cerrado.', 'Toen wij aankwamen, was het restaurant dicht.', { c: 'IMPF-INDEF' }]],
        c: [['Ana ___ cansada y se acostó temprano.', 'estaba', 'Ana was moe en ging vroeg naar bed.', ['estaba', 'estuvo', 'era'], { c: 'IMPF-INDEF', wrong: { estuvo: 'IMPF-INDEF', era: 'SER-ESTAR' }, why: 'Hoe iemand zich voelde is achtergrond: estaba cansada.' }],
          ['No compré nada porque no ___ dinero.', 'tenía', 'Ik kocht niets omdat ik geen geld had.', ['tenía', 'tuve', 'tengo'], { c: 'IMPF-INDEF', wrong: { tuve: 'IMPF-INDEF', tengo: 'IMPF-INDEF' } }],
          ['Ayer ___ las gafas.', 'rompí', 'Gisteren heb ik mijn bril gebroken.', ['rompí', 'rompía', 'he roto'], { c: 'IMPF-INDEF', wrong: { 'rompía': 'IMPF-INDEF', 'he roto': 'PAST-CHOICE' }, why: 'Eén gebeurtenis op een afgesloten moment: indefinido.' }],
          ['Cuando ___ pequeño, me rompí la mano.', 'era', 'Toen ik klein was, brak ik mijn hand.', ['era', 'fui', 'estaba'], { c: 'IMPF-INDEF', wrong: { fui: 'IMPF-INDEF', estaba: 'SER-ESTAR' } }]],
      },
      {
        w: [['por eso', 'daarom', { alt: ['om die reden', 'vandaar'] }], ['así que', 'dus', { alt: ['zodat', 'dus toen'] }], ['aunque', 'hoewel', { alt: ['ook al', 'al'] }], ['además', 'bovendien', { alt: ['daarnaast', 'daarbij', 'ook nog'] }],
          ['por suerte', 'gelukkig maar', { alt: ['gelukkig', 'door geluk'] }], ['el momento', 'het moment', { alt: ['het ogenblik', 'ogenblik'] }]],
        s: [['Estaba cansado, por eso me acosté temprano.', 'Ik was moe, daarom ging ik vroeg naar bed.', { c: 'IMPF-INDEF' }], ['No había autobuses, así que fuimos a pie.', 'Er reden geen bussen, dus gingen wij lopend.', { c: 'IMPF-INDEF', x: ['autobuses'] }],
          ['Aunque llovía, salimos.', 'Hoewel het regende, gingen wij naar buiten.', { c: 'IMPF-INDEF' }], ['En ese momento entró el jefe.', 'Op dat moment kwam de baas binnen.'], ['Por suerte, tenía el móvil.', 'Gelukkig had ik mijn mobiel bij me.'],
          ['Hacía calor y, además, no había agua.', 'Het was warm en bovendien was er geen water.', { c: 'IMPF-INDEF' }], ['Era tarde, así que volvimos a casa.', 'Het was laat, dus gingen wij terug naar huis.', { c: 'IMPF-INDEF' }]],
        c: [['Estaba enfermo, ___ no fui a trabajar.', 'por eso', 'Ik was ziek, daarom ging ik niet werken.', ['por eso', 'porque', 'para eso'], { c: 'FRASE', wrong: { porque: 'FRASE', 'para eso': 'POR-PARA' }, why: 'Por eso = daarom (het gevolg). Porque = omdat (de reden).' }],
          ['___ estaba cansada, fue a la fiesta.', 'Aunque', 'Hoewel ze moe was, ging ze naar het feest.', ['Aunque', 'Porque', 'Por eso'], { c: 'FRASE', wrong: { porque: 'FRASE', 'por eso': 'FRASE' } }],
          ['Ayer ___ a Luis en el parque.', 'vi', 'Gisteren zag ik Luis in het park.', ['vi', 'veía', 'veo'], { c: 'IMPF-INDEF', wrong: { 'veía': 'IMPF-INDEF', veo: 'IMPF-INDEF' }, why: 'Eén keer, gisteren: indefinido.' }],
          ['De pequeño ___ al parque todos los días.', 'iba', 'Als kind ging ik elke dag naar het park.', ['iba', 'fui', 'voy'], { c: 'IMPF-INDEF', wrong: { fui: 'IMPF-INDEF', voy: 'IMPF-INDEF' }, why: 'Een gewoonte van vroeger: imperfecto.' }]],
      },
    ],
    dialog: {
      title: 'Wat een dag',
      lines: [['Luis', 'Ana, ¿qué te pasó ayer?', 'Ana, wat is er gisteren met je gebeurd?'], ['Ana', 'Iba al trabajo en bicicleta y llovía mucho.', 'Ik ging met de fiets naar mijn werk en het regende hard.'],
        ['Luis', '¿No tenías paraguas?', 'Had je geen paraplu?'], ['Ana', 'No. Y de repente vi que no tenía la cartera.', 'Nee. En plotseling zag ik dat ik mijn portemonnee niet had.'],
        ['Luis', '¿Y entonces qué hiciste?', 'En wat deed je toen?'], ['Ana', 'Volví a casa. La cartera estaba en la mesa, así que llegué tarde.', 'Ik ging terug naar huis. De portemonnee lag op tafel, dus ik kwam te laat.'],
        ['Luis', 'Por suerte, tu jefe es muy simpático.', 'Gelukkig is je baas heel aardig.']],
      q: [['Waarom ging Ana terug naar huis?', ['Ze had geen paraplu', 'Ze had haar portemonnee niet bij zich', 'Haar fiets was kapot'], 1], ['Hoe was het weer?', ['Het regende', 'De zon scheen', 'Het was warm'], 0]],
    },
  },
  {
    id: 36, title: 'Por en para', goal: 'Kiezen tussen por en para, de twee woorden voor "voor"',
    intro: `<p>Het Nederlandse "voor" is soms <b>para</b> en soms <b>por</b>. De kern:</p>
<table><tr><td><b>para: waar het naartoe gaat</b></td><td><b>por: waar het vandaan komt of langs gaat</b></td></tr><tr><td>doel: <i>Estudio para aprender.</i></td><td>oorzaak: <i>No salimos por el frío.</i></td></tr><tr><td>voor wie: <i>Es para ti.</i></td><td>ruil, prijs: <i>Pagué diez euros por el libro.</i></td></tr>
<tr><td>bestemming: <i>el tren para Madrid</i></td><td>door, langs: <i>Paseamos por el parque.</i></td></tr><tr><td>deadline: <i>para el lunes</i></td><td>middel: <i>por teléfono</i></td></tr><tr><td>mening: <i>para mí</i></td><td>dagdeel: <i>por la mañana</i></td></tr></table>
<ul><li>Bedanken is altijd met por: <i>Gracias por el regalo</i>.</li>
<li>Vaste verbindingen leer je als geheel: <i>por favor, por fin, por eso, por supuesto, por lo menos, por cierto, para siempre</i>.</li>
<li>Para + infinitief = om te. Nooit por voor een doel.</li></ul>`,
    lessons: [
      {
        w: [['el billete', 'het ticket', { alt: ['het kaartje', 'kaartje', 'het treinkaartje', 'het biljet', 'biljet'] }], ['reservar', 'reserveren', { alt: ['boeken', 'bespreken'] }], ['la reserva', 'de reservering', { alt: ['de boeking', 'boeking'] }],
          ['el destino', 'de bestemming', { alt: ['het lot'] }], ['el turista', 'de toerist', { n: 'Ook voor een vrouw: la turista.' }], ['la excursión', 'de excursie', { alt: ['het uitstapje', 'uitstapje', 'de tocht'] }]],
        s: [['Este billete es para ti.', 'Dit ticket is voor jou.', { c: 'POR-PARA' }], ['Necesito el móvil para trabajar.', 'Ik heb mijn mobiel nodig om te werken.', { c: 'POR-PARA' }], ['El tren para Madrid sale a las diez.', 'De trein naar Madrid vertrekt om tien uur.', { c: 'POR-PARA' }],
          ['He reservado una mesa para dos.', 'Ik heb een tafel voor twee gereserveerd.', { c: 'POR-PARA' }], ['Los deberes son para el lunes.', 'Het huiswerk is voor maandag.', { c: 'POR-PARA' }],
          ['Tengo una reserva para esta noche.', 'Ik heb een reservering voor vanavond.', { c: 'POR-PARA' }], ['Hay una excursión para los turistas.', 'Er is een excursie voor de toeristen.', { c: 'POR-PARA', x: ['turistas'] }]],
        c: [['El regalo es ___ mi madre.', 'para', 'Het cadeau is voor mijn moeder.', ['para', 'por', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' }, why: 'Voor wie iets bestemd is: para.' }],
          ['Estudio ___ aprender.', 'para', 'Ik studeer om te leren.', ['para', 'por', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' }, why: 'Om te (een doel) is para + infinitief.' }],
          ['El avión sale ___ su destino a las ocho.', 'para', 'Het vliegtuig vertrekt om acht uur naar zijn bestemming.', ['para', 'por', 'en'], { c: 'POR-PARA', wrong: { en: 'POR-PARA' }, why: 'De bestemming krijgt para.' }],
          ['Tengo que terminar el trabajo ___ el viernes.', 'para', 'Ik moet het werk voor vrijdag af hebben.', ['para', 'por', 'en'], { c: 'POR-PARA', wrong: { en: 'POR-PARA' }, why: 'Een deadline krijgt para: para el viernes.' }]],
      },
      {
        w: [['pasear', 'wandelen', { alt: ['een wandeling maken', 'slenteren', 'kuieren'] }], ['el paseo', 'de wandeling', { alt: ['het ommetje', 'ommetje', 'de boulevard'], n: 'Dar un paseo = een wandeling maken.' }],
          ['el camino', 'de weg', { alt: ['het pad', 'pad', 'de route'] }], ['la costa', 'de kust'], ['el retraso', 'de vertraging'], ['el teléfono', 'de telefoon']],
        s: [['Gracias por el regalo.', 'Bedankt voor het cadeau.', { c: 'POR-PARA' }], ['Hablamos por teléfono todos los días.', 'Wij bellen elke dag met elkaar.', { c: 'POR-PARA' }], ['No salimos por el frío.', 'Wij gingen niet naar buiten vanwege de kou.', { c: 'POR-PARA' }],
          ['Vamos a dar un paseo por el centro.', 'Wij gaan een wandeling door het centrum maken.', { c: 'POR-PARA' }], ['El tren tiene retraso por el mal tiempo.', 'De trein heeft vertraging door het slechte weer.', { c: 'POR-PARA' }],
          ['Viajamos por la costa.', 'Wij reizen langs de kust.', { c: 'POR-PARA' }], ['Fuimos por un camino muy bonito.', 'Wij gingen over een heel mooie weg.', { c: 'POR-PARA' }]],
        c: [['Gracias ___ el café.', 'por', 'Bedankt voor de koffie.', ['por', 'para', 'de'], { c: 'POR-PARA', wrong: { de: 'POR-PARA' }, why: 'Bedanken is altijd met por.' }],
          ['Pagué diez euros ___ el libro.', 'por', 'Ik heb tien euro voor het boek betaald.', ['por', 'para', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' }, why: 'Bij een ruil of prijs hoort por.' }],
          ['Paseamos ___ la playa.', 'por', 'Wij wandelen over het strand.', ['por', 'para', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' }, why: 'Door, langs of over een plek is por.' }],
          ['No fuimos a la playa ___ el mal tiempo.', 'por', 'Wij gingen niet naar het strand vanwege het slechte weer.', ['por', 'para', 'porque'], { c: 'POR-PARA', wrong: { porque: 'POR-PARA' }, why: 'Een oorzaak met een zelfstandig naamwoord krijgt por. Porque komt voor een hele zin.' }]],
      },
      {
        w: [['por lo menos', 'tenminste', { alt: ['ten minste', 'minstens', 'op zijn minst'] }], ['por cierto', 'trouwens', { alt: ['overigens', 'tussen haakjes'] }], ['para siempre', 'voor altijd', { alt: ['voorgoed', 'voor eeuwig'] }],
          ['el descuento', 'de korting'], ['el pasaporte', 'het paspoort'], ['el mapa', 'de kaart (plattegrond)', { alt: ['de kaart', 'kaart', 'de plattegrond', 'plattegrond', 'de landkaart'], n: 'Eindigt op -a, maar is mannelijk.' }]],
        s: [['Necesito el pasaporte para viajar.', 'Ik heb mijn paspoort nodig om te reizen.', { c: 'POR-PARA' }], ['Tengo un descuento por ser estudiante.', 'Ik krijg korting omdat ik student ben.', { c: 'POR-PARA' }],
          ['Por cierto, ¿tienes el mapa?', 'Trouwens, heb jij de kaart?'], ['Quiero vivir aquí para siempre.', 'Ik wil hier voor altijd wonen.'],
          ['Necesitamos por lo menos dos días para ver la ciudad.', 'Wij hebben minstens twee dagen nodig om de stad te zien.', { c: 'POR-PARA' }],
          ['Compré un mapa para mi padre por cinco euros.', 'Ik heb voor vijf euro een kaart voor mijn vader gekocht.', { c: 'POR-PARA' }], ['Por la mañana salimos para la costa.', "'s Ochtends vertrekken wij naar de kust.", { c: 'POR-PARA' }]],
        c: [['Necesito ___ lo menos una hora.', 'por', 'Ik heb minstens een uur nodig.', ['por', 'para', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' }, why: 'Por lo menos is een vaste verbinding.' }],
          ['Compré flores ___ mi madre.', 'para', 'Ik heb bloemen voor mijn moeder gekocht.', ['para', 'por', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' } }],
          ['Cambié el coche ___ una bicicleta.', 'por', 'Ik heb de auto voor een fiets geruild.', ['por', 'para', 'con'], { c: 'POR-PARA', wrong: { con: 'POR-PARA' }, why: 'Ruilen is por: het ene voor het andere.' }],
          ['___ mapa es de Tom.', 'El', 'De kaart is van Tom.', ['El', 'La'], { c: 'GEN-ART', why: 'Mapa eindigt op -a, maar is mannelijk: el mapa.' }]],
      },
    ],
    dialog: {
      title: 'Op het station',
      lines: [['Tom', 'Buenos días. Un billete para Barcelona, por favor.', 'Goedemorgen. Een kaartje naar Barcelona, alstublieft.'], ['Carlos', '¿Para hoy o para mañana?', 'Voor vandaag of voor morgen?'],
        ['Tom', 'Para mañana por la mañana. ¿Cuánto cuesta?', 'Voor morgenochtend. Hoeveel kost het?'], ['Carlos', 'Sesenta euros. Pero por ser estudiante tiene un descuento.', 'Zestig euro. Maar omdat u student bent krijgt u korting.'],
        ['Tom', '¡Qué bien! ¿El tren va por la costa?', 'Wat fijn! Rijdt de trein langs de kust?'], ['Carlos', 'Sí. Por cierto, hoy los trenes tienen retraso por el mal tiempo.', 'Ja. Trouwens, vandaag hebben de treinen vertraging door het slechte weer.'],
        ['Tom', 'Vale. Gracias por todo.', 'Oké. Bedankt voor alles.']],
      q: [['Waarom krijgt Tom korting?', ['Omdat hij student is', 'Omdat hij vroeg reist', 'Omdat de trein vertraging heeft'], 0], ['Waarom staat er "para" in "un billete para Barcelona"?', ['Het is een bestemming', 'Het is een oorzaak', 'Het is een prijs'], 0]],
    },
  },
  {
    id: 37, title: 'Reizen', goal: 'Vertellen over een reis: hotel, vervoer en wat er net gebeurd is',
    intro: `<p>Drie korte constructies met een infinitief maken je verhaal preciezer:</p>
<table><tr><td><b>acabar de</b></td><td>net iets gedaan hebben</td><td><i>Acabo de llegar.</i></td></tr><tr><td><b>empezar a</b></td><td>beginnen te</td><td><i>Empezó a llover.</i></td></tr><tr><td><b>volver a</b></td><td>iets opnieuw doen</td><td><i>Volví a llamar.</i></td></tr></table>
<ul><li>Het Nederlands zegt "ik ben net aangekomen" met een voltooide tijd. Het Spaans gebruikt het <b>presens</b> van acabar: <i>acabo de llegar</i>.</li>
<li>Let op het voorzetsel: acabar <b>de</b>, empezar <b>a</b>, volver <b>a</b>. Daarna komt altijd het hele werkwoord.</li></ul>
<p>De drie verleden tijden op een rij:</p>
<ul><li><b>Perfecto</b> bij hoy, esta semana, ya, todavía no: <i>Hoy he llegado tarde.</i></li>
<li><b>Indefinido</b> bij ayer, el año pasado, en 2019: <i>Ayer llegué tarde.</i></li>
<li><b>Imperfecto</b> voor achtergrond en gewoonte: <i>Siempre llegaba tarde.</i></li></ul>`,
    lessons: [
      {
        w: [['la recepción', 'de receptie'], ['el ascensor', 'de lift'], ['la planta', 'de verdieping', { alt: ['de etage', 'etage', 'de plant'], n: 'La planta baja = de begane grond.' }],
          ['acabar', 'eindigen', { alt: ['aflopen', 'afmaken', 'ophouden'], n: 'Acabar de + infinitief = net iets gedaan hebben.' }], ['el equipaje', 'de bagage'], ['doble', 'dubbel', { alt: ['tweepersoons'], n: 'Una habitación doble = een tweepersoonskamer.' }]],
        s: [['Acabo de llegar al hotel.', 'Ik ben net bij het hotel aangekomen.', { c: 'FRASE' }], ['Acabamos de reservar una habitación doble.', 'Wij hebben net een tweepersoonskamer gereserveerd.', { c: 'FRASE' }],
          ['La recepción está en la planta baja.', 'De receptie is op de begane grond.'], ['Hemos dejado el equipaje en la recepción.', 'Wij hebben de bagage bij de receptie gelaten.'], ['Ana acaba de salir.', 'Ana is net weggegaan.', { c: 'FRASE' }],
          ['¿Acabáis de llegar?', 'Zijn jullie er net?', { c: 'FRASE' }], ['Cuando llegamos, la habitación no estaba lista.', 'Toen wij aankwamen, was de kamer niet klaar.', { c: 'IMPF-INDEF' }]],
        c: [['Acabo ___ llegar.', 'de', 'Ik ben net aangekomen.', ['de', 'a', 'que'], { c: 'PREP', wrong: { a: 'PREP', que: 'PREP' }, why: 'Net iets gedaan hebben is acabar de + infinitief.' }],
          ['Acabamos de ___.', 'comer', 'Wij hebben net gegeten.', ['comer', 'comido', 'comiendo'], { c: 'FRASE', wrong: { comido: 'FRASE', comiendo: 'FRASE' }, why: 'Na acabar de komt het hele werkwoord, geen deelwoord.' }],
          ['Ana ___ de llamar.', 'acaba', 'Ana heeft net gebeld.', ['acaba', 'acabo', 'ha acabado'], { c: 'FRASE', wrong: { acabo: 'AGR-VERB', 'ha acabado': 'FRASE' }, why: 'Het Nederlands gebruikt hier een voltooide tijd, het Spaans het presens: acaba de llamar.' }],
          ['___ equipaje está en la habitación.', 'El', 'De bagage staat op de kamer.', ['El', 'La'], { c: 'GEN-ART', why: 'Woorden op -aje zijn mannelijk: el equipaje, el viaje.' }]],
      },
      {
        w: [['el aeropuerto', 'het vliegveld', { alt: ['de luchthaven', 'luchthaven'] }], ['el vuelo', 'de vlucht'], ['el taxi', 'de taxi'], ['el andén', 'het perron', { alt: ['het spoor', 'spoor'] }],
          ['funcionar', 'werken (apparaat)', { alt: ['werken', 'functioneren', 'het doen'], n: 'Voor apparaten. Bij mensen is het trabajar.' }], ['la salida', 'de uitgang', { alt: ['het vertrek', 'vertrek'] }]],
        s: [['Cogimos un taxi al aeropuerto.', 'Wij namen een taxi naar het vliegveld.', { c: 'PRET' }], ['El vuelo salió con retraso.', 'De vlucht vertrok met vertraging.', { c: 'PRET' }], ['El tren sale del andén dos.', 'De trein vertrekt van perron twee.'],
          ['El ascensor no funcionaba.', 'De lift deed het niet.', { c: 'IMPF-INDEF' }], ['Empezó a llover.', 'Het begon te regenen.', { c: 'PREP', x: ['llover'] }],
          ['Empecé a estudiar español hace un año.', 'Ik ben een jaar geleden begonnen met Spaans leren.', { c: 'PREP' }], ['¿Dónde está la salida?', 'Waar is de uitgang?']],
        c: [['Empezamos ___ trabajar a las ocho.', 'a', 'Wij beginnen om acht uur te werken.', ['a', 'de', 'que'], { c: 'PREP', wrong: { de: 'PREP', que: 'PREP' }, why: 'Beginnen te is empezar a + infinitief.' }],
          ['Ayer el vuelo ___ a las diez.', 'salió', 'Gisteren vertrok de vlucht om tien uur.', ['salió', 'salía', 'ha salido'], { c: 'PAST-CHOICE', wrong: { 'salía': 'IMPF-INDEF', 'ha salido': 'PAST-CHOICE' } }],
          ['Ayer ___ el tren.', 'perdí', 'Gisteren heb ik de trein gemist.', ['perdí', 'perdía', 'pierdo'], { c: 'IMPF-INDEF', wrong: { 'perdía': 'IMPF-INDEF', pierdo: 'PRET' } }],
          ['El ordenador no ___.', 'funciona', 'De computer doet het niet.', ['funciona', 'trabaja', 'hace'], { c: 'LEX-SPLIT', wrong: { trabaja: 'LEX-SPLIT', hace: 'LEX-SPLIT' }, why: 'Een apparaat werkt met funcionar. Trabajar is alleen voor mensen.' }]],
      },
      {
        w: [['de nuevo', 'opnieuw', { alt: ['weer', 'nog een keer', 'nogmaals'] }], ['el mar', 'de zee'], ['la isla', 'het eiland'], ['el paisaje', 'het landschap'], ['el norte', 'het noorden'], ['el sur', 'het zuiden']],
        s: [['Quiero volver a ver el mar.', 'Ik wil de zee weer zien.', { c: 'PREP' }], ['El año pasado volvimos a ir a la isla.', 'Vorig jaar zijn wij weer naar het eiland gegaan.', { c: 'PREP' }],
          ['He vuelto a perder las llaves.', 'Ik ben mijn sleutels weer kwijtgeraakt.', { c: 'PREP' }], ['El paisaje del norte es precioso.', 'Het landschap van het noorden is prachtig.'],
          ['Cuando vivíamos en el sur, íbamos a la playa cada día.', 'Toen wij in het zuiden woonden, gingen wij elke dag naar het strand.', { c: 'IMPF-INDEF' }],
          ['Este año hemos viajado al norte de España.', 'Dit jaar zijn wij naar het noorden van Spanje gereisd.', { c: 'PAST-CHOICE' }], ['Tengo que hacerlo de nuevo.', 'Ik moet het opnieuw doen.']],
        c: [['Quiero volver ___ ver la película.', 'a', 'Ik wil de film nog een keer zien.', ['a', 'de', 'para'], { c: 'PREP', wrong: { de: 'PREP', para: 'PREP' }, why: 'Iets opnieuw doen is volver a + infinitief.' }],
          ['Luis ha ___ a llamar.', 'vuelto', 'Luis heeft opnieuw gebeld.', ['vuelto', 'volvido', 'vuelve'], { c: 'CONJ-STEM', wrong: { volvido: 'CONJ-STEM', vuelve: 'AGR-VERB' } }],
          ['De pequeños ___ al mar cada verano.', 'íbamos', 'Als kind gingen wij elke zomer naar zee.', ['íbamos', 'fuimos', 'hemos ido'], { c: 'IMPF-INDEF', wrong: { fuimos: 'IMPF-INDEF', 'hemos ido': 'PAST-CHOICE' }, why: 'Cada verano is een gewoonte van vroeger: imperfecto.' }],
          ['Este año ___ en el sur.', 'hemos estado', 'Dit jaar zijn wij in het zuiden geweest.', ['hemos estado', 'estuvimos', 'estábamos'], { c: 'PAST-CHOICE', wrong: { estuvimos: 'PAST-CHOICE', 'estábamos': 'PAST-CHOICE' }, why: 'Este año loopt nog: perfecto.' }]],
      },
    ],
    dialog: {
      title: 'In het hotel',
      lines: [['Ana', 'Buenas tardes. Acabamos de llegar. Tenemos una reserva.', 'Goedemiddag. Wij zijn net aangekomen. Wij hebben een reservering.'], ['Carlos', 'Buenas tardes. Una habitación doble para tres noches, ¿no?', 'Goedemiddag. Een tweepersoonskamer voor drie nachten, toch?'],
        ['Ana', 'Sí. El vuelo ha salido con retraso y hemos perdido el tren.', 'Ja. De vlucht is met vertraging vertrokken en wij hebben de trein gemist.'], ['Carlos', 'Lo siento. Su habitación está en la planta tres.', 'Dat spijt me. Uw kamer is op de derde verdieping.'],
        ['Ana', '¿Hay ascensor? Tenemos mucho equipaje.', 'Is er een lift? Wij hebben veel bagage.'], ['Carlos', 'Sí. Esta mañana no funcionaba, pero ahora vuelve a funcionar.', 'Ja. Vanochtend deed hij het niet, maar nu werkt hij weer.'],
        ['Ana', '¡Qué suerte! Gracias.', 'Wat een geluk! Bedankt.']],
      q: [['Waarom is Ana laat?', ['De vlucht had vertraging', 'De lift deed het niet', 'Ze had geen reservering'], 0], ['Wat betekent "vuelve a funcionar"?', ['Hij werkt nog niet', 'Hij werkt weer', 'Hij werkt net'], 1]],
    },
  },
  {
    id: 38, title: 'Werk en studie', goal: 'Over je opleiding en je werk praten, en zeggen wat er niet is',
    intro: `<p><b>Que</b> verbindt twee zinnen over hetzelfde ding of dezelfde persoon. Het Nederlands kiest tussen die en dat; het Spaans zegt bijna altijd <b>que</b>:</p>
<ul><li><i>La chica <b>que</b> trabaja aquí</i> (het meisje dat hier werkt), <i>el trabajo <b>que</b> tengo</i> (het werk dat ik heb).</li>
<li>Que mag nooit weg en krijgt hier geen accent.</li></ul>
<p><b>Dubbele ontkenning.</b> Nada (niets), nadie (niemand), nunca (nooit) en ninguno (geen enkele) achter het werkwoord hebben <b>no</b> ervoor nodig. Dat is in het Spaans de regel:</p>
<table><tr><td><b>No</b> tengo <b>nada</b>.</td><td>Ik heb niets.</td></tr><tr><td><b>No</b> conozco a <b>nadie</b>.</td><td>Ik ken niemand.</td></tr><tr><td><b>Nadie</b> me ha llamado.</td><td>Niemand heeft me gebeld.</td></tr></table>
<ul><li>Staat het ontkennende woord voor het werkwoord, dan vervalt no: <i>Nadie viene</i> is hetzelfde als <i>No viene nadie</i>.</li>
<li>Nadie en alguien zijn personen en krijgen als lijdend voorwerp <b>a</b>: <i>No veo a nadie</i>.</li></ul>`,
    lessons: [
      {
        w: [['la empresa', 'het bedrijf', { alt: ['de onderneming', 'onderneming', 'de firma'] }], ['el sueldo', 'het salaris', { alt: ['het loon', 'loon'] }], ['la entrevista', 'het sollicitatiegesprek', { alt: ['het interview', 'interview', 'het gesprek'] }],
          ['el currículum', 'het cv', { alt: ['cv', 'het curriculum vitae'] }], ['el puesto', 'de functie', { alt: ['de baan', 'de positie', 'positie'] }], ['el horario', 'de werktijden', { alt: ['het rooster', 'rooster', 'de dienstregeling'] }]],
        s: [['La empresa que busco está en Madrid.', 'Het bedrijf dat ik zoek zit in Madrid.', { c: 'REL' }], ['El trabajo que tengo me gusta mucho.', 'Het werk dat ik heb vind ik erg leuk.', { c: 'REL' }],
          ['Tengo una entrevista en una empresa que hace ordenadores.', 'Ik heb een sollicitatiegesprek bij een bedrijf dat computers maakt.', { c: 'REL', x: ['ordenadores'] }],
          ['La chica que trabaja conmigo es de Barcelona.', 'Het meisje dat met mij werkt komt uit Barcelona.', { c: 'REL' }], ['He mandado mi currículum a tres empresas.', 'Ik heb mijn cv naar drie bedrijven gestuurd.', { x: ['empresas'] }],
          ['El sueldo que pagan es bajo.', 'Het salaris dat ze betalen is laag.', { c: 'REL' }], ['Me gusta el horario que tengo.', 'Ik ben blij met de werktijden die ik heb.', { c: 'REL' }]],
        c: [['La mujer ___ trabaja aquí es mi jefa.', 'que', 'De vrouw die hier werkt is mijn baas.', ['que', 'quien', 'la'], { c: 'REL', wrong: { quien: 'REL', la: 'REL' }, why: 'Die en dat is que, ook bij personen.' }],
          ['El puesto ___ quiero es en Barcelona.', 'que', 'De functie die ik wil is in Barcelona.', ['que', 'qué', 'cual'], { c: 'REL', wrong: { 'qué': 'ACCENT', cual: 'REL' }, why: 'Que zonder accent verbindt. Qué met accent is een vraagwoord.' }],
          ['Es una empresa ___ paga bien.', 'que', 'Het is een bedrijf dat goed betaalt.', ['que', 'quien', 'donde'], { c: 'REL', wrong: { quien: 'REL', donde: 'REL' } }],
          ['Tengo ___ entrevista mañana.', 'una', 'Ik heb morgen een sollicitatiegesprek.', ['una', 'un'], { c: 'GEN-ART' }]],
      },
      {
        w: [['nadie', 'niemand'], ['nada', 'niets', { alt: ['niks'] }], ['algo', 'iets', { alt: ['wat'] }], ['alguien', 'iemand'], ['la experiencia', 'de ervaring'], ['el contrato', 'het contract']],
        s: [['No conozco a nadie en la empresa.', 'Ik ken niemand in het bedrijf.', { c: 'NEG' }], ['No tengo nada que hacer.', 'Ik heb niets te doen.', { c: 'NEG' }], ['Nadie me ha llamado.', 'Niemand heeft me gebeld.', { c: 'NEG' }],
          ['¿Hay alguien en la oficina?', 'Is er iemand op kantoor?'], ['Tengo algo para ti.', 'Ik heb iets voor jou.'], ['Todavía no tengo contrato.', 'Ik heb nog geen contract.'],
          ['No tengo experiencia en ese trabajo.', 'Ik heb geen ervaring met dat werk.']],
        c: [['No veo ___.', 'nada', 'Ik zie niets.', ['nada', 'algo', 'no'], { c: 'NEG', wrong: { algo: 'NEG', no: 'NEG' }, why: 'Na no komt nada, niet algo: no veo nada.' }],
          ['No hay ___ en la oficina.', 'nadie', 'Er is niemand op kantoor.', ['nadie', 'alguien', 'nada'], { c: 'NEG', wrong: { alguien: 'NEG', nada: 'NEG' }, why: 'Niemand is nadie. Nada is niets.' }],
          ['___', 'No he visto a nadie', 'Ik heb niemand gezien.', ['No he visto a nadie', 'He visto a nadie', 'No he visto nadie'], { c: 'NEG', wrong: { 'he visto a nadie': 'NEG', 'no he visto nadie': 'PERS-A' }, why: 'No blijft voor het werkwoord staan, en nadie is een persoon en krijgt a.' }],
          ['___ me ha llamado.', 'Nadie', 'Niemand heeft me gebeld.', ['Nadie', 'No nadie', 'Alguien no'], { c: 'NEG', wrong: { 'no nadie': 'NEG', 'alguien no': 'NEG' }, why: 'Voor het werkwoord staat nadie alleen, zonder no.' }]],
      },
      {
        w: [['la carrera', 'de studie', { alt: ['de opleiding', 'opleiding', 'de loopbaan', 'loopbaan', 'de carrière'] }], ['el título', 'het diploma', { alt: ['de titel', 'titel'] }], ['las prácticas', 'de stage', { n: 'Altijd meervoud.' }],
          ['aprobar', 'slagen voor', { alt: ['slagen', 'halen', 'goedkeuren'], n: 'Apruebo, apruebas, aprueba.' }], ['suspender', 'zakken voor', { alt: ['zakken', 'niet halen'] }], ['la beca', 'de beurs', { alt: ['de studiebeurs', 'studiebeurs'] }]],
        s: [['Estudié la carrera en Madrid.', 'Ik heb mijn studie in Madrid gedaan.'], ['He aprobado el examen.', 'Ik ben geslaagd voor het examen.'], ['Nunca he suspendido un examen.', 'Ik ben nooit voor een examen gezakt.', { c: 'NEG' }],
          ['Hice las prácticas en una empresa que conoces.', 'Ik heb stage gelopen bij een bedrijf dat je kent.', { c: 'REL' }], ['Tengo un título que no uso nunca.', 'Ik heb een diploma dat ik nooit gebruik.', { c: 'NEG' }],
          ['No me dieron ninguna beca.', 'Ze hebben me geen enkele beurs gegeven.', { c: 'NEG' }], ['La carrera que estudia Ana es muy difícil.', 'De studie die Ana doet is heel moeilijk.', { c: 'REL' }]],
        c: [['No he suspendido ___.', 'nunca', 'Ik ben nooit gezakt.', ['nunca', 'siempre', 'no'], { c: 'NEG', wrong: { siempre: 'NEG', no: 'NEG' } }],
          ['No tengo ___ beca.', 'ninguna', 'Ik heb geen enkele beurs.', ['ninguna', 'ningún', 'nada'], { c: 'NEG', wrong: { 'ningún': 'AGR-ADJ', nada: 'NEG' }, why: 'Ninguno past zich aan: la beca, dus ninguna.' }],
          ['___ aprobado el examen.', 'He', 'Ik ben geslaagd voor het examen.', ['He', 'Soy', 'Estoy'], { c: 'AUX', why: 'Nederlands: ik ben geslaagd. Het Spaans gebruikt altijd haber: he aprobado.' }],
          ['Yo siempre ___ los exámenes.', 'apruebo', 'Ik haal altijd mijn examens.', ['apruebo', 'aprobo', 'aprueba'], { c: 'CONJ-STEM', wrong: { aprobo: 'CONJ-STEM', aprueba: 'AGR-VERB' } }]],
      },
    ],
    dialog: {
      title: 'Het sollicitatiegesprek',
      lines: [['Carlos', 'Buenos días. ¿Por qué quiere usted este puesto?', 'Goedemorgen. Waarom wilt u deze functie?'], ['María', 'Porque es un trabajo que me interesa mucho.', 'Omdat het werk is dat me erg interesseert.'],
        ['Carlos', '¿Tiene experiencia?', 'Heeft u ervaring?'], ['María', 'Sí. Hice las prácticas en un hotel de la costa.', 'Ja. Ik heb stage gelopen in een hotel aan de kust.'],
        ['Carlos', '¿Y qué estudió?', 'En wat heeft u gestudeerd?'], ['María', 'Terminé la carrera el año pasado. No he suspendido nunca.', 'Ik heb vorig jaar mijn studie afgerond. Ik ben nooit gezakt.'],
        ['Carlos', 'Muy bien. No tengo nada más que preguntar. La llamamos mañana.', 'Heel goed. Ik heb verder niets te vragen. Wij bellen u morgen.']],
      q: [['Waar liep María stage?', ['Bij een bank', 'In een hotel', 'Op een school'], 1], ['Wat betekent "no he suspendido nunca"?', ['Ik ben nooit gezakt', 'Ik ben altijd gezakt', 'Ik ben niet geslaagd'], 0]],
    },
  },
  {
    id: 39, title: 'Uitnodigen en afspreken', goal: 'Iets voorstellen, ja of nee zeggen en een afspraak maken',
    intro: `<p><b>Iets voorstellen</b> kan op een paar manieren:</p>
<ul><li><i>¿Qué tal si vamos al cine?</i> (wat dacht je ervan als we naar de bioscoop gaan?) Na si komt een gewoon vervoegd werkwoord.</li>
<li><i>¿Quedamos el sábado?</i> (spreken we zaterdag af?) <i>¿Te apetece tomar algo?</i></li></ul>
<p><b>Ja zeggen:</b> <i>Vale. Perfecto. De acuerdo. Me viene bien.</i></p>
<p><b>Nee zeggen</b> doe je in het Spaans zelden kaal. Je zegt dat het je spijt en geeft een reden, vaak met <b>es que</b>: <i>Lo siento, es que tengo que trabajar</i>. Daarna stel je iets anders voor: <i>¿Quedamos otro día?</i></p>
<table><tr><td>quedar (con)</td><td>afspreken (met)</td><td><i>He quedado con Ana a las ocho.</i></td></tr><tr><td>quedar<b>se</b></td><td>blijven</td><td><i>Me quedo en casa.</i></td></tr></table>
<p><b>Otro</b> krijgt nooit un ervoor: <i>otro día</i>, niet <i>un otro día</i>.</p>`,
    lessons: [
      {
        w: [['¿qué tal si?', 'wat dacht je ervan als?', { alt: ['wat dacht je ervan als', 'zullen we', 'wat als'] }], ['tomar algo', 'iets gaan drinken', { alt: ['iets drinken', 'wat drinken', 'iets nemen'] }],
          ['la copa', 'het drankje', { alt: ['het glas', 'glas', 'de borrel', 'borrel'] }], ['la discoteca', 'de discotheek', { alt: ['de disco', 'disco', 'de club'] }], ['celebrar', 'vieren'], ['la idea', 'het idee']],
        s: [['¿Qué tal si vamos al cine?', 'Wat dacht je ervan als we naar de bioscoop gaan?'], ['¿Quedamos para tomar algo?', 'Spreken we af om iets te gaan drinken?'], ['¿Qué tal si cenamos juntos el viernes?', 'Wat dacht je ervan als we vrijdag samen eten?'],
          ['Vamos a celebrar mi cumpleaños.', 'Wij gaan mijn verjaardag vieren.'], ['¡Qué buena idea!', 'Wat een goed idee!'], ['¿Te apetece ir a la discoteca?', 'Heb je zin om naar de discotheek te gaan?'], ['¿Tomamos una copa?', 'Zullen we een drankje nemen?']],
        c: [['¿Qué tal ___ vamos a la playa?', 'si', 'Wat dacht je ervan als we naar het strand gaan?', ['si', 'sí', 'que'], { c: 'FRASE', wrong: { 'sí': 'ACCENT', que: 'FRASE' }, why: 'Si zonder accent betekent als. Sí met accent is ja.' }],
          ['¿Qué tal si ___ el sábado?', 'quedamos', 'Wat dacht je ervan als we zaterdag afspreken?', ['quedamos', 'quedar', 'quedando'], { c: 'FRASE', wrong: { quedar: 'FRASE', quedando: 'FRASE' }, why: 'Na si komt een vervoegd werkwoord: quedamos.' }],
          ['¿Quedamos ___ tomar algo?', 'para', 'Spreken we af om iets te drinken?', ['para', 'por', 'a'], { c: 'POR-PARA', wrong: { a: 'POR-PARA' } }],
          ['¿Te ___ salir esta noche?', 'apetece', 'Heb je zin om vanavond uit te gaan?', ['apetece', 'apeteces', 'apetezco'], { c: 'GUSTAR', wrong: { apeteces: 'GUSTAR', apetezco: 'GUSTAR' }, why: 'Apetecer werkt als gustar: te apetece.' }]],
      },
      {
        w: [['¡qué pena!', 'wat jammer!', { alt: ['wat jammer', 'jammer', 'wat zonde'] }], ['es que', 'het zit zo', { alt: ['het is dat', 'want', 'het punt is dat'], n: 'Leidt een excuus of reden in.' }],
          ['otro', 'een ander', { alt: ['ander', 'andere', 'nog een'], n: 'Nooit met un ervoor: otro día.' }], ['perfecto', 'perfect', { alt: ['prima', 'uitstekend'] }],
          ['me viene bien', 'het komt me goed uit', { alt: ['het komt mij goed uit', 'dat komt goed uit', 'het past me'] }], ['quizás', 'misschien', { alt: ['wellicht', 'mogelijk'] }]],
        s: [['¡Qué pena! No puedo.', 'Wat jammer! Ik kan niet.'], ['Lo siento, es que tengo que trabajar.', 'Het spijt me, ik moet namelijk werken.'], ['¿Quedamos otro día?', 'Spreken we een andere dag af?'],
          ['Perfecto, me viene bien.', 'Perfect, dat komt me goed uit.'], ['El sábado no me viene bien.', 'Zaterdag komt me niet goed uit.'], ['Quizás la semana que viene.', 'Misschien volgende week.'],
          ['Me encantaría, pero no puedo.', 'Ik zou het heel leuk vinden, maar ik kan niet.', { x: ['encantaría'] }]],
        c: [['Lo siento, ___ que estoy enfermo.', 'es', 'Het spijt me, ik ben namelijk ziek.', ['es', 'está', 'hay'], { c: 'FRASE', wrong: { 'está': 'SER-ESTAR', hay: 'FRASE' } }],
          ['¿Quedamos ___ día?', 'otro', 'Spreken we een andere dag af?', ['otro', 'un otro', 'otra'], { c: 'FRASE', wrong: { 'un otro': 'FRASE', otra: 'AGR-ADJ' }, why: 'Otro krijgt nooit un ervoor. Día is mannelijk: otro día.' }],
          ['El lunes me ___ bien.', 'viene', 'Maandag komt me goed uit.', ['viene', 'vienes', 'vengo'], { c: 'GUSTAR', wrong: { vienes: 'GUSTAR', vengo: 'GUSTAR' }, why: 'El lunes is het onderwerp: me viene bien.' }],
          ['No ___ ir, lo siento.', 'puedo', 'Ik kan niet gaan, het spijt me.', ['puedo', 'podo', 'puede'], { c: 'CONJ-STEM', wrong: { podo: 'CONJ-STEM', puede: 'AGR-VERB' } }]],
      },
      {
        w: [['quedarse', 'blijven', { n: 'Me quedo, te quedas, se queda.' }], ['la cita', 'de afspraak', { alt: ['het afspraakje', 'afspraakje', 'de date'] }], ['puntual', 'stipt', { alt: ['punctueel', 'op tijd'] }],
          ['delante de', 'voor (plaats)', { alt: ['voor', 'vooraan bij'] }], ['a eso de', 'rond (tijd)', { alt: ['rond', 'om een uur of', 'omstreeks', 'tegen'] }], ['el invitado', 'de gast', { alt: ['de genodigde'], n: 'Vrouw: la invitada.' }]],
        s: [['Quedamos delante del cine a las ocho.', 'Wij spreken om acht uur voor de bioscoop af.'], ['He quedado con Ana a eso de las nueve.', 'Ik heb rond negen uur met Ana afgesproken.'], ['Esta noche me quedo en casa.', 'Vanavond blijf ik thuis.', { c: 'REFL' }],
          ['Tengo una cita con el médico.', 'Ik heb een afspraak bij de dokter.'], ['Luis siempre es puntual.', 'Luis is altijd stipt.'], ['Los invitados llegan a las diez.', 'De gasten komen om tien uur.', { x: ['invitados'] }],
          ['Ayer nos quedamos en el bar hasta las dos.', 'Gisteren zijn wij tot twee uur in de bar gebleven.', { c: 'REFL' }]],
        c: [['He quedado ___ Luis.', 'con', 'Ik heb met Luis afgesproken.', ['con', 'a', 'de'], { c: 'PREP', wrong: { a: 'PREP', de: 'PREP' } }],
          ['Hoy ___ quedo en casa.', 'me', 'Vandaag blijf ik thuis.', ['me', 'se', 'yo'], { c: 'REFL', wrong: { se: 'REFL', yo: 'REFL' }, why: 'Blijven is quedarse, met me. Quedar zonder me is afspreken.' }],
          ['Quedamos delante ___ museo.', 'del', 'Wij spreken voor het museum af.', ['del', 'de el', 'al'], { c: 'PREP', wrong: { 'de el': 'PREP', al: 'PREP' }, why: 'De + el wordt del.' }],
          ['Quedamos ___ las ocho.', 'a', 'Wij spreken om acht uur af.', ['a', 'en', 'por'], { c: 'PREP', wrong: { en: 'PREP', por: 'PREP' } }]],
      },
    ],
    dialog: {
      title: 'Kom je zaterdag?',
      lines: [['Luis', 'Ana, el sábado celebro mi cumpleaños. ¿Vienes?', 'Ana, zaterdag vier ik mijn verjaardag. Kom je?'], ['Ana', '¡Qué pena! El sábado no puedo, es que he quedado con mis padres.', 'Wat jammer! Zaterdag kan ik niet, ik heb namelijk met mijn ouders afgesproken.'],
        ['Luis', '¿Y qué tal si vienes después? La fiesta empieza a eso de las diez.', 'En wat dacht je ervan als je daarna komt? Het feest begint rond tien uur.'], ['Ana', 'Vale, eso me viene bien. ¿Dónde quedamos?', 'Oké, dat komt me goed uit. Waar spreken we af?'],
        ['Luis', 'Delante del bar de la plaza. Después vamos a la discoteca.', 'Voor de bar op het plein. Daarna gaan we naar de discotheek.'], ['Ana', 'Perfecto. ¿Cuántos invitados hay?', 'Perfect. Hoeveel gasten zijn er?'],
        ['Luis', 'Veinte. ¡Tienes que ser puntual!', 'Twintig. Je moet op tijd zijn!']],
      q: [['Waarom kan Ana eerst niet?', ['Ze moet werken', 'Ze heeft met haar ouders afgesproken', 'Ze is ziek'], 1], ['Waar spreken ze af?', ['Bij Luis thuis', 'Voor de bar op het plein', 'In de discotheek'], 1]],
    },
  },
  {
    id: 40, title: 'Alles samen', goal: 'Alle tijden van A2 door elkaar gebruiken',
    intro: `<p>Je hebt nu alle tijden van A2. Zo kies je:</p>
<table><tr><td><b>Presens</b></td><td>nu, altijd</td><td><i>Trabajo aquí.</i></td></tr><tr><td><b>Estar + gerundio</b></td><td>op dit moment bezig</td><td><i>Estoy trabajando.</i></td></tr><tr><td><b>Perfecto</b></td><td>hoy, esta semana, ya, todavía no</td><td><i>Hoy he trabajado.</i></td></tr>
<tr><td><b>Indefinido</b></td><td>ayer, el año pasado, een afgesloten gebeurtenis</td><td><i>Ayer trabajé.</i></td></tr><tr><td><b>Imperfecto</b></td><td>antes, achtergrond, gewoonte</td><td><i>Antes trabajaba allí.</i></td></tr>
<tr><td><b>Ir a + infinitief</b></td><td>plannen</td><td><i>Voy a trabajar.</i></td></tr><tr><td><b>Gebiedende wijs</b></td><td>instructie, advies</td><td><i>Trabaja menos.</i></td></tr></table>
<ul><li>Zoek eerst de tijdsbepaling. Die beslist meestal.</li>
<li>Geen tijdsbepaling in het verleden? Een gebeurtenis is indefinido, het decor is imperfecto.</li>
<li><b>Seguir + gerundio</b> = iets nog steeds doen: <i>Sigo estudiando español</i>.</li></ul>`,
    lessons: [
      {
        w: [['la cosa', 'het ding', { alt: ['de zaak', 'zaak'] }], ['el problema', 'het probleem', { n: 'Eindigt op -a, maar is mannelijk.' }], ['la persona', 'de persoon', { alt: ['het mens', 'mens'] }],
          ['el lugar', 'de plaats', { alt: ['de plek', 'plek', 'de locatie'] }], ['importante', 'belangrijk'], ['casi', 'bijna']],
        s: [['Ayer tuve un problema con el coche.', 'Gisteren had ik een probleem met de auto.', { c: 'PAST-CHOICE' }], ['Es una persona muy importante para mí.', 'Het is een heel belangrijk persoon voor mij.'],
          ['He perdido casi todas mis cosas.', 'Ik ben bijna al mijn spullen kwijtgeraakt.', { x: ['cosas'] }], ['Antes este lugar era muy tranquilo.', 'Vroeger was deze plek heel rustig.', { c: 'IMPF-INDEF' }],
          ['Estoy buscando un lugar para vivir.', 'Ik ben een plek aan het zoeken om te wonen.', { c: 'GERUND' }], ['¿Qué cosas hacías de pequeño?', 'Wat voor dingen deed je als kind?', { c: 'IMPF-INDEF', x: ['cosas'] }],
          ['Casi nunca llego tarde.', 'Ik kom bijna nooit te laat.']],
        c: [['___ problema es grande.', 'El', 'Het probleem is groot.', ['El', 'La'], { c: 'GEN-ART', why: 'Problema eindigt op -a, maar is mannelijk: el problema.' }],
          ['Ayer ___ un problema en el trabajo.', 'tuve', 'Gisteren had ik een probleem op het werk.', ['tuve', 'tenía', 'he tenido'], { c: 'PAST-CHOICE', wrong: { 'tenía': 'IMPF-INDEF', 'he tenido': 'PAST-CHOICE' }, why: 'Ayer en één gebeurtenis: indefinido.' }],
          ['Hoy ___ muchas cosas.', 'he hecho', 'Vandaag heb ik veel dingen gedaan.', ['he hecho', 'hice', 'hacía'], { c: 'PAST-CHOICE', wrong: { hice: 'PAST-CHOICE', 'hacía': 'PAST-CHOICE' }, why: 'Hoy loopt nog: perfecto.' }],
          ['Antes aquí ___ un parque.', 'había', 'Vroeger was hier een park.', ['había', 'hay', 'ha habido'], { c: 'IMPF-INDEF', wrong: { hay: 'IMPF-INDEF', 'ha habido': 'IMPF-INDEF' }, why: 'Antes beschrijft hoe het was: imperfecto.' }]],
      },
      {
        w: [['durante', 'gedurende', { alt: ['tijdens', 'lang'] }], ['solo', 'alleen', { alt: ['slechts', 'maar', 'enkel'] }], ['el futuro', 'de toekomst'], ['decidir', 'beslissen', { alt: ['besluiten'] }],
          ['la decisión', 'de beslissing', { alt: ['het besluit', 'besluit'] }], ['seguro', 'zeker', { alt: ['veilig'], n: 'Estar seguro = iets zeker weten.' }]],
        s: [['Viví en Madrid durante dos años.', 'Ik heb twee jaar in Madrid gewoond.', { c: 'PAST-CHOICE' }], ['El año pasado decidí cambiar de trabajo.', 'Vorig jaar besloot ik van baan te veranderen.', { c: 'PAST-CHOICE' }],
          ['Fue una decisión difícil.', 'Het was een moeilijke beslissing.'], ['Todavía no he decidido nada.', 'Ik heb nog niets besloten.', { c: 'PAST-CHOICE' }], ['Estoy pensando en el futuro.', 'Ik ben over de toekomst aan het nadenken.', { c: 'GERUND' }],
          ['Solo he estado una vez en el sur.', 'Ik ben maar één keer in het zuiden geweest.', { c: 'PAST-CHOICE' }], ['¿Estás seguro? Díselo a Luis.', 'Weet je het zeker? Zeg het tegen Luis.', { c: 'IMPER' }]],
        c: [['Viví allí ___ dos años.', 'durante', 'Ik heb daar twee jaar gewoond.', ['durante', 'desde', 'hace'], { c: 'PREP', wrong: { desde: 'PREP', hace: 'PREP' }, why: 'Een afgesloten duur krijgt durante. Desde hace is voor wat nog doorloopt.' }],
          ['Cuando ___ a Madrid, no conocía a nadie.', 'llegué', 'Toen ik in Madrid aankwam, kende ik niemand.', ['llegué', 'llegaba', 'he llegado'], { c: 'IMPF-INDEF', wrong: { llegaba: 'IMPF-INDEF', 'he llegado': 'PAST-CHOICE' }, why: 'Aankomen is één gebeurtenis: indefinido. Niemand kennen is de achtergrond.' }],
          ['Mientras yo ___, Tom ponía la mesa.', 'cocinaba', 'Terwijl ik kookte, dekte Tom de tafel.', ['cocinaba', 'cociné', 'he cocinado'], { c: 'IMPF-INDEF', wrong: { 'cociné': 'IMPF-INDEF', 'he cocinado': 'PAST-CHOICE' }, why: 'Twee dingen die tegelijk bezig waren: allebei imperfecto.' }],
          ['___ el mensaje, por favor.', 'Lee', 'Lees het bericht, alsjeblieft.', ['Lee', 'Lees', 'Leer'], { c: 'IMPER', wrong: { lees: 'IMPER', leer: 'IMPER' } }]],
      },
      {
        w: [['la verdad', 'de waarheid'], ['el consejo', 'het advies', { alt: ['de raad', 'raad', 'de tip', 'tip'] }], ['mejorar', 'verbeteren', { alt: ['beter worden', 'vooruitgaan'] }], ['el nivel', 'het niveau'], ['orgulloso', 'trots'],
          ['la conversación', 'het gesprek', { alt: ['de conversatie', 'conversatie'] }]],
        s: [['He mejorado mucho este año.', 'Ik ben dit jaar erg vooruitgegaan.', { c: 'PAST-CHOICE' }], ['Sigo estudiando español todos los días.', 'Ik leer nog steeds elke dag Spaans.', { c: 'GERUND' }], ['Dime la verdad.', 'Zeg me de waarheid.', { c: 'IMPER' }],
          ['Te doy un consejo: habla con la gente.', 'Ik geef je een advies: praat met de mensen.', { c: 'IMPER' }], ['Ya puedo tener una conversación en español.', 'Ik kan al een gesprek in het Spaans voeren.'],
          ['Cuando empecé, no entendía nada.', 'Toen ik begon, begreep ik niets.', { c: 'IMPF-INDEF' }], ['Estoy muy orgulloso de ti.', 'Ik ben heel trots op jou.']],
        c: [['Cuando llegué a España, no ___ español.', 'hablaba', 'Toen ik in Spanje aankwam, sprak ik geen Spaans.', ['hablaba', 'hablé', 'he hablado'], { c: 'IMPF-INDEF', wrong: { 'hablé': 'IMPF-INDEF', 'he hablado': 'PAST-CHOICE' }, why: 'Hoe de situatie was: imperfecto.' }],
          ['Este año ___ mucho.', 'he aprendido', 'Dit jaar heb ik veel geleerd.', ['he aprendido', 'aprendí', 'aprendía'], { c: 'PAST-CHOICE', wrong: { 'aprendí': 'PAST-CHOICE', 'aprendía': 'PAST-CHOICE' } }],
          ['Sigo ___ español.', 'estudiando', 'Ik leer nog steeds Spaans.', ['estudiando', 'estudiar', 'a estudiar'], { c: 'GERUND', wrong: { estudiar: 'GERUND', 'a estudiar': 'GERUND' }, why: 'Na seguir komt het gerundio: sigo estudiando.' }],
          ['Mi nivel es mejor ___ antes.', 'que', 'Mijn niveau is beter dan vroeger.', ['que', 'como', 'de'], { c: 'COMPAR', wrong: { como: 'COMPAR', de: 'COMPAR' } }]],
      },
    ],
    dialog: {
      title: 'Een jaar later',
      lines: [['María', 'Tom, llegaste a España hace un año. ¿Qué tal?', 'Tom, je bent een jaar geleden in Spanje aangekomen. Hoe gaat het?'], ['Tom', 'Muy bien. Cuando llegué, no entendía nada y no conocía a nadie.', 'Heel goed. Toen ik aankwam, begreep ik niets en kende ik niemand.'],
        ['María', '¿Y ahora?', 'En nu?'], ['Tom', 'Ahora tengo amigos y este mes he empezado un trabajo nuevo.', 'Nu heb ik vrienden en deze maand ben ik aan een nieuwe baan begonnen.'],
        ['María', '¡Has mejorado mucho! ¿Sigues estudiando?', 'Je bent erg vooruitgegaan! Leer je nog steeds?'], ['Tom', 'Sí, todos los días. ¿Me das un consejo?', 'Ja, elke dag. Geef je me een advies?'],
        ['María', 'Claro: habla con todo el mundo. ¡Estoy muy orgullosa de ti!', 'Natuurlijk: praat met iedereen. Ik ben heel trots op je!']],
      q: [['Hoe was het toen Tom aankwam?', ['Hij begreep niets en kende niemand', 'Hij sprak al goed Spaans', 'Hij had al een baan'], 0], ['Welk advies geeft María?', ['Meer lezen', 'Met iedereen praten', 'Een cursus volgen'], 1]],
    },
  },
];

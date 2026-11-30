// Units 1 tot en met 8 (A1). Opbouw per les:
// w: [spaans, nederlands, {alt: andere goede vertalingen, n: notitie}]
// s: [spaans, nederlands, {c: onderwerp, alt: andere goede Spaanse antwoorden, x: extra toegestane woorden}]
// c: [zin met ___, antwoord, nederlands, keuzes, {c: onderwerp, wrong: {fout: code}, why: uitleg}]
export default [
  {
    id: 1, title: 'Hola', goal: 'Groeten en zeggen wie je bent',
    intro: `<p>Spaans schrijf je bijna zoals je het zegt. Twee dingen vallen meteen op:</p>
<ul><li>Een vraag begint met <b>¿</b> en een uitroep met <b>¡</b>: <i>¿Qué tal?</i> <i>¡Hola!</i></li>
<li>Het onderwerp laat je meestal weg. <i>Soy Ana</i> betekent al "ik ben Ana"; <i>yo</i> hoeft er niet bij.</li></ul>
<p><b>Me llamo</b> betekent letterlijk "ik noem mij". De <b>ll</b> klinkt als de Nederlandse j: <i>me jamo</i>. De <b>h</b> van hola spreek je niet uit.</p>`,
    lessons: [
      {
        w: [['hola', 'hallo', { alt: ['hoi', 'hey', 'hé'] }], ['buenos días', 'goedemorgen', { alt: ['goedendag', 'goeiemorgen'] }],
          ['buenas tardes', 'goedemiddag', { alt: ['goeiemiddag'] }], ['buenas noches', 'goedenavond', { alt: ['goedenacht', 'welterusten', 'goeienavond'] }],
          ['adiós', 'dag', { alt: ['tot ziens', 'doei', 'doeg'], n: 'Bij het weggaan.' }]],
        s: [['¡Hola, buenos días!', 'Hallo, goedemorgen!'], ['Adiós, buenas noches.', 'Dag, goedenavond.'], ['Hola, buenas tardes.', 'Hallo, goedemiddag.']],
        c: [['Buenos ___.', 'días', 'Goedemorgen.', ['días', 'tardes', 'noches'], { c: 'GEN-ART', why: 'Días is mannelijk: buenos días. Tardes en noches zijn vrouwelijk: buenas.' }],
          ['___ noches.', 'Buenas', 'Goedenavond.', ['Buenos', 'Buenas'], { c: 'GEN-ART', wrong: { buenos: 'AGR-ADJ' }, why: 'Noches is vrouwelijk, dus buenas.' }]],
      },
      {
        w: [['me llamo', 'ik heet', { alt: ['mijn naam is'] }], ['¿cómo te llamas?', 'hoe heet je?', { alt: ['hoe heet jij', 'wat is je naam'] }],
          ['soy', 'ik ben'], ['y', 'en'], ['¿y tú?', 'en jij?', { alt: ['en jij', 'en u'] }],
          ['encantado', 'aangenaam', { alt: ['aangenaam kennis te maken', 'leuk je te ontmoeten'], n: 'Een vrouw zegt encantada.' }]],
        s: [['Hola, me llamo Ana.', 'Hallo, ik heet Ana.'], ['Soy Luis, ¿y tú?', 'Ik ben Luis, en jij?'], ['Me llamo Ana, ¿y tú?', 'Ik heet Ana, en jij?'], ['Encantado, soy Luis.', 'Aangenaam, ik ben Luis.']],
        c: [['Me ___ Ana.', 'llamo', 'Ik heet Ana.', ['llamo', 'llamas', 'soy'], { c: 'AGR-VERB', why: 'Me llamo = ik heet. Te llamas = jij heet.' }],
          ['¿Cómo te ___?', 'llamas', 'Hoe heet je?', ['llamo', 'llamas'], { c: 'AGR-VERB', why: 'Bij te (jij) hoort llamas.' }]],
      },
      {
        w: [['¿qué tal?', 'hoe gaat het?', { alt: ['hoe is het', 'alles goed', 'hoe gaat het met je'] }], ['bien', 'goed'],
          ['muy', 'heel', { alt: ['erg', 'zeer'] }], ['gracias', 'bedankt', { alt: ['dank je', 'dank u', 'dankjewel', 'dank je wel'] }],
          ['hasta luego', 'tot straks', { alt: ['tot ziens', 'tot later', 'tot zo'] }], ['sí', 'ja'], ['no', 'nee', { alt: ['niet'] }]],
        s: [['Hola, ¿qué tal?', 'Hallo, hoe gaat het?'], ['Muy bien, gracias.', 'Heel goed, bedankt.'], ['Bien, gracias, ¿y tú?', 'Goed, bedankt, en jij?'], ['Adiós, hasta luego.', 'Dag, tot straks.']],
        c: [['¿Qué ___?', 'tal', 'Hoe gaat het?', ['tal', 'bien', 'tú'], { c: 'FRASE' }],
          ['Muy ___, gracias.', 'bien', 'Heel goed, bedankt.', ['bien', 'buenos', 'sí'], { c: 'FRASE', why: 'Bien = goed als antwoord op hoe het gaat. Buenos hoort bij een woord: buenos días.' }]],
      },
    ],
    dialog: {
      title: 'Op een feestje',
      lines: [['Ana', '¡Hola! Buenas noches.', 'Hallo! Goedenavond.'], ['Luis', 'Hola, ¿qué tal?', 'Hallo, hoe gaat het?'], ['Ana', 'Muy bien, gracias. Me llamo Ana, ¿y tú?', 'Heel goed, bedankt. Ik heet Ana, en jij?'],
        ['Luis', 'Soy Luis. Encantado.', 'Ik ben Luis. Aangenaam.'], ['Ana', 'Encantada, Luis.', 'Aangenaam, Luis.'], ['Luis', 'Adiós, Ana. ¡Hasta luego!', 'Dag, Ana. Tot straks!']],
      q: [['Welk moment van de dag is het?', ['Ochtend', 'Middag', 'Avond'], 2], ['Waarom zegt Ana "encantada" en Luis "encantado"?', ['Ana is een vrouw', 'Ana is beleefder', 'Het is een tikfout'], 0]],
    },
  },
  {
    id: 2, title: 'Klanken en redden', goal: 'De klanken van het Spaans en jezelf redden als je iets niet snapt',
    intro: `<p>De klanken die anders zijn dan in het Nederlands:</p>
<ul><li><b>c</b> voor e of i, en <b>z</b>: als de Engelse <i>th</i> in "think" (tong tussen je tanden): <i>gracias, cerveza</i>. Dit is typisch voor Spanje.</li>
<li><b>j</b>, en <b>g</b> voor e of i: de harde Nederlandse g: <i>jamón</i>.</li>
<li><b>ll</b>: als de j van "ja": <i>calle</i>. <b>ñ</b>: als nj in "oranje": <i>niño</i>.</li>
<li><b>h</b> zeg je nooit: <i>hotel</i> klinkt als "otel". <b>v</b> klinkt als een zachte b.</li>
<li><b>r</b> rolt met de punt van je tong; <b>rr</b> en de r aan het begin van een woord rollen lang.</li></ul>
<p><b>Klemtoon:</b> eindigt een woord op een klinker, n of s, dan ligt de klemtoon op de voorlaatste lettergreep (<i>HO-la, gra-CIAS</i> telt als ia). Anders op de laatste (<i>es-pa-ÑOL</i>). Wijkt een woord daarvan af, dan staat er een accent: <i>adiós, perdón</i>.</p>`,
    lessons: [
      {
        w: [['por favor', 'alsjeblieft', { alt: ['alstublieft', 'aub'] }], ['perdón', 'sorry', { alt: ['pardon', 'excuus', 'neem me niet kwalijk'] }],
          ['de nada', 'graag gedaan', { alt: ['geen dank', 'niets te danken'] }], ['vale', 'oké', { alt: ['ok', 'goed', 'prima', 'is goed'], n: 'Hoor je in Spanje de hele dag.' }],
          ['no entiendo', 'ik begrijp het niet', { alt: ['ik snap het niet', 'ik versta het niet', 'ik begrijp het niet'] }]],
        s: [['Perdón, no entiendo.', 'Sorry, ik begrijp het niet.'], ['Vale, gracias.', 'Oké, bedankt.'], ['Sí, por favor.', 'Ja, alsjeblieft.'], ['No, gracias.', 'Nee, bedankt.']],
        c: [['Gracias. De ___.', 'nada', 'Bedankt. Graag gedaan.', ['nada', 'favor', 'tal'], { c: 'FRASE' }],
          ['Sí, por ___.', 'favor', 'Ja, alsjeblieft.', ['favor', 'nada', 'bien'], { c: 'FRASE' }]],
      },
      {
        w: [['¿cómo se dice?', 'hoe zeg je?', { alt: ['hoe zeg je dat', 'hoe zeg je het'] }], ['¿qué significa?', 'wat betekent?', { alt: ['wat betekent dat', 'wat betekent het'] }],
          ['más despacio', 'langzamer', { alt: ['trager', 'meer langzaam'] }], ['otra vez', 'nog een keer', { alt: ['opnieuw', 'nog eens', 'nogmaals'] }], ['la palabra', 'het woord']],
        s: [['Más despacio, por favor.', 'Langzamer, alsjeblieft.'], ['Otra vez, por favor.', 'Nog een keer, alsjeblieft.'], ['¿Qué significa la palabra?', 'Wat betekent het woord?'], ['Perdón, ¿cómo se dice?', 'Sorry, hoe zeg je dat?'], ['No entiendo la palabra.', 'Ik begrijp het woord niet.']],
        c: [['Más ___, por favor.', 'despacio', 'Langzamer, alsjeblieft.', ['despacio', 'vez', 'palabra'], { c: 'FRASE' }],
          ['No entiendo ___ palabra.', 'la', 'Ik begrijp het woord niet.', ['la', 'el'], { c: 'GEN-ART', why: 'Palabra eindigt op -a en is vrouwelijk: la palabra.' }]],
      },
      {
        w: [['el español', 'het Spaans', { alt: ['spaans'], n: 'De taal. Talen krijgen geen hoofdletter.' }], ['el jamón', 'de ham', { n: 'j = harde g.' }],
          ['la cerveza', 'het bier', { alt: ['biertje', 'pils'], n: 'c en z = th.' }], ['el niño', 'de jongen', { alt: ['het kind', 'jongetje'], n: 'ñ = nj.' }],
          ['la calle', 'de straat', { n: 'll = j.' }], ['el hotel', 'het hotel', { n: 'De h zeg je niet.' }]],
        s: [['El hotel, por favor.', 'Het hotel, alsjeblieft.'], ['¿Cómo se dice en español?', 'Hoe zeg je dat in het Spaans?', { x: ['en'] }], ['¿Qué significa «calle»?', 'Wat betekent "calle"?'], ['No entiendo, otra vez, por favor.', 'Ik begrijp het niet, nog een keer, alsjeblieft.']],
        c: [['___ cerveza', 'la', 'het bier', ['el', 'la'], { c: 'GEN-ART', why: 'Woorden op -a zijn meestal vrouwelijk: la cerveza.' }],
          ['___ niño', 'el', 'de jongen', ['el', 'la'], { c: 'GEN-ART', why: 'Woorden op -o zijn meestal mannelijk: el niño.' }],
          ['___ calle', 'la', 'de straat', ['el', 'la'], { c: 'GEN-ART', why: 'Aan de -e zie je het geslacht niet. La calle moet je onthouden.' }]],
      },
    ],
    dialog: {
      title: 'In het hotel',
      lines: [['Luis', 'Buenas tardes. ¿Cómo te llamas?', 'Goedemiddag. Hoe heet je?'], ['Ana', 'Perdón, no entiendo. Más despacio, por favor.', 'Sorry, ik begrijp het niet. Langzamer, alsjeblieft.'],
        ['Luis', 'Vale. ¿Cómo... te... llamas?', 'Oké. Hoe... heet... je?'], ['Ana', '¡Sí! Me llamo Ana. Gracias.', 'Ja! Ik heet Ana. Bedankt.'], ['Luis', 'De nada, Ana.', 'Graag gedaan, Ana.']],
      q: [['Wat vraagt Ana aan Luis?', ['Of hij het herhaalt', 'Of hij langzamer praat', 'Wat een woord betekent'], 1], ['Wat betekent "de nada"?', ['Tot straks', 'Niets', 'Graag gedaan'], 2]],
    },
  },
  {
    id: 3, title: 'Waar je vandaan komt', goal: 'Zeggen waar je vandaan komt, met het werkwoord ser',
    intro: `<p><b>Ser</b> is "zijn" voor wat iemand is: naam, herkomst, nationaliteit, beroep.</p>
<table><tr><td>yo</td><td><b>soy</b></td><td>ik ben</td></tr><tr><td>tú</td><td><b>eres</b></td><td>jij bent</td></tr><tr><td>él, ella</td><td><b>es</b></td><td>hij, zij is</td></tr>
<tr><td>nosotros</td><td><b>somos</b></td><td>wij zijn</td></tr><tr><td>vosotros</td><td><b>sois</b></td><td>jullie zijn</td></tr><tr><td>ellos, ellas</td><td><b>son</b></td><td>zij zijn</td></tr></table>
<ul><li><b>Vosotros</b> (jullie) is de gewone vorm in Spanje.</li>
<li>Het onderwerp laat je weg als het duidelijk is: <i>Soy de España</i>.</li>
<li><b>No</b> voor het werkwoord maakt de zin ontkennend: <i>No soy español</i>.</li>
<li>Nationaliteiten passen zich aan: <i>español, española, españoles, españolas</i>. Geen hoofdletter.</li></ul>`,
    lessons: [
      {
        w: [['yo', 'ik'], ['tú', 'jij', { alt: ['je'], n: 'Met accent. Tu zonder accent betekent jouw.' }], ['de', 'van', { alt: ['uit'] }],
          ['¿de dónde eres?', 'waar kom je vandaan?', { alt: ['waar kom jij vandaan', 'waar ben je vandaan', 'waar kom je vandaan'] }], ['España', 'Spanje'], ['los Países Bajos', 'Nederland', { alt: ['de nederlanden', 'holland'] }]],
        s: [['Soy de los Países Bajos.', 'Ik kom uit Nederland.'], ['¿De dónde eres, Ana?', 'Waar kom je vandaan, Ana?'], ['Soy de España, ¿y tú?', 'Ik kom uit Spanje, en jij?'], ['Yo soy Luis y tú eres Ana.', 'Ik ben Luis en jij bent Ana.']],
        c: [['___ de España.', 'Soy', 'Ik kom uit Spanje.', ['Soy', 'Eres', 'Me llamo'], { c: 'AGR-VERB' }],
          ['¿De dónde ___?', 'eres', 'Waar kom je vandaan?', ['soy', 'eres'], { c: 'AGR-VERB', why: 'Je vraagt het aan tú, dus eres.' }]],
      },
      {
        w: [['él', 'hij', { n: 'Met accent. El zonder accent is het lidwoord.' }], ['ella', 'zij (één vrouw)', { alt: ['zij', 'ze'] }], ['eres', 'jij bent', { alt: ['je bent', 'ben je', 'ben jij'] }],
          ['es', 'hij is', { alt: ['zij is', 'ze is', 'is', 'het is'] }], ['español', 'Spaans', { alt: ['spanjaard', 'spaanse'], n: 'Vrouwelijk: española.' }], ['holandés', 'Nederlands', { alt: ['nederlander', 'hollands', 'nederlandse'], n: 'Vrouwelijk: holandesa, zonder accent.' }]],
        s: [['Ella es española.', 'Zij is Spaans.', { c: 'AGR-ADJ', x: ['española'] }], ['Él es holandés.', 'Hij is Nederlands.'], ['¿Eres español?', 'Ben je Spaans?'], ['No, soy holandés.', 'Nee, ik ben Nederlands.'], ['Ana es de España.', 'Ana komt uit Spanje.'], ['Luis no es español.', 'Luis is niet Spaans.', { c: 'NEG' }]],
        c: [['Ella es ___.', 'española', 'Zij is Spaans.', ['español', 'española'], { c: 'AGR-ADJ', wrong: { 'español': 'AGR-ADJ' }, why: 'Ella is vrouwelijk, dus española.' }],
          ['Tú ___ holandés.', 'eres', 'Jij bent Nederlands.', ['soy', 'eres', 'es'], { c: 'AGR-VERB' }],
          ['Él ___ de España.', 'es', 'Hij komt uit Spanje.', ['soy', 'eres', 'es'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['nosotros', 'wij', { alt: ['we'] }], ['vosotros', 'jullie'], ['ellos', 'zij (meervoud)', { alt: ['zij', 'ze'] }],
          ['somos', 'wij zijn', { alt: ['we zijn', 'zijn wij'] }], ['sois', 'jullie zijn', { alt: ['zijn jullie'] }], ['son', 'zij zijn', { alt: ['ze zijn', 'zijn'] }]],
        s: [['Somos de los Países Bajos.', 'Wij komen uit Nederland.'], ['¿Sois españoles?', 'Zijn jullie Spaans?', { c: 'AGR-ADJ', x: ['españoles'] }], ['Ellos son de España.', 'Zij komen uit Spanje.'], ['¿De dónde sois?', 'Waar komen jullie vandaan?'], ['Somos holandeses.', 'Wij zijn Nederlands.', { c: 'AGR-ADJ', x: ['holandeses'] }]],
        c: [['Vosotros ___ de España.', 'sois', 'Jullie komen uit Spanje.', ['somos', 'sois', 'son'], { c: 'AGR-VERB' }],
          ['Ana y Luis ___ españoles.', 'son', 'Ana en Luis zijn Spaans.', ['es', 'sois', 'son'], { c: 'AGR-VERB', why: 'Ana y Luis = zij (ellos), dus son.' }],
          ['Nosotros ___ holandeses.', 'somos', 'Wij zijn Nederlands.', ['somos', 'sois', 'son'], { c: 'AGR-VERB' }],
          ['Ellos son ___.', 'españoles', 'Zij zijn Spaans.', ['español', 'española', 'españoles'], { c: 'AGR-ADJ', wrong: { 'español': 'AGR-ADJ', 'española': 'AGR-ADJ' }, why: 'Ellos is meervoud: españoles.' }]],
      },
    ],
    dialog: {
      title: 'Nieuwe buren',
      lines: [['Luis', 'Hola, soy Luis. ¿De dónde sois?', 'Hallo, ik ben Luis. Waar komen jullie vandaan?'], ['Ana', 'Somos de los Países Bajos. Yo soy Ana y él es Tom.', 'Wij komen uit Nederland. Ik ben Ana en hij is Tom.'],
        ['Luis', '¿Sois holandeses? ¡Muy bien!', 'Zijn jullie Nederlands? Heel goed!'], ['Ana', 'Sí. ¿Y tú? ¿Eres español?', 'Ja. En jij? Ben je Spaans?'], ['Luis', 'Sí, soy de España.', 'Ja, ik kom uit Spanje.']],
      q: [['Waar komen Ana en Tom vandaan?', ['Spanje', 'Nederland', 'Dat zeggen ze niet'], 1], ['Welke vorm gebruikt Luis voor "jullie zijn"?', ['son', 'somos', 'sois'], 2]],
    },
  },
  {
    id: 4, title: 'Wat je doet', goal: 'Zeggen wat je doet en waar je werkt',
    intro: `<p>Elk zelfstandig naamwoord is <b>mannelijk</b> of <b>vrouwelijk</b>. Dat heeft niets met de/het te maken.</p>
<table><tr><td></td><td>mannelijk</td><td>vrouwelijk</td></tr><tr><td>de, het</td><td><b>el</b> chico</td><td><b>la</b> chica</td></tr><tr><td>een</td><td><b>un</b> chico</td><td><b>una</b> chica</td></tr></table>
<ul><li>Vuistregel: woorden op <b>-o</b> zijn mannelijk, op <b>-a</b> vrouwelijk. Leer het lidwoord altijd mee.</li>
<li>Bij een <b>beroep</b> komt geen lidwoord: <i>Soy profesor</i> (ik ben leraar), niet <i>soy un profesor</i>.</li>
<li>Veel beroepen hebben twee vormen: <i>profesor, profesora</i>; <i>camarero, camarera</i>.</li></ul>`,
    lessons: [
      {
        w: [['el hombre', 'de man'], ['la mujer', 'de vrouw'], ['el chico', 'de jongen'], ['la chica', 'het meisje'],
          ['un', 'een (mannelijk)', { alt: ['een'] }], ['una', 'een (vrouwelijk)', { alt: ['een'] }]],
        s: [['Ana es una mujer.', 'Ana is een vrouw.'], ['Luis es un hombre.', 'Luis is een man.'], ['El chico es español.', 'De jongen is Spaans.'], ['La chica es de España.', 'Het meisje komt uit Spanje.'], ['Soy una chica holandesa.', 'Ik ben een Nederlands meisje.', { c: 'AGR-ADJ', x: ['holandesa'] }]],
        c: [['___ mujer es española.', 'La', 'De vrouw is Spaans.', ['El', 'La'], { c: 'GEN-ART' }],
          ['Luis es ___ hombre.', 'un', 'Luis is een man.', ['un', 'una'], { c: 'GEN-ART' }],
          ['___ chico es holandés.', 'El', 'De jongen is Nederlands.', ['El', 'La'], { c: 'GEN-ART' }],
          ['Ana es ___ chica.', 'una', 'Ana is een meisje.', ['un', 'una'], { c: 'GEN-ART' }]],
      },
      {
        w: [['el profesor', 'de leraar', { alt: ['docent', 'leerkracht', 'professor'], n: 'Vrouw: la profesora.' }], ['el estudiante', 'de student', { n: 'Vrouw: la estudiante.' }],
          ['el médico', 'de dokter', { alt: ['arts', 'de arts'], n: 'Vrouw: la médica.' }], ['el camarero', 'de ober', { alt: ['kelner'], n: 'Vrouw: la camarera.' }],
          ['¿a qué te dedicas?', 'wat doe je voor werk?', { alt: ['wat doe jij voor werk', 'wat is je beroep', 'wat doe je'] }]],
        s: [['Soy profesor.', 'Ik ben leraar.'], ['Ana es profesora.', 'Ana is lerares.', { x: ['profesora'] }], ['Él es médico.', 'Hij is dokter.'], ['Luis es camarero.', 'Luis is ober.'], ['Soy estudiante, ¿y tú?', 'Ik ben student, en jij?'], ['El profesor es español.', 'De leraar is Spaans.']],
        c: [['Ella es ___.', 'profesora', 'Zij is lerares.', ['profesor', 'profesora', 'una profesora'], { c: 'GEN-ART', wrong: { profesor: 'AGR-ADJ', 'una profesora': 'GEN-ART' }, why: 'Bij een beroep geen lidwoord, en de vrouwelijke vorm is profesora.' }],
          ['Soy ___.', 'médico', 'Ik ben dokter.', ['médico', 'un médico', 'el médico'], { c: 'GEN-ART', wrong: { 'un médico': 'GEN-ART', 'el médico': 'GEN-ART' }, why: 'Bij een beroep geen lidwoord: soy médico.' }],
          ['___ camarero es de España.', 'El', 'De ober komt uit Spanje.', ['El', 'La'], { c: 'GEN-ART' }]],
      },
      {
        w: [['trabajo', 'ik werk'], ['en', 'in', { alt: ['op'] }], ['el hospital', 'het ziekenhuis'], ['la escuela', 'de school'], ['el restaurante', 'het restaurant'], ['la oficina', 'het kantoor']],
        s: [['Trabajo en un hospital.', 'Ik werk in een ziekenhuis.'], ['Trabajo en una escuela.', 'Ik werk op een school.'], ['Soy médico y trabajo en un hospital.', 'Ik ben dokter en ik werk in een ziekenhuis.'], ['Trabajo en una oficina.', 'Ik werk op een kantoor.'], ['Soy camarero en un restaurante.', 'Ik ben ober in een restaurant.']],
        c: [['Trabajo en ___ oficina.', 'una', 'Ik werk op een kantoor.', ['un', 'una'], { c: 'GEN-ART' }],
          ['Trabajo en ___ restaurante.', 'un', 'Ik werk in een restaurant.', ['un', 'una'], { c: 'GEN-ART', why: 'El restaurante: aan de -e zie je het niet, dit moet je onthouden.' }],
          ['___ escuela es de España.', 'La', 'De school komt uit Spanje.', ['El', 'La'], { c: 'GEN-ART' }]],
      },
    ],
    dialog: {
      title: 'Wat doe jij?',
      lines: [['Ana', 'Luis, ¿a qué te dedicas?', 'Luis, wat doe je voor werk?'], ['Luis', 'Soy camarero. Trabajo en un restaurante. ¿Y tú?', 'Ik ben ober. Ik werk in een restaurant. En jij?'],
        ['Ana', 'Yo soy profesora. Trabajo en una escuela.', 'Ik ben lerares. Ik werk op een school.'], ['Luis', '¿Eres profesora de español?', 'Ben je lerares Spaans?'], ['Ana', 'No. ¡Soy estudiante de español!', 'Nee. Ik ben student Spaans!']],
      q: [['Waar werkt Luis?', ['Op een school', 'In een restaurant', 'In een ziekenhuis'], 1], ['Waarom zegt Ana "soy profesora" en niet "soy una profesora"?', ['Bij een beroep komt geen lidwoord', 'Una is mannelijk', 'Dat mag allebei niet'], 0]],
    },
  },
  {
    id: 5, title: 'Getallen en gegevens', goal: 'Tellen tot tien, je leeftijd en je nummer geven',
    intro: `<p><b>Tener</b> is "hebben". De ik-vorm is onregelmatig en de stam verandert bij jij en hij:</p>
<table><tr><td>yo</td><td><b>tengo</b></td></tr><tr><td>tú</td><td><b>tienes</b></td></tr><tr><td>él, ella</td><td><b>tiene</b></td></tr><tr><td>nosotros</td><td><b>tenemos</b></td></tr><tr><td>vosotros</td><td><b>tenéis</b></td></tr><tr><td>ellos</td><td><b>tienen</b></td></tr></table>
<ul><li>Je leeftijd <b>heb</b> je in het Spaans: <i>Tengo veinte años</i> (letterlijk: ik heb twintig jaren). Nooit <i>soy veinte</i>.</li>
<li><b>Mi</b> = mijn, <b>tu</b> = jouw. Let op: <i>tú</i> met accent is "jij".</li>
<li>Een telefoonnummer zeg je cijfer voor cijfer of in paren.</li></ul>`,
    lessons: [
      {
        w: [['uno', 'één', { alt: ['een', '1'] }], ['dos', 'twee', { alt: ['2'] }], ['tres', 'drie', { alt: ['3'] }], ['cuatro', 'vier', { alt: ['4'] }], ['cinco', 'vijf', { alt: ['5'] }]],
        s: [['Uno, dos, tres.', 'Eén, twee, drie.', { c: 'NUM' }], ['Dos y dos son cuatro.', 'Twee en twee is vier.', { c: 'NUM' }], ['Tres y dos son cinco.', 'Drie en twee is vijf.', { c: 'NUM' }]],
        c: [['Dos y uno son ___.', 'tres', 'Twee en één is drie.', ['dos', 'tres', 'cuatro'], { c: 'NUM' }],
          ['Cuatro y uno son ___.', 'cinco', 'Vier en één is vijf.', ['tres', 'cuatro', 'cinco'], { c: 'NUM' }]],
      },
      {
        w: [['seis', 'zes', { alt: ['6'] }], ['siete', 'zeven', { alt: ['7'] }], ['ocho', 'acht', { alt: ['8'] }], ['nueve', 'negen', { alt: ['9'] }], ['diez', 'tien', { alt: ['10'] }]],
        s: [['Cinco y cinco son diez.', 'Vijf en vijf is tien.', { c: 'NUM' }], ['Seis y tres son nueve.', 'Zes en drie is negen.', { c: 'NUM' }], ['Cuatro y cuatro son ocho.', 'Vier en vier is acht.', { c: 'NUM' }]],
        c: [['Tres y cuatro son ___.', 'siete', 'Drie en vier is zeven.', ['seis', 'siete', 'ocho'], { c: 'NUM' }],
          ['Cinco y uno son ___.', 'seis', 'Vijf en één is zes.', ['seis', 'siete', 'diez'], { c: 'NUM' }],
          ['Ocho y dos son ___.', 'diez', 'Acht en twee is tien.', ['nueve', 'diez', 'dos'], { c: 'NUM' }]],
      },
      {
        w: [['tengo', 'ik heb'], ['tienes', 'jij hebt', { alt: ['je hebt', 'heb je', 'heb jij'] }], ['tiene', 'hij heeft', { alt: ['zij heeft', 'ze heeft', 'heeft'] }],
          ['el año', 'het jaar', { n: 'Met ñ. Zonder tilde betekent het iets heel anders.' }], ['¿cuántos años tienes?', 'hoe oud ben je?', { alt: ['hoe oud ben jij', 'wat is je leeftijd'] }], ['veinte', 'twintig', { alt: ['20'] }]],
        s: [['Tengo veinte años.', 'Ik ben twintig jaar.', { c: 'TENER-STATE', x: ['años'] }], ['Ana tiene diez años.', 'Ana is tien jaar.', { c: 'TENER-STATE', x: ['años'] }], ['El niño tiene seis años.', 'De jongen is zes jaar.', { c: 'TENER-STATE', x: ['años'] }], ['¿Tienes veinte años?', 'Ben je twintig jaar?', { c: 'TENER-STATE', x: ['años'] }]],
        c: [['___ veinte años.', 'Tengo', 'Ik ben twintig jaar.', ['Tengo', 'Soy', 'Tienes'], { c: 'TENER-STATE', wrong: { soy: 'TENER-STATE' }, why: 'Leeftijd heb je: tengo veinte años.' }],
          ['Ella ___ nueve años.', 'tiene', 'Zij is negen jaar.', ['tengo', 'tiene', 'es'], { c: 'TENER-STATE', wrong: { es: 'TENER-STATE' } }],
          ['¿Cuántos años ___?', 'tienes', 'Hoe oud ben je?', ['tienes', 'tiene', 'eres'], { c: 'AGR-VERB', wrong: { eres: 'TENER-STATE' } }]],
      },
      {
        w: [['el móvil', 'de mobiel', { alt: ['mobiele telefoon', 'telefoon', 'gsm', 'mobieltje'], n: 'Zo heet je telefoon in Spanje.' }], ['el número', 'het nummer', { alt: ['getal'] }],
          ['mi', 'mijn'], ['tu', 'jouw', { alt: ['je'], n: 'Zonder accent.' }], ['¿cuál es?', 'wat is?', { alt: ['welke is', 'wat is', 'welke is het'] }], ['el nombre', 'de naam']],
        s: [['¿Cuál es tu número?', 'Wat is jouw nummer?', { c: 'POSS' }], ['¿Cuál es tu nombre?', 'Wat is jouw naam?', { c: 'POSS' }], ['Mi nombre es Luis.', 'Mijn naam is Luis.', { c: 'POSS' }], ['Tengo un móvil.', 'Ik heb een mobiel.'], ['¿Tienes mi número?', 'Heb je mijn nummer?', { c: 'POSS' }], ['Ana tiene tu número.', 'Ana heeft jouw nummer.', { c: 'POSS' }]],
        c: [['¿Cuál es ___ nombre?', 'tu', 'Wat is jouw naam?', ['tu', 'tú', 'yo'], { c: 'POSS', wrong: { 'tú': 'ACCENT' }, why: 'Tu zonder accent = jouw. Tú met accent = jij.' }],
          ['___ nombre es Ana.', 'Mi', 'Mijn naam is Ana.', ['Mi', 'Yo', 'Me'], { c: 'POSS' }],
          ['Tengo ___ móvil.', 'un', 'Ik heb een mobiel.', ['un', 'una'], { c: 'GEN-ART' }]],
      },
    ],
    dialog: {
      title: 'Even een nummer',
      lines: [['Luis', 'Ana, ¿tienes móvil?', 'Ana, heb je een mobiel?'], ['Ana', 'Sí. ¿Cuál es tu número?', 'Ja. Wat is jouw nummer?'], ['Luis', 'Es el seis, cinco, dos, ocho, nueve...', 'Het is zes, vijf, twee, acht, negen...'],
        ['Ana', '¡Más despacio, por favor!', 'Langzamer, alsjeblieft!'], ['Luis', 'Perdón. ¿Cuántos años tienes, Ana?', 'Sorry. Hoe oud ben je, Ana?'], ['Ana', 'Tengo veinte años. ¿Y tú?', 'Ik ben twintig. En jij?']],
      q: [['Waarmee begint het nummer van Luis?', ['5 6 2', '6 5 2', '6 2 5'], 1], ['Hoe oud is Ana?', ['Tien', 'Twintig', 'Dat zegt ze niet'], 1]],
    },
  },
  {
    id: 6, title: 'Dingen om je heen', goal: 'Dingen benoemen en beschrijven',
    intro: `<p><b>Meervoud:</b> +s na een klinker, +es na een medeklinker: <i>libro, libros</i>; <i>color, colores</i>.</p>
<table><tr><td></td><td>enkelvoud</td><td>meervoud</td></tr><tr><td>mannelijk</td><td><b>el</b> libro</td><td><b>los</b> libros</td></tr><tr><td>vrouwelijk</td><td><b>la</b> casa</td><td><b>las</b> casas</td></tr></table>
<ul><li>Een bijvoeglijk naamwoord staat <b>achter</b> het woord: <i>un coche rojo</i> (een rode auto).</li>
<li>Het past zich aan in geslacht en getal: <i>rojo, roja, rojos, rojas</i>. Ook na ser: <i>las casas son bonitas</i>.</li>
<li>Woorden op -e of een medeklinker hebben één vorm per getal: <i>grande, grandes</i>; <i>azul, azules</i>.</li></ul>`,
    lessons: [
      {
        w: [['el libro', 'het boek'], ['la mesa', 'de tafel'], ['la silla', 'de stoel'], ['el bolígrafo', 'de pen', { alt: ['balpen'] }], ['la casa', 'het huis', { alt: ['woning'] }], ['el coche', 'de auto', { alt: ['wagen'] }]],
        s: [['Tengo un libro.', 'Ik heb een boek.'], ['La mesa es de Ana.', 'De tafel is van Ana.'], ['Tengo una casa en España.', 'Ik heb een huis in Spanje.'], ['Luis tiene un coche.', 'Luis heeft een auto.'], ['¿Tienes un bolígrafo?', 'Heb je een pen?'], ['Tengo dos sillas.', 'Ik heb twee stoelen.', { x: ['sillas'] }]],
        c: [['Tengo ___ libro.', 'un', 'Ik heb een boek.', ['un', 'una'], { c: 'GEN-ART' }],
          ['___ casa es de Luis.', 'La', 'Het huis is van Luis.', ['El', 'La'], { c: 'GEN-ART', why: 'Het huis, maar la casa. Het Nederlandse lidwoord zegt niets.' }],
          ['Tengo ___ coche.', 'un', 'Ik heb een auto.', ['un', 'una'], { c: 'GEN-ART', why: 'El coche: aan de -e zie je het niet.' }]],
      },
      {
        w: [['los', 'de (mannelijk meervoud)', { alt: ['de'] }], ['las', 'de (vrouwelijk meervoud)', { alt: ['de'] }], ['grande', 'groot', { alt: ['grote'] }],
          ['pequeño', 'klein', { alt: ['kleine'] }], ['bonito', 'mooi', { alt: ['mooie', 'leuk'] }], ['nuevo', 'nieuw', { alt: ['nieuwe'] }]],
        s: [['La casa es grande.', 'Het huis is groot.'], ['El coche es nuevo.', 'De auto is nieuw.'], ['Las casas son bonitas.', 'De huizen zijn mooi.', { c: 'AGR-ADJ', x: ['casas', 'bonitas'] }], ['Los libros son nuevos.', 'De boeken zijn nieuw.', { c: 'AGR-ADJ', x: ['libros', 'nuevos'] }], ['Tengo una casa pequeña.', 'Ik heb een klein huis.', { c: 'AGR-ADJ', x: ['pequeña'] }], ['Los coches son grandes.', 'De auto\'s zijn groot.', { c: 'AGR-ADJ', x: ['coches', 'grandes'] }]],
        c: [['Las sillas son ___.', 'pequeñas', 'De stoelen zijn klein.', ['pequeño', 'pequeña', 'pequeños', 'pequeñas'], { c: 'AGR-ADJ', why: 'Las sillas is vrouwelijk meervoud: pequeñas.' }],
          ['La casa es ___.', 'bonita', 'Het huis is mooi.', ['bonito', 'bonita', 'bonitas'], { c: 'AGR-ADJ' }],
          ['___ libros son de Ana.', 'Los', 'De boeken zijn van Ana.', ['El', 'Los', 'Las'], { c: 'GEN-ART', wrong: { el: 'GEN-ART', las: 'GEN-ART' } }],
          ['Los coches son ___.', 'nuevos', 'De auto\'s zijn nieuw.', ['nuevo', 'nuevos', 'nuevas'], { c: 'AGR-ADJ' }]],
      },
      {
        w: [['rojo', 'rood', { alt: ['rode'] }], ['blanco', 'wit', { alt: ['witte'] }], ['negro', 'zwart', { alt: ['zwarte'] }], ['azul', 'blauw', { alt: ['blauwe'] }], ['verde', 'groen', { alt: ['groene'] }], ['el color', 'de kleur']],
        s: [['Tengo un coche rojo.', 'Ik heb een rode auto.', { c: 'WORD-ORDER' }], ['La casa blanca es bonita.', 'Het witte huis is mooi.', { c: 'AGR-ADJ', x: ['blanca', 'bonita'] }], ['El libro es azul.', 'Het boek is blauw.'], ['Las sillas son negras.', 'De stoelen zijn zwart.', { c: 'AGR-ADJ', x: ['sillas', 'negras'] }], ['Tengo dos bolígrafos verdes.', 'Ik heb twee groene pennen.', { c: 'AGR-ADJ', x: ['bolígrafos', 'verdes'] }]],
        c: [['Tengo un coche ___.', 'rojo', 'Ik heb een rode auto.', ['rojo', 'roja', 'rojos'], { c: 'AGR-ADJ' }],
          ['La casa ___ es de Ana.', 'blanca', 'Het witte huis is van Ana.', ['blanco', 'blanca', 'blancas'], { c: 'AGR-ADJ' }],
          ['Tengo ___.', 'un libro azul', 'Ik heb een blauw boek.', ['un libro azul', 'un azul libro'], { c: 'WORD-ORDER', wrong: { 'un azul libro': 'WORD-ORDER' }, why: 'De kleur staat achter het woord: un libro azul.' }],
          ['Las mesas son ___.', 'verdes', 'De tafels zijn groen.', ['verde', 'verdes', 'verdas'], { c: 'AGR-ADJ', why: 'Verde heeft geen aparte vrouwelijke vorm. Meervoud: verdes.' }]],
      },
    ],
    dialog: {
      title: 'De nieuwe auto',
      lines: [['Luis', '¡Ana! Tengo un coche nuevo.', 'Ana! Ik heb een nieuwe auto.'], ['Ana', '¡Muy bien! ¿Es grande?', 'Heel goed! Is hij groot?'], ['Luis', 'No, es pequeño. Es un coche rojo.', 'Nee, hij is klein. Het is een rode auto.'],
        ['Ana', 'Mi coche es blanco. Es muy bonito.', 'Mijn auto is wit. Hij is heel mooi.'], ['Luis', '¿Tienes una casa grande?', 'Heb je een groot huis?'], ['Ana', 'No. Mi casa es pequeña.', 'Nee. Mijn huis is klein.']],
      q: [['Welke kleur heeft de auto van Luis?', ['Wit', 'Rood', 'Zwart'], 1], ['Waarom is het "pequeño" bij de auto en "pequeña" bij het huis?', ['Coche is mannelijk, casa vrouwelijk', 'Het huis is kleiner', 'Dat is willekeurig'], 0]],
    },
  },
  {
    id: 7, title: 'Wat je elke dag doet', goal: 'Vertellen wat je doet, met werkwoorden op -ar',
    intro: `<p>Spaanse werkwoorden eindigen op <b>-ar</b>, <b>-er</b> of <b>-ir</b>. Je haalt die uitgang eraf en zet er een persoonsuitgang voor in de plaats. Voor <b>-ar</b>, met <i>hablar</i> (praten):</p>
<table><tr><td>yo</td><td>habl<b>o</b></td></tr><tr><td>tú</td><td>habl<b>as</b></td></tr><tr><td>él, ella</td><td>habl<b>a</b></td></tr><tr><td>nosotros</td><td>habl<b>amos</b></td></tr><tr><td>vosotros</td><td>habl<b>áis</b></td></tr><tr><td>ellos</td><td>habl<b>an</b></td></tr></table>
<ul><li>De uitgang zegt wie het doet, dus <i>yo</i> en <i>tú</i> laat je weg: <i>Hablo español</i>.</li>
<li>Een vraag maak je met alleen de toon en de vraagtekens: <i>¿Hablas inglés?</i></li>
<li>Het Spaans kent geen aparte "ik ben aan het". <i>Trabajo</i> is "ik werk" en "ik ben aan het werk".</li></ul>`,
    lessons: [
      {
        w: [['hablar', 'praten', { alt: ['spreken'] }], ['estudiar', 'studeren', { alt: ['leren'] }], ['el inglés', 'het Engels', { alt: ['engels'] }], ['un poco', 'een beetje'], ['también', 'ook'], ['mucho', 'veel']],
        s: [['Hablo español.', 'Ik spreek Spaans.'], ['Hablo un poco de español.', 'Ik spreek een beetje Spaans.'], ['¿Hablas inglés?', 'Spreek je Engels?'], ['Estudio español.', 'Ik studeer Spaans.'], ['Ana habla inglés y español.', 'Ana spreekt Engels en Spaans.'], ['También hablo inglés.', 'Ik spreek ook Engels.'], ['Luis estudia mucho.', 'Luis studeert veel.']],
        c: [['Yo ___ español.', 'hablo', 'Ik spreek Spaans.', ['hablo', 'hablas', 'habla'], { c: 'AGR-VERB' }],
          ['¿Tú ___ inglés?', 'hablas', 'Spreek jij Engels?', ['hablo', 'hablas', 'habla'], { c: 'AGR-VERB' }],
          ['Ella ___ mucho.', 'estudia', 'Zij studeert veel.', ['estudio', 'estudias', 'estudia'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['trabajar', 'werken'], ['comprar', 'kopen'], ['escuchar', 'luisteren', { alt: ['luisteren naar', 'beluisteren'] }], ['la música', 'de muziek'], ['el pan', 'het brood'], ['aquí', 'hier']],
        s: [['Trabajamos en una oficina.', 'Wij werken op een kantoor.'], ['Compro pan.', 'Ik koop brood.'], ['Escuchamos música.', 'Wij luisteren muziek.'], ['¿Trabajas aquí?', 'Werk je hier?'], ['Ellos compran un coche nuevo.', 'Zij kopen een nieuwe auto.'], ['¿Escucháis música española?', 'Luisteren jullie Spaanse muziek?', { x: ['española'] }], ['Ana trabaja en un hospital.', 'Ana werkt in een ziekenhuis.']],
        c: [['Nosotros ___ en un restaurante.', 'trabajamos', 'Wij werken in een restaurant.', ['trabajamos', 'trabajáis', 'trabajan'], { c: 'AGR-VERB' }],
          ['Vosotros ___ música.', 'escucháis', 'Jullie luisteren muziek.', ['escuchamos', 'escucháis', 'escuchan'], { c: 'AGR-VERB' }],
          ['Ellos ___ pan.', 'compran', 'Zij kopen brood.', ['compra', 'compráis', 'compran'], { c: 'AGR-VERB' }],
          ['Luis ___ aquí.', 'trabaja', 'Luis werkt hier.', ['trabajo', 'trabajas', 'trabaja'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['cocinar', 'koken'], ['cenar', 'avondeten', { alt: ['dineren', "'s avonds eten", 'avond eten', 'het avondeten eten'] }], ['desayunar', 'ontbijten'], ['en casa', 'thuis'], ['hoy', 'vandaag'], ['con', 'met']],
        s: [['Hoy cocino en casa.', 'Vandaag kook ik thuis.'], ['Cenamos en un restaurante.', 'Wij eten vanavond in een restaurant.'], ['Desayuno en casa.', 'Ik ontbijt thuis.'], ['Ceno con Ana.', 'Ik eet vanavond met Ana.'], ['¿Cocináis hoy?', 'Koken jullie vandaag?'], ['Luis y Ana cenan en casa.', 'Luis en Ana eten vanavond thuis.'], ['Hoy trabajo con Luis.', 'Vandaag werk ik met Luis.']],
        c: [['Hoy yo ___ con Luis.', 'ceno', 'Vandaag eet ik met Luis.', ['ceno', 'cenas', 'cena'], { c: 'AGR-VERB' }],
          ['¿Vosotros ___ en casa?', 'desayunáis', 'Ontbijten jullie thuis?', ['desayunamos', 'desayunáis', 'desayunan'], { c: 'AGR-VERB' }],
          ['Ana ___ muy bien.', 'cocina', 'Ana kookt heel goed.', ['cocino', 'cocinas', 'cocina'], { c: 'AGR-VERB' }],
          ['Nosotros ___ en casa.', 'cenamos', 'Wij eten thuis.', ['cenamos', 'cenáis', 'cenan'], { c: 'AGR-VERB' }]],
      },
    ],
    dialog: {
      title: 'Plannen voor vanavond',
      lines: [['Ana', 'Luis, ¿trabajas hoy?', 'Luis, werk je vandaag?'], ['Luis', 'Sí, trabajo en el restaurante. ¿Y tú?', 'Ja, ik werk in het restaurant. En jij?'], ['Ana', 'Yo estudio español en casa.', 'Ik studeer thuis Spaans.'],
        ['Luis', '¡Hablas muy bien!', 'Je spreekt heel goed!'], ['Ana', 'Gracias. Hablo un poco. ¿Cenamos hoy?', 'Bedankt. Ik spreek een beetje. Eten we vanavond samen?'], ['Luis', 'Vale. ¡Cocino yo!', 'Oké. Ik kook!']],
      q: [['Wat doet Ana vandaag?', ['Ze werkt in het restaurant', 'Ze studeert thuis Spaans', 'Ze kookt'], 1], ['Wie kookt er vanavond?', ['Ana', 'Luis', 'Ze gaan uit eten'], 1]],
    },
  },
  {
    id: 8, title: 'Eten, wonen, lezen', goal: 'Werkwoorden op -er en -ir, en iets ontkennen',
    intro: `<p>De uitgangen voor <b>-er</b> en <b>-ir</b> lijken op elkaar. Alleen bij nosotros en vosotros verschillen ze.</p>
<table><tr><td></td><td>comer (eten)</td><td>vivir (wonen)</td></tr><tr><td>yo</td><td>com<b>o</b></td><td>viv<b>o</b></td></tr><tr><td>tú</td><td>com<b>es</b></td><td>viv<b>es</b></td></tr><tr><td>él, ella</td><td>com<b>e</b></td><td>viv<b>e</b></td></tr>
<tr><td>nosotros</td><td>com<b>emos</b></td><td>viv<b>imos</b></td></tr><tr><td>vosotros</td><td>com<b>éis</b></td><td>viv<b>ís</b></td></tr><tr><td>ellos</td><td>com<b>en</b></td><td>viv<b>en</b></td></tr></table>
<ul><li><b>Ontkennen:</b> zet <b>no</b> direct voor het werkwoord: <i>No como carne</i>. Het Spaans heeft geen apart woord voor "geen".</li>
<li><i>El agua</i> is vrouwelijk, maar krijgt <i>el</i> omdat het met een beklemtoonde a begint.</li></ul>`,
    lessons: [
      {
        w: [['comer', 'eten'], ['beber', 'drinken'], ['el agua', 'het water'], ['la fruta', 'het fruit'], ['la carne', 'het vlees'], ['el café', 'de koffie']],
        s: [['Como fruta.', 'Ik eet fruit.'], ['Bebo agua.', 'Ik drink water.'], ['¿Bebes café?', 'Drink je koffie?'], ['No como carne.', 'Ik eet geen vlees.', { c: 'NEG' }], ['Comemos pan.', 'Wij eten brood.'], ['Ellos beben mucho café.', 'Zij drinken veel koffie.'], ['¿Coméis carne?', 'Eten jullie vlees?']],
        c: [['Yo no ___ carne.', 'como', 'Ik eet geen vlees.', ['como', 'comes', 'come'], { c: 'AGR-VERB' }],
          ['Nosotros ___ agua.', 'bebemos', 'Wij drinken water.', ['bebemos', 'bebéis', 'beben'], { c: 'AGR-VERB' }],
          ['¿Vosotros ___ fruta?', 'coméis', 'Eten jullie fruit?', ['comemos', 'coméis', 'comen'], { c: 'AGR-VERB' }],
          ['___', 'No bebo café', 'Ik drink geen koffie.', ['No bebo café', 'Bebo no café'], { c: 'NEG', wrong: { 'bebo no café': 'NEG' }, why: 'No staat altijd direct voor het werkwoord.' }]],
      },
      {
        w: [['vivir', 'wonen', { alt: ['leven'] }], ['leer', 'lezen'], ['escribir', 'schrijven'], ['la ciudad', 'de stad'], ['el periódico', 'de krant'], ['la carta', 'de brief']],
        s: [['Vivo en España.', 'Ik woon in Spanje.'], ['¿Dónde vives?', 'Waar woon je?'], ['Vivimos en una ciudad pequeña.', 'Wij wonen in een kleine stad.', { c: 'AGR-ADJ', x: ['pequeña'] }], ['Leo el periódico.', 'Ik lees de krant.', { x: ['leo'] }], ['Ana escribe una carta.', 'Ana schrijft een brief.'], ['¿Vivís en los Países Bajos?', 'Wonen jullie in Nederland?'], ['Leemos un libro.', 'Wij lezen een boek.']],
        c: [['Nosotros ___ en una casa grande.', 'vivimos', 'Wij wonen in een groot huis.', ['vivimos', 'vivís', 'viven'], { c: 'AGR-VERB' }],
          ['Ella ___ el periódico.', 'lee', 'Zij leest de krant.', ['leo', 'lees', 'lee'], { c: 'AGR-VERB' }],
          ['¿Vosotros ___ en España?', 'vivís', 'Wonen jullie in Spanje?', ['vivimos', 'vivís', 'viven'], { c: 'AGR-VERB' }],
          ['Yo ___ una carta.', 'escribo', 'Ik schrijf een brief.', ['escribo', 'escribes', 'escribe'], { c: 'AGR-VERB' }]],
      },
      {
        w: [['aprender', 'leren'], ['comprender', 'begrijpen', { alt: ['snappen'] }], ['abrir', 'openen', { alt: ['opendoen', 'open doen', 'openmaken'] }], ['la puerta', 'de deur'], ['la ventana', 'het raam'], ['todo', 'alles']],
        s: [['Aprendo español.', 'Ik leer Spaans.'], ['No comprendo la palabra.', 'Ik begrijp het woord niet.', { c: 'NEG' }], ['Abro la puerta.', 'Ik doe de deur open.'], ['¿Abres la ventana, por favor?', 'Doe je het raam open, alsjeblieft?'], ['Aprendemos mucho.', 'Wij leren veel.'], ['Comprendo todo.', 'Ik begrijp alles.'], ['Ellos aprenden inglés.', 'Zij leren Engels.']],
        c: [['Yo ___ español.', 'aprendo', 'Ik leer Spaans.', ['aprendo', 'aprendes', 'aprende'], { c: 'AGR-VERB' }],
          ['Luis ___ la ventana.', 'abre', 'Luis doet het raam open.', ['abro', 'abres', 'abre'], { c: 'AGR-VERB' }],
          ['Nosotros no ___.', 'comprendemos', 'Wij begrijpen het niet.', ['comprendemos', 'comprendéis', 'comprenden'], { c: 'AGR-VERB' }],
          ['Vosotros ___ la puerta.', 'abrís', 'Jullie doen de deur open.', ['abrimos', 'abrís', 'abren'], { c: 'AGR-VERB' }]],
      },
    ],
    dialog: {
      title: 'Aan tafel',
      lines: [['Luis', 'Ana, ¿comes carne?', 'Ana, eet je vlees?'], ['Ana', 'No, no como carne. Como mucha fruta.', 'Nee, ik eet geen vlees. Ik eet veel fruit.'], ['Luis', 'Vale. ¿Bebes café?', 'Oké. Drink je koffie?'],
        ['Ana', 'Sí, gracias. ¿Dónde vives, Luis?', 'Ja, bedankt. Waar woon je, Luis?'], ['Luis', 'Vivo aquí, en una casa pequeña. Leo y escribo mucho.', 'Ik woon hier, in een klein huis. Ik lees en schrijf veel.'], ['Ana', '¡Y yo aprendo español!', 'En ik leer Spaans!']],
      q: [['Wat eet Ana niet?', ['Fruit', 'Vlees', 'Brood'], 1], ['Waar staat "no" in "no como carne"?', ['Achter het werkwoord', 'Direct voor het werkwoord', 'Aan het eind'], 1]],
    },
  },
];

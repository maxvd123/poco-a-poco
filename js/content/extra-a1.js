// Extra woordlessen en verhalen per unit (A1). Vorm: { unitnummer: { words: [les, ...], story: {...} } }
export default {
  1: {
    words: [
      {
        w: [['hasta mañana', 'tot morgen'], ['hasta pronto', 'tot gauw', { alt: ['tot snel', 'tot binnenkort'] }],
          ['bienvenido', 'welkom', { n: 'Tegen een vrouw: bienvenida.' }], ['igualmente', 'insgelijks', { alt: ['van hetzelfde', 'jij ook', 'hetzelfde'] }],
          ['mucho gusto', 'prettig kennis te maken', { alt: ['aangenaam', 'aangenaam kennis te maken', 'leuk je te ontmoeten'] }],
          ['chao', 'doei', { alt: ['dag', 'doeg', 'ciao'], n: 'Informeel.' }], ['nos vemos', 'tot kijk', { alt: ['we zien elkaar', 'tot ziens', 'tot later'] }],
          ['buenas', 'goeiedag', { alt: ['hoi', 'hallo', 'goedendag'], n: 'Korte groet, op elk moment van de dag.' }]],
        s: [['¡Hola, bienvenido!', 'Hallo, welkom!'], ['Mucho gusto, soy Ana.', 'Prettig kennis te maken, ik ben Ana.'], ['Gracias, igualmente.', 'Bedankt, insgelijks.'], ['Adiós, hasta mañana.', 'Dag, tot morgen.']],
      },
      {
        w: [['regular', 'gaat wel', { alt: ['matig', 'zozo', 'het gaat wel'], n: 'Als antwoord op ¿qué tal?' }], ['fatal', 'heel slecht', { alt: ['beroerd', 'vreselijk', 'erg slecht'] }],
          ['estupendo', 'prima', { alt: ['geweldig', 'fantastisch', 'heel goed'] }], ['fenomenal', 'fantastisch', { alt: ['geweldig', 'fenomenaal', 'super'] }],
          ['pues', 'nou', { alt: ['tja', 'nou ja', 'wel'], n: 'Stopwoord aan het begin van een antwoord.' }], ['todo bien', 'alles goed', { alt: ['alles oké', 'alles in orde'] }],
          ['¿qué pasa?', 'wat is er?', { alt: ['wat gebeurt er', 'wat is er aan de hand', 'hoe is het'] }], ['más o menos', 'min of meer', { alt: ['ongeveer', 'zo ongeveer', 'gaat wel'] }]],
        s: [['Hola, ¿todo bien?', 'Hallo, alles goed?'], ['Pues regular, ¿y tú?', 'Nou, gaat wel, en jij?'], ['¡Fenomenal, gracias!', 'Fantastisch, bedankt!'], ['¿Qué pasa, Luis?', 'Wat is er, Luis?']],
      },
      {
        w: [['se llama', 'hij heet', { alt: ['zij heet', 'ze heet', 'u heet'] }], ['te llamas', 'jij heet', { alt: ['je heet', 'heet je', 'heet jij'] }],
          ['¿cómo se llama?', 'hoe heet hij?', { alt: ['hoe heet zij', 'hoe heet ze', 'hoe heet u'] }], ['la amiga', 'de vriendin'],
          ['hola a todos', 'hallo allemaal', { alt: ['hallo iedereen', 'hoi allemaal'] }], ['oye', 'hoor eens', { alt: ['hé', 'luister', 'zeg'], n: 'Om iemands aandacht te trekken.' }],
          ['mira', 'kijk', { alt: ['kijk eens', 'kijk eens hier'] }], ['¿verdad?', 'nietwaar?', { alt: ['toch', 'of niet', 'hè'], n: 'Achter een zin, om bevestiging te vragen.' }]],
        s: [['Oye, ¿cómo te llamas?', 'Hoor eens, hoe heet je?'], ['Te llamas Luis, ¿verdad?', 'Jij heet Luis, nietwaar?'], ['¡Hola a todos! Soy Tom.', 'Hallo allemaal! Ik ben Tom.'], ['Mira, la amiga se llama María.', 'Kijk, de vriendin heet María.']],
      },
      {
        w: [['muchas gracias', 'hartelijk dank', { alt: ['heel erg bedankt', 'dank je wel', 'dankjewel', 'veel dank'] }], ['¡qué bien!', 'wat fijn!', { alt: ['wat goed', 'wat leuk', 'fijn'] }],
          ['¡felicidades!', 'gefeliciteerd!', { alt: ['proficiat', 'van harte'] }], ['¡salud!', 'proost!', { alt: ['gezondheid'], n: 'Bij het toosten, en als iemand niest.' }],
          ['¡suerte!', 'veel succes!', { alt: ['succes', 'veel geluk'] }], ['¡ánimo!', 'kop op!', { alt: ['hou vol', 'zet hem op', 'sterkte'] }],
          ['¡buen viaje!', 'goede reis!', { alt: ['fijne reis'] }], ['¡cuánto tiempo!', 'lang niet gezien!', { alt: ['dat is lang geleden', 'lang geleden'] }]],
        s: [['¡Hola, Ana! ¡Cuánto tiempo!', 'Hallo, Ana! Lang niet gezien!'], ['¡Qué bien! ¡Felicidades!', 'Wat fijn! Gefeliciteerd!'], ['Adiós, ¡buen viaje!', 'Dag, goede reis!'], ['Muchas gracias, Luis.', 'Hartelijk dank, Luis.']],
      },
    ],
    story: {
      title: 'Een oude bekende',
      lines: [['¡Hola, María, buenos días!', 'Hallo, María, goedemorgen!'], ['¡Tom, cuánto tiempo!', 'Tom, lang niet gezien!'], ['¿Qué tal, todo bien?', 'Hoe gaat het, alles goed?'],
        ['Pues regular, Tom, ¿y tú?', 'Nou, gaat wel, Tom, en jij?'], ['Muy bien, gracias.', 'Heel goed, bedankt.'], ['Mira, la amiga se llama Ana.', 'Kijk, de vriendin heet Ana.'],
        ['Hola, Ana, soy Tom, mucho gusto.', 'Hallo, Ana, ik ben Tom, prettig kennis te maken.'], ['Igualmente, Tom.', 'Insgelijks, Tom.'], ['¡Adiós a todos, hasta mañana!', 'Dag allemaal, tot morgen!'], ['Chao, Tom, ¡nos vemos!', 'Doei, Tom, tot kijk!']],
      q: [['Hoe gaat het met María?', ['Heel goed', 'Het gaat wel', 'Heel slecht'], 1], ['Wie is Ana?', ['De vriendin van María', 'De lerares van Tom', 'Dat wordt niet gezegd'], 0], ['Wanneer zien ze elkaar weer?', ['Vanavond', 'Morgen', 'Dat zeggen ze niet'], 1]],
    },
  },
  2: {
    words: [
      {
        w: [['no sé', 'ik weet het niet', { alt: ['weet ik niet', 'geen idee'] }], ['¿cómo?', 'wat zeg je?', { alt: ['hoe', 'pardon', 'wat'], n: 'Als je iets niet verstaat.' }],
          ['un momento', 'een ogenblik', { alt: ['een moment', 'momentje', 'een momentje', 'ogenblikje'] }], ['¿puedes repetir?', 'kun je dat herhalen?', { alt: ['kun je het herhalen', 'kun je herhalen', 'wil je dat herhalen'] }],
          ['no pasa nada', 'het geeft niets', { alt: ['geeft niets', 'geen probleem', 'maakt niet uit', 'er is niets aan de hand'] }], ['entiendo', 'ik begrijp het', { alt: ['ik snap het', 'ik versta het', 'ik begrijp'] }],
          ['¿qué es esto?', 'wat is dit?', { alt: ['wat is dat'] }], ['no hablo español', 'ik spreek geen Spaans']],
        s: [['Perdón, no hablo español.', 'Sorry, ik spreek geen Spaans.'], ['Un momento, por favor.', 'Een ogenblik, alsjeblieft.'], ['¿Cómo? ¿Puedes repetir, por favor?', 'Wat zeg je? Kun je dat herhalen, alsjeblieft?'], ['Vale, entiendo, gracias.', 'Oké, ik begrijp het, bedankt.']],
      },
      {
        w: [['la letra', 'de letter', { alt: ['het handschrift'] }], ['el acento', 'het accent', { alt: ['de klemtoon', 'het accentteken'] }],
          ['el pollo', 'de kip', { n: 'll = j.' }], ['el jardín', 'de tuin', { n: 'j = harde g.' }], ['el helado', 'het ijsje', { alt: ['ijs', 'het ijs'], n: 'De h zeg je niet.' }],
          ['el vaso', 'het glas', { n: 'v = zachte b.' }], ['la paella', 'de paella', { n: 'll = j.' }], ['la mañana', 'de ochtend', { alt: ['de morgen'], n: 'ñ = nj.' }]],
        s: [['¿Qué significa «vaso»?', 'Wat betekent "vaso"?'], ['¿Cómo se dice «jardín» en español?', 'Hoe zeg je "jardín" in het Spaans?'], ['El pollo y la paella, por favor.', 'De kip en de paella, alsjeblieft.'], ['No entiendo el acento.', 'Ik begrijp het accent niet.']],
      },
      {
        w: [['¡cuidado!', 'pas op!', { alt: ['kijk uit', 'voorzichtig', 'let op'] }], ['la ayuda', 'de hulp'], ['está bien', 'het is goed', { alt: ['in orde', 'is goed', 'dat is goed'] }],
          ['no importa', 'het maakt niet uit', { alt: ['maakt niet uit', 'geeft niet', 'het geeft niet', 'doet er niet toe'] }], ['más alto', 'harder', { alt: ['luider', 'hoger'], n: 'Als iemand te zacht praat.' }],
          ['exacto', 'precies', { alt: ['exact', 'inderdaad', 'juist'] }], ['correcto', 'juist', { alt: ['correct', 'goed', 'klopt'] }], ['por ejemplo', 'bijvoorbeeld']],
        s: [['Más alto, por favor.', 'Harder, alsjeblieft.'], ['Gracias por la ayuda.', 'Bedankt voor de hulp.'], ['Sí, correcto, muy bien.', 'Ja, juist, heel goed.'], ['No importa, está bien.', 'Het maakt niet uit, het is goed.']],
      },
      {
        w: [['el desayuno', 'het ontbijt'], ['la cena', 'de avondmaaltijd', { alt: ['het avondeten', 'avondeten', 'het diner'], n: 'c voor e = th.' }],
          ['la noche', 'de nacht', { alt: ['de avond'] }], ['la tarde', 'de middag', { alt: ['de namiddag', 'de vooravond'] }], ['la botella', 'de fles', { n: 'll = j.' }],
          ['el gimnasio', 'de sportschool', { alt: ['fitness', 'gymzaal', 'de gym'], n: 'g voor i = harde g.' }], ['la hoja', 'het blad', { alt: ['het vel', 'blaadje', 'vel papier'], n: 'De h zeg je niet, de j is een harde g.' }],
          ['el cielo', 'de hemel', { alt: ['de lucht'], n: 'c voor i = th.' }]],
        s: [['El desayuno, por favor.', 'Het ontbijt, alsjeblieft.'], ['¿Qué significa «cielo»?', 'Wat betekent "cielo"?'], ['Otra botella, por favor.', 'Nog een fles, alsjeblieft.'], ['Perdón, ¿el gimnasio, por favor?', 'Sorry, de sportschool, alsjeblieft?']],
      },
    ],
    story: {
      title: 'In de bar van het hotel',
      lines: [['¡Hola, buenas noches, bienvenido!', 'Hallo, goedenavond, welkom!'], ['Buenas noches, la paella y la cerveza, por favor.', 'Goedenavond, de paella en het bier, alsjeblieft.'], ['¿Cómo? Más alto, por favor.', 'Wat zeg je? Harder, alsjeblieft.'],
        ['Perdón, la paella y la cerveza.', 'Sorry, de paella en het bier.'], ['Vale, entiendo, un momento.', 'Oké, ik begrijp het, een ogenblik.'], ['Oye, ¿qué significa «helado»?', 'Hoor eens, wat betekent "helado"?'],
        ['Mira, el helado.', 'Kijk, het ijsje.'], ['¡Qué bien, el helado, por favor!', 'Wat fijn, het ijsje, alsjeblieft!'], ['Muy bien, ¿y otra cerveza?', 'Heel goed, en nog een bier?'], ['No, gracias, está bien.', 'Nee, bedankt, het is goed.']],
      q: [['Wat bestelt de gast als eerste?', ['Paella en bier', 'Kip en bier', 'Een ijsje'], 0], ['Wat vraagt de ober aan de gast?', ['Of hij harder praat', 'Of hij langzamer praat', 'Of hij wil betalen'], 0], ['Neemt de gast nog een bier?', ['Ja', 'Nee', 'Dat zegt hij niet'], 1]],
    },
  },
  3: {
    words: [
      {
        w: [['alemán', 'Duits', { alt: ['duitser', 'duitse'], n: 'Vrouwelijk: alemana, zonder accent.' }], ['francés', 'Frans', { alt: ['fransman', 'franse'], n: 'Vrouwelijk: francesa.' }],
          ['italiano', 'Italiaans', { alt: ['italiaan', 'italiaanse'] }], ['portugués', 'Portugees', { alt: ['portugese'], n: 'Vrouwelijk: portuguesa.' }],
          ['belga', 'Belgisch', { alt: ['belg', 'belgische'], n: 'Dezelfde vorm voor man en vrouw.' }], ['Alemania', 'Duitsland'], ['Francia', 'Frankrijk'], ['Italia', 'Italië', { alt: ['italie'] }]],
        s: [['Soy alemán, ¿y tú?', 'Ik ben Duits, en jij?'], ['Ella es de Francia.', 'Zij komt uit Frankrijk.'], ['¿Eres italiano?', 'Ben je Italiaans?'], ['No somos de Alemania, somos belgas.', 'Wij komen niet uit Duitsland, wij zijn Belgisch.', { x: ['belgas'] }]],
      },
      {
        w: [['Portugal', 'Portugal'], ['Bélgica', 'België', { alt: ['belgie'] }], ['Inglaterra', 'Engeland'], ['Marruecos', 'Marokko'],
          ['marroquí', 'Marokkaans', { alt: ['marokkaan', 'marokkaanse'], n: 'Dezelfde vorm voor man en vrouw.' }], ['americano', 'Amerikaans', { alt: ['amerikaan', 'amerikaanse'] }],
          ['Estados Unidos', 'de Verenigde Staten', { alt: ['amerika', 'vs', 'verenigde staten', 'de vs'] }], ['Europa', 'Europa']],
        s: [['Tom es de Inglaterra.', 'Tom komt uit Engeland.'], ['Ellos son de Marruecos.', 'Zij komen uit Marokko.'], ['¿Sois de Estados Unidos?', 'Komen jullie uit de Verenigde Staten?'], ['Ella es americana.', 'Zij is Amerikaans.', { x: ['americana'] }]],
      },
      {
        w: [['ellas', 'zij (alleen vrouwen)', { alt: ['zij', 'ze'] }], ['nosotras', 'wij (alleen vrouwen)', { alt: ['wij', 'we'] }], ['vosotras', 'jullie (alleen vrouwen)', { alt: ['jullie'] }],
          ['europeo', 'Europees', { alt: ['europeaan', 'europese'] }], ['extranjero', 'buitenlands', { alt: ['buitenlander', 'buitenlandse', 'vreemd'] }], ['la capital', 'de hoofdstad'],
          ['la nacionalidad', 'de nationaliteit'], ['¿de dónde es?', 'waar komt hij vandaan?', { alt: ['waar komt zij vandaan', 'waar komt ze vandaan', 'waar komt u vandaan', 'waar is hij vandaan'] }]],
        s: [['Ellas son españolas.', 'Zij zijn Spaans.', { x: ['españolas'] }], ['Nosotras somos holandesas.', 'Wij zijn Nederlands.', { x: ['holandesas'] }], ['Madrid es la capital de España.', 'Madrid is de hoofdstad van Spanje.'], ['¿De dónde es él? Es extranjero.', 'Waar komt hij vandaan? Hij is buitenlands.']],
      },
      {
        w: [['Holanda', 'Holland', { alt: ['nederland'], n: 'Zo noemen Spanjaarden Nederland meestal.' }], ['Ámsterdam', 'Amsterdam'], ['Londres', 'Londen'], ['París', 'Parijs'],
          ['chino', 'Chinees', { alt: ['chinese'] }], ['China', 'China'], ['japonés', 'Japans', { alt: ['japanner', 'japanse'], n: 'Vrouwelijk: japonesa.' }], ['¿quién es?', 'wie is dat?', { alt: ['wie is het', 'wie is hij', 'wie is zij'] }]],
        s: [['¿Quién es ella? Es de China.', 'Wie is zij? Zij komt uit China.'], ['Londres es la capital de Inglaterra.', 'Londen is de hoofdstad van Engeland.'], ['Soy de Holanda, de Ámsterdam.', 'Ik kom uit Holland, uit Amsterdam.'], ['París es la capital de Francia.', 'Parijs is de hoofdstad van Frankrijk.']],
      },
    ],
    story: {
      title: 'Een internationale groep',
      lines: [['Hola a todos, me llamo María y soy española.', 'Hallo allemaal, ik heet María en ik ben Spaans.'], ['Soy de Madrid, la capital de España.', 'Ik kom uit Madrid, de hoofdstad van Spanje.'], ['Él es Tom y es de Londres.', 'Hij is Tom en hij komt uit Londen.'],
        ['Tom no es americano, es de Inglaterra.', 'Tom is niet Amerikaans, hij komt uit Engeland.'], ['Ella se llama Ana y es holandesa.', 'Zij heet Ana en zij is Nederlands.'], ['Ana es de Ámsterdam, la capital de los Países Bajos.', 'Ana komt uit Amsterdam, de hoofdstad van Nederland.'],
        ['Carlos y Luis son de Portugal.', 'Carlos en Luis komen uit Portugal.'], ['Ellos no son españoles, son portugueses.', 'Zij zijn niet Spaans, zij zijn Portugees.'], ['Todos somos europeos, ¡qué bien!', 'Wij zijn allemaal Europees, wat fijn!'], ['¿Y tú, de dónde eres?', 'En jij, waar kom jij vandaan?']],
      q: [['Uit welke stad komt María?', ['Madrid', 'Londen', 'Amsterdam'], 0], ['Uit welk land komt Tom?', ['De Verenigde Staten', 'Engeland', 'Nederland'], 1], ['Wie komen er uit Portugal?', ['Carlos en Luis', 'Ana en Tom', 'María en Carlos'], 0]],
    },
  },
  4: {
    words: [
      {
        w: [['el cocinero', 'de kok', { n: 'Vrouw: la cocinera.' }], ['el policía', 'de politieagent', { alt: ['agent', 'de agent'], n: 'Vrouw: la policía.' }], ['el ingeniero', 'de ingenieur', { n: 'Vrouw: la ingeniera.' }],
          ['el peluquero', 'de kapper', { n: 'Vrouw: la peluquera.' }], ['el dentista', 'de tandarts', { n: 'Vrouw: la dentista.' }], ['el conductor', 'de chauffeur', { alt: ['bestuurder', 'de bestuurder'], n: 'Vrouw: la conductora.' }],
          ['el cantante', 'de zanger', { alt: ['zangeres'], n: 'Vrouw: la cantante.' }], ['el fotógrafo', 'de fotograaf', { n: 'Vrouw: la fotógrafa.' }]],
        s: [['Soy cocinero en un restaurante.', 'Ik ben kok in een restaurant.'], ['Ella es dentista.', 'Zij is tandarts.'], ['El policía es español.', 'De politieagent is Spaans.'], ['Tom es fotógrafo y Ana es cantante.', 'Tom is fotograaf en Ana is zangeres.']],
      },
      {
        w: [['el director', 'de directeur', { n: 'Vrouw: la directora.' }], ['el secretario', 'de secretaris', { alt: ['secretaresse', 'de secretaresse'], n: 'Vrouw: la secretaria.' }],
          ['el empleado', 'de werknemer', { alt: ['medewerker', 'de medewerker', 'personeelslid'] }], ['el fontanero', 'de loodgieter'],
          ['el artista', 'de kunstenaar', { alt: ['artiest', 'de artiest'], n: 'Vrouw: la artista.' }], ['el músico', 'de muzikant', { alt: ['musicus'] }], ['el bombero', 'de brandweerman'], ['el cartero', 'de postbode']],
        s: [['El director es alemán.', 'De directeur is Duits.'], ['Soy empleado en una oficina.', 'Ik ben werknemer op een kantoor.'], ['María es secretaria en una escuela.', 'María is secretaresse op een school.', { x: ['secretaria'] }], ['Carlos es músico y artista.', 'Carlos is muzikant en kunstenaar.']],
      },
      {
        w: [['la fábrica', 'de fabriek'], ['el taller', 'de werkplaats', { alt: ['garage', 'de garage', 'het atelier'] }], ['la panadería', 'de bakkerij', { alt: ['de bakker'] }],
          ['la peluquería', 'de kapsalon', { alt: ['de kapper', 'kapperszaak'] }], ['el almacén', 'het magazijn', { alt: ['de opslag', 'het warenhuis'] }], ['la cafetería', 'het café', { alt: ['koffiebar', 'lunchroom', 'de kantine'] }],
          ['la comisaría', 'het politiebureau'], ['la granja', 'de boerderij']],
        s: [['Trabajo en una fábrica.', 'Ik werk in een fabriek.'], ['Soy peluquero y trabajo en una peluquería.', 'Ik ben kapper en ik werk in een kapsalon.'], ['Trabajo en un almacén, soy empleado.', 'Ik werk in een magazijn, ik ben werknemer.'], ['Soy camarero en una cafetería.', 'Ik ben ober in een café.']],
      },
      {
        w: [['el mecánico', 'de automonteur', { alt: ['monteur', 'de monteur'] }], ['el panadero', 'de bakker'], ['el arquitecto', 'de architect', { n: 'Vrouw: la arquitecta.' }],
          ['el jardinero', 'de tuinman', { alt: ['hovenier', 'de hovenier'] }], ['el agricultor', 'de boer', { alt: ['landbouwer'] }], ['el taxista', 'de taxichauffeur', { n: 'Vrouw: la taxista.' }],
          ['la profesión', 'het beroep'], ['jubilado', 'gepensioneerd', { alt: ['met pensioen'] }]],
        s: [['Soy mecánico y trabajo en un taller.', 'Ik ben automonteur en ik werk in een werkplaats.'], ['¿Eres arquitecto?', 'Ben je architect?'], ['El agricultor es de Francia.', 'De boer komt uit Frankrijk.'], ['Soy taxista en Madrid.', 'Ik ben taxichauffeur in Madrid.']],
      },
    ],
    story: {
      title: 'Wie doet wat?',
      lines: [['Hola, soy María y soy de Barcelona.', 'Hallo, ik ben María en ik kom uit Barcelona.'], ['Soy peluquera y trabajo en una peluquería.', 'Ik ben kapster en ik werk in een kapsalon.'], ['Ana es una amiga y es dentista.', 'Ana is een vriendin en zij is tandarts.'],
        ['Ella no es española, es holandesa.', 'Zij is niet Spaans, zij is Nederlands.'], ['Luis es cocinero en un restaurante italiano.', 'Luis is kok in een Italiaans restaurant.'], ['El restaurante es de un hombre de Italia.', 'Het restaurant is van een man uit Italië.'],
        ['Tom es músico y cantante.', 'Tom is muzikant en zanger.'], ['Él es artista en una cafetería de Madrid.', 'Hij is artiest in een café in Madrid.'], ['Y Carlos es jubilado, ¡qué bien!', 'En Carlos is gepensioneerd, wat fijn!'], ['¿Y tú, a qué te dedicas?', 'En jij, wat doe jij voor werk?']],
      q: [['Wat is het beroep van María?', ['Kapster', 'Tandarts', 'Kok'], 0], ['Waar werkt Luis?', ['In een café', 'In een Italiaans restaurant', 'In een kapsalon'], 1], ['Wie werkt er niet meer?', ['Tom', 'Ana', 'Carlos'], 2]],
    },
  },
  5: {
    words: [
      {
        w: [['cero', 'nul', { alt: ['0'] }], ['más', 'meer', { alt: ['plus'], n: 'Bij rekenen: plus.' }], ['menos', 'minder', { alt: ['min'], n: 'Bij rekenen: min.' }], ['el total', 'het totaal'],
          ['la mitad', 'de helft'], ['segundo', 'tweede', { alt: ['2e'] }], ['tercero', 'derde', { alt: ['3e'], n: 'Voor een mannelijk woord: tercer.' }], ['último', 'laatste']],
        s: [['Cinco más tres son ocho.', 'Vijf plus drie is acht.'], ['Diez menos diez es cero.', 'Tien min tien is nul.'], ['La mitad de diez es cinco.', 'De helft van tien is vijf.'], ['Ana es la segunda y Luis es el último.', 'Ana is de tweede en Luis is de laatste.', { x: ['segunda'] }]],
      },
      {
        w: [['el apellido', 'de achternaam'], ['la edad', 'de leeftijd'], ['la dirección', 'het adres', { alt: ['de richting'] }], ['el correo electrónico', 'het e-mailadres', { alt: ['de e-mail', 'e-mail', 'mail', 'email', 'mailadres'] }],
          ['el código postal', 'de postcode'], ['la firma', 'de handtekening'], ['soltero', 'vrijgezel', { alt: ['ongehuwd', 'alleenstaand', 'single'] }], ['casado', 'getrouwd', { alt: ['gehuwd'] }]],
        s: [['¿Cuál es tu apellido?', 'Wat is jouw achternaam?'], ['Mi dirección es calle Madrid, número ocho.', 'Mijn adres is Madridstraat, nummer acht.'], ['¿Cuál es tu correo electrónico?', 'Wat is jouw e-mailadres?'], ['Luis tiene veinte años y es soltero.', 'Luis is twintig jaar en is vrijgezel.', { x: ['años'] }]],
      },
      {
        w: [['la moto', 'de motor', { alt: ['motorfiets', 'de motorfiets', 'scooter'] }], ['la mascota', 'het huisdier'], ['la cámara', 'de camera', { alt: ['het fototoestel'] }], ['la tableta', 'de tablet'],
          ['los auriculares', 'de koptelefoon', { alt: ['oortjes', 'de oortjes', 'oordopjes'] }], ['la tele', 'de tv', { alt: ['de televisie', 'televisie', 'de buis'] }], ['la moneda', 'de munt', { alt: ['het muntstuk'] }],
          ['tengo prisa', 'ik heb haast']],
        s: [['Tengo una moto.', 'Ik heb een motor.'], ['¿Tienes una mascota?', 'Heb je een huisdier?'], ['Ana tiene una cámara y una tableta.', 'Ana heeft een camera en een tablet.'], ['Perdón, tengo prisa.', 'Sorry, ik heb haast.']],
      },
      {
        w: [['¿cuántos?', 'hoeveel?', { alt: ['hoeveel'], n: 'Voor een vrouwelijk woord: ¿cuántas?' }], ['tenemos', 'wij hebben', { alt: ['we hebben', 'hebben wij'] }], ['tenéis', 'jullie hebben', { alt: ['hebben jullie'] }],
          ['tienen', 'zij hebben', { alt: ['ze hebben', 'hebben zij'] }], ['los dos', 'allebei', { alt: ['beide', 'de twee', 'alle twee'] }], ['en total', 'in totaal', { alt: ['totaal', 'bij elkaar'] }],
          ['unos', 'een paar', { alt: ['enkele', 'ongeveer', 'wat'], n: 'Vrouwelijk: unas.' }], ['la lista', 'de lijst']],
        s: [['¿Cuántos años tienen?', 'Hoe oud zijn zij?'], ['Tenemos dos móviles.', 'Wij hebben twee mobielen.', { x: ['móviles'] }], ['¿Tenéis mi número?', 'Hebben jullie mijn nummer?'], ['Los dos tienen veinte años.', 'Ze zijn allebei twintig jaar.']],
      },
    ],
    story: {
      title: 'Inschrijven op school',
      lines: [['Tom es de Inglaterra y es estudiante de español.', 'Tom komt uit Engeland en is student Spaans.'], ['En la escuela, la secretaria tiene una lista.', 'Op school heeft de secretaresse een lijst.'], ['¿Cuántos años tienes, Tom?', 'Hoe oud ben je, Tom?'],
        ['Tengo veinte años.', 'Ik ben twintig jaar.'], ['¿Y cuál es tu dirección?', 'En wat is je adres?'], ['Mi dirección es calle España, número siete.', 'Mijn adres is Spanjestraat, nummer zeven.'],
        ['¿Tienes móvil y correo electrónico?', 'Heb je een mobiel en een e-mailadres?'], ['Sí, mi número es el seis, cero, cinco, ocho, tres...', 'Ja, mijn nummer is zes, nul, vijf, acht, drie...'], ['¡Un momento, más despacio, por favor!', 'Een ogenblik, langzamer, alsjeblieft!'],
        ['Perdón, tengo prisa.', 'Sorry, ik heb haast.'], ['Vale, Tom, la firma, por favor.', 'Oké, Tom, de handtekening, alsjeblieft.'], ['¡Muchas gracias y bienvenido!', 'Hartelijk dank en welkom!']],
      q: [['Hoe oud is Tom?', ['Tien', 'Twintig', 'Dat zegt hij niet'], 1], ['Op welk nummer woont Tom?', ['Zes', 'Zeven', 'Acht'], 1], ['Waarom zegt Tom zijn nummer zo snel?', ['Hij heeft haast', 'Hij is boos', 'Hij kent het nummer niet'], 0]],
    },
  },
  6: {
    words: [
      {
        w: [['el lápiz', 'het potlood', { n: 'Meervoud: los lápices.' }], ['el cuaderno', 'het schrift', { alt: ['notitieboek', 'het notitieboek', 'schriftje'] }], ['la lámpara', 'de lamp'], ['el espejo', 'de spiegel'],
          ['la estantería', 'de boekenkast', { alt: ['het rek', 'de kast', 'het boekenrek', 'de stelling'] }], ['la pared', 'de muur', { alt: ['de wand'] }], ['el techo', 'het plafond', { alt: ['het dak'] }], ['la alfombra', 'het vloerkleed', { alt: ['het tapijt', 'het kleed'] }]],
        s: [['Tengo un lápiz y un cuaderno.', 'Ik heb een potlood en een schrift.'], ['La lámpara es nueva.', 'De lamp is nieuw.', { x: ['nueva'] }], ['El espejo es grande y bonito.', 'De spiegel is groot en mooi.'], ['Las paredes son blancas.', 'De muren zijn wit.', { x: ['paredes', 'blancas'] }]],
      },
      {
        w: [['amarillo', 'geel', { alt: ['gele'] }], ['gris', 'grijs', { alt: ['grijze'] }], ['marrón', 'bruin', { alt: ['bruine'] }], ['rosa', 'roze', { n: 'Verandert niet: un coche rosa.' }],
          ['naranja', 'oranje', { n: 'Verandert niet: un libro naranja.' }], ['morado', 'paars', { alt: ['paarse'] }], ['oscuro', 'donker', { alt: ['donkere'] }],
          ['¿de qué color es?', 'welke kleur heeft het?', { alt: ['wat voor kleur is het', 'welke kleur is het', 'wat voor kleur heeft het'] }]],
        s: [['Tengo un coche amarillo.', 'Ik heb een gele auto.'], ['La mesa es marrón y la silla es gris.', 'De tafel is bruin en de stoel is grijs.'], ['¿De qué color es tu casa?', 'Welke kleur heeft jouw huis?'], ['El libro es rosa y morado.', 'Het boek is roze en paars.']],
      },
      {
        w: [['viejo', 'oud', { alt: ['oude'] }], ['feo', 'lelijk', { alt: ['lelijke'] }], ['moderno', 'modern', { alt: ['moderne'] }], ['cómodo', 'comfortabel', { alt: ['gemakkelijk', 'lekker zittend', 'gerieflijk'] }],
          ['ligero', 'licht (niet zwaar)', { alt: ['licht', 'lichte'] }], ['pesado', 'zwaar', { alt: ['zware'] }], ['rápido', 'snel', { alt: ['snelle', 'vlug'] }], ['lento', 'langzaam', { alt: ['traag', 'langzame'] }]],
        s: [['Mi coche es viejo y lento.', 'Mijn auto is oud en langzaam.'], ['La silla es muy cómoda.', 'De stoel is heel comfortabel.', { x: ['cómoda'] }], ['Tu móvil es moderno y ligero.', 'Jouw mobiel is modern en licht.'], ['Las mesas son feas y pesadas.', 'De tafels zijn lelijk en zwaar.', { x: ['mesas', 'feas', 'pesadas'] }]],
      },
      {
        w: [['el diccionario', 'het woordenboek'], ['las tijeras', 'de schaar'], ['la goma', 'de gum', { alt: ['het gummetje', 'het elastiekje', 'gum'] }], ['el dibujo', 'de tekening'],
          ['la cortina', 'het gordijn'], ['la manta', 'de deken'], ['el cajón', 'de la', { alt: ['de lade', 'lade'] }], ['la papelera', 'de prullenbak', { alt: ['de papierbak'] }]],
        s: [['Tengo un diccionario de español.', 'Ik heb een Spaans woordenboek.'], ['Las cortinas son verdes.', 'De gordijnen zijn groen.', { x: ['cortinas', 'verdes'] }], ['El dibujo es muy bonito.', 'De tekening is heel mooi.'], ['¿Tienes una goma?', 'Heb je een gum?']],
      },
    ],
    story: {
      title: 'Het huis van Ana',
      lines: [['Ana tiene una casa pequeña en Madrid.', 'Ana heeft een klein huis in Madrid.'], ['La casa es vieja y las paredes son blancas.', 'Het huis is oud en de muren zijn wit.'], ['Ana tiene una mesa grande y dos sillas cómodas.', 'Ana heeft een grote tafel en twee comfortabele stoelen.'],
        ['La mesa es marrón y las sillas son amarillas.', 'De tafel is bruin en de stoelen zijn geel.'], ['Tiene un espejo grande en la pared.', 'Ze heeft een grote spiegel aan de muur.'], ['La estantería es moderna y los libros son nuevos.', 'De boekenkast is modern en de boeken zijn nieuw.'],
        ['Ana tiene un coche viejo y lento.', 'Ana heeft een oude en langzame auto.'], ['El coche es rojo y muy feo.', 'De auto is rood en heel lelijk.'], ['Tom tiene un coche nuevo, rápido y bonito.', 'Tom heeft een nieuwe, snelle en mooie auto.'],
        ['Ana no tiene un coche nuevo, tiene una casa bonita.', 'Ana heeft geen nieuwe auto, ze heeft een mooi huis.']],
      q: [['Welke kleur hebben de stoelen?', ['Bruin', 'Geel', 'Wit'], 1], ['Hoe is de auto van Ana?', ['Oud en langzaam', 'Nieuw en snel', 'Klein en wit'], 0], ['Wat hangt er aan de muur?', ['Een spiegel', 'Een tekening', 'Een lamp'], 0]],
    },
  },
  7: {
    words: [
      {
        w: [['mirar', 'kijken', { alt: ['kijken naar', 'bekijken'] }], ['caminar', 'lopen', { alt: ['wandelen', 'te voet gaan'] }], ['practicar', 'oefenen', { alt: ['beoefenen', 'praktiseren'] }],
          ['preparar', 'klaarmaken', { alt: ['voorbereiden', 'bereiden', 'maken'] }], ['lavar', 'wassen', { alt: ['afwassen'] }], ['saludar', 'groeten', { alt: ['begroeten', 'gedag zeggen'] }],
          ['todos los días', 'elke dag', { alt: ['iedere dag', 'alle dagen', 'dagelijks'] }], ['normalmente', 'gewoonlijk', { alt: ['normaal', 'meestal', 'normaal gesproken'] }]],
        s: [['Miro la tele en casa.', 'Ik kijk thuis tv.'], ['Caminamos mucho todos los días.', 'Wij lopen elke dag veel.'], ['Ana prepara el desayuno.', 'Ana maakt het ontbijt klaar.'], ['Normalmente practico español con Luis.', 'Gewoonlijk oefen ik Spaans met Luis.']],
      },
      {
        w: [['charlar', 'kletsen', { alt: ['babbelen', 'praten', 'een praatje maken'] }], ['dibujar', 'tekenen'], ['pintar', 'schilderen', { alt: ['verven'] }], ['gritar', 'schreeuwen', { alt: ['roepen', 'gillen'] }],
          ['entrenar', 'trainen'], ['organizar', 'organiseren', { alt: ['regelen'] }], ['bajar', 'naar beneden gaan', { alt: ['afdalen', 'dalen', 'omlaag gaan', 'uitstappen'] }], ['apuntar', 'opschrijven', { alt: ['noteren', 'aantekenen'] }]],
        s: [['Charlo con una amiga.', 'Ik klets met een vriendin.'], ['Los niños gritan mucho.', 'De kinderen schreeuwen veel.', { x: ['niños'] }], ['Ana dibuja y pinta muy bien.', 'Ana tekent en schildert heel goed.'], ['Hoy entrenamos en el gimnasio.', 'Vandaag trainen wij in de sportschool.']],
      },
      {
        w: [['a menudo', 'dikwijls', { alt: ['vaak', 'regelmatig'] }], ['poco', 'weinig'], ['fuera', 'buiten', { alt: ['buitenshuis', 'weg'] }], ['dentro', 'binnen'],
          ['arriba', 'boven', { alt: ['omhoog', 'naar boven'] }], ['abajo', 'beneden', { alt: ['omlaag', 'naar beneden', 'onder'] }], ['la semana', 'de week'], ['así', 'op die manier', { alt: ['zo', 'zo dus', 'op deze manier'] }]],
        s: [['Ceno fuera a menudo.', 'Ik eet vaak buiten de deur.'], ['Luis estudia poco.', 'Luis studeert weinig.'], ['Trabajo arriba y Ana trabaja abajo.', 'Ik werk boven en Ana werkt beneden.'], ['Hoy desayunamos dentro.', 'Vandaag ontbijten wij binnen.']],
      },
      {
        w: [['pronunciar', 'uitspreken'], ['significar', 'betekenen'], ['odiar', 'haten', { alt: ['een hekel hebben aan', 'verafschuwen'] }], ['amar', 'liefhebben', { alt: ['houden van', 'beminnen'] }],
          ['copiar', 'kopiëren', { alt: ['overschrijven', 'kopieren', 'namaken'] }], ['grabar', 'opnemen', { alt: ['filmen'], n: 'Geluid of beeld.' }], ['planchar', 'strijken'], ['secar', 'drogen', { alt: ['afdrogen'] }]],
        s: [['Ana pronuncia muy bien el español.', 'Ana spreekt het Spaans heel goed uit.'], ['¿Qué significan las palabras?', 'Wat betekenen de woorden?', { x: ['palabras'] }], ['Odio la cerveza.', 'Ik haat bier.'], ['Luis ama la música española.', 'Luis houdt van Spaanse muziek.', { x: ['española'] }]],
      },
    ],
    story: {
      title: 'De week van Luis',
      lines: [['Luis trabaja en un restaurante de Madrid.', 'Luis werkt in een restaurant in Madrid.'], ['Todos los días desayuna en casa con Ana.', 'Elke dag ontbijt hij thuis met Ana.'], ['Ana prepara el desayuno y Luis compra el pan.', 'Ana maakt het ontbijt klaar en Luis koopt het brood.'],
        ['Luis camina mucho, no tiene coche.', 'Luis loopt veel, hij heeft geen auto.'], ['En el restaurante cocina y charla con los camareros.', 'In het restaurant kookt hij en kletst hij met de obers.'], ['Ana trabaja en casa, dibuja y pinta muy bien.', 'Ana werkt thuis, ze tekent en schildert heel goed.'],
        ['A menudo escucha música española.', 'Ze luistert vaak naar Spaanse muziek.'], ['Hoy Luis no trabaja.', 'Vandaag werkt Luis niet.'], ['Luis y Ana cenan fuera con una amiga.', 'Luis en Ana eten buiten de deur met een vriendin.'],
        ['Charlan mucho y cenan muy bien.', 'Ze kletsen veel en eten heel goed.'], ['¡Así es la semana de Luis!', 'Zo is de week van Luis!']],
      q: [['Wie koopt het brood?', ['Luis', 'Ana', 'De vriendin'], 0], ['Wat doet Ana thuis?', ['Ze kookt', 'Ze tekent en schildert', 'Ze kijkt tv'], 1], ['Wat doen Luis en Ana vandaag?', ['Uit eten met een vriendin', 'Thuis ontbijten met een vriendin', 'Werken in het restaurant'], 0]],
    },
  },
  8: {
    words: [
      {
        w: [['correr', 'rennen', { alt: ['hardlopen', 'hollen'] }], ['vender', 'verkopen'], ['responder', 'beantwoorden', { alt: ['antwoorden', 'reageren', 'antwoord geven'] }], ['recibir', 'ontvangen', { alt: ['krijgen'] }],
          ['subir', 'naar boven gaan', { alt: ['omhoog gaan', 'stijgen', 'instappen', 'opgaan'] }], ['describir', 'beschrijven'], ['esconder', 'verstoppen', { alt: ['verbergen'] }], ['existir', 'bestaan']],
        s: [['Corro todos los días.', 'Ik ren elke dag.'], ['Vendemos fruta y pan.', 'Wij verkopen fruit en brood.'], ['Ana recibe una carta de Luis.', 'Ana ontvangt een brief van Luis.'], ['El niño esconde el periódico.', 'De jongen verstopt de krant.']],
      },
      {
        w: [['el té', 'de thee'], ['el tomate', 'de tomaat'], ['la manzana', 'de appel'], ['el plátano', 'de banaan'], ['la galleta', 'het koekje', { alt: ['de koek', 'het biscuitje'] }],
          ['la tostada', 'het geroosterde brood', { alt: ['de toast', 'toast', 'geroosterd brood', 'tosti'] }], ['el yogur', 'de yoghurt'], ['el refresco', 'de frisdrank', { alt: ['het frisdrankje', 'fris', 'het drankje'] }]],
        s: [['Bebo té con el desayuno.', 'Ik drink thee bij het ontbijt.'], ['Comemos tostadas con tomate.', 'Wij eten geroosterd brood met tomaat.', { x: ['tostadas'] }], ['Los niños comen galletas y beben un refresco.', 'De kinderen eten koekjes en drinken een frisdrank.', { x: ['galletas'] }], ['Como una manzana y un plátano.', 'Ik eet een appel en een banaan.']],
      },
      {
        w: [['la página', 'de bladzijde', { alt: ['de pagina'] }], ['el texto', 'de tekst'], ['la librería', 'de boekhandel', { alt: ['de boekwinkel'], n: 'Niet de bibliotheek.' }], ['la postal', 'de ansichtkaart', { alt: ['de kaart', 'de briefkaart', 'het kaartje'] }],
          ['el sobre', 'de envelop'], ['el sello', 'de postzegel', { alt: ['de stempel'] }], ['el diario', 'het dagboek'], ['en voz alta', 'hardop', { alt: ['luidop'] }]],
        s: [['Leo dos páginas todos los días.', 'Ik lees elke dag twee bladzijden.', { x: ['páginas'] }], ['Escribo en mi diario.', 'Ik schrijf in mijn dagboek.'], ['Compro un sobre y dos sellos.', 'Ik koop een envelop en twee postzegels.', { x: ['sellos'] }], ['Luis lee el texto en voz alta.', 'Luis leest de tekst hardop.']],
      },
      {
        w: [['el apartamento', 'de flat', { alt: ['het appartement', 'appartement'] }], ['el garaje', 'de garage'], ['el balcón', 'het balkon'], ['la zona', 'het gebied', { alt: ['de zone', 'de buurt', 'de omgeving'] }],
          ['la región', 'de streek', { alt: ['de regio'] }], ['ruidoso', 'lawaaierig', { alt: ['luidruchtig', 'rumoerig'] }], ['ni', 'noch', { alt: ['en ook niet', 'of'], n: 'No bebo café ni té: ik drink geen koffie en ook geen thee.' }], ['solamente', 'alleen maar', { alt: ['slechts', 'alleen', 'enkel'] }]],
        s: [['Vivo en un apartamento con balcón.', 'Ik woon in een appartement met balkon.'], ['No bebo café ni té.', 'Ik drink geen koffie en ook geen thee.'], ['Vivimos en una zona ruidosa.', 'Wij wonen in een lawaaierig gebied.', { x: ['ruidosa'] }], ['Ana solamente come fruta.', 'Ana eet alleen maar fruit.']],
      },
    ],
    story: {
      title: 'Een kaart uit Holland',
      lines: [['María vive en un apartamento pequeño en Barcelona.', 'María woont in een klein appartement in Barcelona.'], ['El apartamento tiene un balcón y un garaje.', 'Het appartement heeft een balkon en een garage.'], ['La zona es ruidosa y María abre poco las ventanas.', 'Het gebied is lawaaierig en María doet de ramen weinig open.'],
        ['Todos los días corre un poco y compra el periódico.', 'Elke dag rent ze een beetje en koopt ze de krant.'], ['En casa prepara té y come tostadas con tomate.', 'Thuis zet ze thee en eet ze geroosterd brood met tomaat.'], ['No come carne ni bebe café.', 'Ze eet geen vlees en drinkt ook geen koffie.'],
        ['María trabaja en una librería y vende libros.', 'María werkt in een boekhandel en verkoopt boeken.'], ['Hoy recibe una postal de Ana.', 'Vandaag ontvangt ze een ansichtkaart van Ana.'], ['Ana vive en Holanda y aprende español.', 'Ana woont in Holland en leert Spaans.'],
        ['María lee la postal en voz alta y comprende todo.', 'María leest de kaart hardop en begrijpt alles.'], ['Escribe una carta, compra un sello y responde a Ana.', 'Ze schrijft een brief, koopt een postzegel en antwoordt Ana.'], ['¡Ana escribe muy bien en español!', 'Ana schrijft heel goed in het Spaans!']],
      q: [['Waar werkt María?', ['In een boekhandel', 'In een restaurant', 'Thuis'], 0], ['Wat drinkt María thuis?', ['Koffie', 'Thee', 'Frisdrank'], 1], ['Van wie krijgt María een kaart?', ['Van Ana', 'Van Luis', 'Van Tom'], 0]],
    },
  },
  9: {
    words: [
      {
        w: [['el baloncesto', 'het basketbal'], ['el tenis', 'het tennis'], ['el piano', 'de piano'], ['la piscina', 'het zwembad'], ['la pelota', 'de bal'],
          ['la canción', 'het lied', { alt: ['het liedje', 'het nummer', 'de song'] }], ['el videojuego', 'de videogame', { alt: ['het computerspel', 'de game', 'het videospel'] }], ['el tiempo libre', 'de vrije tijd']],
        s: [['Quiero jugar al tenis mañana.', 'Ik wil morgen tennissen.'], ['Luis toca el piano y canta una canción.', 'Luis speelt piano en zingt een lied.'], ['Queremos nadar en la piscina.', 'Wij willen in het zwembad zwemmen.'], ['Los niños juegan con la pelota.', 'De kinderen spelen met de bal.']],
      },
      {
        w: [['tengo ganas de', 'ik heb zin om', { alt: ['ik heb zin in', 'ik heb zin om te'] }], ['el deseo', 'de wens', { alt: ['het verlangen'] }], ['la aventura', 'het avontuur'], ['el barco', 'de boot', { alt: ['het schip'] }],
          ['el lago', 'het meer (water)', { alt: ['het meer', 'meer'] }], ['el río', 'de rivier'], ['pescar', 'vissen'], ['acampar', 'kamperen']],
        s: [['Tengo ganas de viajar.', 'Ik heb zin om te reizen.'], ['Queremos pescar en el río.', 'Wij willen in de rivier vissen.'], ['Necesito dinero para comprar un barco.', 'Ik heb geld nodig om een boot te kopen.'], ['¿Por qué quieres acampar? Porque amo la aventura.', 'Waarom wil je kamperen? Omdat ik van avontuur houd.']],
      },
      {
        w: [['como', 'zoals', { alt: ['als', 'net als'] }], ['sobre todo', 'vooral', { alt: ['bovenal', 'in het bijzonder'] }], ['en vez de', 'in plaats van'], ['antes de', 'vóór', { alt: ['voor', 'voordat', 'alvorens'], n: 'Met een heel werkwoord: antes de cenar.' }],
          ['después de', 'na', { alt: ['nadat'], n: 'Met een heel werkwoord: después de cenar.' }], ['de verdad', 'echt', { alt: ['echt waar', 'werkelijk', 'heus'] }], ['entre semana', 'doordeweeks', { alt: ['door de week'] }], ['el día libre', 'de vrije dag']],
        s: [['Quiero cantar como Ana.', 'Ik wil zingen zoals Ana.'], ['Quiero descansar en vez de trabajar.', 'Ik wil uitrusten in plaats van werken.'], ['¿De verdad quieres bailar?', 'Wil je echt dansen?'], ['Entre semana trabajo y el fin de semana descanso.', 'Doordeweeks werk ik en in het weekend rust ik uit.']],
      },
      {
        w: [['la afición', 'de hobby', { alt: ['de liefhebberij'] }], ['el ajedrez', 'het schaken', { alt: ['schaak', 'het schaakspel'] }], ['el baile', 'de dans', { alt: ['het dansen', 'het bal'] }], ['el instrumento', 'het instrument'],
          ['el jugador', 'de speler', { n: 'Vrouw: la jugadora.' }], ['el entrenador', 'de trainer', { alt: ['de coach'], n: 'Vrouw: la entrenadora.' }], ['el estadio', 'het stadion'], ['el gol', 'het doelpunt', { alt: ['de goal'] }]],
        s: [['Quiero jugar al ajedrez con Luis.', 'Ik wil met Luis schaken.'], ['Mi afición es el baile.', 'Mijn hobby is dansen.'], ['¿Tocas un instrumento?', 'Speel je een instrument?'], ['Los jugadores necesitan un gol.', 'De spelers hebben een doelpunt nodig.', { x: ['jugadores'] }]],
      },
    ],
    story: {
      title: 'De wens van Carlos',
      lines: [['Carlos trabaja en una oficina de Barcelona.', 'Carlos werkt op een kantoor in Barcelona.'], ['Entre semana trabaja mucho y no tiene tiempo libre.', 'Doordeweeks werkt hij veel en heeft hij geen vrije tijd.'], ['El fin de semana quiere descansar y jugar al tenis.', 'In het weekend wil hij uitrusten en tennissen.'],
        ['Carlos tiene un deseo, quiere comprar un barco.', 'Carlos heeft een wens, hij wil een boot kopen.'], ['¿Por qué quiere un barco?', 'Waarom wil hij een boot?'], ['Porque ama la aventura y quiere viajar a Italia.', 'Omdat hij van avontuur houdt en naar Italië wil reizen.'],
        ['También quiere pescar y nadar todos los días.', 'Hij wil ook elke dag vissen en zwemmen.'], ['Necesita mucho dinero para comprar el barco.', 'Hij heeft veel geld nodig om de boot te kopen.'], ['Carlos necesita el dinero y trabaja también el fin de semana.', 'Carlos heeft het geld nodig en werkt ook in het weekend.'],
        ['Una amiga, María, quiere viajar con Carlos.', 'Een vriendin, María, wil met Carlos mee reizen.'], ['Ella toca la guitarra y canta canciones españolas.', 'Zij speelt gitaar en zingt Spaanse liedjes.'], ['¡Los dos tienen muchas ganas de viajar!', 'Ze hebben allebei veel zin om te reizen!']],
      q: [['Wat wil Carlos kopen?', ['Een gitaar', 'Een boot', 'Een auto'], 1], ['Waar wil hij naartoe reizen?', ['Naar Italië', 'Naar Frankrijk', 'Naar Portugal'], 0], ['Wie wil er met Carlos mee?', ['Ana', 'Niemand', 'María'], 2]],
    },
  },
  10: {
    words: [
      {
        w: [['el puerto', 'de haven'], ['la avenida', 'de laan', { alt: ['de avenue', 'de brede straat'] }], ['la torre', 'de toren'], ['el castillo', 'het kasteel', { alt: ['de burcht'] }],
          ['la catedral', 'de kathedraal'], ['el monumento', 'het monument'], ['el aparcamiento', 'de parkeerplaats', { alt: ['de parkeergarage', 'het parkeerterrein', 'parking'] }], ['el centro comercial', 'het winkelcentrum']],
        s: [['Hay un castillo en la ciudad.', 'Er is een kasteel in de stad.'], ['La catedral está en el centro.', 'De kathedraal staat in het centrum.'], ['El aparcamiento está lejos.', 'De parkeerplaats is ver.'], ['En el puerto hay mucha gente.', 'In de haven zijn veel mensen.', { x: ['mucha'] }]],
      },
      {
        w: [['la carnicería', 'de slagerij', { alt: ['de slager'] }], ['la frutería', 'de groentewinkel', { alt: ['de groenteboer', 'de fruitwinkel'] }], ['la pescadería', 'de viswinkel', { alt: ['de visboer', 'de vishandel'] }],
          ['el estanco', 'de tabakswinkel', { alt: ['de sigarenwinkel'], n: 'Hier koop je in Spanje ook postzegels.' }], ['la oficina de correos', 'het postkantoor'], ['el quiosco', 'de kiosk'],
          ['la carretera', 'de autoweg', { alt: ['de weg', 'weg', 'de straatweg'] }], ['la acera', 'de stoep', { alt: ['het trottoir'] }]],
        s: [['Compro la carne en la carnicería.', 'Ik koop het vlees bij de slagerij.'], ['La frutería está cerca de la plaza.', 'De groentewinkel is dicht bij het plein.'], ['¿Hay una oficina de correos aquí?', 'Is hier een postkantoor?'], ['La gente camina por la acera.', 'De mensen lopen over de stoep.']],
      },
      {
        w: [['nieva', 'het sneeuwt'], ['la nieve', 'de sneeuw'], ['el sol', 'de zon'], ['hace viento', 'het waait', { alt: ['er staat wind', 'het is winderig'] }],
          ['hace buen tiempo', 'het is mooi weer', { alt: ['het is lekker weer', 'het is goed weer'] }], ['hace mal tiempo', 'het is slecht weer'], ['está nublado', 'het is bewolkt'], ['la luna', 'de maan']],
        s: [['Hoy hace buen tiempo.', 'Vandaag is het mooi weer.'], ['Hoy nieva en Madrid.', 'Vandaag sneeuwt het in Madrid.'], ['Está nublado y hace viento.', 'Het is bewolkt en het waait.'], ['Hay mucha nieve en la calle.', 'Er ligt veel sneeuw op straat.']],
      },
      {
        w: [['detrás de', 'achter'], ['encima de', 'bovenop', { alt: ['op', 'boven'] }], ['debajo de', 'onder', { alt: ['beneden'] }], ['entre', 'tussen'],
          ['ahí', 'daar (bij jou)', { alt: ['daar', 'er'], n: 'Dichterbij dan allí.' }], ['en todas partes', 'overal'], ['¿dónde?', 'waar?', { alt: ['waar'] }], ['el lado', 'de kant', { alt: ['de zijde', 'de zijkant'] }]],
        s: [['El parque está detrás de la estación.', 'Het park ligt achter het station.'], ['El libro está encima de la mesa.', 'Het boek ligt op de tafel.'], ['La farmacia está entre el banco y el supermercado.', 'De apotheek ligt tussen de bank en de supermarkt.'], ['Hay gente en todas partes.', 'Er zijn overal mensen.']],
      },
    ],
    story: {
      title: 'Een dag in de stad',
      lines: [['Tom está en una ciudad pequeña de España.', 'Tom is in een kleine stad in Spanje.'], ['Hoy hace buen tiempo y hay mucha gente en la calle.', 'Vandaag is het mooi weer en er zijn veel mensen op straat.'], ['En el centro hay una catedral muy grande.', 'In het centrum staat een heel grote kathedraal.'],
        ['Detrás de la catedral hay una plaza con un quiosco.', 'Achter de kathedraal ligt een plein met een kiosk.'], ['Tom compra un periódico y una postal.', 'Tom koopt een krant en een ansichtkaart.'], ['¿Dónde hay una oficina de correos?', 'Waar is een postkantoor?'],
        ['Está cerca, entre el banco y la farmacia.', 'Het is dichtbij, tussen de bank en de apotheek.'], ['El castillo está lejos y Tom no tiene coche.', 'Het kasteel is ver en Tom heeft geen auto.'], ['Después de comer está nublado y hace viento.', 'Na het eten is het bewolkt en waait het.'],
        ['Tom camina por la avenida y mira el puerto.', 'Tom loopt over de laan en kijkt naar de haven.'], ['En el puerto hay barcos de todos los colores.', 'In de haven liggen boten in alle kleuren.'], ['¡Tom quiere vivir aquí!', 'Tom wil hier wonen!']],
      q: [['Wat koopt Tom bij de kiosk?', ['Postzegels', 'Een krant en een ansichtkaart', 'Een boek'], 1], ['Waar is het postkantoor?', ['Achter de kathedraal', 'In de haven', 'Tussen de bank en de apotheek'], 2], ['Waarom gaat Tom niet naar het kasteel?', ['Het is ver en hij heeft geen auto', 'Het regent', 'Het kasteel is dicht'], 0]],
    },
  },
  11: {
    words: [
      {
        w: [['lleno', 'vol', { alt: ['volle'] }], ['vacío', 'leeg', { alt: ['lege'] }], ['roto', 'kapot (gebroken)', { alt: ['kapot', 'stuk', 'gebroken'] }], ['enfadado', 'boos', { alt: ['kwaad'] }],
          ['preocupado', 'bezorgd', { alt: ['ongerust'] }], ['relajado', 'relaxed', { alt: ['ontspannen', 'rustig'] }], ['estresado', 'gestrest', { alt: ['gestresseerd'] }], ['perdido', 'verdwaald', { alt: ['verloren', 'de weg kwijt'] }]],
        s: [['El vaso está vacío.', 'Het glas is leeg.'], ['Mi móvil está roto.', 'Mijn mobiel is kapot.'], ['Ana está enfadada con Luis.', 'Ana is boos op Luis.', { x: ['enfadada'] }], ['Estoy un poco preocupado.', 'Ik ben een beetje bezorgd.']],
      },
      {
        w: [['tener frío', 'het koud hebben'], ['tener calor', 'het warm hebben'], ['tener miedo', 'bang zijn', { alt: ['angst hebben'] }], ['tener razón', 'gelijk hebben'],
          ['tener suerte', 'geluk hebben', { alt: ['boffen', 'mazzel hebben'] }], ['tener cuidado', 'voorzichtig zijn', { alt: ['oppassen', 'opletten', 'uitkijken'] }], ['de buen humor', 'goedgehumeurd', { alt: ['in een goed humeur', 'goedgemutst', 'vrolijk'] }],
          ['de mal humor', 'slechtgehumeurd', { alt: ['in een slecht humeur', 'chagrijnig', 'uit zijn humeur'] }]],
        s: [['Tengo frío, ¿y tú?', 'Ik heb het koud, en jij?'], ['Tienes razón, estoy cansado.', 'Je hebt gelijk, ik ben moe.'], ['Los niños tienen miedo.', 'De kinderen zijn bang.'], ['Hoy Luis está de mal humor.', 'Vandaag is Luis slechtgehumeurd.']],
      },
      {
        w: [['fuerte', 'sterk', { alt: ['sterke', 'krachtig', 'hard'] }], ['débil', 'zwak', { alt: ['zwakke', 'slap'] }], ['tonto', 'dom', { alt: ['stom', 'gek'] }], ['agradable', 'prettig', { alt: ['aangenaam', 'fijn'] }],
          ['antipático', 'onaardig', { alt: ['onsympathiek', 'onvriendelijk'] }], ['vago', 'lui', { alt: ['luie'] }], ['alegre', 'vrolijk', { alt: ['opgewekt', 'blij'] }], ['valiente', 'dapper', { alt: ['moedig'] }]],
        s: [['Luis es fuerte, pero hoy está enfermo.', 'Luis is sterk, maar vandaag is hij ziek.'], ['Ana es alegre y siempre está de buen humor.', 'Ana is vrolijk en is altijd goedgehumeurd.'], ['No soy vago, estoy cansado.', 'Ik ben niet lui, ik ben moe.'], ['El profesor es un poco antipático.', 'De leraar is een beetje onaardig.']],
      },
      {
        w: [['la alegría', 'de vreugde', { alt: ['de blijdschap', 'de vrolijkheid'] }], ['la sonrisa', 'de glimlach'], ['la risa', 'de lach', { alt: ['het gelach', 'het lachen'] }], ['el sentimiento', 'het gevoel', { alt: ['de emotie'] }],
          ['el descanso', 'de pauze', { alt: ['de rust', 'de rustpauze'] }], ['un rato', 'een poosje', { alt: ['een tijdje', 'een poos', 'even', 'eventjes'] }], ['en este momento', 'op dit ogenblik', { alt: ['op dit moment', 'momenteel'] }],
          ['aún', 'nog steeds', { alt: ['nog', 'nog altijd'] }]],
        s: [['Necesito un descanso, estoy cansado.', 'Ik heb een pauze nodig, ik ben moe.'], ['En este momento estoy en casa.', 'Op dit moment ben ik thuis.'], ['Quiero descansar un rato.', 'Ik wil een poosje uitrusten.'], ['Ana siempre tiene una sonrisa.', 'Ana heeft altijd een glimlach.']],
      },
    ],
    story: {
      title: 'Een slechte dag',
      lines: [['Hoy Luis está de mal humor.', 'Vandaag is Luis slechtgehumeurd.'], ['Normalmente es alegre y simpático, pero hoy no.', 'Gewoonlijk is hij vrolijk en aardig, maar vandaag niet.'], ['Está cansado porque trabaja mucho en el restaurante.', 'Hij is moe omdat hij veel werkt in het restaurant.'],
        ['También tiene frío y tiene mucha hambre.', 'Hij heeft het ook koud en hij heeft veel honger.'], ['Y el móvil de Luis está roto.', 'En de mobiel van Luis is kapot.'], ['Ana está preocupada.', 'Ana is bezorgd.'],
        ['¿Qué te pasa, Luis, estás enfermo?', 'Wat is er met je, Luis, ben je ziek?'], ['No estoy enfermo, pero necesito un descanso.', 'Ik ben niet ziek, maar ik heb een pauze nodig.'], ['Tienes razón, Luis, trabajas mucho.', 'Je hebt gelijk, Luis, je werkt veel.'],
        ['Ana prepara té y una tostada con jamón.', 'Ana zet thee en maakt geroosterd brood met ham.'], ['Los dos charlan un rato y Luis está más relajado.', 'Ze kletsen samen een poosje en Luis is meer ontspannen.'], ['Ahora Luis tiene una sonrisa y está contento.', 'Nu heeft Luis een glimlach en is hij blij.']],
      q: [['Waarom is Luis moe?', ['Hij is ziek', 'Hij werkt veel', 'Hij slaapt weinig'], 1], ['Wat is er kapot?', ['Zijn mobiel', 'Zijn auto', 'Zijn tv'], 0], ['Wat maakt Ana voor Luis klaar?', ['Koffie en fruit', 'Een paella', 'Thee en geroosterd brood met ham'], 2]],
    },
  },
  12: {
    words: [
      {
        w: [['la tía', 'de tante'], ['el primo', 'de neef (zoon van oom of tante)', { alt: ['neef', 'de neef'] }], ['la prima', 'de nicht (dochter van oom of tante)', { alt: ['nicht', 'de nicht'] }],
          ['el sobrino', 'de neef (zoon van broer of zus)', { alt: ['neef', 'neefje', 'het neefje', 'de neef'] }], ['la sobrina', 'de nicht (dochter van broer of zus)', { alt: ['nicht', 'nichtje', 'het nichtje', 'de nicht'] }],
          ['la nieta', 'de kleindochter'], ['los abuelos', 'de grootouders', { alt: ['opa en oma', "de opa's"] }], ['los hijos', 'de kinderen', { alt: ['de zonen', 'zoons'] }]],
        s: [['Mi tía vive en Barcelona.', 'Mijn tante woont in Barcelona.'], ['Tengo dos primos y una prima.', 'Ik heb twee neven en een nicht.', { x: ['primos'] }], ['Nuestros abuelos son muy simpáticos.', 'Onze grootouders zijn heel aardig.', { x: ['nuestros', 'simpáticos'] }], ['Mi sobrino tiene tres años.', 'Mijn neefje is drie jaar.']],
      },
      {
        w: [['el bebé', 'de baby'], ['la esposa', 'de echtgenote', { alt: ['de vrouw'], n: 'In Spanje zeg je meestal mi mujer.' }], ['el suegro', 'de schoonvader'], ['la suegra', 'de schoonmoeder'],
          ['el cuñado', 'de zwager', { n: 'Vrouw: la cuñada, de schoonzus.' }], ['el pariente', 'het familielid', { alt: ['de verwant', 'het familielid'], n: 'Niet de ouders: dat is los padres.' }],
          ['la novia', 'de vaste vriendin', { alt: ['de vriendin', 'vriendin', 'de verloofde', 'de bruid'] }], ['la niña', 'het meisje (kind)', { alt: ['het meisje', 'meisje', 'het kind'] }]],
        s: [['El bebé de mi hermana es muy pequeño.', 'De baby van mijn zus is heel klein.'], ['Mi suegra cocina muy bien.', 'Mijn schoonmoeder kookt heel goed.'], ['Su novia es de Italia.', 'Zijn vriendin komt uit Italië.'], ['Mis cuñados viven cerca.', 'Mijn zwagers wonen dichtbij.', { x: ['cuñados'] }]],
      },
      {
        w: [['el papá', 'de papa', { alt: ['de pappa', 'papa', 'pa'] }], ['la mamá', 'de mama', { alt: ['de mamma', 'mama', 'ma'] }], ['el gemelo', 'de tweelingbroer', { alt: ['de tweeling'], n: 'Los gemelos: de tweeling.' }],
          ['divorciado', 'gescheiden'], ['hijo único', 'enig kind', { n: 'Voor een vrouw: hija única.' }], ['querido', 'lief', { alt: ['geliefd', 'beste', 'dierbaar'], n: 'Ook de aanhef van een brief: Querida Ana.' }],
          ['cariñoso', 'aanhankelijk', { alt: ['liefdevol', 'lief', 'hartelijk'] }], ['el matrimonio', 'het echtpaar', { alt: ['het huwelijk'] }]],
        s: [['Mi papá y mi mamá viven en Holanda.', 'Mijn papa en mijn mama wonen in Holland.'], ['Mis padres están divorciados.', 'Mijn ouders zijn gescheiden.', { x: ['divorciados'] }], ['Soy hijo único, no tengo hermanos.', 'Ik ben enig kind, ik heb geen broers of zussen.', { x: ['hermanos'] }], ['Nuestra abuela es muy cariñosa.', 'Onze oma is heel liefdevol.', { x: ['nuestra', 'cariñosa'] }]],
      },
      {
        w: [['¿de quién es?', 'van wie is het?', { alt: ['van wie is dit', 'van wie is dat', 'van wie is hij'] }], ['todos', 'allemaal', { alt: ['iedereen', 'alle', 'allen'] }], ['la visita', 'het bezoek', { alt: ['de visite'] }],
          ['la juventud', 'de jeugd', { alt: ['de jongeren', 'de jonge jaren'] }], ['el adulto', 'de volwassene'], ['la infancia', 'de kindertijd', { alt: ['de kinderjaren', 'de vroege jeugd'] }],
          ['el anciano', 'de bejaarde', { alt: ['de oude man', 'de oudere'] }], ['la generación', 'de generatie']],
        s: [['¿De quién es el coche? Es de mi tío.', 'Van wie is de auto? Hij is van mijn oom.'], ['Todos mis primos viven en Madrid.', 'Al mijn neven wonen in Madrid.'], ['Hoy tenemos visita en casa.', 'Vandaag hebben wij bezoek thuis.'], ['En mi familia hay tres generaciones.', 'In mijn familie zijn er drie generaties.', { x: ['generaciones'] }]],
      },
    ],
    story: {
      title: 'De familie van María',
      lines: [['La familia de María es muy grande.', 'De familie van María is heel groot.'], ['Sus padres viven en una ciudad pequeña cerca de Madrid.', 'Haar ouders wonen in een kleine stad dicht bij Madrid.'], ['Su papá está jubilado y su mamá trabaja en una panadería.', 'Haar papa is gepensioneerd en haar mama werkt in een bakkerij.'],
        ['María tiene dos hermanos, pero no tiene hermanas.', 'María heeft twee broers, maar ze heeft geen zussen.'], ['Su hermano Carlos está casado y tiene un bebé.', 'Haar broer Carlos is getrouwd en heeft een baby.'], ['El bebé se llama Luis y es muy alegre.', 'De baby heet Luis en is heel vrolijk.'],
        ['La esposa de Carlos es francesa y muy cariñosa.', 'De echtgenote van Carlos is Frans en heel hartelijk.'], ['Los abuelos de María también viven en la casa de sus padres.', 'De grootouders van María wonen ook in het huis van haar ouders.'], ['Hoy todos comen en casa de los abuelos.', 'Vandaag eten ze allemaal bij de grootouders thuis.'],
        ['Sus tíos y sus primos también están allí.', 'Haar ooms en tantes en haar neven en nichten zijn er ook.'], ['La abuela prepara una paella muy grande.', 'Oma maakt een heel grote paella klaar.'], ['María está muy contenta con su familia.', 'María is heel blij met haar familie.']],
      q: [['Waar werkt de moeder van María?', ['In een kapsalon', 'In een bakkerij', 'Ze is gepensioneerd'], 1], ['Hoe heet de baby van Carlos?', ['Luis', 'Tom', 'Carlos'], 0], ['Wat maakt oma klaar?', ['Kip', 'Geroosterd brood', 'Paella'], 2]],
    },
  },
  13: {
    words: [
      {
        w: [['gordo', 'dik', { alt: ['dikke'] }], ['moreno', 'donkerharig', { alt: ['donker', 'gebruind', 'met donker haar'] }], ['castaño', 'kastanjebruin', { alt: ['bruin', 'bruinharig'], n: 'Voor haar en ogen.' }],
          ['pelirrojo', 'roodharig', { alt: ['met rood haar', 'rossig'] }], ['rizado', 'krullend', { alt: ['met krullen', 'gekruld'] }], ['liso', 'steil', { alt: ['glad', 'effen'] }],
          ['el bigote', 'de snor'], ['la cara', 'het gezicht']],
        s: [['Mi hermano es moreno y tiene el pelo rizado.', 'Mijn broer is donkerharig en heeft krullend haar.'], ['Ana tiene el pelo liso y castaño.', 'Ana heeft steil en kastanjebruin haar.'], ['Mi abuelo lleva bigote.', 'Mijn opa heeft een snor.'], ['Tu hija tiene una cara muy simpática.', 'Jouw dochter heeft een heel aardig gezicht.', { x: ['simpática'] }]],
      },
      {
        w: [['la boca', 'de mond'], ['la nariz', 'de neus'], ['la oreja', 'het oor'], ['el diente', 'de tand'], ['el dedo', 'de vinger', { alt: ['de teen'] }],
          ['el cuello', 'de nek', { alt: ['de hals', 'de kraag'] }], ['el hombro', 'de schouder'], ['la piel', 'de huid', { alt: ['het vel', 'de schil'] }]],
        s: [['Mi padre tiene la nariz grande.', 'Mijn vader heeft een grote neus.'], ['El bebé tiene las orejas pequeñas.', 'De baby heeft kleine oren.', { x: ['orejas', 'pequeñas'] }], ['Tienes los dientes muy blancos.', 'Je hebt heel witte tanden.', { x: ['dientes', 'blancos'] }], ['Luis tiene el cuello largo.', 'Luis heeft een lange nek.']],
      },
      {
        w: [['sociable', 'sociaal', { alt: ['gezellig', 'sociabel'] }], ['hablador', 'praatgraag', { alt: ['spraakzaam', 'praatziek'], n: 'Vrouwelijk: habladora.' }], ['optimista', 'optimistisch', { n: 'Dezelfde vorm voor man en vrouw.' }],
          ['paciente', 'geduldig'], ['responsable', 'verantwoordelijk'], ['curioso', 'nieuwsgierig', { alt: ['benieuwd', 'merkwaardig'] }], ['creativo', 'creatief'], ['honesto', 'eerlijk (oprecht)', { alt: ['eerlijk', 'oprecht', 'integer'] }]],
        s: [['Mi amigo es muy hablador.', 'Mijn vriend is heel praatgraag.'], ['Ana es optimista y sociable.', 'Ana is optimistisch en sociaal.'], ['Mis padres son pacientes.', 'Mijn ouders zijn geduldig.', { x: ['pacientes'] }], ['Los niños son curiosos.', 'De kinderen zijn nieuwsgierig.', { x: ['curiosos'] }]],
      },
      {
        w: [['¿cómo es?', 'hoe is hij?', { alt: ['hoe is zij', 'wat voor iemand is het', 'hoe ziet hij eruit', 'hoe is het'] }], ['el aspecto', 'het uiterlijk', { alt: ['het aspect', 'het voorkomen'] }], ['el sombrero', 'de hoed'],
          ['la gorra', 'de pet'], ['el tatuaje', 'de tatoeage'], ['elegante', 'elegant', { alt: ['chic', 'stijlvol'] }], ['atractivo', 'aantrekkelijk'], ['normal', 'normaal', { alt: ['gewoon'] }]],
        s: [['¿Cómo es tu amigo? Es alto y rubio.', 'Hoe is jouw vriend? Hij is lang en blond.'], ['Mi tío siempre lleva sombrero.', 'Mijn oom draagt altijd een hoed.'], ['Carlos lleva una gorra roja.', 'Carlos draagt een rode pet.', { x: ['roja'] }], ['Tu madre es muy elegante.', 'Jouw moeder is heel elegant.']],
      },
    ],
    story: {
      title: 'De nieuwe vriend van Ana',
      lines: [['Ana tiene un amigo nuevo.', 'Ana heeft een nieuwe vriend.'], ['Se llama Carlos y es de Barcelona.', 'Hij heet Carlos en komt uit Barcelona.'], ['¿Cómo es Carlos?', 'Hoe is Carlos?'],
        ['Es alto, moreno y tiene el pelo rizado.', 'Hij is lang, donkerharig en heeft krullend haar.'], ['Tiene los ojos verdes y lleva gafas.', 'Hij heeft groene ogen en draagt een bril.'], ['También lleva bigote y siempre una gorra azul.', 'Hij heeft ook een snor en draagt altijd een blauwe pet.'],
        ['Carlos es muy hablador y divertido.', 'Carlos is heel praatgraag en grappig.'], ['Ana es rubia, baja y un poco seria.', 'Ana is blond, klein en een beetje serieus.'], ['Pero los dos son optimistas y curiosos.', 'Maar ze zijn allebei optimistisch en nieuwsgierig.'],
        ['Hoy Carlos cena en casa de los padres de Ana.', 'Vandaag eet Carlos bij de ouders van Ana.'], ['La madre de Ana está contenta porque Carlos es amable y honesto.', 'De moeder van Ana is blij omdat Carlos vriendelijk en oprecht is.'], ['¡Y el padre de Ana también lleva bigote!', 'En de vader van Ana heeft ook een snor!']],
      q: [['Wat voor haar heeft Carlos?', ['Blond en steil', 'Donker en krullend', 'Rood en kort'], 1], ['Wat draagt Carlos altijd?', ['Een blauwe pet', 'Een hoed', 'Een zwarte jas'], 0], ['Wie is een beetje serieus?', ['Carlos', 'De moeder van Ana', 'Ana'], 2]],
    },
  },
  14: {
    words: [
      {
        w: [['la pizza', 'de pizza'], ['la hamburguesa', 'de hamburger'], ['el marisco', 'de zeevruchten', { alt: ['schaaldieren', 'zeevruchten', 'schelpdieren'] }], ['la gamba', 'de garnaal'],
          ['el cerdo', 'het varken', { alt: ['het varkensvlees', 'varkensvlees'] }], ['la ternera', 'het rundvlees', { alt: ['het kalfsvlees', 'kalfsvlees'] }], ['el atún', 'de tonijn'], ['la aceituna', 'de olijf']],
        s: [['Me gusta mucho el marisco.', 'Ik houd erg van zeevruchten.'], ['No me gusta la carne de cerdo.', 'Ik houd niet van varkensvlees.'], ['¿Te gustan las gambas?', 'Houd je van garnalen?', { x: ['gambas'] }], ['A Luis le gustan las aceitunas.', 'Luis houdt van olijven.', { x: ['aceitunas'] }]],
      },
      {
        w: [['la zanahoria', 'de wortel (groente)', { alt: ['de wortel', 'wortel', 'de peen', 'het worteltje'] }], ['la lechuga', 'de sla', { alt: ['de krop sla'] }], ['el pimiento', 'de paprika'], ['el champiñón', 'de champignon'],
          ['la pera', 'de peer'], ['el melocotón', 'de perzik'], ['la sandía', 'de watermeloen'], ['la fresa', 'de aardbei']],
        s: [['Me gustan las fresas.', 'Ik houd van aardbeien.', { x: ['fresas'] }], ['A mí no me gustan los champiñones.', 'Ik houd niet van champignons.', { x: ['champiñones'] }], ['¿Te gusta la sandía? A mí también.', 'Houd je van watermeloen? Ik ook.'], ['A Ana le gusta la lechuga con zanahoria.', 'Ana houdt van sla met wortel.']],
      },
      {
        w: [['el animal', 'het dier', { alt: ['het beest'] }], ['el caballo', 'het paard'], ['el pez', 'de vis (levend)', { alt: ['de vis', 'vis'], n: 'Op je bord heet hij el pescado.' }], ['la vaca', 'de koe'],
          ['el conejo', 'het konijn'], ['el ratón', 'de muis'], ['la moda', 'de mode'], ['la fotografía', 'de fotografie', { alt: ['de foto'] }]],
        s: [['Me gustan mucho los animales.', 'Ik houd erg van dieren.', { x: ['animales'] }], ['A mi hija le gustan los caballos.', 'Mijn dochter houdt van paarden.', { x: ['caballos'] }], ['No me gustan los ratones.', 'Ik houd niet van muizen.', { x: ['ratones'] }], ['A María le gusta la moda.', 'María houdt van mode.']],
      },
      {
        w: [['me encanta', 'ik ben dol op', { alt: ['ik vind het geweldig', 'ik ben gek op', 'ik houd heel veel van'] }], ['favorito', 'favoriet', { alt: ['lievelings', 'favoriete'] }], ['delicioso', 'heerlijk', { alt: ['verrukkelijk', 'zalig', 'overheerlijk'] }],
          ['¡qué rico!', 'wat lekker!', { alt: ['lekker', 'wat heerlijk'] }], ['¡qué asco!', 'wat vies!', { alt: ['bah', 'jakkes', 'wat smerig'] }], ['a mí sí', 'ik wel'], ['a mí no', 'ik niet'],
          ['un montón', 'heel veel', { alt: ['een hoop', 'een heleboel', 'hartstikke veel'], n: 'Spreektaal.' }]],
        s: [['Me encanta el chocolate.', 'Ik ben dol op chocolade.'], ['Mi deporte favorito es el tenis.', 'Mijn favoriete sport is tennis.'], ['No me gusta el pescado. A mí sí.', 'Ik houd niet van vis. Ik wel.'], ['Me gusta un montón la playa.', 'Ik houd heel veel van het strand.']],
      },
    ],
    story: {
      title: 'Wat eten we vanavond?',
      lines: [['Hoy Ana y Luis cocinan para sus amigos.', 'Vandaag koken Ana en Luis voor hun vrienden.'], ['A Tom le encanta el marisco, sobre todo las gambas.', 'Tom is dol op zeevruchten, vooral op garnalen.'], ['A María no le gusta el pescado ni el marisco.', 'María houdt niet van vis en ook niet van zeevruchten.'],
        ['A María le gustan las verduras y la fruta.', 'María houdt van groente en fruit.'], ['A Carlos le gusta todo, pero odia los champiñones.', 'Carlos vindt alles lekker, maar hij haat champignons.'], ['¿Y una pizza con atún y aceitunas?', 'En een pizza met tonijn en olijven?'],
        ['No, a María no le gusta el atún.', 'Nee, María houdt niet van tonijn.'], ['Luis está un poco nervioso.', 'Luis is een beetje zenuwachtig.'], ['A Tom le gusta el queso, a María también y a Carlos también.', 'Tom houdt van kaas, María ook en Carlos ook.'],
        ['Ana y Luis preparan una pizza grande con queso, tomate y pimiento.', 'Ana en Luis maken een grote pizza met kaas, tomaat en paprika.'], ['Después de cenar comen fresas con chocolate.', 'Na het eten eten ze aardbeien met chocolade.'], ['¡Qué rico!', 'Wat lekker!']],
      q: [['Waar is Tom dol op?', ['Zeevruchten', 'Groente', 'Tonijn'], 0], ['Wat haat Carlos?', ['Olijven', 'Champignons', 'Kaas'], 1], ['Wat komt er op de pizza?', ['Tonijn en olijven', 'Garnalen en tomaat', 'Kaas, tomaat en paprika'], 2]],
    },
  },
  15: {
    words: [
      {
        w: [['la falda', 'de rok'], ['el vestido', 'de jurk'], ['el jersey', 'de trui'], ['el abrigo', 'de winterjas', { alt: ['de jas', 'jas', 'de mantel', 'de overjas'] }],
          ['los vaqueros', 'de spijkerbroek', { alt: ['de jeans'] }], ['las zapatillas', 'de sportschoenen', { alt: ['de gympen', 'de sneakers', 'de pantoffels'] }], ['los calcetines', 'de sokken'], ['la bufanda', 'de sjaal']],
        s: [['Me gusta este vestido rojo.', 'Ik vind deze rode jurk mooi.'], ['Prefiero esos vaqueros.', 'Ik heb liever die spijkerbroek.', { x: ['esos'] }], ['Necesito un abrigo nuevo.', 'Ik heb een nieuwe winterjas nodig.'], ['¿Cuánto cuestan estas zapatillas?', 'Hoeveel kosten deze sportschoenen?', { x: ['cuestan', 'estas'] }]],
      },
      {
        w: [['el gorro', 'de muts'], ['los guantes', 'de handschoenen'], ['el cinturón', 'de riem', { alt: ['de gordel', 'de ceintuur'] }], ['la corbata', 'de stropdas', { alt: ['de das'] }],
          ['el traje', 'het pak', { alt: ['het kostuum'] }], ['las botas', 'de laarzen'], ['el bañador', 'de zwembroek', { alt: ['het badpak', 'het zwempak'] }], ['el pijama', 'de pyjama']],
        s: [['Mi padre lleva traje y corbata.', 'Mijn vader draagt een pak en een stropdas.'], ['Quiero comprar unas botas negras.', 'Ik wil zwarte laarzen kopen.', { x: ['unas', 'negras'] }], ['Este bañador es muy barato.', 'Deze zwembroek is heel goedkoop.'], ['Prefiero aquellos guantes.', 'Ik heb liever die handschoenen daar.', { x: ['aquellos'] }]],
      },
      {
        w: [['costar', 'geld kosten', { alt: ['kosten'], n: 'De o wordt ue: cuesta, cuestan.' }], ['el probador', 'de paskamer', { alt: ['het pashokje'] }], ['el escaparate', 'de etalage'], ['el tamaño', 'de grootte', { alt: ['het formaat', 'de afmeting'] }],
          ['el modelo', 'het model'], ['en efectivo', 'contant', { alt: ['cash', 'in contanten', 'met contant geld'] }], ['el tique', 'de kassabon', { alt: ['de bon', 'het bonnetje', 'het kaartje'] }],
          ['me queda bien', 'het staat me goed', { alt: ['het past me goed', 'het zit goed', 'het past me'] }]],
        s: [['¿Dónde está el probador?', 'Waar is de paskamer?'], ['Prefiero pagar en efectivo.', 'Ik betaal liever contant.'], ['Esta camisa me queda bien.', 'Dit overhemd staat me goed.', { x: ['esta'] }], ['Los pantalones cuestan cuarenta euros.', 'De broek kost veertig euro.', { x: ['euros'] }]],
      },
      {
        w: [['el algodón', 'het katoen'], ['la lana', 'de wol'], ['el cuero', 'het leer'], ['ancho', 'wijd', { alt: ['breed', 'ruim'] }], ['estrecho', 'nauw', { alt: ['smal', 'strak', 'krap'] }],
          ['de moda', 'in de mode', { alt: ['modieus', 'in', 'hip'] }], ['quinientos', 'vijfhonderd', { alt: ['500'] }], ['el céntimo', 'de cent', { alt: ['de eurocent'] }]],
        s: [['Prefiero una camiseta de algodón.', 'Ik heb liever een katoenen T-shirt.'], ['Estos pantalones son muy anchos.', 'Deze broek is heel wijd.', { x: ['estos', 'anchos'] }], ['Aquella chaqueta de cuero cuesta quinientos euros.', 'Die leren jas daar kost vijfhonderd euro.', { x: ['aquella'] }], ['Este jersey de lana está de moda.', 'Deze wollen trui is in de mode.']],
      },
    ],
    story: {
      title: 'Een nieuwe jas',
      lines: [['Hace frío y Tom necesita un abrigo.', 'Het is koud en Tom heeft een winterjas nodig.'], ['Tom y Ana están en una tienda en el centro.', 'Tom en Ana zijn in een winkel in het centrum.'], ['En el escaparate hay un abrigo negro muy bonito.', 'In de etalage hangt een heel mooie zwarte jas.'],
        ['¿Cuánto cuesta ese abrigo?', 'Hoeveel kost die jas?'], ['Cuesta doscientos euros porque es de lana.', 'Hij kost tweehonderd euro omdat hij van wol is.'], ['Es muy caro y Tom prefiere un abrigo más barato.', 'Dat is heel duur en Tom heeft liever een goedkopere jas.'],
        ['Mira, Tom, aquel abrigo gris cuesta cincuenta euros.', 'Kijk, Tom, die grijze jas daar kost vijftig euro.'], ['Tom está en el probador con el abrigo gris.', 'Tom staat in de paskamer met de grijze jas.'], ['Es de su talla y le queda muy bien.', 'Het is zijn maat en hij staat hem heel goed.'],
        ['También quiere una bufanda y unos guantes.', 'Hij wil ook een sjaal en een paar handschoenen.'], ['En total paga cien euros en efectivo.', 'In totaal betaalt hij honderd euro contant.'], ['Ahora Tom no tiene frío.', 'Nu heeft Tom het niet koud.']],
      q: [['Waarom is de zwarte jas duur?', ['Hij is van leer', 'Hij is van wol', 'Hij is in de mode'], 1], ['Welke jas koopt Tom?', ['De grijze', 'De zwarte', 'Geen van beide'], 0], ['Hoe betaalt Tom?', ['Met de pinpas', 'Hij betaalt niet', 'Contant'], 2]],
    },
  },
  16: {
    words: [
      {
        w: [['en punto', 'precies (kloktijd)', { alt: ['precies', 'stipt', 'klokslag'], n: 'Las ocho en punto: precies acht uur.' }], ['el mediodía', 'de middag (twaalf uur)', { alt: ['twaalf uur', 'het middaguur', 'de middag'] }],
          ['la medianoche', 'middernacht'], ['la madrugada', 'de vroege ochtend', { alt: ['de nacht', 'de kleine uurtjes', 'het ochtendgloren'], n: 'De uren tussen middernacht en zonsopgang.' }], ['la rutina', 'de routine', { alt: ['de sleur'] }],
          ['el despertador', 'de wekker'], ['de vez en cuando', 'af en toe', { alt: ['zo nu en dan', 'nu en dan', 'soms'] }], ['de lunes a viernes', 'van maandag tot en met vrijdag', { alt: ['van maandag tot vrijdag', 'van maandag t/m vrijdag'] }]],
        s: [['Son las ocho en punto.', 'Het is precies acht uur.'], ['Como a mediodía.', 'Ik eet om twaalf uur.'], ['De lunes a viernes me levanto temprano.', 'Van maandag tot en met vrijdag sta ik vroeg op.'], ['De vez en cuando me acuesto a medianoche.', 'Af en toe ga ik om middernacht naar bed.']],
      },
      {
        w: [['lavarse', 'zich wassen'], ['despertarse', 'wakker worden', { alt: ['ontwaken'], n: 'De e wordt ie: me despierto.' }], ['vestirse', 'zich aankleden', { alt: ['zich kleden', 'kleren aantrekken'], n: 'De e wordt i: me visto.' }],
          ['peinarse', 'zijn haar kammen', { alt: ['zich kammen', 'haar kammen', 'je haar kammen'] }], ['afeitarse', 'zich scheren'], ['prepararse', 'zich klaarmaken', { alt: ['zich voorbereiden'] }],
          ['lavarse los dientes', 'zijn tanden poetsen', { alt: ['tanden poetsen', 'je tanden poetsen', 'tandenpoetsen'] }], ['la ducha', 'de douche']],
        s: [['Me despierto a las siete.', 'Ik word om zeven uur wakker.', { x: ['despierto'] }], ['Me lavo los dientes después de desayunar.', 'Ik poets mijn tanden na het ontbijt.'], ['Ana se viste y se peina.', 'Ana kleedt zich aan en kamt haar haar.', { x: ['viste', 'peina'] }], ['Mi padre se afeita por la mañana.', "Mijn vader scheert zich 's ochtends.", { x: ['afeita'] }]],
      },
      {
        w: [['el almuerzo', 'de lunch', { alt: ['het middageten', 'het tweede ontbijt'] }], ['la merienda', 'het tussendoortje', { alt: ['de snack', 'het vieruurtje'], n: 'Wat je rond vijf uur eet.' }], ['más tarde', 'later', { alt: ['straks'] }],
          ['todo el día', 'de hele dag', { alt: ['heel de dag'] }], ['desde', 'vanaf', { alt: ['sinds', 'van'] }], ['madrugar', 'vroeg opstaan'], ['trasnochar', 'laat opblijven', { alt: ['doorhalen', 'nachtbraken', 'laat naar bed gaan'] }],
          ['el turno', 'de dienst', { alt: ['de beurt', 'de ploeg'] }]],
        s: [['Los lunes madrugo mucho.', 'Op maandag sta ik heel vroeg op.'], ['Trabajo desde las nueve.', 'Ik werk vanaf negen uur.'], ['El sábado descanso todo el día.', 'Op zaterdag rust ik de hele dag uit.'], ['Estudio ahora y ceno más tarde.', 'Ik studeer nu en eet later.']],
      },
      {
        w: [['casi nunca', 'bijna nooit', { alt: ['haast nooit', 'zelden'] }], ['casi siempre', 'bijna altijd', { alt: ['haast altijd', 'meestal'] }], ['dos veces', 'twee keer', { alt: ['tweemaal', 'twee maal'] }],
          ['a la semana', 'per week', { alt: ['in de week', 'wekelijks'] }], ['el calendario', 'de kalender'], ['la agenda', 'de agenda'], ['el día festivo', 'de feestdag', { alt: ['de vrije dag'] }], ['el día laborable', 'de doordeweekse dag', { alt: ['de werkdag', 'werkdag'] }]],
        s: [['Casi nunca me acuesto tarde.', 'Ik ga bijna nooit laat naar bed.'], ['Entreno dos veces a la semana.', 'Ik train twee keer per week.'], ['Casi siempre desayuno en casa.', 'Ik ontbijt bijna altijd thuis.'], ['El lunes es un día festivo.', 'Maandag is een feestdag.']],
      },
    ],
    story: {
      title: 'De dag van Ana',
      lines: [['De lunes a viernes Ana se levanta a las siete en punto.', 'Van maandag tot en met vrijdag staat Ana precies om zeven uur op.'], ['Se despierta con el despertador y está cansada.', 'Ze wordt wakker van de wekker en is moe.'], ['Se ducha, se viste y se lava los dientes.', 'Ze doucht, kleedt zich aan en poetst haar tanden.'],
        ['Desayuna café con tostadas y mira el móvil.', 'Ze ontbijt met koffie en geroosterd brood en kijkt op haar mobiel.'], ['A las ocho y media camina a la escuela.', 'Om half negen loopt ze naar school.'], ['Trabaja desde las nueve y come a mediodía con una amiga.', 'Ze werkt vanaf negen uur en eet om twaalf uur met een vriendin.'],
        ['Por la tarde entrena dos veces a la semana en el gimnasio.', "'s Middags traint ze twee keer per week in de sportschool."], ['Después de cenar lee un rato o mira la tele.', 'Na het avondeten leest ze een poosje of kijkt ze tv.'], ['Casi siempre se acuesta temprano, a las once.', 'Ze gaat bijna altijd vroeg naar bed, om elf uur.'],
        ['Pero el sábado no madruga.', 'Maar op zaterdag staat ze niet vroeg op.'], ['Se levanta tarde, desayuna en el balcón y descansa todo el día.', 'Ze staat laat op, ontbijt op het balkon en rust de hele dag uit.'], ['¡A Ana le encanta el sábado!', 'Ana is dol op de zaterdag!']],
      q: [['Hoe laat staat Ana doordeweeks op?', ['Om zes uur', 'Om zeven uur', 'Om half negen'], 1], ['Hoe vaak traint Ana?', ['Twee keer per week', 'Elke dag', 'Bijna nooit'], 0], ['Wat doet Ana op zaterdag?', ['Ze werkt', 'Ze traint', 'Ze staat laat op en rust uit'], 2]],
    },
  },
  17: {
    words: [
      {
        w: [['hacer la cama', 'het bed opmaken', { alt: ['bed opmaken', 'zijn bed opmaken'] }], ['hacer deporte', 'sporten', { alt: ['aan sport doen'] }], ['hacer una pregunta', 'een vraag stellen', { alt: ['iets vragen'] }],
          ['hacer cola', 'in de rij staan', { alt: ['in de rij wachten', 'aanschuiven'] }], ['hacer ruido', 'lawaai maken', { alt: ['herrie maken', 'geluid maken'] }], ['hacer fotos', "foto's maken", { alt: ['fotograferen', "foto's nemen"] }],
          ['poner la mesa', 'de tafel dekken', { alt: ['tafel dekken'] }], ['ir de compras', 'gaan winkelen', { alt: ['winkelen', 'gaan shoppen', 'shoppen'] }]],
        s: [['Hago la cama por la mañana.', "Ik maak 's ochtends het bed op."], ['Los sábados hacemos deporte en el parque.', 'Op zaterdag sporten wij in het park.', { x: ['sábados'] }], ['Los niños hacen mucho ruido.', 'De kinderen maken veel lawaai.'], ['El sábado voy de compras con mi madre.', 'Zaterdag ga ik winkelen met mijn moeder.']],
      },
      {
        w: [['la bici', 'de fiets (kort)', { alt: ['de fiets', 'fiets'], n: 'Kort voor la bicicleta.' }], ['el tranvía', 'de tram'], ['el camión', 'de vrachtwagen', { alt: ['de vrachtauto'] }], ['la furgoneta', 'het busje', { alt: ['de bestelwagen', 'de bestelbus'] }],
          ['el viajero', 'de reiziger'], ['el transporte', 'het vervoer', { alt: ['het transport'] }], ['en coche', 'met de auto', { alt: ['per auto'] }], ['andando', 'lopend', { alt: ['te voet', 'wandelend'] }]],
        s: [['Voy a la escuela en bici.', 'Ik ga op de fiets naar school.'], ['Mi padre va a la oficina en coche.', 'Mijn vader gaat met de auto naar kantoor.'], ['Vamos andando a la plaza.', 'Wij gaan lopend naar het plein.'], ['El tranvía sale a las nueve.', 'De tram vertrekt om negen uur.']],
      },
      {
        w: [['la lección', 'de les (in een boek)', { alt: ['de les', 'les', 'het hoofdstuk'] }], ['el aula', 'het lokaal', { alt: ['het klaslokaal', 'de klas'], n: 'Vrouwelijk, maar met el: el aula pequeña.' }], ['la pizarra', 'het schoolbord', { alt: ['het bord', 'bord'] }],
          ['las matemáticas', 'de wiskunde', { alt: ['rekenen'] }], ['el vocabulario', 'de woordenschat', { alt: ['de woordenlijst', 'het vocabulaire'] }], ['el verbo', 'het werkwoord'],
          ['la regla', 'de regel (grammatica)', { alt: ['de regel', 'regel', 'de liniaal'] }], ['la explicación', 'de uitleg', { alt: ['de verklaring'] }]],
        s: [['No entiendo la explicación.', 'Ik begrijp de uitleg niet.'], ['El profesor pone el vocabulario en la pizarra.', 'De leraar zet de woordenschat op het schoolbord.'], ['Hoy empezamos una lección nueva.', 'Vandaag beginnen wij aan een nieuwe les.'], ['Hago los deberes de matemáticas.', 'Ik maak het huiswerk van wiskunde.']],
      },
      {
        w: [['llover', 'regenen', { n: 'De o wordt ue: llueve.' }], ['valer', 'waard zijn', { alt: ['kosten', 'gelden'] }], ['a casa', 'naar huis'], ['media hora', 'een half uur', { alt: ['half uur', 'een halfuur'] }],
          ['un cuarto de hora', 'een kwartier', { alt: ['kwartier'] }], ['toda la noche', 'de hele nacht', { alt: ['de hele avond', 'heel de nacht'] }], ['directamente', 'rechtstreeks', { alt: ['direct', 'meteen'] }], ['la pesadilla', 'de nachtmerrie']],
        s: [['Empieza a llover.', 'Het begint te regenen.'], ['Vuelvo a casa en media hora.', 'Ik kom over een half uur naar huis.'], ['El bebé duerme toda la noche.', 'De baby slaapt de hele nacht.'], ['¿Cuánto vale este libro?', 'Hoeveel kost dit boek?']],
      },
    ],
    story: {
      title: 'De maandag van Tom',
      lines: [['Los lunes Tom sale de casa a las ocho.', 'Op maandag gaat Tom om acht uur de deur uit.'], ['Normalmente va a la escuela en bici, pero hoy llueve.', 'Gewoonlijk gaat hij op de fiets naar school, maar vandaag regent het.'], ['Hoy va en tranvía y hay muchos viajeros.', 'Vandaag gaat hij met de tram en er zijn veel reizigers.'],
        ['La clase de español empieza a las nueve en punto.', 'De Spaanse les begint precies om negen uur.'], ['La profesora pone el vocabulario nuevo en la pizarra.', 'De lerares zet de nieuwe woordenschat op het schoolbord.'], ['Tom no entiende un verbo y hace una pregunta.', 'Tom begrijpt een werkwoord niet en stelt een vraag.'],
        ['Después de la explicación entiende todo.', 'Na de uitleg begrijpt hij alles.'], ['A mediodía come en la cafetería y pide una tostada con queso.', 'Om twaalf uur eet hij in het café en bestelt hij geroosterd brood met kaas.'], ['Por la tarde hace los deberes y piensa en las reglas.', "'s Middags maakt hij zijn huiswerk en denkt hij aan de regels."],
        ['Vuelve a casa andando porque hace sol.', 'Hij gaat lopend terug naar huis omdat de zon schijnt.'], ['Por la noche pone la mesa y cena con sus amigos.', "'s Avonds dekt hij de tafel en eet hij met zijn vrienden."], ['Se acuesta pronto y duerme toda la noche.', 'Hij gaat gauw naar bed en slaapt de hele nacht.']],
      q: [['Waarom gaat Tom vandaag met de tram?', ['Zijn fiets is kapot', 'Het regent', 'Hij is te laat'], 1], ['Hoe laat begint de les?', ['Om negen uur', 'Om acht uur', 'Om twaalf uur'], 0], ['Hoe gaat Tom terug naar huis?', ['Met de tram', 'Op de fiets', 'Lopend'], 2]],
    },
  },
  18: {
    words: [
      {
        w: [['la servilleta', 'het servet', { alt: ['het servetje'] }], ['la taza', 'het kopje', { alt: ['de kop', 'de mok', 'de beker'] }], ['la jarra', 'de kan', { alt: ['de karaf', 'de pul'] }], ['el mantel', 'het tafelkleed'],
          ['la barra', 'de toog', { alt: ['de bar', 'de tap', 'het stokbrood'], n: 'De bar waaraan je staat of zit.' }], ['la propina', 'de fooi'], ['la ración', 'de portie', { n: 'Groter dan een tapa, om te delen.' }],
          ['el pincho', 'het hapje', { alt: ['de pincho', 'het spiesje'], n: 'Klein hapje, vaak op een stukje brood.' }]],
        s: [['¿Me traes una servilleta, por favor?', 'Breng je me een servet, alsjeblieft?'], ['Quiero una ración de jamón.', 'Ik wil een portie ham.'], ['Una taza de té con leche, por favor.', 'Een kopje thee met melk, alsjeblieft.'], ['Comemos unos pinchos en la barra.', 'Wij eten een paar hapjes aan de toog.', { x: ['pinchos'] }]],
      },
      {
        w: [['la croqueta', 'de kroket', { alt: ['het kroketje'] }], ['el calamar', 'de inktvis', { alt: ['de pijlinktvis', 'calamaris'] }], ['el filete', 'de biefstuk', { alt: ['de filet', 'het lapje vlees'] }], ['el gazpacho', 'de gazpacho', { alt: ['de koude tomatensoep'] }],
          ['el vino tinto', 'de rode wijn'], ['el agua con gas', 'het bruiswater', { alt: ['spa rood', 'water met bubbels', 'het koolzuurhoudende water', 'water met prik'] }], ['el café solo', 'de zwarte koffie', { alt: ['de espresso'] }],
          ['el cortado', 'de koffie met een scheutje melk', { alt: ['cortado', 'de cortado', 'espresso met melk'] }]],
        s: [['Para mí, un filete con patatas.', 'Voor mij een biefstuk met aardappelen.', { x: ['patatas'] }], ['Las croquetas están muy ricas.', 'De kroketten zijn heel lekker.', { x: ['croquetas', 'ricas'] }], ['¿Me pones un vino tinto?', 'Mag ik een rode wijn?'], ['Un café solo y un cortado, por favor.', 'Een zwarte koffie en een cortado, alsjeblieft.']],
      },
      {
        w: [['faltar', 'ontbreken', { alt: ['missen', 'er niet zijn'] }], ['la bebida', 'de drank', { alt: ['het drankje', 'drankje', 'het drinken'] }], ['el primer plato', 'het voorgerecht', { alt: ['de eerste gang'] }], ['el segundo plato', 'het hoofdgerecht', { alt: ['de tweede gang'] }],
          ['para llevar', 'om mee te nemen', { alt: ['afhaal', 'meenemen'] }], ['¿algo más?', 'nog iets?', { alt: ['anders nog iets', 'verder nog iets', 'nog iets anders'] }], ['nada más', 'verder niets', { alt: ['niets meer', 'dat is alles', 'anders niets'] }],
          ['¡que aproveche!', 'eet smakelijk!', { alt: ['smakelijk eten', 'smakelijk'] }]],
        s: [['Falta una servilleta en la mesa.', 'Er ontbreekt een servet op tafel.'], ['¿Algo más? No, nada más, gracias.', 'Nog iets? Nee, verder niets, bedankt.'], ['El primer plato lo traigo enseguida.', 'Het voorgerecht breng ik meteen.'], ['Quiero un bocadillo para llevar.', 'Ik wil een broodje om mee te nemen.']],
      },
      {
        w: [['frío', 'koud', { alt: ['koude'] }], ['amargo', 'bitter'], ['picante', 'pittig', { alt: ['heet', 'scherp', 'pikant'] }], ['frito', 'gebakken', { alt: ['gefrituurd'] }],
          ['a la plancha', 'van de bakplaat', { alt: ['gegrild', 'op de plaat gebakken', 'van de grill'] }], ['asado', 'gebraden', { alt: ['geroosterd', 'uit de oven'] }], ['casero', 'huisgemaakt', { alt: ['zelfgemaakt'] }], ['la especialidad', 'de specialiteit']],
        s: [['El café está frío.', 'De koffie is koud.'], ['Este plato es muy picante.', 'Dit gerecht is heel pittig.'], ['Para mí, pescado a la plancha.', 'Voor mij vis van de bakplaat.'], ['La tortilla casera es la especialidad de este restaurante.', 'De huisgemaakte tortilla is de specialiteit van dit restaurant.', { x: ['casera'] }]],
      },
    ],
    story: {
      title: 'Lunch aan de toog',
      lines: [['María y Tom comen hoy en un restaurante pequeño.', 'María en Tom eten vandaag in een klein restaurant.'], ['El restaurante está lleno y comen en la barra.', 'Het restaurant is vol en ze eten aan de toog.'], ['El camarero trae el menú y dos servilletas.', 'De ober brengt het menu en twee servetten.'],
        ['De primer plato, María pide gazpacho.', 'Als voorgerecht bestelt María gazpacho.'], ['Tom prefiere unas croquetas caseras.', 'Tom heeft liever een paar huisgemaakte kroketten.'], ['De segundo plato piden pescado a la plancha y un filete con patatas fritas.', 'Als hoofdgerecht bestellen ze vis van de bakplaat en een biefstuk met friet.'],
        ['¿Y la bebida?', 'En het drankje?'], ['Para mí, agua con gas, y para Tom un vino tinto.', 'Voor mij bruiswater en voor Tom een rode wijn.'], ['El gazpacho está frío y muy rico.', 'De gazpacho is koud en heel lekker.'],
        ['Pero el filete de Tom también está frío.', 'Maar de biefstuk van Tom is ook koud.'], ['El camarero trae enseguida un filete nuevo.', 'De ober brengt meteen een nieuwe biefstuk.'], ['Después de comer pagan la cuenta y una propina para el camarero.', 'Na het eten betalen ze de rekening en een fooi voor de ober.']],
      q: [['Waarom eten María en Tom aan de toog?', ['Dat is goedkoper', 'Het restaurant is vol', 'Ze hebben haast'], 1], ['Wat drinkt María?', ['Rode wijn', 'Zwarte koffie', 'Bruiswater'], 2], ['Wat is er mis met het eten?', ['De biefstuk is koud', 'De gazpacho is te pittig', 'De vis ontbreekt'], 0]],
    },
  },
  19: {
    words: [
      {
        w: [['la rotonda', 'de rotonde'], ['el cruce', 'het kruispunt', { alt: ['de kruising'] }], ['el paso de cebra', 'het zebrapad'], ['la señal', 'het verkeersbord', { alt: ['het bord', 'het teken', 'het signaal'] }],
          ['el túnel', 'de tunnel'], ['el plano', 'de plattegrond', { alt: ['de stadsplattegrond', 'de kaart'] }], ['la distancia', 'de afstand'], ['el kilómetro', 'de kilometer']],
        s: [['Giras a la derecha en la rotonda.', 'Je slaat rechts af op de rotonde.'], ['El museo está a dos kilómetros.', 'Het museum is twee kilometer verderop.', { x: ['kilómetros'] }], ['¿Tienes un plano de la ciudad?', 'Heb je een plattegrond van de stad?'], ['En el cruce giras a la izquierda.', 'Op het kruispunt sla je links af.']],
      },
      {
        w: [['hacia', 'richting', { alt: ['naar', 'in de richting van', 'tegen'] }], ['por', 'door', { alt: ['via', 'langs', 'over', 'voor'] }], ['a', 'naar', { alt: ['aan', 'om', 'op'] }], ['parar', 'stoppen', { alt: ['stilstaan', 'ophouden', 'halt houden'] }],
          ['al final de', 'aan het einde van', { alt: ['aan het eind van', 'op het einde van'] }], ['al fondo', 'achterin', { alt: ['achteraan', 'aan het eind', 'helemaal achterin'] }], ['aquí mismo', 'hier vlakbij', { alt: ['precies hier', 'hier'] }],
          ['la vuelta', 'het rondje', { alt: ['de terugweg', 'de terugkeer', 'de ronde'] }]],
        s: [['Voy hacia el centro.', 'Ik ga richting het centrum.'], ['El autobús para enfrente del museo.', 'De bus stopt tegenover het museum.'], ['El cajero está al final de la calle.', 'De geldautomaat is aan het einde van de straat.'], ['El bar está al fondo, a la izquierda.', 'De bar is achterin, links.']],
      },
      {
        w: [['la oficina de turismo', 'het toeristenbureau', { alt: ['de vvv', 'het vvv-kantoor', 'het toeristenkantoor'] }], ['la zapatería', 'de schoenenwinkel', { alt: ['de schoenwinkel'] }], ['la papelería', 'de kantoorboekhandel', { alt: ['de papierwinkel'] }],
          ['la heladería', 'de ijssalon', { alt: ['de ijswinkel', 'de ijszaak'] }], ['la pastelería', 'de banketbakkerij', { alt: ['de banketbakker', 'de taartenwinkel', 'de patisserie'] }], ['la lavandería', 'de wasserette', { alt: ['de wasserij'] }],
          ['el polideportivo', 'de sporthal', { alt: ['het sportcentrum'] }], ['la guardería', 'de crèche', { alt: ['het kinderdagverblijf', 'de kinderopvang', 'creche'] }]],
        s: [['La oficina de turismo está al lado del museo.', 'Het toeristenbureau is naast het museum.'], ['¿Hay alguna lavandería por aquí?', 'Is er hier in de buurt een wasserette?'], ['La heladería está enfrente de la parada.', 'De ijssalon is tegenover de halte.'], ['No hay ninguna zapatería en esta calle.', 'Er is geen enkele schoenenwinkel in deze straat.']],
      },
      {
        w: [['¿está lejos?', 'is het ver?', { alt: ['is dat ver', 'is het ver weg'] }], ['no soy de aquí', 'ik ben niet van hier', { alt: ['ik kom hier niet vandaan', 'ik ben hier niet bekend'] }], ['¿por dónde?', 'waarlangs?', { alt: ['langs waar', 'welke kant op', 'hoe'] }],
          ['a cinco minutos', 'op vijf minuten', { alt: ['vijf minuten verderop', 'op vijf minuten afstand'] }], ['el peatón', 'de voetganger'], ['el ciclista', 'de fietser', { alt: ['de wielrenner'] }], ['el carril bici', 'het fietspad', { alt: ['de fietsstrook'] }], ['ni idea', 'geen idee']],
        s: [['Perdona, ¿está lejos el museo?', 'Sorry, is het museum ver?'], ['Perdón, no soy de aquí.', 'Sorry, ik ben niet van hier.'], ['La estación está a cinco minutos a pie.', 'Het station is op vijf minuten lopen.'], ['Los ciclistas van por el carril bici.', 'De fietsers rijden over het fietspad.', { x: ['ciclistas'] }]],
      },
    ],
    story: {
      title: 'Verdwaald in Madrid',
      lines: [['Ana está en Madrid y quiere ir al museo.', 'Ana is in Madrid en wil naar het museum.'], ['Tiene un plano, pero está perdida.', 'Ze heeft een plattegrond, maar ze is verdwaald.'], ['Perdona, ¿por dónde voy al museo?', 'Sorry, hoe kom ik bij het museum?'],
        ['Ni idea, no soy de aquí.', 'Geen idee, ik ben niet van hier.'], ['Ana habla con una mujer en una heladería.', 'Ana praat met een vrouw in een ijssalon.'], ['¿El museo está lejos?', 'Is het museum ver?'],
        ['No, está a cinco minutos a pie.', 'Nee, het is vijf minuten lopen.'], ['Vas todo recto hacia la rotonda.', 'Je gaat rechtdoor richting de rotonde.'], ['Allí giras a la izquierda y coges la segunda calle.', 'Daar sla je links af en neem je de tweede straat.'],
        ['El museo está al final de la calle, al lado de una pastelería.', 'Het museum is aan het einde van de straat, naast een banketbakkerij.'], ['Ana camina cinco minutos y allí está el museo.', 'Ana loopt vijf minuten en daar is het museum.'], ['¡Pero los lunes el museo cierra!', 'Maar op maandag is het museum dicht!'],
        ['Ana vuelve a la heladería y pide un helado grande.', 'Ana gaat terug naar de ijssalon en bestelt een groot ijsje.']],
      q: [['Wie legt Ana de weg uit?', ['Een vrouw in een ijssalon', 'Een politieagent', 'Een fietser'], 0], ['Hoe ver is het museum?', ['Twee kilometer', 'Vijf minuten lopen', 'Een half uur met de bus'], 1], ['Waarom kan Ana het museum niet in?', ['Ze heeft geen kaartje', 'Het is te laat', 'Op maandag is het dicht'], 2]],
    },
  },
  20: {
    words: [
      {
        w: [['besar', 'kussen', { alt: ['zoenen', 'een kus geven'] }], ['abrazar', 'omhelzen', { alt: ['knuffelen', 'omarmen'] }], ['felicitar', 'feliciteren', { alt: ['gelukwensen'] }], ['presentar', 'voorstellen (aan iemand)', { alt: ['voorstellen', 'presenteren', 'introduceren'] }],
          ['acompañar', 'meegaan met', { alt: ['vergezellen', 'begeleiden', 'meelopen met', 'meegaan'] }], ['animar', 'aanmoedigen', { alt: ['opvrolijken', 'opbeuren', 'moed inspreken'] }], ['apoyar', 'steunen', { alt: ['ondersteunen', 'leunen'] }],
          ['criticar', 'bekritiseren', { alt: ['kritiek hebben op', 'kritiseren'] }]],
        s: [['Tengo que felicitar a mi abuela.', 'Ik moet mijn oma feliciteren.'], ['¿Puedes acompañar a los niños a la escuela?', 'Kun je met de kinderen meegaan naar school?'], ['Ana abraza a su madre.', 'Ana omhelst haar moeder.'], ['Mis padres siempre apoyan a sus hijos.', 'Mijn ouders steunen hun kinderen altijd.']],
      },
      {
        w: [['el teclado', 'het toetsenbord'], ['la impresora', 'de printer'], ['imprimir', 'printen', { alt: ['afdrukken', 'uitprinten', 'drukken'] }], ['la página web', 'de website', { alt: ['de webpagina', 'de site'] }],
          ['la copia', 'de kopie', { alt: ['het afschrift'] }], ['la carpeta', 'de map', { alt: ['de ordner'] }], ['el informe', 'het rapport', { alt: ['het verslag'] }], ['el despacho', 'de werkkamer', { alt: ['het kantoor', 'de studeerkamer'] }]],
        s: [['Tengo que terminar el informe hoy.', 'Ik moet het rapport vandaag afmaken.'], ['No puedo imprimir, la impresora está rota.', 'Ik kan niet printen, de printer is kapot.', { x: ['rota'] }], ['¿Sabes usar este teclado?', 'Kun je dit toetsenbord gebruiken?'], ['El jefe espera en su despacho.', 'De baas wacht in zijn werkkamer.']],
      },
      {
        w: [['patinar', 'schaatsen', { alt: ['skaten', 'rolschaatsen'] }], ['coser', 'naaien'], ['montar en bici', 'fietsen', { alt: ['fiets rijden'] }], ['reparar', 'maken (repareren)', { alt: ['repareren', 'herstellen', 'maken'] }],
          ['calcular', 'rekenen', { alt: ['berekenen', 'uitrekenen'] }], ['adivinar', 'raden'], ['bucear', 'duiken'], ['programar', 'programmeren']],
        s: [['No sé patinar.', 'Ik kan niet schaatsen.'], ['¿Sabes montar en bici?', 'Kun je fietsen?'], ['Mi abuela sabe coser muy bien.', 'Mijn oma kan heel goed naaien.'], ['¿Puedes reparar mi ordenador?', 'Kun je mijn computer maken?']],
      },
      {
        w: [['obligatorio', 'verplicht'], ['imposible', 'onmogelijk'], ['la obligación', 'de verplichting', { alt: ['de plicht'] }], ['la excusa', 'de smoes', { alt: ['het excuus', 'de uitvlucht'] }],
          ['la solución', 'de oplossing'], ['complicado', 'ingewikkeld', { alt: ['gecompliceerd', 'lastig'] }], ['sencillo', 'eenvoudig', { alt: ['simpel', 'makkelijk'] }], ['útil', 'nuttig', { alt: ['handig', 'bruikbaar'] }]],
        s: [['No puedo ir, es imposible.', 'Ik kan niet gaan, het is onmogelijk.'], ['Tenemos que buscar una solución.', 'Wij moeten een oplossing zoeken.'], ['Este ordenador es muy útil.', 'Deze computer is heel nuttig.'], ['No sé la respuesta, la pregunta es complicada.', 'Ik weet het antwoord niet, de vraag is ingewikkeld.', { x: ['complicada'] }]],
      },
    ],
    story: {
      title: 'De printer',
      lines: [['Hoy Carlos tiene que terminar un informe para su jefe.', 'Vandaag moet Carlos een rapport afmaken voor zijn baas.'], ['Pero no puede imprimir el informe.', 'Maar hij kan het rapport niet printen.'], ['Carlos no sabe reparar la impresora.', 'Carlos kan de printer niet repareren.'],
        ['Llama a su compañera María porque ella sabe mucho de ordenadores.', 'Hij belt zijn collega María omdat zij veel van computers weet.'], ['¿Puedes ayudar a un compañero perdido?', 'Kun je een verdwaalde collega helpen?'], ['Sí, pero tengo que terminar una reunión.', 'Ja, maar ik moet een vergadering afmaken.'],
        ['Carlos espera media hora en el despacho.', 'Carlos wacht een half uur in de werkkamer.'], ['María viene, mira la impresora y busca una solución.', 'María komt, kijkt naar de printer en zoekt een oplossing.'], ['No es complicado, es muy sencillo.', 'Het is niet ingewikkeld, het is heel eenvoudig.'],
        ['¡La impresora no tiene hojas!', 'De printer heeft geen vellen!'], ['Ahora Carlos puede imprimir el informe y el jefe está contento.', 'Nu kan Carlos het rapport printen en de baas is blij.'], ['Carlos abraza a María y compra un café para ella.', 'Carlos omhelst María en koopt een koffie voor haar.']],
      q: [['Wat moet Carlos vandaag afmaken?', ['Een vergadering', 'Een rapport', 'Een website'], 1], ['Waarom moet Carlos een half uur wachten?', ['María zit in een vergadering', 'De baas is er niet', 'De computer start op'], 0], ['Wat was er mis met de printer?', ['Hij was kapot', 'Hij stond uit', 'Er zat geen papier in'], 2]],
    },
  },
  21: {
    words: [
      {
        w: [['mañana por la mañana', 'morgenochtend', { alt: ['morgenvroeg', 'morgen in de ochtend'] }], ['este fin de semana', 'dit weekend'], ['el mes que viene', 'volgende maand', { alt: ['de volgende maand', 'komende maand'] }],
          ['el año que viene', 'volgend jaar', { alt: ['het volgende jaar', 'komend jaar'] }], ['el lunes que viene', 'aanstaande maandag', { alt: ['volgende maandag', 'komende maandag'] }], ['hoy mismo', 'vandaag nog', { alt: ['nog vandaag'] }],
          ['en dos horas', 'over twee uur', { alt: ['binnen twee uur', 'in twee uur'] }], ['tarde o temprano', 'vroeg of laat', { alt: ['uiteindelijk'] }]],
        s: [['Mañana por la mañana voy a trabajar.', 'Morgenochtend ga ik werken.'], ['Este fin de semana vamos a ir a la montaña.', 'Dit weekend gaan wij naar de bergen.'], ['El año que viene voy a vivir en España.', 'Volgend jaar ga ik in Spanje wonen.'], ['Voy a terminar el informe hoy mismo.', 'Ik ga het rapport vandaag nog afmaken.']],
      },
      {
        w: [['la barbacoa', 'de barbecue', { alt: ['de bbq'] }], ['el picnic', 'de picknick'], ['el espectáculo', 'de voorstelling', { alt: ['de show', 'het spektakel', 'het optreden'] }], ['el festival', 'het festival'],
          ['la escapada', 'het uitstapje', { alt: ['het weekendje weg', 'het uitje', 'het tripje'] }], ['el zoo', 'de dierentuin'], ['la feria', 'de kermis', { alt: ['de jaarmarkt', 'de beurs'] }], ['el mercadillo', 'de rommelmarkt', { alt: ['de markt', 'de vlooienmarkt', 'het marktje'] }]],
        s: [['El sábado vamos a hacer una barbacoa.', 'Zaterdag gaan wij barbecueën.'], ['¿Te apetece ir al zoo con los niños?', 'Heb je zin om met de kinderen naar de dierentuin te gaan?'], ['Vamos a ver un espectáculo esta noche.', 'Wij gaan vanavond een voorstelling zien.'], ['El domingo voy a ir al mercadillo.', 'Zondag ga ik naar de rommelmarkt.']],
      },
      {
        w: [['depende', 'dat hangt ervan af', { alt: ['hangt ervan af', 'het hangt ervan af', 'ligt eraan'] }], ['a lo mejor', 'misschien wel', { alt: ['misschien', 'wellicht', 'mogelijk'], n: 'Spreektaal voor misschien.' }], ['seguro que sí', 'zeker wel', { alt: ['vast wel', 'vast en zeker', 'ja zeker'] }],
          ['buena idea', 'goed idee', { alt: ['een goed idee'] }], ['otro día', 'een andere keer', { alt: ['een andere dag', 'een ander keertje'] }], ['¿dónde quedamos?', 'waar spreken we af?', { alt: ['waar spreken wij af', 'waar zien we elkaar'] }],
          ['con mucho gusto', 'met alle plezier', { alt: ['heel graag', 'met plezier', 'graag'] }], ['sin falta', 'beslist', { alt: ['zeker weten', 'zonder mankeren', 'in elk geval'] }]],
        s: [['¿Vas a venir a la fiesta? Depende.', 'Kom je naar het feest? Dat hangt ervan af.'], ['A lo mejor voy a ir al concierto.', 'Misschien ga ik wel naar het concert.'], ['Hoy no puedo, quedamos otro día.', 'Vandaag kan ik niet, we spreken een andere keer af.'], ['¿Dónde quedamos esta tarde?', 'Waar spreken we vanmiddag af?']],
      },
      {
        w: [['planear', 'plannen', { alt: ['van plan zijn', 'beramen'] }], ['participar', 'deelnemen', { alt: ['meedoen', 'participeren'] }], ['apuntarse', 'zich opgeven', { alt: ['meedoen', 'zich inschrijven', 'zich aanmelden'] }], ['durar', 'duren'],
          ['confirmar', 'bevestigen'], ['asistir', 'bijwonen', { alt: ['aanwezig zijn', 'erbij zijn'], n: 'Met a: asistir a una reunión.' }], ['la invitación', 'de uitnodiging'], ['el evento', 'het evenement', { alt: ['de gebeurtenis'] }]],
        s: [['¿Cuánto va a durar el concierto?', 'Hoe lang gaat het concert duren?'], ['Voy a confirmar la reunión mañana.', 'Ik ga de vergadering morgen bevestigen.'], ['¿Te apuntas a la fiesta?', 'Doe je mee met het feest?'], ['Vamos a participar en un festival de música.', 'Wij gaan deelnemen aan een muziekfestival.']],
      },
    ],
    story: {
      title: 'Plannen voor het weekend',
      lines: [['Es viernes y Luis llama a Ana.', 'Het is vrijdag en Luis belt Ana.'], ['¿Qué vas a hacer este fin de semana?', 'Wat ga je dit weekend doen?'], ['El sábado voy a ir al mercadillo con mi madre.', 'Zaterdag ga ik met mijn moeder naar de rommelmarkt.'],
        ['¿Y por la noche, estás libre?', "En 's avonds, ben je dan vrij?"], ['Depende, ¿por qué?', 'Dat hangt ervan af, waarom?'], ['Voy a hacer una barbacoa en casa con unos amigos.', 'Ik ga thuis barbecueën met een paar vrienden.'],
        ['¿Te apetece venir?', 'Heb je zin om te komen?'], ['¡Buena idea, con mucho gusto!', 'Goed idee, met alle plezier!'], ['¿A qué hora empieza la barbacoa?', 'Hoe laat begint de barbecue?'],
        ['A las nueve, y va a durar toda la noche.', 'Om negen uur, en hij gaat de hele avond duren.'], ['Vale, voy a llevar una ensalada y una botella de vino.', 'Oké, ik neem een salade en een fles wijn mee.'], ['El domingo Ana va a descansar todo el día.', 'Zondag gaat Ana de hele dag uitrusten.']],
      q: [['Wat gaat Ana zaterdag overdag doen?', ['Naar de rommelmarkt met haar moeder', 'Uitrusten', 'Werken'], 0], ['Hoe laat begint de barbecue?', ['Om acht uur', 'Om negen uur', 'Om tien uur'], 1], ['Wat neemt Ana mee?', ['Vlees en brood', 'Een taart', 'Een salade en een fles wijn'], 2]],
    },
  },
  22: {
    words: [
      {
        w: [['puesto', 'gezet', { alt: ['gelegd', 'neergezet', 'geplaatst'], n: 'Deelwoord van poner.' }], ['estado', 'geweest (van estar)', { alt: ['geweest'], n: 'Deelwoord van estar: he estado en Madrid.' }],
          ['sido', 'geweest (van ser)', { alt: ['geweest'], n: 'Deelwoord van ser: ha sido un día largo.' }], ['tenido', 'gehad', { n: 'Deelwoord van tener.' }], ['podido', 'gekund', { alt: ['kunnen'], n: 'Deelwoord van poder.' }],
          ['jamás', 'nooit ofte nimmer', { alt: ['nooit', 'nog nooit'], n: 'Sterker dan nunca.' }], ['hasta ahora', 'tot nu toe', { alt: ['tot nu', 'tot op heden', 'tot dusver'] }], ['por primera vez', 'voor het eerst', { alt: ['voor de eerste keer'] }]],
        s: [['He estado dos veces en Portugal.', 'Ik ben twee keer in Portugal geweest.'], ['¿Dónde has puesto mi móvil?', 'Waar heb je mijn mobiel neergelegd?'], ['Hasta ahora no he podido descansar.', 'Tot nu toe heb ik niet kunnen uitrusten.'], ['Hoy he montado en bici por primera vez.', 'Vandaag heb ik voor het eerst gefietst.']],
      },
      {
        w: [['la guía', 'de reisgids', { alt: ['de gids'] }], ['el camping', 'de camping'], ['la tienda de campaña', 'de tent'], ['la ruta', 'de route'],
          ['Grecia', 'Griekenland'], ['Suiza', 'Zwitserland'], ['Turquía', 'Turkije'], ['América', 'Amerika (het continent)', { alt: ['amerika'], n: 'Het hele werelddeel, niet alleen de Verenigde Staten.' }]],
        s: [['¿Has estado alguna vez en Grecia?', 'Ben je ooit in Griekenland geweest?'], ['Hemos dormido en una tienda de campaña.', 'Wij hebben in een tent geslapen.'], ['Todavía no he visitado Suiza.', 'Ik heb Zwitserland nog niet bezocht.'], ['He comprado una guía de Turquía.', 'Ik heb een reisgids van Turkije gekocht.']],
      },
      {
        w: [['lavar los platos', 'afwassen', { alt: ['de afwas doen', 'de vaat doen'] }], ['la colada', 'de was', { alt: ['het wasgoed'] }], ['la limpieza', 'de schoonmaak', { alt: ['het schoonmaken'] }], ['la lista de la compra', 'het boodschappenlijstje', { alt: ['de boodschappenlijst'] }],
          ['recientemente', 'onlangs', { alt: ['recent', 'recentelijk', 'kortgeleden'] }], ['varias veces', 'meerdere keren', { alt: ['een paar keer', 'verschillende keren', 'meermaals'] }], ['de momento', 'voorlopig', { alt: ['voor nu', 'op dit moment', 'vooralsnog'] }],
          ['en mi vida', 'in mijn hele leven', { alt: ['in mijn leven', 'van mijn leven'] }]],
        s: [['¿Has lavado los platos?', 'Heb je afgewassen?', { x: ['lavado'] }], ['He hecho la limpieza y la colada.', 'Ik heb de schoonmaak en de was gedaan.'], ['He estado varias veces en Italia.', 'Ik ben meerdere keren in Italië geweest.'], ['De momento no hemos visto la película.', 'Voorlopig hebben wij de film niet gezien.']],
      },
      {
        w: [['maravilloso', 'schitterend', { alt: ['geweldig', 'prachtig', 'wonderbaarlijk'] }], ['horrible', 'vreselijk', { alt: ['afschuwelijk', 'verschrikkelijk'] }], ['inolvidable', 'onvergetelijk'], ['agotador', 'uitputtend', { alt: ['vermoeiend', 'slopend'], n: 'Vrouwelijk: agotadora.' }],
          ['el desastre', 'de ramp', { alt: ['het fiasco', 'de puinhoop'] }], ['mala suerte', 'pech (geen geluk)', { alt: ['pech', 'ongeluk', 'tegenslag'] }], ['el resumen', 'de samenvatting'], ['la novedad', 'het nieuwtje', { alt: ['de nieuwigheid', 'het nieuws'] }]],
        s: [['El viaje ha sido maravilloso.', 'De reis is schitterend geweest.'], ['Hoy he tenido mala suerte.', 'Vandaag heb ik pech gehad.'], ['La semana ha sido agotadora.', 'De week is uitputtend geweest.', { x: ['agotadora'] }], ['La película ha sido un desastre.', 'De film is een ramp geweest.']],
      },
    ],
    story: {
      title: 'Terug van reis',
      lines: [['Tom ha vuelto hoy de un viaje a Grecia.', 'Tom is vandaag teruggekomen van een reis naar Griekenland.'], ['Ha estado dos semanas allí con una maleta pequeña y una guía.', 'Hij is daar twee weken geweest met een kleine koffer en een reisgids.'], ['Ana quiere saber todo.', 'Ana wil alles weten.'],
        ['¿Qué has hecho, Tom?', 'Wat heb je gedaan, Tom?'], ['He visitado tres ciudades y he dormido en un camping.', 'Ik heb drie steden bezocht en ik heb op een camping geslapen.'], ['He comido pescado todos los días y he nadado mucho.', 'Ik heb elke dag vis gegeten en ik heb veel gezwommen.'],
        ['¿Has tenido buen tiempo?', 'Heb je mooi weer gehad?'], ['Sí, pero una noche ha llovido dentro de mi tienda de campaña.', 'Ja, maar één nacht heeft het in mijn tent geregend.'], ['¡Qué mala suerte!', 'Wat een pech!'],
        ['No importa, ha sido un viaje inolvidable.', 'Het maakt niet uit, het is een onvergetelijke reis geweest.'], ['¿Y tú, has estado alguna vez en Grecia?', 'En jij, ben jij ooit in Griekenland geweest?'], ['No, todavía no, pero ya he comprado una guía.', 'Nee, nog niet, maar ik heb al een reisgids gekocht.'],
        ['El año que viene Ana y Tom van a ir juntos.', 'Volgend jaar gaan Ana en Tom samen.']],
      q: [['Hoe lang is Tom in Griekenland geweest?', ['Een week', 'Twee weken', 'Een maand'], 1], ['Wat ging er mis op reis?', ['Het regende in zijn tent', 'Hij verloor zijn koffer', 'Hij werd ziek'], 0], ['Wat heeft Ana al gekocht?', ['Een koffer', 'Een tent', 'Een reisgids'], 2]],
    },
  },
};

/**
 * German (de) item prose — slug → translated regulatory copy.
 *
 * Sparse on purpose: see `./index.ts`. An item that is absent here, or an
 * entry that omits a field, renders the English source text. Fill this in item
 * by item; nothing else needs to change.
 *
 * Shape:
 *
 *   'aa-batteries': {
 *     carryOnReason: '…',
 *     carryOnConditions: ['…', '…'],
 *     checkedReason: '…',
 *     travelTips: ['…'],
 *   },
 *
 * Slugs must match `src/data/metadata-summary.json`.
 */
import type { ProseOverlay } from './index';

export const de: ProseOverlay = {
  spices: {
    seoTitle: 'Gewürze im Flugzeug: Handgepäck & Koffer Regeln (2026)',
    seoDescription: 'Ja, trockene Gewürze sind im Handgepäck und Aufgabegepäck erlaubt. Auf USA-Flügen (TSA) werden Pulver ab 350 ml (12 oz) separat kontrolliert – alle 2026 Zoll- & Sicherheitsregeln.',
    description: 'Regeln für Gewürze, Kräuter, Gewürzmischungen und Saucen im Handgepäck, Aufgabegepäck sowie bei Zollkontrollen.',
    carryOnReason: 'Trockene Gewürze und Kräuter (Pulver oder ganz) sind im Handgepäck ohne Mengenbegrenzung erlaubt. Flüssige Marinaden oder Öle unterliegen jedoch der 100-ml-Flüssigkeitsregel.',
    checkedReason: 'Gewürze aller Art – auch große Mengen Pulver sowie flüssige Öle, Pasten und Gewürzsaucen – dürfen uneingeschränkt im aufgegebenen Koffer reisen.',
    faq: [
      {
        question: 'Darf man Gewürze im Handgepäck mit ins Flugzeug nehmen?',
        answer: 'Ja, trockene Gewürze wie Pfeffer, Paprika, Curry oder getrocknete Kräuter dürfen problemlos ins Handgepäck. Sie gelten als feste Lebensmittel und fallen nicht unter das 100-ml-Flüssigkeitslimit. Flüssige Würzsoßen, Vanilleextrakt oder Öle müssen im Handgepäck allerdings maximal 100 ml je Flakon umfassen.',
      },
      {
        question: 'Was besagt die 350-ml-Pulverregel der TSA bei USA-Flügen?',
        answer: 'Auf Flügen in die oder innerhalb der USA kontrolliert die TSA pulverförmige Substanzen (inklusive feingemahlener Gewürze) ab 350 ml (12 oz) Behältervolumen separat am Sicherheitskontrollpunkt. Stellen Sie große Gewürzdosen bei der Kontrolle in eine eigene Wanne oder verstauen Sie Vorräte im Aufgabegepäck.',
      },
      {
        question: 'Gibt es beim Zoll Einfuhrverbote für mitgebrachte Gewürze?',
        answer: 'Handelsüblich versiegelte und gemahlene Gewürze passieren EU- und US-Zollkontrollen meist anstandslos. Länder wie Australien, Neuseeland oder die USA verbieten jedoch oft rohe Samen, getrocknete Curryblätter, ungeröstete Chilis oder erdhaltige Wurzeln aus Pflanzenschutzgründen.',
      },
      {
        question: 'Sollte ich Glas-Gewürzgläser besser im Koffer einpacken?',
        answer: 'Zerbrechliche Gläser oder kostbare Gewürze (z. B. Safran) transportieren Sie sicherer gut gepolstert im Handgepäck. Große Mengen über 350 ml oder flüssige Würzöle gehören hingegen sicher verschlossen und bruchsicher verpackt in den aufgegebenen Koffer.',
      },
    ],
  },
  'nicotine-pouches': {
    seoTitle: 'Snus & Nikotinbeutel im Flugzeug: Handgepäck & Zoll (2026)',
    seoDescription: 'Snus und Nikotinbeutel (ZYN) sind im Handgepäck und Koffer erlaubt. Achtung: Strenges Einfuhrverbot in Singapur und Zollgrenzen in der EU & Schweiz (2026 Regeln).',
    description: 'Aktuelle Regeln für tabakfreien Snus und Nikotinbeutel (wie ZYN oder Velo) bei Flugsicherheit und internationaler Einreise.',
    carryOnReason: 'Nikotinbeutel (ZYN, Velo, White Fox) und Snus dürfen uneingeschränkt ins Handgepäck oder in die Hosentasche mitgenommen werden.',
    checkedReason: 'Dosen mit trockenem Snus oder Nikotinbeuteln enthalten keine Akkus und dürfen ebenfalls unbegrenzt im aufgegebenen Reisekoffer transportiert werden.',
    faq: [
      {
        question: 'Darf man Snus oder Nikotinbeutel (ZYN) im Handgepäck mitnehmen?',
        answer: 'Ja, die Luftsicherheitsbehörden (TSA, EASA, Bundespolizei) erlauben Snus und tabakfreie Nikotinbeutel im Handgepäck wie auch im aufgegebenen Koffer. Da die trockenen Beutel keine Flüssigkeiten sind und keine Akkus enthalten, gibt es an der Sicherheitskontrolle keine Beschränkungen.',
      },
      {
        question: 'Ist die Mitnahme von Snus oder ZYN bei der Einreise nach Deutschland und in die EU erlaubt?',
        answer: 'Der gewerbliche Verkauf von oralem Tabak-Snus ist in der EU (außer Schweden) verboten, doch die Einfuhr kleiner Mengen für den Eigenbedarf durch volljährige Reisende wird meist innerhalb der Zollfreigrenzen (oft ca. 250 g Tabakware oder übliche Reisemengen) toleriert.',
      },
      {
        question: 'In welchen Urlaubsländern drohen hohe Strafen bei Nikotinbeuteln?',
        answer: 'Singapur verbietet die Einfuhr, den Besitz und Konsum von Snus, Nikotinbeuteln (ZYN) und E-Zigaretten strikt – selbst beim Transit am Flughafen Changi drohen Geldstrafen bis zu mehreren tausend Singapur-Dollar. Auch Australien verlangt für Nikotinprodukte häufig eine Einfuhrgenehmigung.',
      },
      {
        question: 'Darf man während des Fluges im Flugzeug Snus oder ZYN konsumieren?',
        answer: 'Während das Rauchen und Dampfen von E-Zigaretten an Bord gesetzlich verboten ist, fällt die diskrete Nutzung rauchfreier Nikotinbeutel bei den meisten Airlines nicht unter das Rauchverbot. Entsorgen Sie benutzte Beutel sauber im Deckelfach statt offen in Bordmüllbeuteln.',
      },
    ],
  },
  'coin-cell-batteries': {
    seoDescription: "Ja, Knopfzellen dürfen ins Handgepäck. Lose Lithium-Knopfzellen wie CR2032 gehören nicht in den Koffer, eingebaut in Uhr oder Schlüssel sind sie erlaubt.",
    whatIsThis: "Ja, Knopfzellen dürfen mit ins Flugzeug, lose Lithium-Knopfzellen wie CR2032 aber nur im Handgepäck. Im Aufgabegepäck sind sie nur erlaubt, wenn sie in einem Gerät eingebaut sind, zum Beispiel in einer Armbanduhr, einem Autoschlüssel oder einem Gepäcktracker.",
    carryOnReason: "Knopfzellen sind im Handgepäck erlaubt, auch lose Lithiumzellen wie CR2032 oder CR2025. Schützen Sie die Kontakte mit der Originalverpackung, Klebeband oder einem kleinen Beutel.",
    checkedReason: "Nur eingebaut in einem Gerät erlaubt. Lose Lithium-Knopfzellen wie CR2032 dürfen nicht in den Koffer. Alkalische Knopfzellen wie LR44 sind auch dort zulässig.",
    faq: [
      {
        question: "Darf man Knopfzellen im Flugzeug mitnehmen (2026)?",
        answer: "Ja. Im Handgepäck sind alle üblichen Knopfzellen erlaubt. Im Koffer kommt es auf den Typ an: Lose Lithium-Knopfzellen sind dort verboten, alkalische sind erlaubt.",
      },
      {
        question: "Dürfen Knopfzellen ins Handgepäck?",
        answer: "Ja, auch lose als Ersatz. Achten Sie darauf, dass sich die Zellen nicht gegenseitig und keine Münzen oder Schlüssel berühren, damit kein Kurzschluss entsteht.",
      },
      {
        question: "Dürfen Knopfzellen in den Koffer (Aufgabegepäck)?",
        answer: "Lithium-Knopfzellen wie CR2032 nur, wenn sie in einem Gerät stecken. Lose Ersatzzellen müssen laut US-Luftfahrtbehörde FAA ins Handgepäck. Alkalische Knopfzellen wie LR44 dürfen in beide Gepäckstücke.",
      },
      {
        question: "Woran erkenne ich eine Lithium-Knopfzelle?",
        answer: "An der Bezeichnung: Typen, die mit CR beginnen, etwa CR2032, CR2025 oder CR2016, enthalten Lithium. Typen mit LR, etwa LR44, sind alkalisch.",
      },
      {
        question: "Was passiert bei der Sicherheitskontrolle mit Knopfzellen?",
        answer: "Wenn das Sicherheitspersonal bei der Röntgenkontrolle Knopfzellen überprüft, kann eine Nachkontrolle durchgeführt werden. Halten Sie den Gegenstand bei Aufforderung bereit. Die finale Entscheidung liegt beim diensthabenden Kontrollpersonal.",
      },
      {
        question: "Gelten für Knopfzellen bei internationalen Flügen andere Regeln?",
        answer: "Während in den USA die TSA-Regeln gelten, richten sich europäische Flüge nach EASA-Standards. Für Artikel der Kategorie Elektronik können einzelne Zielländer oder Fluggesellschaften zusätzliche Gepäckbestimmungen vorschreiben.",
      },
    ],
  },
  'rechargeable-batteries': {
    seoDescription: "Ja, Akkus dürfen ins Handgepäck. Lose Lithium-Ionen-Akkus sind im Koffer verboten, NiMH-Akkus (AA, AAA) sind in beiden Gepäckstücken erlaubt.",
    whatIsThis: "Ja, Akkus dürfen mit ins Flugzeug. Lose Lithium-Ionen-Akkus gehören ausschließlich ins Handgepäck. NiMH- und NiCd-Akkus, also die üblichen wiederaufladbaren AA- und AAA-Zellen, dürfen auch in den Koffer.",
    carryOnReason: "Akkus sind im Handgepäck erlaubt, Lithium-Ionen-Akkus ebenso wie NiMH- und NiCd-Akkus. Schützen Sie lose Akkus mit einer Akkubox, Klebeband auf den Kontakten oder einzelnen Beuteln vor Kurzschluss.",
    checkedReason: "Lose Lithium-Ionen-Akkus sind im Koffer verboten. NiMH- und NiCd-Akkus sind erlaubt, wenn die Kontakte vor Kurzschluss geschützt sind.",
    faq: [
      {
        question: "Darf man Akkus im Flugzeug mitnehmen (2026)?",
        answer: "Ja. Entscheidend ist der Typ: Lose Lithium-Ionen-Akkus nur im Handgepäck, NiMH- und NiCd-Akkus im Handgepäck oder im Koffer.",
      },
      {
        question: "Dürfen Akkus ins Handgepäck?",
        answer: "Ja, das ist für alle Akkus der einfachste Weg. Verpacken Sie lose Akkus einzeln, damit sich die Kontakte nicht berühren.",
      },
      {
        question: "Dürfen Akkus in den Koffer (Aufgabegepäck)?",
        answer: "Lose Lithium-Ionen-Akkus nicht, denn sie können im Frachtraum Feuer fangen. NiMH- und NiCd-Akkus sind erlaubt. Ein Gerät mit eingebautem Lithium-Akku muss im Koffer ganz ausgeschaltet und vor Beschädigung geschützt sein.",
      },
      {
        question: "Woran erkenne ich, welchen Akku ich habe?",
        answer: "Am Aufdruck: „Li-Ion“ steht für Lithium-Ionen, „NiMH“ oder „Ni-MH“ für Nickel-Metallhydrid. Ist nichts zu erkennen, nehmen Sie den Akku ins Handgepäck.",
      },
      {
        question: "Was passiert bei der Sicherheitskontrolle mit Akkus?",
        answer: "Wenn das Sicherheitspersonal bei der Röntgenkontrolle Akkus überprüft, kann eine Nachkontrolle durchgeführt werden. Halten Sie den Gegenstand bei Aufforderung bereit. Die finale Entscheidung liegt beim diensthabenden Kontrollpersonal.",
      },
      {
        question: "Gelten für Akkus bei internationalen Flügen andere Regeln?",
        answer: "Während in den USA die TSA-Regeln gelten, richten sich europäische Flüge nach EASA-Standards. Für Artikel der Kategorie Elektronik können einzelne Zielländer oder Fluggesellschaften zusätzliche Gepäckbestimmungen vorschreiben.",
      },
    ],
  },
};

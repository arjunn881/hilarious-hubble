/**
 * German (de) item prose written natively for German-speaking travellers (not translated).
 * Merged over ./de.ts field by field in ./index.ts; titles and meta stay in ./de.ts.
 * Sources: Lufthansa Group (Powerbanks, 15.01.2026), ADAC (24.11.2026), Flughafen BER / Düsseldorf,
 * EU-VO 2015/1998 Anlage 4-C, verwaltung.bund.de (Reisefreimengen), EVZ (Souvenirs & Zoll), BfR (Melatonin). Checked 2026-12-19.
 */
import type { ProseOverlay } from '../index';

export const deNative: ProseOverlay = {
  "candy": {
    "whatIsThis": "Bonbons, Gummibärchen und Lakritz sind feste Lebensmittel. An der Sicherheitskontrolle spielen sie keine Rolle, beim Zoll im Zielland manchmal schon.",
    "carryOnReason": "Süßigkeiten dürfen ohne Mengenbegrenzung ins Handgepäck. Nur flüssige oder cremige Süßwaren (Sirup, Karamellsoße, Nuss-Nougat-Creme) fallen unter die Flüssigkeitsregel.",
    "checkedReason": "Auch im Koffer sind Süßigkeiten erlaubt. Schokolade und Gummi können in warmen Ländern im Gepäckraum weich werden.",
    "travelTips": [
      "Gefüllte Pralinen mit flüssigem Kern (z. B. Weinbrandbohnen) können an der Kontrolle als Flüssigkeit gelten. Im Zweifel in den Koffer.",
      "Für die Einreise nach Australien oder Neuseeland müssen Sie Lebensmittel auf der Einreisekarte angeben. Verpackte Süßigkeiten werden dort meist freigegeben.",
      "Süßigkeiten für Kinder während des Flugs sind ein guter Trick gegen Druck auf den Ohren beim Start und bei der Landung."
    ],
    "faq": [
      {
        "question": "Darf man Süßigkeiten mit ins Flugzeug nehmen?",
        "answer": "Ja. Feste Süßigkeiten wie Bonbons, Gummibärchen oder Schokolade sind im Handgepäck und im Koffer erlaubt. Nur Cremes und Sirupe zählen als Flüssigkeit."
      },
      {
        "question": "Ist Nutella im Handgepäck erlaubt?",
        "answer": "Nur bis 100 ml pro Glas im Flüssigkeitenbeutel. Der Flughafen Düsseldorf nennt Nuss-Nougat-Creme ausdrücklich als Beispiel für die 100-ml-Regel."
      }
    ]
  },
  "chocolate": {
    "whatIsThis": "Tafeln, Riegel und Pralinen gelten als feste Lebensmittel. Schokocreme und flüssige Füllungen sind dagegen Flüssigkeiten.",
    "carryOnReason": "Schokolade ist im Handgepäck in jeder Menge erlaubt. Brotaufstriche wie Schokocreme fallen unter die 100-ml-Regel.",
    "checkedReason": "Auch im Koffer erlaubt. Bei Reisen in warme Länder Schokolade in die Mitte des Koffers zwischen Kleidung packen, damit sie nicht schmilzt.",
    "travelTips": [
      "Belgische oder italienische Schokolade: Innerhalb der EU gibt es für den Eigenbedarf keine Zollgrenze. Aus der Schweiz oder anderen Nicht-EU-Ländern zählt sie zur 430-Euro-Freigrenze.",
      "Im Duty-free gekaufte Schokolade dürfen Sie natürlich mit an Bord nehmen.",
      "Bei der Rückkehr aus einem Nicht-EU-Land dürfen Flugreisende Waren im Wert von bis zu 430 Euro abgabenfrei mitbringen (unter 15 Jahren 175 Euro). Dazu kommen 200 Zigaretten sowie 1 Liter Spirituosen über 22 % oder 2 Liter bis 22 %, 4 Liter Wein und 16 Liter Bier (ab 17 Jahren)."
    ],
    "faq": [
      {
        "question": "Darf ich Schokolade im Handgepäck mitnehmen?",
        "answer": "Ja, ohne Mengenbegrenzung. Nur Schokocreme oder flüssig gefüllte Pralinen fallen unter die Flüssigkeitsregel."
      },
      {
        "question": "Schmilzt Schokolade im Koffer?",
        "answer": "Der Frachtraum ist temperiert, aber beim Warten auf dem Vorfeld in heißen Ländern kann es warm werden. Packen Sie Schokolade mittig zwischen Kleidung."
      }
    ]
  },
  "cookies": {
    "whatIsThis": "Kekse, Plätzchen und Lebkuchen sind feste Backwaren und an der Sicherheitskontrolle unproblematisch.",
    "carryOnReason": "Kekse dürfen ohne Begrenzung ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt, am besten in einer festen Dose gegen Bruch.",
    "travelTips": [
      "Weihnachtsplätzchen für Verwandte im Ausland: in einer Blechdose bleiben sie heil, und die Dose lässt sich an der Kontrolle schnell öffnen.",
      "Kekse mit Cremefüllung sind kein Problem; ein separater Glasurtopf oder Aufstrich ist dagegen eine Flüssigkeit.",
      "Bei der Einreise nach Australien, Neuseeland oder in die USA Lebensmittel angeben; verpackte Backwaren werden meist freigegeben."
    ],
    "faq": [
      {
        "question": "Darf man Plätzchen im Handgepäck mitnehmen?",
        "answer": "Ja. Selbstgebackene und gekaufte Kekse sind im Handgepäck und im Koffer erlaubt."
      },
      {
        "question": "Kann ich Kekse in die USA mitnehmen?",
        "answer": "Gebackene Kekse ohne Fleisch sind in der Regel erlaubt, müssen aber bei der Einreise als Lebensmittel angegeben werden."
      }
    ]
  },
  "chips": {
    "whatIsThis": "Kartoffelchips, Tortilla-Chips und Cracker sind trockene Snacks und an der Kontrolle unproblematisch.",
    "carryOnReason": "Chips dürfen ins Handgepäck. Dips und Salsa im Glas zählen als Flüssigkeit.",
    "checkedReason": "Im Koffer erlaubt, aber die Tüten werden leicht zerdrückt.",
    "travelTips": [
      "Chipstüten blähen sich in der Kabine durch den niedrigeren Druck auf. Das ist normal und harmlos.",
      "Dips, Guacamole und Salsa: im Handgepäck nur bis 100 ml (an CT-Spuren mehr)."
    ],
    "faq": [
      {
        "question": "Darf ich Chips mit ins Flugzeug nehmen?",
        "answer": "Ja, Chips sind im Handgepäck und im Koffer erlaubt. Nur Dips fallen unter die Flüssigkeitsregel."
      }
    ]
  },
  "protein-bar": {
    "whatIsThis": "Proteinriegel sind feste Lebensmittel und an der Sicherheitskontrolle kein Thema.",
    "carryOnReason": "Proteinriegel dürfen in beliebiger Menge ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Fertige Proteinshakes sind Flüssigkeiten. Nehmen Sie lieber Pulver mit und mischen Sie es nach der Kontrolle mit Wasser."
    ],
    "faq": [
      {
        "question": "Sind Proteinriegel im Handgepäck erlaubt?",
        "answer": "Ja, ohne Mengenbegrenzung."
      }
    ]
  },
  "nuts": {
    "whatIsThis": "Nüsse, Mandeln und Studentenfutter sind feste Lebensmittel. Für die Sicherheitskontrolle gibt es keine Grenze.",
    "carryOnReason": "Nüsse dürfen ins Handgepäck. Nussmus und Erdnussbutter gelten als Flüssigkeit.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Wenn Sie Nüsse an Bord essen möchten, beachten Sie, dass manche Airlines bei Fluggästen mit schwerer Nussallergie an Bord um Verzicht bitten.",
      "Rohe, ungeröstete Nüsse oder Nüsse in der Schale können bei der Einreise nach Australien oder Neuseeland kontrolliert werden. Immer angeben."
    ],
    "faq": [
      {
        "question": "Darf man Nüsse mit ins Flugzeug nehmen?",
        "answer": "Ja, im Handgepäck und im Koffer. Erdnussbutter und Nussmus fallen unter die Flüssigkeitsregel."
      }
    ]
  },
  "tea-bags": {
    "whatIsThis": "Teebeutel und loser Tee sind trockene Pflanzenteile und an der Kontrolle erlaubt.",
    "carryOnReason": "Tee darf ins Handgepäck, auch loser Tee in Dosen.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Getrocknete Kräutertees sind kein frisches Pflanzenmaterial und brauchen kein Pflanzengesundheitszeugnis. Frische Kräuter oder Pflanzen aus Nicht-EU-Ländern dagegen schon.",
      "Bei Flügen in die USA kann die TSA loses Pulver über 350 ml separat kontrollieren; fein gemahlener Matcha gehört dann in eine eigene Wanne.",
      "Tee als Mitbringsel aus Nicht-EU-Ländern zählt zur 430-Euro-Freigrenze."
    ],
    "faq": [
      {
        "question": "Darf ich Tee im Handgepäck mitnehmen?",
        "answer": "Ja. Teebeutel und loser Tee sind erlaubt. Kochen Sie ihn sich nach der Kontrolle mit heißem Wasser auf."
      },
      {
        "question": "Darf ich Tee aus der Türkei oder Asien mitbringen?",
        "answer": "Getrockneter, verpackter Tee für den Eigenbedarf ist in der Regel erlaubt und zählt zur 430-Euro-Freigrenze."
      }
    ]
  },
  "coffee-beans": {
    "whatIsThis": "Kaffeebohnen und gemahlener Kaffee sind trocken und an der Sicherheitskontrolle erlaubt.",
    "carryOnReason": "Kaffee darf ins Handgepäck. Flüssiger Kaffee (Coffee-to-go, Cold Brew) fällt unter die Flüssigkeitsregel.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Kaffee aus einem Nicht-EU-Land zählt zur 430-Euro-Freigrenze. Über die Grenze hinaus fallen Abgaben an, in Deutschland auch Kaffeesteuer.",
      "Gemahlenen Kaffee über 350 ml kann die TSA bei Flügen in die USA separat prüfen."
    ],
    "faq": [
      {
        "question": "Darf man Kaffeebohnen im Handgepäck mitnehmen?",
        "answer": "Ja, Kaffeebohnen und Pulver sind erlaubt. Nur fertig gebrühter Kaffee zählt als Flüssigkeit."
      }
    ]
  },
  "spices": {
    "whatIsThis": "Getrocknete Gewürze sind feste Lebensmittel. Für die Sicherheitskontrolle gibt es keine Grenze; schwieriger sind frische Kräuter und Samen beim Zoll.",
    "carryOnReason": "Trockene Gewürze dürfen ins Handgepäck. Pasten, Öle und Soßen fallen unter die Flüssigkeitsregel.",
    "checkedReason": "Auch im Koffer erlaubt, am besten doppelt verpackt gegen Gerüche.",
    "travelTips": [
      "Frisches Obst, Gemüse, Pflanzen und Samen aus Nicht-EU-Ländern dürfen Reisende nach EU-Recht nur mit amtlichem Pflanzengesundheitszeugnis einführen. Ausgenommen sind nur Bananen, Ananas, Kokosnüsse, Datteln und Durian. Auch die Kanaren zählen dabei als Nicht-EU-Gebiet.",
      "Gewürze wie Safran aus dem Urlaub zählen mit ihrem Wert zur 430-Euro-Freigrenze.",
      "Bei Flügen in die USA kann Pulver über 350 ml separat kontrolliert werden."
    ],
    "faq": [
      {
        "question": "Darf man Gewürze aus dem Urlaub mitbringen?",
        "answer": "Getrocknete, verpackte Gewürze ja. Frische Kräuter, Chilischoten oder Samen aus Nicht-EU-Ländern brauchen dagegen ein Pflanzengesundheitszeugnis."
      }
    ]
  },
  "honey": {
    "whatIsThis": "Honig ist zähflüssig und zählt an der Sicherheitskontrolle als Flüssigkeit, egal ob flüssig oder cremig.",
    "carryOnReason": "Honig im Handgepäck nur bis 100 ml pro Glas. An deutschen Flughäfen gilt grundsätzlich die EU-Regel: Flüssigkeiten nur in Behältern bis 100 ml, alle zusammen in einem durchsichtigen, wiederverschließbaren Beutel mit höchstens 1 Liter Inhalt. An Kontrollspuren mit CT-Scanner sind inzwischen bis zu 2 Liter erlaubt, etwa in Frankfurt, München, BER, Köln/Bonn und Nürnberg (Stand November 2026). Ob Ihre Spur einen CT-Scanner hat, sehen Sie erst vor Ort, und auf dem Rückflug gelten die Regeln des Abflughafens.",
    "checkedReason": "Im Koffer ist Honig erlaubt. Gläser gut in Kleidung oder Luftpolsterfolie wickeln und in einen Beutel packen.",
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt",
      "Was Sie nach der Kontrolle oder im Duty-free kaufen, darf mit an Bord (Duty-free in versiegelter Tüte)"
    ],
    "travelTips": [
      "Honig aus Nicht-EU-Ländern dürfen Sie bis 2 kg pro Person für den Eigenbedarf mitbringen (Europäisches Verbraucherzentrum).",
      "Kleine Portionsgläschen bis 100 ml sind das Handgepäck-taugliche Mitbringsel."
    ],
    "faq": [
      {
        "question": "Darf man Honig im Handgepäck mitnehmen?",
        "answer": "Nur bis 100 ml pro Glas im Flüssigkeitenbeutel. An CT-Kontrollspuren gelten bis zu 2 Liter. Größere Gläser in den Koffer."
      },
      {
        "question": "Wie viel Honig darf ich aus der Türkei mitbringen?",
        "answer": "Aus Nicht-EU-Ländern bis 2 kg pro Person für den Eigenbedarf."
      }
    ]
  },
  "olive-oil": {
    "whatIsThis": "Olivenöl ist eine Flüssigkeit und fällt im Handgepäck unter die Flüssigkeitsregel.",
    "carryOnReason": "Olivenöl im Handgepäck nur bis 100 ml pro Flasche. An deutschen Flughäfen gilt grundsätzlich die EU-Regel: Flüssigkeiten nur in Behältern bis 100 ml, alle zusammen in einem durchsichtigen, wiederverschließbaren Beutel mit höchstens 1 Liter Inhalt. An Kontrollspuren mit CT-Scanner sind inzwischen bis zu 2 Liter erlaubt, etwa in Frankfurt, München, BER, Köln/Bonn und Nürnberg (Stand November 2026). Ob Ihre Spur einen CT-Scanner hat, sehen Sie erst vor Ort, und auf dem Rückflug gelten die Regeln des Abflughafens.",
    "checkedReason": "Im Koffer ist Olivenöl erlaubt. Flaschen in eine Plastiktüte, dann in Kleidung wickeln, damit bei Bruch nichts ausläuft.",
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt",
      "Was Sie nach der Kontrolle oder im Duty-free kaufen, darf mit an Bord (Duty-free in versiegelter Tüte)"
    ],
    "travelTips": [
      "Olivenöl aus Italien, Spanien oder Griechenland: innerhalb der EU keine Zollgrenze für den Eigenbedarf.",
      "Aus der Türkei, Tunesien oder Marokko zählt es zur 430-Euro-Freigrenze.",
      "Im Duty-free nach der Kontrolle gekauftes Öl in versiegelter Tüte darf mit an Bord."
    ],
    "faq": [
      {
        "question": "Darf ich Olivenöl im Handgepäck mitnehmen?",
        "answer": "Nur bis 100 ml pro Flasche, an CT-Spuren bis 2 Liter. Größere Flaschen gehören in den Koffer."
      },
      {
        "question": "Wie packe ich Olivenöl im Koffer?",
        "answer": "Flasche zuschrauben, in einen dichten Gefrierbeutel stecken und in Kleidung wickeln. Spezielle Flaschenschutzhüllen helfen zusätzlich."
      }
    ]
  },
  "energy-drink": {
    "whatIsThis": "Energy Drinks sind Getränke und fallen an der Kontrolle unter die Flüssigkeitsregel. Normale Dosen (250 ml) sind zu groß.",
    "carryOnReason": "Eine 250-ml-Dose ist über 100 ml und darf ohne CT-Spur nicht durch die Kontrolle. An deutschen Flughäfen gilt grundsätzlich die EU-Regel: Flüssigkeiten nur in Behältern bis 100 ml, alle zusammen in einem durchsichtigen, wiederverschließbaren Beutel mit höchstens 1 Liter Inhalt. An Kontrollspuren mit CT-Scanner sind inzwischen bis zu 2 Liter erlaubt, etwa in Frankfurt, München, BER, Köln/Bonn und Nürnberg (Stand November 2026). Ob Ihre Spur einen CT-Scanner hat, sehen Sie erst vor Ort, und auf dem Rückflug gelten die Regeln des Abflughafens.",
    "checkedReason": "Im Koffer sind verschlossene Dosen erlaubt. Durch den Druckunterschied können Dosen platzen, also in einen Beutel packen.",
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt",
      "Was Sie nach der Kontrolle oder im Duty-free kaufen, darf mit an Bord (Duty-free in versiegelter Tüte)"
    ],
    "travelTips": [
      "Am einfachsten kaufen Sie den Energy Drink nach der Sicherheitskontrolle."
    ],
    "faq": [
      {
        "question": "Darf ich Red Bull mit ins Flugzeug nehmen?",
        "answer": "Nicht durch die Kontrolle, wenn die Dose über 100 ml hat (außer an CT-Spuren bis 2 Liter). Kaufen Sie das Getränk nach der Kontrolle."
      }
    ]
  },
  "canned-food": {
    "whatIsThis": "Konserven enthalten meist Flüssigkeit oder Soße und gelten deshalb an der Kontrolle als Flüssigkeit.",
    "carryOnReason": "Dosen mit Flüssigkeit oder Soße im Handgepäck nur bis 100 ml Füllmenge. Feste Konserven ohne Flüssigkeit werden oft trotzdem kontrolliert.",
    "checkedReason": "Im Koffer sind Konserven erlaubt.",
    "travelTips": [
      "Fleisch, Wurst und Milchprodukte aus Nicht-EU-Ländern unterliegen strengen Regeln: Ohne Veterinärkontrolle und Gesundheitszeugnis dürfen Privatreisende sie praktisch nicht mitbringen. Ohne diesen Aufwand erlaubt sind z. B. bis 2 kg Honig, bis 2 kg Säuglingsnahrung und bis 20 kg geräucherter Fisch (Europäisches Verbraucherzentrum).",
      "Dosenwurst oder Fleischkonserven aus Nicht-EU-Ländern sind deshalb kein gutes Mitbringsel.",
      "Deutsche Konserven für Auswanderer oder Verwandte: Im Zielland gelten oft eigene Regeln für Fleisch, z. B. in den USA oder Australien."
    ],
    "faq": [
      {
        "question": "Darf man Konserven im Handgepäck mitnehmen?",
        "answer": "Nur bis 100 ml, wenn Flüssigkeit oder Soße drin ist. Größere Dosen in den Koffer."
      }
    ],
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt"
    ]
  },
  "instant-noodles": {
    "whatIsThis": "Instantnudeln bestehen aus getrockneten Nudeln und Würzpulver und sind an der Kontrolle unproblematisch.",
    "carryOnReason": "Instantnudeln und Cup Noodles (trocken) dürfen ins Handgepäck. Flüssige Würzöle in Beuteln zählen als Flüssigkeit, sind aber meist unter 100 ml.",
    "checkedReason": "Auch im Koffer erlaubt; Becher werden leicht zerdrückt.",
    "travelTips": [
      "Für Nudelsuppen mit Fleischanteil aus Nicht-EU-Ländern gelten die Zollregeln für tierische Erzeugnisse; im Zweifel beim Zoll den roten Ausgang nehmen und fragen.",
      "Heißes Wasser für Cup Noodles bekommen Sie bei vielen Airlines auf Nachfrage, aber nicht überall."
    ],
    "faq": [
      {
        "question": "Darf man Instantnudeln mit ins Flugzeug nehmen?",
        "answer": "Ja, trockene Instantnudeln sind im Handgepäck und im Koffer erlaubt."
      }
    ]
  },
  "beef-jerky": {
    "whatIsThis": "Beef Jerky ist getrocknetes Fleisch. An der Sicherheitskontrolle ist es ein normales festes Lebensmittel, beim Zoll ein tierisches Produkt.",
    "carryOnReason": "Beef Jerky darf ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Fleisch, Wurst und Milchprodukte aus Nicht-EU-Ländern unterliegen strengen Regeln: Ohne Veterinärkontrolle und Gesundheitszeugnis dürfen Privatreisende sie praktisch nicht mitbringen. Ohne diesen Aufwand erlaubt sind z. B. bis 2 kg Honig, bis 2 kg Säuglingsnahrung und bis 20 kg geräucherter Fisch (Europäisches Verbraucherzentrum).",
      "Jerky aus den USA oder Kanada nach Deutschland mitzubringen ist deshalb ohne Bescheinigung nicht erlaubt. Essen Sie es vor der Landung oder lassen Sie es da.",
      "Umgekehrt verlangen auch die USA und Australien bei Fleischprodukten eine Anmeldung bei der Einreise."
    ],
    "faq": [
      {
        "question": "Darf ich Beef Jerky aus den USA mitbringen?",
        "answer": "Nein, Fleischprodukte aus Nicht-EU-Ländern dürfen Privatreisende ohne Veterinärbescheinigung praktisch nicht einführen."
      },
      {
        "question": "Darf ich Jerky im Flugzeug essen?",
        "answer": "Ja, an der Sicherheitskontrolle und an Bord ist Jerky erlaubt. Das Problem entsteht erst beim Zoll im Zielland."
      }
    ]
  },
  "sandwich": {
    "whatIsThis": "Belegte Brötchen und Sandwiches sind feste Lebensmittel und dürfen durch die Kontrolle.",
    "carryOnReason": "Sandwiches dürfen ins Handgepäck. Separate Soßen, Joghurt oder Dips fallen unter die Flüssigkeitsregel.",
    "checkedReason": "Im Koffer erlaubt, aber nicht sinnvoll.",
    "travelTips": [
      "Belegte Brötchen mit Wurst oder Käse, die Sie aus einem Nicht-EU-Land mitnehmen, sollten Sie vor der Landung essen. Fleisch und Milchprodukte dürfen nicht eingeführt werden.",
      "Für lange Flüge das Sandwich gut verpacken und am ersten Tag essen."
    ],
    "faq": [
      {
        "question": "Darf ich belegte Brötchen ins Flugzeug mitnehmen?",
        "answer": "Ja, Sandwiches sind erlaubt. Bei Ankunft aus einem Nicht-EU-Land Reste mit Wurst oder Käse vorher aufessen."
      }
    ]
  },
  "fruit": {
    "whatIsThis": "Frisches Obst ist an der Sicherheitskontrolle erlaubt. Die eigentliche Hürde ist die Pflanzengesundheit bei der Einreise.",
    "carryOnReason": "Obst darf ins Handgepäck, z. B. als Snack für den Flug.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Frisches Obst, Gemüse, Pflanzen und Samen aus Nicht-EU-Ländern dürfen Reisende nach EU-Recht nur mit amtlichem Pflanzengesundheitszeugnis einführen. Ausgenommen sind nur Bananen, Ananas, Kokosnüsse, Datteln und Durian. Auch die Kanaren zählen dabei als Nicht-EU-Gebiet.",
      "Obst aus Spanien, Italien oder Griechenland (außer Kanaren) dürfen Sie ohne Zeugnis mitbringen.",
      "Bei der Einreise in die USA, nach Australien oder Neuseeland muss Obst angegeben werden; meist wird es eingezogen."
    ],
    "faq": [
      {
        "question": "Darf man Obst mit ins Flugzeug nehmen?",
        "answer": "Ja, an der Sicherheitskontrolle ist Obst erlaubt. Bei der Einreise aus Nicht-EU-Ländern brauchen Sie aber ein Pflanzengesundheitszeugnis, außer für Bananen, Ananas, Kokosnüsse, Datteln und Durian."
      },
      {
        "question": "Darf ich Mangos aus Thailand mitbringen?",
        "answer": "Nicht ohne Pflanzengesundheitszeugnis. Für Privatreisende ist das praktisch nie vorhanden."
      }
    ]
  },
  "bananas": {
    "whatIsThis": "Bananen sind an der Kontrolle ein normaler Snack und gehören zu den wenigen Früchten, die aus jedem Land in die EU dürfen.",
    "carryOnReason": "Bananen dürfen ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt, werden dort aber schnell braun und matschig.",
    "travelTips": [
      "Bananen sind von der EU-Pflicht für ein Pflanzengesundheitszeugnis ausgenommen, zusammen mit Ananas, Kokosnüssen, Datteln und Durian.",
      "In die USA, nach Australien oder Neuseeland müssen Sie Bananen trotzdem angeben; dort werden sie meist eingezogen."
    ],
    "faq": [
      {
        "question": "Darf ich Bananen aus dem Urlaub mitbringen?",
        "answer": "Ja. Bananen dürfen auch aus Nicht-EU-Ländern ohne Pflanzengesundheitszeugnis in die EU."
      }
    ]
  },
  "cat-food": {
    "whatIsThis": "Trocken- und Nassfutter für Katzen enthält meist Fleisch oder Fisch. An der Kontrolle ist Trockenfutter fest, Nassfutter zählt als Flüssigkeit.",
    "carryOnReason": "Trockenfutter darf ins Handgepäck. Nassfutter in Dosen oder Beuteln fällt unter die 100-ml-Regel.",
    "checkedReason": "Im Koffer erlaubt.",
    "travelTips": [
      "Tierfutter mit Fleisch ist ein tierisches Erzeugnis. Aus Nicht-EU-Ländern sollten Sie es nicht nach Deutschland mitbringen.",
      "Wenn die Katze mitfliegt: etwas Futter in der Kabine dabeihaben, aber die Airline-Regeln zur Fütterung im Transportbehälter beachten.",
      "Für die Einreise in Länder wie Australien oder Neuseeland ist mitgebrachtes Tierfutter meist verboten."
    ],
    "faq": [
      {
        "question": "Darf Katzenfutter ins Handgepäck?",
        "answer": "Trockenfutter ja. Nassfutter nur bis 100 ml pro Packung."
      }
    ]
  },
  "dog-food": {
    "whatIsThis": "Hundefutter enthält Fleisch oder Fisch. Trockenfutter ist an der Kontrolle fest, Nassfutter zählt als Flüssigkeit.",
    "carryOnReason": "Trockenfutter und Leckerlis dürfen ins Handgepäck. Nassfutter nur bis 100 ml pro Packung.",
    "checkedReason": "Im Koffer erlaubt.",
    "travelTips": [
      "Futter mit Fleisch aus Nicht-EU-Ländern gilt als tierisches Erzeugnis; die Einfuhr nach Deutschland ist für Privatreisende in der Regel nicht erlaubt.",
      "Fliegt der Hund in der Kabine mit, eine Tagesration in Portionsbeuteln einpacken."
    ],
    "faq": [
      {
        "question": "Darf ich Hundefutter ins Flugzeug mitnehmen?",
        "answer": "Trockenfutter und Leckerlis ja. Nassfutter fällt unter die 100-ml-Regel."
      }
    ]
  },
  "gaming-console": {
    "whatIsThis": "Handhelds wie Nintendo Switch oder Steam Deck haben einen eingebauten Lithium-Akku. Stationäre Konsolen wie PlayStation oder Xbox haben keinen.",
    "carryOnReason": "Eine Spielkonsole darf ins Handgepäck. Geräte mit eingebautem Lithium-Akku sollen in der Kabine reisen, damit die Crew bei einer Überhitzung sofort reagieren kann.",
    "checkedReason": "Eine Spielkonsole darf ausgeschaltet und gut gepolstert auch in den Koffer. Wegen Diebstahl- und Bruchrisiko ist das Handgepäck aber die bessere Wahl. Lose Ersatzakkus und Powerbanks sind im Aufgabegepäck verboten.",
    "carryOnConditions": [
      "Ersatzakkus und Powerbanks nur im Handgepäck",
      "An der Kontrolle kann verlangt werden, dass Sie das Gerät separat in die Wanne legen"
    ],
    "checkedConditions": [
      "Gerät vollständig ausschalten, nicht nur in den Standby",
      "Keine losen Ersatzakkus im Koffer"
    ],
    "travelTips": [
      "Die Switch an Bord zu spielen ist erlaubt; laden Sie sie aber nicht über eine Powerbank.",
      "Stationäre Konsolen ohne Akku dürfen in den Koffer, am besten in der Originalverpackung.",
      "Seit dem 15. Januar 2026 gilt bei der Lufthansa Group (u. a. Lufthansa, Eurowings, Discover, Austrian, Swiss, Brussels, ITA): höchstens zwei Powerbanks pro Person, nur im Handgepäck, bis 100 Wh (100 bis 160 Wh nur mit Genehmigung der Airline und ab 1. Januar 2027 nach den IATA-Regeln gar nicht mehr). An Bord dürfen Powerbanks weder benutzt noch geladen werden und gehören in die Sitztasche, an den Körper oder unter den Sitz, nicht ins Gepäckfach."
    ],
    "faq": [
      {
        "question": "Darf ich meine Nintendo Switch mit ins Flugzeug nehmen?",
        "answer": "Ja, im Handgepäck. Laden über eine Powerbank ist an Bord bei der Lufthansa Group seit Januar 2026 nicht mehr erlaubt."
      },
      {
        "question": "Darf eine PlayStation in den Koffer?",
        "answer": "Ja, sie hat keinen Akku. Gut polstern; die Controller mit Akku besser ins Handgepäck."
      }
    ]
  },
  "bluetooth-speaker": {
    "whatIsThis": "Tragbare Bluetooth-Lautsprecher haben einen eingebauten Lithium-Akku. Sie gelten als elektronisches Gerät, nicht als Powerbank.",
    "carryOnReason": "Ein Bluetooth-Lautsprecher darf ins Handgepäck. Geräte mit eingebautem Lithium-Akku sollen in der Kabine reisen, damit die Crew bei einer Überhitzung sofort reagieren kann.",
    "checkedReason": "Im Koffer nur vollständig ausgeschaltet und gegen Einschalten gesichert. Weil ein eingebauter Akku im Frachtraum ein Brandrisiko ist, empfehlen wir das Handgepäck.",
    "carryOnConditions": [
      "Ersatzakkus und Powerbanks nur im Handgepäck",
      "An der Kontrolle kann verlangt werden, dass Sie das Gerät separat in die Wanne legen"
    ],
    "checkedConditions": [
      "Gerät vollständig ausschalten, nicht nur in den Standby",
      "Keine losen Ersatzakkus im Koffer"
    ],
    "travelTips": [
      "An Bord dürfen Sie Lautsprecher nicht laut abspielen.",
      "Seit dem 15. Januar 2026 gilt bei der Lufthansa Group (u. a. Lufthansa, Eurowings, Discover, Austrian, Swiss, Brussels, ITA): höchstens zwei Powerbanks pro Person, nur im Handgepäck, bis 100 Wh (100 bis 160 Wh nur mit Genehmigung der Airline und ab 1. Januar 2027 nach den IATA-Regeln gar nicht mehr). An Bord dürfen Powerbanks weder benutzt noch geladen werden und gehören in die Sitztasche, an den Körper oder unter den Sitz, nicht ins Gepäckfach."
    ],
    "faq": [
      {
        "question": "Darf ein Bluetooth-Lautsprecher ins Handgepäck?",
        "answer": "Ja. Er hat einen Akku und ist in der Kabine am besten aufgehoben."
      },
      {
        "question": "Darf ein Bluetooth-Lautsprecher in den Koffer?",
        "answer": "Nur vollständig ausgeschaltet; ein Akku im Frachtraum ist ein Risiko, deshalb besser ins Handgepäck."
      }
    ]
  },
  "airpods": {
    "whatIsThis": "AirPods und andere kabellose Kopfhörer haben sehr kleine Lithium-Akkus, auch im Ladecase.",
    "carryOnReason": "AirPods darf ins Handgepäck. Geräte mit eingebautem Lithium-Akku sollen in der Kabine reisen, damit die Crew bei einer Überhitzung sofort reagieren kann.",
    "checkedReason": "AirPods darf ausgeschaltet und gut gepolstert auch in den Koffer. Wegen Diebstahl- und Bruchrisiko ist das Handgepäck aber die bessere Wahl. Lose Ersatzakkus und Powerbanks sind im Aufgabegepäck verboten.",
    "carryOnConditions": [
      "Ersatzakkus und Powerbanks nur im Handgepäck",
      "An der Kontrolle kann verlangt werden, dass Sie das Gerät separat in die Wanne legen"
    ],
    "checkedConditions": [
      "Gerät vollständig ausschalten, nicht nur in den Standby",
      "Keine losen Ersatzakkus im Koffer"
    ],
    "travelTips": [
      "Das Ladecase zählt nicht als Powerbank und nicht zur Grenze von zwei Powerbanks.",
      "Ein Adapter für das Kopfhörerkabel des Bordunterhaltungssystems ist praktisch.",
      "Seit dem 15. Januar 2026 gilt bei der Lufthansa Group (u. a. Lufthansa, Eurowings, Discover, Austrian, Swiss, Brussels, ITA): höchstens zwei Powerbanks pro Person, nur im Handgepäck, bis 100 Wh (100 bis 160 Wh nur mit Genehmigung der Airline und ab 1. Januar 2027 nach den IATA-Regeln gar nicht mehr). An Bord dürfen Powerbanks weder benutzt noch geladen werden und gehören in die Sitztasche, an den Körper oder unter den Sitz, nicht ins Gepäckfach."
    ],
    "faq": [
      {
        "question": "Darf man AirPods im Flugzeug benutzen?",
        "answer": "Ja, Bluetooth-Kopfhörer sind an Bord im Flugmodus in der Regel erlaubt."
      }
    ]
  },
  "e-reader": {
    "whatIsThis": "E-Reader wie Kindle, Tolino oder Kobo haben einen kleinen Lithium-Akku und sind an Bord problemlos.",
    "carryOnReason": "Ein E-Reader darf ins Handgepäck. Geräte mit eingebautem Lithium-Akku sollen in der Kabine reisen, damit die Crew bei einer Überhitzung sofort reagieren kann.",
    "checkedReason": "Ein E-Reader darf ausgeschaltet und gut gepolstert auch in den Koffer. Wegen Diebstahl- und Bruchrisiko ist das Handgepäck aber die bessere Wahl. Lose Ersatzakkus und Powerbanks sind im Aufgabegepäck verboten.",
    "carryOnConditions": [
      "Ersatzakkus und Powerbanks nur im Handgepäck",
      "An der Kontrolle kann verlangt werden, dass Sie das Gerät separat in die Wanne legen"
    ],
    "checkedConditions": [
      "Gerät vollständig ausschalten, nicht nur in den Standby",
      "Keine losen Ersatzakkus im Koffer"
    ],
    "travelTips": [
      "In Düsseldorf müssen an der Kontrolle alle elektronischen Geräte separat vorgezeigt werden (bis 15 Geräte pro Person); an CT-Spuren können sie im Gepäck bleiben.",
      "Ein E-Reader ist die leichteste Bordunterhaltung, auch für lange Flüge.",
      "Seit dem 15. Januar 2026 gilt bei der Lufthansa Group (u. a. Lufthansa, Eurowings, Discover, Austrian, Swiss, Brussels, ITA): höchstens zwei Powerbanks pro Person, nur im Handgepäck, bis 100 Wh (100 bis 160 Wh nur mit Genehmigung der Airline und ab 1. Januar 2027 nach den IATA-Regeln gar nicht mehr). An Bord dürfen Powerbanks weder benutzt noch geladen werden und gehören in die Sitztasche, an den Körper oder unter den Sitz, nicht ins Gepäckfach."
    ],
    "faq": [
      {
        "question": "Muss der Tolino an der Kontrolle aus dem Handgepäck?",
        "answer": "Je nach Flughafen. An CT-Spuren meist nicht, sonst kann verlangt werden, dass Sie ihn separat in die Wanne legen."
      }
    ]
  },
  "kindle": {
    "whatIsThis": "Der Kindle ist ein E-Reader mit kleinem Lithium-Akku und an Bord erlaubt.",
    "carryOnReason": "Ein Kindle darf ins Handgepäck. Geräte mit eingebautem Lithium-Akku sollen in der Kabine reisen, damit die Crew bei einer Überhitzung sofort reagieren kann.",
    "checkedReason": "Ein Kindle darf ausgeschaltet und gut gepolstert auch in den Koffer. Wegen Diebstahl- und Bruchrisiko ist das Handgepäck aber die bessere Wahl. Lose Ersatzakkus und Powerbanks sind im Aufgabegepäck verboten.",
    "carryOnConditions": [
      "Ersatzakkus und Powerbanks nur im Handgepäck",
      "An der Kontrolle kann verlangt werden, dass Sie das Gerät separat in die Wanne legen"
    ],
    "checkedConditions": [
      "Gerät vollständig ausschalten, nicht nur in den Standby",
      "Keine losen Ersatzakkus im Koffer"
    ],
    "travelTips": [
      "Laden Sie den Kindle vor dem Flug; der Akku hält meist wochenlang.",
      "An Bord laden nur über den Sitzanschluss, nicht über eine Powerbank.",
      "Seit dem 15. Januar 2026 gilt bei der Lufthansa Group (u. a. Lufthansa, Eurowings, Discover, Austrian, Swiss, Brussels, ITA): höchstens zwei Powerbanks pro Person, nur im Handgepäck, bis 100 Wh (100 bis 160 Wh nur mit Genehmigung der Airline und ab 1. Januar 2027 nach den IATA-Regeln gar nicht mehr). An Bord dürfen Powerbanks weder benutzt noch geladen werden und gehören in die Sitztasche, an den Körper oder unter den Sitz, nicht ins Gepäckfach."
    ],
    "faq": [
      {
        "question": "Darf ich den Kindle im Flugzeug lesen?",
        "answer": "Ja, auch bei Start und Landung im Flugmodus."
      }
    ]
  },
  "airtag": {
    "whatIsThis": "AirTags und andere Gepäck-Tracker haben eine kleine Knopfzelle (CR2032), keinen Lithium-Ionen-Akku.",
    "carryOnReason": "Ein AirTag darf ins Handgepäck. Geräte mit eingebautem Lithium-Akku sollen in der Kabine reisen, damit die Crew bei einer Überhitzung sofort reagieren kann.",
    "checkedReason": "AirTags sind im Koffer erlaubt; dafür sind sie gedacht. Die Knopfzelle fällt nicht unter die Regeln für Lithium-Ionen-Akkus.",
    "carryOnConditions": [
      "Ersatzakkus und Powerbanks nur im Handgepäck",
      "An der Kontrolle kann verlangt werden, dass Sie das Gerät separat in die Wanne legen"
    ],
    "checkedConditions": [
      "Gerät vollständig ausschalten, nicht nur in den Standby",
      "Keine losen Ersatzakkus im Koffer"
    ],
    "travelTips": [
      "AirTags sind im Koffer erlaubt und beliebt, um verlorenes Gepäck zu finden.",
      "Mit der Funktion „Objektstandort teilen“ können Sie Airlines den Standort eines verlorenen Koffers zeigen.",
      "Seit dem 15. Januar 2026 gilt bei der Lufthansa Group (u. a. Lufthansa, Eurowings, Discover, Austrian, Swiss, Brussels, ITA): höchstens zwei Powerbanks pro Person, nur im Handgepäck, bis 100 Wh (100 bis 160 Wh nur mit Genehmigung der Airline und ab 1. Januar 2027 nach den IATA-Regeln gar nicht mehr). An Bord dürfen Powerbanks weder benutzt noch geladen werden und gehören in die Sitztasche, an den Körper oder unter den Sitz, nicht ins Gepäckfach."
    ],
    "faq": [
      {
        "question": "Darf ein AirTag in den Koffer?",
        "answer": "Ja. Die Knopfzelle ist so klein, dass AirTags im Aufgabegepäck erlaubt sind."
      }
    ]
  },
  "coin-cell-batteries": {
    "travelTips": [
      "Ersatzbatterien am besten in der Blisterpackung lassen oder die Pole abkleben.",
      "Knopfzellen außer Reichweite von Kindern aufbewahren."
    ]
  },
  "heating-pad": {
    "whatIsThis": "Elektrische Heizkissen ohne Akku sind normale Elektrogeräte. Wärmepflaster und Taschenwärmer funktionieren chemisch.",
    "carryOnReason": "Elektrische Heizkissen dürfen ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Heizkissen mit eingebautem Akku: wie andere Akkugeräte am besten in die Kabine; der Akku nicht über eine Powerbank laden.",
      "Ein deutsches Heizkissen läuft mit 230 V; in den USA und Kanada (120 V) funktioniert es ohne Spannungswandler nicht richtig."
    ],
    "faq": [
      {
        "question": "Darf ein Heizkissen mit ins Flugzeug?",
        "answer": "Ja, ein elektrisches Heizkissen ist im Handgepäck und im Koffer erlaubt."
      },
      {
        "question": "Darf ich es an Bord benutzen?",
        "answer": "Meist nicht, weil die Sitzsteckdosen nur für kleine Geräte gedacht sind. Fragen Sie die Crew."
      }
    ]
  },
  "extension-cord": {
    "whatIsThis": "Verlängerungskabel und Mehrfachsteckdosen ohne Akku sind normale Elektrozubehörteile.",
    "carryOnReason": "Verlängerungskabel und Steckdosenleisten dürfen ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Eine kleine Mehrfachsteckdose ist praktisch, um am Gate mehrere Geräte an einer Steckdose zu laden.",
      "In den USA, Großbritannien oder der Schweiz brauchen Sie zusätzlich einen Reiseadapter."
    ],
    "faq": [
      {
        "question": "Darf eine Steckdosenleiste ins Handgepäck?",
        "answer": "Ja. Nur Steckdosenleisten mit eingebautem Akku gelten als Powerbank."
      }
    ]
  },
  "electric-kettle": {
    "whatIsThis": "Reisewasserkocher sind Elektrogeräte ohne Akku.",
    "carryOnReason": "Ein leerer Wasserkocher darf ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt, leer und trocken.",
    "travelTips": [
      "Ein deutscher Wasserkocher läuft mit 230 V. In den USA und Japan (100 bis 120 V) wird er ohne Dual-Voltage nur sehr langsam warm oder gar nicht.",
      "Zum Kochen von Wasser an Bord dürfen Sie ihn nicht benutzen."
    ],
    "faq": [
      {
        "question": "Darf ein Wasserkocher mit ins Flugzeug?",
        "answer": "Ja, leer im Handgepäck oder im Koffer."
      }
    ]
  },
  "hair-clippers": {
    "whatIsThis": "Haarschneider und Bartschneider haben abgedeckte Scherköpfe und gelten nicht als Klinge.",
    "carryOnReason": "Haar- und Bartschneider dürfen ins Handgepäck. Nach EU-Recht sind Messer und Scheren mit einer Klingenlänge über 6 cm im Handgepäck verboten; Rasierklingen und Cuttermesser sind unabhängig von der Länge verboten.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Bei Akku-Geräten das Gerät ausschalten oder die Transportsperre aktivieren.",
      "Lose Rasierklingen gehören in den Koffer; ein Rasierer mit Klingenkopf ist dagegen erlaubt."
    ],
    "faq": [
      {
        "question": "Darf ein Bartschneider ins Handgepäck?",
        "answer": "Ja, elektrische Bart- und Haarschneider sind erlaubt."
      }
    ]
  },
  "dry-shampoo": {
    "whatIsThis": "Trockenshampoo gibt es als Spray (Aerosol) oder als Puder. Das Spray zählt an der Kontrolle als Flüssigkeit, das Puder nicht.",
    "carryOnReason": "Trockenshampoo-Spray im Handgepäck nur bis 100 ml pro Dose. An deutschen Flughäfen gilt grundsätzlich die EU-Regel: Flüssigkeiten nur in Behältern bis 100 ml, alle zusammen in einem durchsichtigen, wiederverschließbaren Beutel mit höchstens 1 Liter Inhalt. An Kontrollspuren mit CT-Scanner sind inzwischen bis zu 2 Liter erlaubt, etwa in Frankfurt, München, BER, Köln/Bonn und Nürnberg (Stand November 2026). Ob Ihre Spur einen CT-Scanner hat, sehen Sie erst vor Ort, und auf dem Rückflug gelten die Regeln des Abflughafens.",
    "checkedReason": "Im Koffer erlaubt. Für Kosmetik-Sprays gilt laut IATA: höchstens 0,5 Liter pro Dose und 2 Liter insgesamt pro Person.",
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt",
      "Was Sie nach der Kontrolle oder im Duty-free kaufen, darf mit an Bord (Duty-free in versiegelter Tüte)"
    ],
    "travelTips": [
      "Puder-Trockenshampoo ist die einfachste Lösung für das Handgepäck.",
      "Sprühkopf mit Kappe sichern, damit er im Koffer nicht auslöst."
    ],
    "faq": [
      {
        "question": "Darf Trockenshampoo ins Handgepäck?",
        "answer": "Als Spray bis 100 ml im Flüssigkeitenbeutel, als Puder ohne Begrenzung."
      }
    ]
  },
  "hair-gel": {
    "whatIsThis": "Haargel, Wachs in Cremeform und Pomade gelten an der Kontrolle als Gel und damit als Flüssigkeit.",
    "carryOnReason": "Haargel im Handgepäck nur bis 100 ml pro Tube. An deutschen Flughäfen gilt grundsätzlich die EU-Regel: Flüssigkeiten nur in Behältern bis 100 ml, alle zusammen in einem durchsichtigen, wiederverschließbaren Beutel mit höchstens 1 Liter Inhalt. An Kontrollspuren mit CT-Scanner sind inzwischen bis zu 2 Liter erlaubt, etwa in Frankfurt, München, BER, Köln/Bonn und Nürnberg (Stand November 2026). Ob Ihre Spur einen CT-Scanner hat, sehen Sie erst vor Ort, und auf dem Rückflug gelten die Regeln des Abflughafens.",
    "checkedReason": "Im Koffer erlaubt.",
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt",
      "Was Sie nach der Kontrolle oder im Duty-free kaufen, darf mit an Bord (Duty-free in versiegelter Tüte)"
    ],
    "travelTips": [
      "Festes Haarwachs oder Stylingpuder ist für das Handgepäck praktischer.",
      "Reisegrößen bis 100 ml gibt es in jeder Drogerie."
    ],
    "faq": [
      {
        "question": "Darf Haargel ins Handgepäck?",
        "answer": "Ja, bis 100 ml pro Tube im Flüssigkeitenbeutel."
      }
    ]
  },
  "candles": {
    "whatIsThis": "Kerzen aus festem Wachs sind an der Kontrolle unproblematisch. Gelkerzen bestehen aus Gel und zählen als Flüssigkeit.",
    "carryOnReason": "Wachskerzen dürfen ins Handgepäck. Gelkerzen fallen unter die 100-ml-Regel und sind auf Flügen ab den USA nicht erlaubt.",
    "checkedReason": "Im Koffer erlaubt, auch Gelkerzen.",
    "travelTips": [
      "Feuerzeuge und Streichhölzer nicht in den Koffer: Am BER sind Streichhölzer verboten, und pro Person darf nur ein Gasfeuerzeug am Körper mit.",
      "Duftkerzen in Gläsern gut polstern, damit das Glas nicht bricht."
    ],
    "faq": [
      {
        "question": "Darf man Kerzen mit ins Flugzeug nehmen?",
        "answer": "Ja, Wachskerzen im Handgepäck und im Koffer. Gelkerzen im Handgepäck nur bis 100 ml, ab den USA gar nicht."
      }
    ]
  },
  "melatonin": {
    "whatIsThis": "Melatonin ist in Deutschland als Arzneimittel zugelassen, z. B. bei Schlafstörungen ab 55 Jahren, und wird zusätzlich als Nahrungsergänzungsmittel verkauft. Das BfR rät, solche Produkte nicht unkritisch einzunehmen.",
    "carryOnReason": "Melatonin-Tabletten dürfen ins Handgepäck. Sprays und Tropfen fallen unter die Flüssigkeitsregel; Medikamente, die Sie während des Flugs brauchen, sind davon ausgenommen.",
    "checkedReason": "Auch im Koffer erlaubt, besser aber im Handgepäck, falls der Koffer verloren geht.",
    "travelTips": [
      "Japan behandelt Melatonin als Arzneimittel; erlaubt ist nur eine kleine Menge für den Eigenbedarf (Richtwert ein Monat).",
      "In Südkorea ist Melatonin verschreibungspflichtig; Produkte aus dem Ausland werden seit Juli 2026 an der Grenze gestoppt.",
      "Singapur verlangt für Melatonin ein Rezept; nehmen Sie eine Kopie mit.",
      "In der Originalverpackung transportieren, damit an der Grenze erkennbar ist, was es ist."
    ],
    "faq": [
      {
        "question": "Darf ich Melatonin ins Flugzeug mitnehmen?",
        "answer": "Ja, Tabletten im Handgepäck oder im Koffer. Im Zielland können aber eigene Regeln gelten, z. B. in Japan, Südkorea und Singapur."
      },
      {
        "question": "Hilft Melatonin gegen Jetlag?",
        "answer": "Melatonin wird gegen Jetlag eingesetzt; lassen Sie sich die Dosis vorher von Ärztin oder Apotheke empfehlen. Das BfR rät von unkritischer Einnahme ab."
      }
    ]
  },
  "ibuprofen": {
    "whatIsThis": "Ibuprofen ist ein Schmerzmittel. Tabletten sind fest und an der Kontrolle unproblematisch.",
    "carryOnReason": "Ibuprofen-Tabletten dürfen ins Handgepäck. Ibuprofen-Saft für Kinder fällt unter die Flüssigkeitsregel, ist aber als benötigtes Medikament für den Flug ausgenommen.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Am BER und in Düsseldorf dürfen Medikamente, die Sie während der Reise brauchen, in der benötigten Menge mit; ein Attest kann verlangt werden.",
      "Medikamente in der Originalverpackung mit Beipackzettel transportieren.",
      "Ibuprofen gehört nicht zu den Betäubungsmitteln; eine Schengen-Bescheinigung brauchen Sie dafür nicht."
    ],
    "faq": [
      {
        "question": "Darf ich Ibuprofen mit ins Flugzeug nehmen?",
        "answer": "Ja. Tabletten im Handgepäck und im Koffer; Fiebersaft für Kinder ist als Reisemedikament von der 100-ml-Regel ausgenommen."
      }
    ]
  },
  "jewelry": {
    "whatIsThis": "Schmuck, Uhren und Edelmetalle sind an der Kontrolle erlaubt. Wertvolles gehört grundsätzlich ins Handgepäck.",
    "carryOnReason": "Schmuck darf ins Handgepäck und sollte dort auch bleiben.",
    "checkedReason": "Im Koffer erlaubt, aber Airlines haften bei Verlust nur begrenzt; Wertsachen deshalb nicht aufgeben.",
    "travelTips": [
      "Bei der Rückkehr aus einem Nicht-EU-Land dürfen Flugreisende Waren im Wert von bis zu 430 Euro abgabenfrei mitbringen (unter 15 Jahren 175 Euro). Dazu kommen 200 Zigaretten sowie 1 Liter Spirituosen über 22 % oder 2 Liter bis 22 %, 4 Liter Wein und 16 Liter Bier (ab 17 Jahren).",
      "Im Urlaub gekaufter Goldschmuck, z. B. aus der Türkei, zählt mit seinem Wert zur Freigrenze. Das Europäische Verbraucherzentrum nennt Goldkettchen ausdrücklich als häufigen Zoll-Fall.",
      "Teuren Schmuck, den Sie aus Deutschland mitnehmen, können Sie vor dem Abflug beim Zoll mit einem Nämlichkeitsbescheinigung dokumentieren lassen."
    ],
    "faq": [
      {
        "question": "Muss ich Schmuck an der Kontrolle ablegen?",
        "answer": "Großer Metallschmuck kann den Detektor auslösen. Legen Sie ihn in die Wanne oder tragen Sie ihn und rechnen Sie mit einer Nachkontrolle."
      },
      {
        "question": "Muss ich Gold aus der Türkei verzollen?",
        "answer": "Ja, wenn der Gesamtwert Ihrer Einkäufe über 430 Euro liegt."
      }
    ]
  },
  "tennis-racket": {
    "whatIsThis": "Tennisschläger stehen nicht auf der EU-Verbotsliste für das Handgepäck. Diese nennt Baseball- und Softballschläger, Knüppel und Kampfsportgeräte.",
    "carryOnReason": "Tennisschläger dürfen in der Regel ins Handgepäck, sofern die Größe zur Handgepäckregel der Airline passt.",
    "checkedReason": "Auch im Koffer oder als Sportgepäck erlaubt.",
    "travelTips": [
      "Mit Schlägertasche zählt der Schläger bei vielen Airlines als Handgepäckstück. Prüfen Sie Maße und Anzahl.",
      "Die endgültige Entscheidung trifft das Kontrollpersonal."
    ],
    "faq": [
      {
        "question": "Darf ein Tennisschläger ins Handgepäck?",
        "answer": "Ja, Tennisschläger sind nicht auf der EU-Verbotsliste. Die Airline muss ihn als Handgepäck akzeptieren."
      }
    ]
  },
  "skateboard": {
    "whatIsThis": "Ein normales Skateboard ist Sportgerät ohne Akku. E-Skateboards haben dagegen große Lithium-Akkus.",
    "carryOnReason": "Ein Skateboard darf je nach Airline als Handgepäck mit, wenn es in die Maße passt. Es wird oft als Sportgepäck behandelt.",
    "checkedReason": "Im Koffer oder als Sportgepäck erlaubt.",
    "travelTips": [
      "E-Skateboards und Hoverboards haben häufig Akkus über 160 Wh und werden dann von vielen Airlines weder in der Kabine noch im Frachtraum befördert.",
      "Fragen Sie vor dem Flug bei der Airline nach, ob das Board als Handgepäck zählt."
    ],
    "faq": [
      {
        "question": "Darf ich ein Skateboard mit ins Flugzeug nehmen?",
        "answer": "Ein normales Skateboard meist ja, je nach Airline als Handgepäck oder Sportgepäck. E-Skateboards in der Regel nicht."
      }
    ]
  },
  "corkscrew": {
    "whatIsThis": "Korkenzieher haben oft eine kleine Klinge zum Abschneiden der Folie (Kellnermesser).",
    "carryOnReason": "Korkenzieher mit Klinge sind im Handgepäck nicht erlaubt; das gilt besonders für Flüge in die USA (TSA). Nach EU-Recht sind Messer und Scheren mit einer Klingenlänge über 6 cm im Handgepäck verboten; Rasierklingen und Cuttermesser sind unabhängig von der Länge verboten. Ob eine kurze Folienklinge an einem deutschen Flughafen durchgeht, entscheidet das Kontrollpersonal, also verlassen Sie sich nicht darauf.",
    "checkedReason": "Im Koffer sind alle Korkenzieher erlaubt.",
    "travelTips": [
      "Korkenzieher ohne Klinge (nur Spirale) werden in der Regel akzeptiert.",
      "Wer Wein mitbringen möchte, packt Flasche und Korkenzieher gemeinsam in den Koffer."
    ],
    "faq": [
      {
        "question": "Darf ein Korkenzieher ins Handgepäck?",
        "answer": "Ohne Klinge meist ja. Mit Klinge ins Aufgabegepäck, sonst kann er an der Kontrolle abgenommen werden."
      }
    ]
  },
  "snow-globe": {
    "whatIsThis": "Schneekugeln enthalten Flüssigkeit und zählen an der Kontrolle als Flüssigkeit.",
    "carryOnReason": "Im Handgepäck nur, wenn die Flüssigkeit 100 ml oder weniger beträgt und die Kugel in den Flüssigkeitenbeutel passt. An deutschen Flughäfen gilt grundsätzlich die EU-Regel: Flüssigkeiten nur in Behältern bis 100 ml, alle zusammen in einem durchsichtigen, wiederverschließbaren Beutel mit höchstens 1 Liter Inhalt. An Kontrollspuren mit CT-Scanner sind inzwischen bis zu 2 Liter erlaubt, etwa in Frankfurt, München, BER, Köln/Bonn und Nürnberg (Stand November 2026). Ob Ihre Spur einen CT-Scanner hat, sehen Sie erst vor Ort, und auf dem Rückflug gelten die Regeln des Abflughafens.",
    "checkedReason": "Im Koffer erlaubt, gut gepolstert.",
    "carryOnConditions": [
      "Ohne CT-Scanner: höchstens 100 ml pro Behälter, alles in einem 1-Liter-Beutel, ein Beutel pro Person",
      "Maßgeblich ist die aufgedruckte Füllmenge, nicht der tatsächliche Inhalt",
      "Was Sie nach der Kontrolle oder im Duty-free kaufen, darf mit an Bord (Duty-free in versiegelter Tüte)"
    ],
    "travelTips": [
      "Große Schneekugeln vom Weihnachtsmarkt gehören in den Koffer.",
      "Die Füllmenge steht selten auf der Kugel; im Zweifel wird sie an der Kontrolle als zu groß eingestuft."
    ],
    "faq": [
      {
        "question": "Darf eine Schneekugel ins Handgepäck?",
        "answer": "Nur kleine Kugeln bis 100 ml, die in den 1-Liter-Beutel passen."
      }
    ]
  },
  "picture-frame": {
    "whatIsThis": "Bilderrahmen sind an der Kontrolle erlaubt; nur die Glasscheibe ist ein Bruchrisiko.",
    "carryOnReason": "Bilderrahmen dürfen ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt, mit Pappe vor der Glasscheibe.",
    "travelTips": [
      "Glas mit Klebeband kreuzweise abkleben, damit es bei Bruch nicht splittert.",
      "Große Rahmen können über die Handgepäckmaße kommen."
    ],
    "faq": [
      {
        "question": "Darf ein Bilderrahmen mit Glas ins Handgepäck?",
        "answer": "Ja. Gut verpackt im Handgepäck ist er sicherer als im Koffer."
      }
    ]
  },
  "high-heels": {
    "whatIsThis": "Schuhe mit hohen Absätzen sind keine verbotenen Gegenstände.",
    "carryOnReason": "High Heels dürfen ins Handgepäck.",
    "checkedReason": "Auch im Koffer erlaubt.",
    "travelTips": [
      "Metallabsätze können den Detektor auslösen; ziehen Sie die Schuhe an der Kontrolle aus, wenn Sie dazu aufgefordert werden.",
      "Bei einer Notevakuierung müssen High Heels ausgezogen werden, damit die Notrutsche nicht beschädigt wird."
    ],
    "faq": [
      {
        "question": "Darf man High Heels im Flugzeug tragen?",
        "answer": "Ja. Für den Flug sind bequeme Schuhe angenehmer."
      }
    ]
  },
  "fire-starter": {
    "whatIsThis": "Feueranzünder, Grillanzünder und Brennstofftabletten sind brennbare Stoffe und damit Gefahrgut.",
    "carryOnReason": "Feueranzünder sind im Handgepäck nicht erlaubt. Am BER sind auch Streichhölzer und Sturmfeuerzeuge verboten; ein Gasfeuerzeug darf nur am Körper mit.",
    "checkedReason": "Brennbare Anzünder sind auch im Koffer verboten. Ein Feuerstahl ohne Brennstoff wird je nach Airline im Aufgabegepäck akzeptiert.",
    "travelTips": [
      "Düsseldorf nennt „Überall-Anzünder“ mit blauer Flamme ausdrücklich als gefährliches Gut.",
      "Grillanzünder und Campinggas am Urlaubsort kaufen."
    ],
    "faq": [
      {
        "question": "Darf ich Grillanzünder mitnehmen?",
        "answer": "Nein, weder im Handgepäck noch im Koffer."
      },
      {
        "question": "Darf ein Feuerstahl in den Koffer?",
        "answer": "Ohne Brennstoff je nach Airline ja. Fragen Sie vorher nach."
      }
    ]
  },
  "cough-syrup": {
    "carryOnReason": "Flaschen bis 100 ml gehören in den 1-Liter-Beutel. Eine größere Flasche Hustensaft darf ebenfalls ins Handgepäck, wenn Sie ihn auf der Reise brauchen: Medikamente sind in der EU von der 100-ml-Grenze ausgenommen, auch rezeptfreie. In den USA und in Kanada geht das ebenso, wenn Sie die Flasche an der Kontrolle anmelden. Das letzte Wort hat immer das Kontrollpersonal.",
    "carryOnConditions": [
      "Flaschen über 100 ml an der Kontrolle unaufgefordert vorzeigen und getrennt prüfen lassen",
      "Großbritannien verlangt bei mehr als 100 ml einen Nachweis, dass Ihnen das Mittel verschrieben wurde, Singapur ein ärztliches Schreiben"
    ],
    "checkedReason": "Im Koffer ist Hustensaft auch in der großen Flasche erlaubt. Das ist die einfachste Lösung, wenn Sie ihn während des Flugs nicht brauchen.",
    "checkedConditions": [
      "Deckel fest zudrehen und die Flasche in einen dichten Beutel stecken, falls sie ausläuft"
    ],
    "travelTips": [
      "Lassen Sie den Hustensaft in der Originalflasche mit Etikett. So sieht das Kontrollpersonal sofort, worum es sich handelt."
    ]
  }
};

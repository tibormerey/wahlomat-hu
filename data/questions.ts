import { Language } from "@/lib/i18n";
import { Category, Question } from "@/lib/types";

const categoriesByLanguage: Record<Language, Record<Category, string>> = {
  en: {
    Europa: "Europe",
    Wirtschaft: "Economy",
    Migration: "Migration",
    Gesellschaft: "Society",
    Klima: "Climate",
    Staat: "State"
  },
  de: {
    Europa: "Europa",
    Wirtschaft: "Wirtschaft",
    Migration: "Migration",
    Gesellschaft: "Gesellschaft",
    Klima: "Klima",
    Staat: "Staat"
  },
  hu: {
    Europa: "Europa",
    Wirtschaft: "Gazdasag",
    Migration: "Migracio",
    Gesellschaft: "Tarsadalom",
    Klima: "Klima",
    Staat: "Allam"
  }
};

const baseQuestions: Question[] = [
  { id: 1, text: "", options: { A: "", B: "", C: "" }, category: "Europa", weight: 1 },
  { id: 2, text: "", options: { A: "", B: "", C: "" }, category: "Europa", weight: 1 },
  { id: 3, text: "", options: { A: "", B: "", C: "" }, category: "Migration", weight: 1 },
  { id: 4, text: "", options: { A: "", B: "", C: "" }, category: "Gesellschaft", weight: 1 },
  { id: 5, text: "", options: { A: "", B: "", C: "" }, category: "Wirtschaft", weight: 1 },
  { id: 6, text: "", options: { A: "", B: "", C: "" }, category: "Wirtschaft", weight: 1 },
  { id: 7, text: "", options: { A: "", B: "", C: "" }, category: "Staat", weight: 1 },
  { id: 8, text: "", options: { A: "", B: "", C: "" }, category: "Europa", weight: 1 },
  { id: 9, text: "", options: { A: "", B: "", C: "" }, category: "Gesellschaft", weight: 1 },
  { id: 10, text: "", options: { A: "", B: "", C: "" }, category: "Gesellschaft", weight: 1 },
  { id: 11, text: "", options: { A: "", B: "", C: "" }, category: "Staat", weight: 1 },
  { id: 12, text: "", options: { A: "", B: "", C: "" }, category: "Wirtschaft", weight: 1 },
  { id: 13, text: "", options: { A: "", B: "", C: "" }, category: "Wirtschaft", weight: 1 },
  { id: 14, text: "", options: { A: "", B: "", C: "" }, category: "Klima", weight: 1 },
  { id: 15, text: "", options: { A: "", B: "", C: "" }, category: "Wirtschaft", weight: 1 },
  { id: 16, text: "", options: { A: "", B: "", C: "" }, category: "Staat", weight: 1 },
  { id: 17, text: "", options: { A: "", B: "", C: "" }, category: "Staat", weight: 1 },
  { id: 18, text: "", options: { A: "", B: "", C: "" }, category: "Europa", weight: 1 },
  { id: 19, text: "", options: { A: "", B: "", C: "" }, category: "Wirtschaft", weight: 1 },
  { id: 20, text: "", options: { A: "", B: "", C: "" }, category: "Staat", weight: 1 }
];

const localizedContent: Record<Language, { text: string; options: { A: string; B: string; C: string } }[]> = {
  en: [
    { text: "How should Hungary position itself toward the EU?", options: { A: "Closer cooperation with the EU", B: "Pragmatic, but with tough interest representation", C: "National sovereignty clearly before the EU" } },
    { text: "Should Hungary adopt the euro?", options: { A: "As soon as possible", B: "Later, if it clearly makes sense", C: "No, keep the forint" } },
    { text: "How should Hungary approach migration?", options: { A: "Humanitarian and coordinated at the European level", B: "Strictly controlled, but not pure isolation", C: "Maximum closure" } },
    { text: "What family policy should the state follow?", options: { A: "Treat all family forms equally", B: "Support families with children more strongly, but without culture wars", C: "Clearly privilege traditional family models" } },
    { text: "How should high incomes and wealth be treated?", options: { A: "Tax them more strongly", B: "Targeted relief at the bottom, but no major redistribution", C: "Prefer generally low taxes" } },
    { text: "How large should the welfare state be?", options: { A: "Expand it significantly", B: "Provide targeted safeguards", C: "More individual responsibility, less redistribution" } },
    { text: "How important is fighting corruption compared with stability?", options: { A: "Top priority, even with deep reforms", B: "Important, but not the only issue", C: "Important, but stability matters more" } },
    { text: "Should Hungary accept stronger European oversight mechanisms?", options: { A: "Yes, clearly", B: "Partially and cautiously", C: "No" } },
    { text: "How liberal should social policy be?", options: { A: "A clearly more liberal state", B: "Reserved and neutral", C: "A clearly traditional values policy" } },
    { text: "How should Hungary handle reproductive rights?", options: { A: "Make access easier and follow a liberal line", B: "Keep the status quo", C: "Become more restrictive" } },
    { text: "How should the education system be reformed?", options: { A: "More autonomy and modernization", B: "Step-by-step reform", C: "More order, discipline, and national content" } },
    { text: "What matters most in healthcare?", options: { A: "Significantly more public investment", B: "Efficiency and reform first", C: "Not primarily more money, but priorities" } },
    { text: "How strongly should the state intervene in housing and rent policy?", options: { A: "Intervene heavily for affordable housing", B: "Targeted and limited intervention", C: "As little as possible" } },
    { text: "Which energy and climate policy is right?", options: { A: "Accelerate renewables strongly", B: "Energy security first, while keeping climate goals in mind", C: "Scale back green requirements significantly" } },
    { text: "How should the state deal with large companies?", options: { A: "Tax and regulate them much more strongly", B: "Intervene only selectively when there is abuse", C: "Primarily attract and relieve them" } },
    { text: "How much power should municipalities and citizen participation have?", options: { A: "Clearly more", B: "Somewhat more", C: "A strong central state is better" } },
    { text: "How independent should media and public broadcasting be?", options: { A: "Far more independent and plural", B: "Gradual reform", C: "State proximity is acceptable" } },
    { text: "How should Hungary position itself on Ukraine and the West?", options: { A: "Clearly western and European", B: "Cautiously pro-European", C: "Neutrality and national interests first" } },
    { text: "Which economic model is most convincing?", options: { A: "A more social market economy with a stronger state", B: "A pragmatic centre with a clean state", C: "National-conservative economic order" } },
    { text: "What matters most to you politically?", options: { A: "Freedom, rule of law, Europe, and social fairness", B: "A functioning state, honesty, and competence", C: "Order, sovereignty, and traditional values" } }
  ],
  de: [
    { text: "Wie soll sich Ungarn zur EU positionieren?", options: { A: "Engere Kooperation mit der EU", B: "Pragmatisch, aber mit harter Interessenvertretung", C: "Nationale Souveränität klar vor EU" } },
    { text: "Soll Ungarn den Euro einführen?", options: { A: "Möglichst bald", B: "Später, wenn es sinnvoll ist", C: "Nein, Forint behalten" } },
    { text: "Wie soll Ungarn bei Migration vorgehen?", options: { A: "Humanitär und europäisch abgestimmt", B: "Streng kontrolliert, aber nicht reine Abschottung", C: "Maximale Abschottung" } },
    { text: "Welche Familienpolitik soll der Staat verfolgen?", options: { A: "Alle Familienformen gleich behandeln", B: "Familien mit Kindern stärker fördern, aber ohne Kulturkampf", C: "Klassische Familienmodelle besonders bevorzugen" } },
    { text: "Wie soll mit hohen Einkommen und Vermögen umgegangen werden?", options: { A: "Stärker besteuern", B: "Gezielte Entlastung unten, aber keine starke Umverteilung", C: "Lieber niedrige Steuern allgemein" } },
    { text: "Wie groß soll der Sozialstaat sein?", options: { A: "Deutlich stärker ausbauen", B: "Gezielt absichern", C: "Mehr Eigenverantwortung, weniger Umverteilung" } },
    { text: "Wie wichtig ist Korruptionsbekämpfung im Vergleich zu Stabilität?", options: { A: "Oberste Priorität, auch mit tiefen Reformen", B: "Wichtig, aber nicht das einzige Thema", C: "Wichtig, aber Stabilität ist wichtiger" } },
    { text: "Soll Ungarn stärkere europäische Kontrollmechanismen akzeptieren?", options: { A: "Ja, klar", B: "Teilweise und vorsichtig", C: "Nein" } },
    { text: "Wie liberal soll Gesellschaftspolitik sein?", options: { A: "Deutlich liberaler Staat", B: "Zurückhaltend und neutral", C: "Klar traditionelle Wertepolitik" } },
    { text: "Wie soll Ungarn bei reproduktiven Rechten vorgehen?", options: { A: "Zugang erleichtern und liberale Linie", B: "Status quo behalten", C: "Restriktiver werden" } },
    { text: "Wie soll das Bildungssystem reformiert werden?", options: { A: "Mehr Autonomie und Modernisierung", B: "Schrittweise Reform", C: "Mehr Ordnung, Disziplin und nationale Inhalte" } },
    { text: "Was ist im Gesundheitssystem am wichtigsten?", options: { A: "Deutlich mehr öffentliche Investitionen", B: "Effizienz und Reform zuerst", C: "Nicht primär mehr Geld, sondern Prioritäten" } },
    { text: "Wie stark soll der Staat in Wohnungs- und Mietpolitik eingreifen?", options: { A: "Massiv für leistbares Wohnen eingreifen", B: "Gezielt und begrenzt", C: "Möglichst wenig" } },
    { text: "Welche Energie- und Klimapolitik ist richtig?", options: { A: "Erneuerbare stark beschleunigen", B: "Versorgungssicherheit zuerst, Klima mitdenken", C: "Grüne Vorgaben deutlich zurückfahren" } },
    { text: "Wie soll der Staat mit großen Unternehmen umgehen?", options: { A: "Deutlich stärker belasten und regulieren", B: "Nur gezielt bei Missbrauch eingreifen", C: "Vor allem entlasten und anlocken" } },
    { text: "Wie viel Macht sollen Kommunen und Bürgerbeteiligung haben?", options: { A: "Deutlich mehr", B: "Teilweise mehr", C: "Ein starker Zentralstaat ist besser" } },
    { text: "Wie unabhängig sollen Medien und öffentlicher Rundfunk sein?", options: { A: "Radikal unabhängiger und pluraler", B: "Schrittweise Reform", C: "Staatliche Nähe ist akzeptabel" } },
    { text: "Wie soll Ungarn außenpolitisch zur Ukraine und zum Westen stehen?", options: { A: "Klar westlich und europäisch", B: "Vorsichtig proeuropäisch", C: "Neutralität und nationale Interessen zuerst" } },
    { text: "Welches Wirtschaftsmodell überzeugt am meisten?", options: { A: "Sozialere Marktwirtschaft mit stärkerem Staat", B: "Pragmatische Mitte mit sauberem Staat", C: "National-konservative Ordnungspolitik" } },
    { text: "Was ist dir politisch am wichtigsten?", options: { A: "Freiheit, Rechtsstaat, Europa, soziale Fairness", B: "Funktionierender Staat, Ehrlichkeit, Kompetenz", C: "Ordnung, Souveränität, traditionelle Werte" } }
  ],
  hu: [
    { text: "Hogyan viszonyuljon Magyarorszag az EU-hoz?", options: { A: "Szorosabb egyuttmukodes az EU-val", B: "Pragmatikus, de erdekervenyesito hozzaallas", C: "A nemzeti szuverenitas egyertelmuen elsobbseget elvez" } },
    { text: "Bevezesse-e Magyarorszag az eurot?", options: { A: "Mielobb", B: "Kesobb, ha egyertelmuen elonyos", C: "Nem, maradjon a forint" } },
    { text: "Hogyan kezelje Magyarorszag a migraciot?", options: { A: "Humanusan es europai koordinacioval", B: "Szigoruan ellenorzotten, de nem teljes elzarkozassal", C: "Maximalis elzarkozassal" } },
    { text: "Milyen csaladpolitikat kovessen az allam?", options: { A: "Minden csaladformat egyenloen kezeljen", B: "A gyermekes csaladokat jobban tamogassa, kulturharc nelkul", C: "A hagyomanyos csaladmodellt reszesitse eloenyben" } },
    { text: "Hogyan kezelje az allam a magas jovedelmeket es vagyont?", options: { A: "Erosebben adoztassa", B: "Celzott konnyites alul, de nagy ujraelosztas nelkul", C: "Altalanosan alacsonyabb adok legyenek" } },
    { text: "Mekkora legyen a jolleti allam?", options: { A: "Jelentosen bovitendo", B: "Celzott vedohalot nyujtson", C: "Tobb egyeni felelosseg, kevesebb ujraelosztas" } },
    { text: "Mennyire fontos a korrupcio elleni harc a stabilitashoz kepest?", options: { A: "Elso szamu prioritas, akar melyrehato reformokkal is", B: "Fontos, de nem az egyetlen kerdes", C: "Fontos, de a stabilitas fontosabb" } },
    { text: "Elfogadjon-e Magyarorszag erosebb europai ellenorzesi mechanizmusokat?", options: { A: "Igen, egyertelmuen", B: "Reszben es ovatosan", C: "Nem" } },
    { text: "Mennyire legyen liberalis a tarsadalompolitika?", options: { A: "Jelentosen liberalisabb allam", B: "Visszafogott es semleges", C: "Kifejezetten hagyomanyos ertekpolitikaju" } },
    { text: "Hogyan kezelje Magyarorszag a reprodukcios jogokat?", options: { A: "Konnyitse a hozzaferest es legyen liberalisabb", B: "Maradjon a status quo", C: "Valjon szigorubbva" } },
    { text: "Hogyan kellene megreformalni az oktatasi rendszert?", options: { A: "Tobb autonomia es modernizacio", B: "Lepesrol lepesre reform", C: "Tobb rend, fegyelem es nemzeti tartalom" } },
    { text: "Mi a legfontosabb az egeszsegugyben?", options: { A: "Jelentosen tobb allami befektetes", B: "Eloszor hatekonysag es reform", C: "Nem elsosorban tobb penz, hanem jobb prioritasok" } },
    { text: "Mennyire avatkozzon be az allam a lakhatasba es a berleti piacba?", options: { A: "Erosen, a megfizetheto lakhatas erdekeben", B: "Celzottan es korlatozottan", C: "Amennyire lehet, minel kevesebbet" } },
    { text: "Milyen energia- es klimapolitika lenne helyes?", options: { A: "Jelentosen fel kell gyorsitani a megujulo energiakat", B: "Eloszor az ellatasbiztonsag, de a klimaszempontok figyelembevetelevel", C: "Jelentosen vissza kell fogni a zold eloirasokat" } },
    { text: "Hogyan banjon az allam a nagyvallalatokkal?", options: { A: "Sokkal erosebben adoztassa es szabalyozza oket", B: "Csak visszaeles eseten avatkozzon be celzottan", C: "Elsosorban vonzza be es konnyitse a mukodesuket" } },
    { text: "Mennyi hatalma legyen az onkormanyzatoknak es az allampolgari reszvetelnek?", options: { A: "Jelentosen tobb", B: "Valamivel tobb", C: "Egy eros kozponti allam jobb" } },
    { text: "Mennyire legyen fuggetlen a media es a kozszolgalati musorszoras?", options: { A: "Sokkal fuggetlenebb es pluralisabb legyen", B: "Fokozatos reform", C: "Az allami kozelseg elfogadhato" } },
    { text: "Hogyan viszonyuljon Magyarorszag Ukrajnahoz es a Nyugathoz?", options: { A: "Egyertelmuen nyugati es europai iranyban", B: "Ovatosan Europa-parti", C: "Semlegesseg es a nemzeti erdekek elsobbsege" } },
    { text: "Melyik gazdasagi modell a legmeggyozobb?", options: { A: "Szocialisabb piacgazdasag erosebb allammal", B: "Pragmatikus kozep tiszta allammal", C: "Nemzeti-konzervativ gazdasagi rend" } },
    { text: "Mi a legfontosabb politikailag szamodra?", options: { A: "Szabadsag, jogallam, Europa es tarsadalmi igazsagossag", B: "Mukodo allam, oszinteseg es kompetencia", C: "Rend, szuverenitas es hagyomanyos ertekek" } }
  ]
};

export function getQuestions(language: Language): Question[] {
  const localized = localizedContent[language];
  return baseQuestions.map((question, index) => ({
    ...question,
    text: localized[index].text,
    options: localized[index].options,
    categoryLabel: categoriesByLanguage[language][question.category]
  }));
}

export function getCategoryLabel(category: Category, language: Language): string {
  return categoriesByLanguage[language][category];
}

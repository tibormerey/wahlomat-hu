"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "de" | "hu";
const STORAGE_KEY = "wahlomat_language";

const languageLabels: Record<Language, string> = {
  en: "English",
  de: "Deutsch",
  hu: "Magyar"
};

const translations = {
  appTitle: { en: "Hungary Vote Match", de: "Ungarn Wahl-o-Mat", hu: "Magyarorszag Valasztasi Iranytu" },
  subtitle: {
    en: "A transparent guide for the Hungarian parliamentary election",
    de: "Transparente Orientierungshilfe für die ungarischen Parlamentswahlen",
    hu: "Atlathato tajekoztato a magyar orszaggyulesi valasztashoz"
  },
  navHome: { en: "Home", de: "Start", hu: "Kezdolap" },
  navMethod: { en: "Methodology", de: "Methodik", hu: "Modszertan" },
  beta: { en: "Beta", de: "Beta", hu: "Beta" },
  homeHeadline: {
    en: "Find out which party's platform matches your views most closely.",
    de: "Finde heraus, mit welcher Partei du programmatisch am ehesten übereinstimmst.",
    hu: "Tudd meg, melyik part programja all hozzad a legkozelebb."
  },
  homeIntro1: {
    en: "This vote matcher is a transparent orientation tool for the Hungarian parliamentary election. You answer 20 questions on Europe, the state, society, migration, the economy, and climate. The tool then compares your answers with coded party positions and shows your closest overlap.",
    de: "Dieser Wahl-o-Mat ist eine transparente Orientierungshilfe für die ungarischen Parlamentswahlen. Du beantwortest 20 Fragen zu Europa, Staat, Gesellschaft, Migration, Wirtschaft und Klima. Danach vergleicht das Tool deine Antworten mit den hinterlegten Parteipositionen und zeigt dir die größte Überschneidung an.",
    hu: "Ez a valasztasi iranytu atlathato tajekoztato eszkoz a magyar orszaggyulesi valasztashoz. 20 kerdesre valaszolsz Europa, allam, tarsadalom, migracio, gazdasag es klima temaban. Ezutan az eszkoz osszeveti a valaszaidat a partok kodolt allaspontjaival, es megmutatja a legnagyobb egyezest."
  },
  homeIntro2: {
    en: "Important: this is not an endorsement. It is a transparent comparison based on party programmes, official statements, and linked sources.",
    de: "Wichtig: Das Ergebnis ist keine Wahlempfehlung, sondern ein nachvollziehbarer Abgleich auf Basis von Programmen, offiziellen Aussagen und verlinkten Quellen.",
    hu: "Fontos: az eredmeny nem szavazasi ajanlas, hanem atlathato osszevetes partprogramok, hivatalos allitasok es linkelt forrasok alapjan."
  },
  startQuiz: { en: "Start quiz", de: "Quiz starten", hu: "Kerdoiv inditasa" },
  viewMethod: { en: "View methodology", de: "Methodik ansehen", hu: "Modszertan megtekintese" },
  sourcesTitle: { en: "Party programmes and official sources", de: "Parteiprogramme und offizielle Quellen", hu: "Partprogramok es hivatalos forrasok" },
  sourcesIntro: {
    en: "If you want to verify the classifications yourself, here are the main official programme pages and position papers.",
    de: "Wenn du die Einstufungen selbst nachprüfen willst, findest du hier die wichtigsten offiziellen Programm- oder Positionsseiten.",
    hu: "Ha magad szeretned ellenorizni a besorolasokat, itt vannak a legfontosabb hivatalos programoldalak es allaspontok."
  },
  progress: { en: "Progress", de: "Fortschritt", hu: "Haladas" },
  answeredOf: { en: "answered", de: "beantwortet", hu: "megvalaszolva" },
  answersChange: { en: "You can change your answers at any time.", de: "Du kannst Antworten jederzeit ändern.", hu: "A valaszaidat barmikor modosithatod." },
  questionOf: { en: "Question", de: "Frage", hu: "Kerdes" },
  importantQuestion: { en: "This question is especially important to me", de: "Diese Frage ist mir besonders wichtig", hu: "Ez a kerdes kulonosen fontos szamomra" },
  skip: { en: "Skip", de: "Überspringen", hu: "Kihagyas" },
  back: { en: "Back", de: "Zurück", hu: "Vissza" },
  next: { en: "Next", de: "Weiter", hu: "Tovabb" },
  showResults: { en: "Show results", de: "Ergebnis anzeigen", hu: "Eredmeny megjelenitese" },
  noResults: { en: "No results available", de: "Keine Ergebnisse vorhanden", hu: "Nincs eredmeny" },
  fillQuizFirst: { en: "Please complete the quiz first.", de: "Bitte zuerst das Quiz ausfüllen.", hu: "Eloszor toltsd ki a kerdoivet." },
  toQuiz: { en: "Go to quiz", de: "Zum Quiz", hu: "Ugras a kerdoivre" },
  overallResults: { en: "Overall result", de: "Gesamtergebnis", hu: "Osszesitett eredmeny" },
  exactMatches: { en: "exact matches", de: "exakte Treffer", hu: "pontos egyezes" },
  closeMatches: { en: "close matches", de: "nahe Treffer", hu: "kozeli egyezes" },
  bestMatch: { en: "Best match", de: "Bestes Match", hu: "Legjobb egyezes" },
  overlap: { en: "overlap", de: "Übereinstimmung", hu: "egyezes" },
  topicProfile: { en: "Topic profile", de: "Themenprofil", hu: "Temaprofil" },
  answerComparisonWith: { en: "Answer comparison with", de: "Antwortvergleich mit", hu: "Valaszok osszehasonlitasa ezzel:" },
  yourAnswer: { en: "Your answer", de: "Deine Antwort", hu: "A te valaszod" },
  skipped: { en: "skipped", de: "übersprungen", hu: "kihagyva" },
  source: { en: "Source", de: "Quelle", hu: "Forras" },
  updatedAsOf: { en: "Updated", de: "Stand", hu: "Frissitve" },
  reviseAnswers: { en: "Edit answers", de: "Antworten überarbeiten", hu: "Valaszok szerkesztese" },
  restart: { en: "Restart", de: "Neu starten", hu: "Ujrakezdes" },
  methodology: { en: "Methodology", de: "Methodik", hu: "Modszertan" },
  methodologyText: {
    en: "Each question has three answer options: A, B, and C. Each party is also coded as A, B, or C for every question. The result is based on the distance between your answer and the coded party position.",
    de: "Jede Frage hat drei Antwortoptionen: A, B, C. Parteien werden pro Frage ebenfalls auf A, B oder C codiert. Die Auswertung berechnet die Distanz zwischen Nutzerantwort und Parteiposition.",
    hu: "Minden kerdeshez harom valaszlehetoseg tartozik: A, B es C. A partok minden kerdesnel szinten A, B vagy C besorolast kapnak. Az eredmeny a valaszod es a part kodolt allaspontja kozti tavolsagon alapul."
  },
  exactMatch: { en: "Exact match", de: "Exakte Übereinstimmung", hu: "Pontos egyezes" },
  adjacentPosition: { en: "Adjacent position", de: "Benachbarte Position", hu: "Szomszedos pozicio" },
  oppositePosition: { en: "Opposite position", de: "Gegenposition", hu: "Ellentetes pozicio" },
  weighting: { en: "Weighting", de: "Gewichtung", hu: "Sulyozas" },
  weightingText: {
    en: "If a user marks a question as especially important, it counts double. Skipped questions are excluded from the maximum score.",
    de: "Markiert der Nutzer eine Frage als besonders wichtig, wird sie doppelt gewertet. Übersprungene Fragen fließen gar nicht in das Maximum ein.",
    hu: "Ha egy kerdes kulonosen fontosnak van jelolve, duplan szamit. A kihagyott kerdesek nem szamitanak bele a maximalis pontszamba."
  },
  partyPage: { en: "Programme page", de: "Programmseite", hu: "Programoldal" },
  programme: { en: "Programme", de: "Programm", hu: "Program" },
  officialPartyPage: { en: "Official party page / campaign positions", de: "Offizielle Parteiseite / Kampagnenlinien", hu: "Hivatalos partoldal / kampanyallaspontok" },
  partyDescriptions: {
    en: {
      tisza: "Pro-European reformist centre with a focus on anti-corruption and state modernisation.",
      dk: "Clearly pro-European, socially liberal to social democratic.",
      mkkp: "Progressive, participatory, transparency-oriented, and localist.",
      fidesz: "National-conservative, sovereigntist, family- and stability-oriented.",
      mihazank: "A more radical national-conservative to right-national course."
    },
    de: {
      tisza: "Proeuropäische Reformmitte mit Fokus auf Anti-Korruption und Staatsmodernisierung.",
      dk: "Klar proeuropäisch, sozialliberal bis sozialdemokratisch.",
      mkkp: "Progressiv, partizipativ, transparenzorientiert und lokalistisch.",
      fidesz: "Nationalkonservativ, souveränistisch, familien- und stabilitätsorientiert.",
      mihazank: "Radikaler nationalkonservativer bis rechtsnationaler Kurs."
    },
    hu: {
      tisza: "Europa-parti reformkozep, eros korrupcioellenes es allammodernizacios hangsullyal.",
      dk: "Egyertelmuen Europa-parti, szocialisan liberalis es szocialdemokrata iranyultsagu.",
      mkkp: "Progressziv, reszveteli, atlathatosag-orientalt es lokalis szemleletu.",
      fidesz: "Nemzeti-konzervativ, szuverenista, csalad- es stabilitasorientalt.",
      mihazank: "Radikalisabb nemzeti-konzervativ, illetve jobboldali nemzeti irany."
    }
  }
} as const;

export type TranslationKey = keyof typeof translations;

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
}>({ language: "en", setLanguage: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored === "en" || stored === "de" || stored === "hu") setLanguageState(stored);
  }, []);

  function setLanguage(lang: Language) {
    setLanguageState(lang);
    window.localStorage.setItem(STORAGE_KEY, lang);
  }

  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useT() {
  const { language } = useLanguage();
  return function t(key: TranslationKey): string {
    const entry = translations[key];
    if (typeof entry === "object" && "en" in entry) {
      return (entry as Record<Language, string>)[language];
    }
    return "";
  };
}

export function getLanguageLabel(lang: Language) {
  return languageLabels[lang];
}

export function getPartyDescription(partyId: string, language: Language) {
  return translations.partyDescriptions[language][partyId as keyof typeof translations.partyDescriptions.en] ?? "";
}

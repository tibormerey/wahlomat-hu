import { Party } from "@/lib/types";

function defaultSource(title: string, url: string, reasoning: string) {
  return {
    title,
    url,
    excerpt: "MVP seed data: for a public release, each classification should be backed by primary sources.",
    reasoning,
    updatedAt: "2026-03-30"
  };
}

export const parties: Party[] = [
  {
    id: "tisza",
    name: "TISZA",
    shortDescription: "Proeuropäische Reformmitte mit Fokus auf Anti-Korruption und Staatsmodernisierung.",
    positions: {
      "1": "A", "2": "B", "3": "B", "4": "B", "5": "B", "6": "B", "7": "A", "8": "A", "9": "A", "10": "A",
      "11": "A", "12": "B", "13": "B", "14": "A", "15": "B", "16": "A", "17": "A", "18": "A", "19": "B", "20": "B"
    },
    sources: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [
      String(i + 1),
      defaultSource("TISZA Programme", "https://magyartisza.hu/", "Coded in the MVP as a more liberal, reform-oriented centre.")
    ]))
  },
  {
    id: "dk",
    name: "DK",
    shortDescription: "Klar proeuropäisch, sozialliberal bis sozialdemokratisch.",
    positions: {
      "1": "A", "2": "A", "3": "A", "4": "A", "5": "A", "6": "A", "7": "A", "8": "A", "9": "A", "10": "A",
      "11": "A", "12": "A", "13": "A", "14": "A", "15": "A", "16": "B", "17": "A", "18": "A", "19": "A", "20": "A"
    },
    sources: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [
      String(i + 1),
      defaultSource("DK Programme", "https://dkp.hu/", "Coded in the MVP as pro-European, liberal, and more redistributive.")
    ]))
  },
  {
    id: "mkkp",
    name: "MKKP",
    shortDescription: "Progressiv, partizipativ, transparenzorientiert und lokalistisch.",
    positions: {
      "1": "A", "2": "B", "3": "B", "4": "A", "5": "A", "6": "B", "7": "A", "8": "A", "9": "A", "10": "A",
      "11": "A", "12": "B", "13": "A", "14": "A", "15": "A", "16": "A", "17": "A", "18": "A", "19": "B", "20": "A"
    },
    sources: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [
      String(i + 1),
      defaultSource("MKKP Programme", "https://ketfarkukutya.mkkp.party/program/", "Coded in the MVP as progressive, decentralised, and participation-oriented.")
    ]))
  },
  {
    id: "fidesz",
    name: "Fidesz-KDNP",
    shortDescription: "Nationalkonservativ, souveränistisch, familien- und stabilitätsorientiert.",
    positions: {
      "1": "C", "2": "C", "3": "C", "4": "C", "5": "C", "6": "C", "7": "C", "8": "C", "9": "C", "10": "B",
      "11": "C", "12": "C", "13": "C", "14": "C", "15": "C", "16": "C", "17": "C", "18": "C", "19": "C", "20": "C"
    },
    sources: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [
      String(i + 1),
      defaultSource("Fidesz Positions", "https://www.fidesz.hu/", "Coded in the MVP as conservative, sovereigntist, and state-centred.")
    ]))
  },
  {
    id: "mihazank",
    name: "Mi Hazánk",
    shortDescription: "Radikaler nationalkonservativer bis rechtsnationaler Kurs.",
    positions: {
      "1": "C", "2": "C", "3": "C", "4": "C", "5": "C", "6": "C", "7": "C", "8": "C", "9": "C", "10": "C",
      "11": "C", "12": "C", "13": "C", "14": "C", "15": "B", "16": "B", "17": "C", "18": "C", "19": "C", "20": "C"
    },
    sources: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [
      String(i + 1),
      defaultSource("Mi Hazank Programme", "https://mihazank.hu/", "Coded in the MVP as more EU-sceptic, migration-hardline, and value-conservative.")
    ]))
  }
];

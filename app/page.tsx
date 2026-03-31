"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function HomePage() {
  const t = useT();

  const programLinks = [
    {
      name: "TISZA",
      url: "https://magyartisza.hu/hirek/ujsag/bemutatta-mukodo-es-emberseges-magyarorszag-programjat-a-tisza",
      label: t("partyPage")
    },
    {
      name: "DK",
      url: "https://dkp.hu/rolunk/program",
      label: t("programme")
    },
    {
      name: "MKKP",
      url: "https://ketfarkukutya.mkkp.party/program/",
      label: t("programme")
    },
    {
      name: "Mi Hazank",
      url: "https://mihazank.hu/program2026/",
      label: "Virradat program 2.0"
    },
    {
      name: "Fidesz-KDNP",
      url: "https://www.fidesz.hu/",
      label: t("officialPartyPage")
    }
  ];

  return (
    <main>
      <div className="card heroCard">
        <span className="pill">{t("beta")}</span>
        <h2>{t("homeHeadline")}</h2>
        <p className="muted introText">{t("homeIntro1")}</p>
        <p className="muted introText">{t("homeIntro2")}</p>
        <div className="row spaceTop">
          <Link href="/quiz" className="button">{t("startQuiz")}</Link>
          <Link href="/about" className="secondaryButton">{t("viewMethod")}</Link>
        </div>
      </div>

      <div className="card">
        <h2>{t("sourcesTitle")}</h2>
        <p className="muted">{t("sourcesIntro")}</p>
        <div className="stack spaceTop">
          {programLinks.map((item) => (
            <div key={item.name} className="linkRow">
              <div>
                <strong>{item.name}</strong>
              </div>
              <a href={item.url} target="_blank" rel="noreferrer" className="navLink">
                {item.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

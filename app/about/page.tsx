"use client";

import { useT } from "@/lib/i18n";

export default function AboutPage() {
  const t = useT();

  return (
    <main>
      <div className="card">
        <h2>{t("methodology")}</h2>
        <p>{t("methodologyText")}</p>
        <div className="grid3">
          <div className="statCard"><strong>2 points</strong><div className="muted smallGap">{t("exactMatch")}</div></div>
          <div className="statCard"><strong>1 point</strong><div className="muted smallGap">{t("adjacentPosition")}</div></div>
          <div className="statCard"><strong>0 points</strong><div className="muted smallGap">{t("oppositePosition")}</div></div>
        </div>
      </div>

      <div className="card">
        <h2>{t("weighting")}</h2>
        <p>{t("weightingText")}</p>
      </div>
    </main>
  );
}

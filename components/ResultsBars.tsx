"use client";

import { useT } from "@/lib/i18n";
import { ResultItem } from "@/lib/types";

interface Props {
  results: ResultItem[];
}

export default function ResultsBars({ results }: Props) {
  const t = useT();

  return (
    <div className="card">
      <h2>{t("overallResults")}</h2>
      <div className="stack">
        {results.map((result) => (
          <div key={result.partyId}>
            <div className="between smallGap">
              <strong>{result.partyName}</strong>
              <span>{result.percentage}%</span>
            </div>
            <div className="barOuter">
              <div className="barInner" style={{ width: `${result.percentage}%` }} />
            </div>
            <div className="muted smallGap">
              {result.exactMatches} {t("exactMatches")}, {result.closeMatches} {t("closeMatches")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

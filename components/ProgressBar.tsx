"use client";

import { useT } from "@/lib/i18n";

interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const t = useT();
  const percent = Math.round((current / total) * 100);

  return (
    <div className="progressWrap">
      <div className="progressText">{t("questionOf")} {current} / {total}</div>
      <div className="progressOuter">
        <div className="progressInner" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

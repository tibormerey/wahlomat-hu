"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import ResultsBars from "@/components/ResultsBars";
import { parties } from "@/data/parties";
import { getCategoryLabel, getQuestions } from "@/data/questions";
import { getCategoryPercent } from "@/lib/scoring";
import { clearAll, loadAnswers, loadResults } from "@/lib/storage";
import { Category, ResultItem, UserAnswers } from "@/lib/types";
import { getPartyDescription, useLanguage, useT } from "@/lib/i18n";

const categories: Category[] = ["Europa", "Wirtschaft", "Migration", "Gesellschaft", "Klima", "Staat"];

export default function ResultsPage() {
  const { language } = useLanguage();
  const t = useT();
  const questions = useMemo(() => getQuestions(language), [language]);
  const [results, setResults] = useState<ResultItem[] | null>(null);
  const [answers, setAnswers] = useState<UserAnswers>({});

  useEffect(() => {
    setResults(loadResults());
    setAnswers(loadAnswers());
  }, []);

  const winner = useMemo(() => (results && results.length > 0 ? results[0] : null), [results]);
  const winnerParty = winner ? parties.find((party) => party.id === winner.partyId) : null;

  if (!results || !winner || !winnerParty) {
    return (
      <main>
        <div className="card">
          <h2>{t("noResults")}</h2>
          <p className="muted">{t("fillQuizFirst")}</p>
          <Link href="/quiz" className="button">{t("toQuiz")}</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <ResultsBars results={results} />

      <div className="card">
        <h2>{t("bestMatch")}</h2>
        <p><strong>{winner.partyName}</strong> with <strong>{winner.percentage}%</strong> {t("overlap")}.</p>
        <p className="muted">{getPartyDescription(winner.partyId, language)}</p>
      </div>

      <div className="card">
        <h2>{t("topicProfile")}</h2>
        <div className="grid3">
          {categories.map((category) => (
            <div key={category} className="statCard">
              <strong>{getCategoryLabel(category, language)}</strong>
              <div className="muted smallGap">{getCategoryPercent(winner, category)}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>{t("answerComparisonWith")} {winner.partyName}</h2>
        <div className="stack">
          {questions.map((question) => {
            const qid = String(question.id);
            const userAnswer = answers[qid];
            const partyAnswer = winnerParty.positions[qid];
            const source = winnerParty.sources[qid];

            return (
              <div key={qid} className="answerReview">
                <strong>{question.id}. {question.text}</strong>
                <div className="muted smallGap">{t("yourAnswer")}: {userAnswer ? `${userAnswer} – ${question.options[userAnswer]}` : t("skipped")}</div>
                <div className="muted smallGap">{winner.partyName}: {partyAnswer} – {question.options[partyAnswer]}</div>
                <div className="muted smallGap">
                  {t("source")}: <a href={source.url} target="_blank" rel="noreferrer" className="navLink">{source.title}</a>
                  {" "}· {source.reasoning} · {t("updatedAsOf")} {source.updatedAt}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="row">
        <Link href="/quiz" className="secondaryButton">{t("reviseAnswers")}</Link>
        <button
          type="button"
          className="button"
          onClick={() => {
            clearAll();
            window.location.href = "/";
          }}
        >
          {t("restart")}
        </button>
      </div>
    </main>
  );
}

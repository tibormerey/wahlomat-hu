"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import { parties } from "@/data/parties";
import { getQuestions } from "@/data/questions";
import { AnswerOption, UserAnswers } from "@/lib/types";
import { calculateResults } from "@/lib/scoring";
import { useLanguage, useT } from "@/lib/i18n";
import {
  loadAnswers,
  loadCurrentIndex,
  loadImportant,
  saveAnswers,
  saveCurrentIndex,
  saveImportant,
  saveResults
} from "@/lib/storage";

export default function QuizPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const t = useT();
  const questions = useMemo(() => getQuestions(language), [language]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [important, setImportant] = useState<string[]>([]);
  const total = questions.length;

  useEffect(() => {
    setAnswers(loadAnswers());
    setImportant(loadImportant());
    const storedIndex = loadCurrentIndex();
    if (!Number.isNaN(storedIndex) && storedIndex >= 0 && storedIndex < total) {
      setCurrentIndex(storedIndex);
    }
  }, [total]);

  const question = questions[currentIndex];
  const currentId = String(question.id);
  const selectedAnswer = answers[currentId] ?? null;
  const answeredCount = useMemo(
    () => Object.values(answers).filter((value) => value !== null).length,
    [answers]
  );

  function persist(nextAnswers: UserAnswers, nextImportant = important, nextIndex = currentIndex) {
    saveAnswers(nextAnswers);
    saveImportant(nextImportant);
    saveCurrentIndex(nextIndex);
  }

  function goToIndex(index: number, nextAnswers = answers) {
    setCurrentIndex(index);
    persist(nextAnswers, important, index);
  }

  function handleSelect(answer: AnswerOption) {
    const nextAnswers = { ...answers, [currentId]: answer };
    setAnswers(nextAnswers);
    persist(nextAnswers, important, currentIndex);
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      goToIndex(currentIndex + 1);
      return;
    }
    const results = calculateResults(questions, parties, answers, important);
    saveResults(results);
    router.push("/results");
  }

  function handleBack() {
    if (currentIndex > 0) goToIndex(currentIndex - 1);
  }

  function handleSkip() {
    const nextAnswers = { ...answers, [currentId]: null };
    setAnswers(nextAnswers);
    persist(nextAnswers, important, currentIndex);
    handleNext();
  }

  function toggleImportant() {
    const nextImportant = important.includes(currentId)
      ? important.filter((id) => id !== currentId)
      : [...important, currentId];
    setImportant(nextImportant);
    persist(answers, nextImportant, currentIndex);
  }

  return (
    <main>
      <div className="card">
        <div className="between responsiveBetween">
          <div>
            <strong>{t("progress")}</strong>
            <div className="muted smallGap">{answeredCount} / {total} {t("answeredOf")}</div>
          </div>
          <div className="muted">{t("answersChange")}</div>
        </div>
      </div>

      <ProgressBar current={currentIndex + 1} total={total} />

      <QuestionCard
        question={question}
        selectedAnswer={selectedAnswer}
        isImportant={important.includes(currentId)}
        onSelect={handleSelect}
        onSkip={handleSkip}
        onToggleImportant={toggleImportant}
      />

      <div className="card">
        <div className="between">
          <button type="button" className="secondaryButton" onClick={handleBack} disabled={currentIndex === 0}>
            {t("back")}
          </button>
          <button type="button" className="button" onClick={handleNext}>
            {currentIndex === total - 1 ? t("showResults") : t("next")}
          </button>
        </div>
      </div>
    </main>
  );
}

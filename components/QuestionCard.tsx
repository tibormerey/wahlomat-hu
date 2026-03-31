"use client";

import { useT } from "@/lib/i18n";
import { AnswerOption, OptionalAnswer, Question } from "@/lib/types";

interface Props {
  question: Question;
  selectedAnswer: OptionalAnswer;
  isImportant: boolean;
  onSelect: (answer: AnswerOption) => void;
  onSkip: () => void;
  onToggleImportant: () => void;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  isImportant,
  onSelect,
  onSkip,
  onToggleImportant
}: Props) {
  const t = useT();

  return (
    <div className="card">
      <div className="pill">{question.categoryLabel ?? question.category}</div>
      <h2 className="questionTitle">{question.text}</h2>

      {(Object.entries(question.options) as [AnswerOption, string][]).map(([key, label]) => {
        const active = selectedAnswer === key;
        return (
          <button
            key={key}
            type="button"
            className={`answerButton ${active ? "active" : ""}`}
            onClick={() => onSelect(key)}
          >
            <span className="answerKey">{key}</span>
            <span>{label}</span>
          </button>
        );
      })}

      <div className="row spaceTop">
        <label className="checkRow">
          <input type="checkbox" checked={isImportant} onChange={onToggleImportant} />
          {t("importantQuestion")}
        </label>
      </div>

      <div className="row spaceTop">
        <button type="button" className="secondaryButton" onClick={onSkip}>
          {t("skip")}
        </button>
      </div>
    </div>
  );
}

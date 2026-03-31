import { AnswerOption, Category, Party, Question, ResultItem, UserAnswers } from "@/lib/types";

const valueMap: Record<AnswerOption, number> = { A: 0, B: 1, C: 2 };

export function scoreAnswer(userAnswer: AnswerOption, partyAnswer: AnswerOption): number {
  const distance = Math.abs(valueMap[userAnswer] - valueMap[partyAnswer]);
  if (distance === 0) return 2;
  if (distance === 1) return 1;
  return 0;
}

export function calculateResults(
  questions: Question[],
  parties: Party[],
  userAnswers: UserAnswers,
  importantQuestions: string[]
): ResultItem[] {
  const categories: Category[] = ["Europa", "Wirtschaft", "Migration", "Gesellschaft", "Klima", "Staat"];

  return parties.map((party) => {
    let points = 0;
    let maxPoints = 0;
    let exactMatches = 0;
    let closeMatches = 0;

    const categoryScores = Object.fromEntries(categories.map((c) => [c, 0])) as Record<Category, number>;
    const categoryMax = Object.fromEntries(categories.map((c) => [c, 0])) as Record<Category, number>;

    for (const question of questions) {
      const qid = String(question.id);
      const userAnswer = userAnswers[qid];
      const partyAnswer = party.positions[qid];

      if (!userAnswer || !partyAnswer) continue;

      const multiplier = importantQuestions.includes(qid) ? 2 : 1;
      const rawScore = scoreAnswer(userAnswer, partyAnswer);
      const score = rawScore * multiplier;
      const max = 2 * multiplier;

      points += score;
      maxPoints += max;
      categoryScores[question.category] += score;
      categoryMax[question.category] += max;

      if (rawScore === 2) exactMatches += 1;
      if (rawScore === 1) closeMatches += 1;
    }

    return {
      partyId: party.id,
      partyName: party.name,
      points,
      maxPoints,
      percentage: maxPoints === 0 ? 0 : Math.round((points / maxPoints) * 100),
      exactMatches,
      closeMatches,
      categoryScores,
      categoryMax
    };
  }).sort((a, b) => b.percentage - a.percentage);
}

export function getCategoryPercent(result: ResultItem, category: Category): number {
  const max = result.categoryMax[category];
  return max === 0 ? 0 : Math.round((result.categoryScores[category] / max) * 100);
}

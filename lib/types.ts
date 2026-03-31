export type AnswerOption = "A" | "B" | "C";
export type OptionalAnswer = AnswerOption | null;

export type Category =
  | "Europa"
  | "Wirtschaft"
  | "Migration"
  | "Gesellschaft"
  | "Klima"
  | "Staat";

export interface Question {
  id: number;
  text: string;
  options: Record<AnswerOption, string>;
  category: Category;
  categoryLabel?: string;
  weight: number;
}

export interface SourceInfo {
  title: string;
  url: string;
  excerpt: string;
  reasoning: string;
  updatedAt: string;
}

export interface Party {
  id: string;
  name: string;
  shortDescription: string;
  positions: Record<string, AnswerOption>;
  sources: Record<string, SourceInfo>;
}

export interface UserAnswers {
  [questionId: string]: OptionalAnswer;
}

export interface ResultItem {
  partyId: string;
  partyName: string;
  points: number;
  maxPoints: number;
  percentage: number;
  exactMatches: number;
  closeMatches: number;
  categoryScores: Record<Category, number>;
  categoryMax: Record<Category, number>;
}

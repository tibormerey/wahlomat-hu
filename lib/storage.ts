import { ResultItem, UserAnswers } from "@/lib/types";

const ANSWERS_KEY = "wahlomat_v2_answers";
const IMPORTANT_KEY = "wahlomat_v2_important";
const CURRENT_KEY = "wahlomat_v2_current";
const RESULTS_KEY = "wahlomat_v2_results";

export function saveAnswers(answers: UserAnswers): void {
  localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
}

export function loadAnswers(): UserAnswers {
  const raw = localStorage.getItem(ANSWERS_KEY);
  return raw ? (JSON.parse(raw) as UserAnswers) : {};
}

export function saveImportant(important: string[]): void {
  localStorage.setItem(IMPORTANT_KEY, JSON.stringify(important));
}

export function loadImportant(): string[] {
  const raw = localStorage.getItem(IMPORTANT_KEY);
  return raw ? (JSON.parse(raw) as string[]) : [];
}

export function saveCurrentIndex(index: number): void {
  localStorage.setItem(CURRENT_KEY, String(index));
}

export function loadCurrentIndex(): number {
  const raw = localStorage.getItem(CURRENT_KEY);
  return raw ? Number(raw) : 0;
}

export function saveResults(results: ResultItem[]): void {
  localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
}

export function loadResults(): ResultItem[] | null {
  const raw = localStorage.getItem(RESULTS_KEY);
  return raw ? (JSON.parse(raw) as ResultItem[]) : null;
}

export function clearAll(): void {
  [ANSWERS_KEY, IMPORTANT_KEY, CURRENT_KEY, RESULTS_KEY].forEach((key) => localStorage.removeItem(key));
}

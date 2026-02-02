import type { Question } from "../types";

const STORAGE_KEY = "stack_underflow_questions";

export const loadQuestions = (): Question[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveQuestions = (questions: Question[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
};

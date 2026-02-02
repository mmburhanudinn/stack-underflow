import { createContext, useContext, useEffect, useState } from "react";
import type { Question } from "../types";
import { initialQuestions } from "../data/questions";
import { loadQuestions, saveQuestions } from "../utils/storage";

type QuestionContextType = {
  questions: Question[];
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>;
};

const QuestionContext = createContext<QuestionContextType | null>(null);

export const QuestionProvider = ({ children }: { children: React.ReactNode }) => {
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    const stored = loadQuestions();
    setQuestions(stored.length ? stored : initialQuestions);
  }, []);

  useEffect(() => {
    if (questions.length) {
      saveQuestions(questions);
    }
  }, [questions]);

  return (
    <QuestionContext.Provider value={{ questions, setQuestions }}>
      {children}
    </QuestionContext.Provider>
  );
};

export const useQuestions = () => useContext(QuestionContext)!;

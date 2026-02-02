import type { Question } from "../types";

export const initialQuestions: Question[] = [
  {
    id: "1",
    title: "What is React Context?",
    description: "Can someone explain React Context in simple terms?",
    status: "open",
    createdAt: "2024-01-10 09:30",
    author: "alice",
    comments: [],
  },
  {
    id: "2",
    title: "Difference between useEffect and useLayoutEffect?",
    description: "When should we use useLayoutEffect?",
    status: "answered",
    createdAt: "2024-01-11 14:15",
    author: "bob",
    comments: [
      {
        id: "c1",
        content: "useLayoutEffect runs synchronously after DOM mutations.",
        author: "charlie",
        createdAt: "2024-01-11 15:00",
      },
    ],
  },
  {
    id: "3",
    title: "How to optimize React performance?",
    description: "What are common techniques to improve performance?",
    status: "closed",
    createdAt: "2024-01-12 10:45",
    author: "admin",
    comments: [],
  },
];

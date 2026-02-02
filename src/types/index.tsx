export type User = {
  username: string;
};

export type Comment = {
  id: string;
  content: string;
  author: string;
  createdAt: string;
};

export type QuestionStatus = "open" | "answered" | "closed";

export type Question = {
  id: string;
  title: string;
  description: string;
  status: QuestionStatus;
  createdAt: string;
  author: string;
  comments: Comment[];
};

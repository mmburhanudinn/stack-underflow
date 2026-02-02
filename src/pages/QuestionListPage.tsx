import {
  Container,
  Typography,
  Button,
  TextField,
  Box,
} from "@mui/material";
import { useQuestions } from "../context/QuestionContext";
import { useAuth } from "../context/AuthContext";
import QuestionCard from "../components/QuestionCard";
import { useState } from "react";

export default function QuestionListPage() {
  const { questions, setQuestions } = useQuestions();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const addQuestion = () => {
    setQuestions((prev) => [
      {
        id: Date.now().toString(),
        title,
        description: desc,
        status: "open",
        createdAt: new Date().toLocaleString(),
        author: user!.username,
        comments: [],
      },
      ...prev,
    ]);
    setTitle("");
    setDesc("");
  };

  return (
    <Container>
      <Typography variant="h4" mt={4} mb={2}>
        Questions
      </Typography>

      {/* ADD QUESTION */}
      <Box mb={4}>
        <TextField
          fullWidth
          label="Question Title"
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          fullWidth
          label="Description"
          multiline
          rows={3}
          margin="normal"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <Button
          variant="contained"
          onClick={addQuestion}
          disabled={!title || !desc}
        >
          Add Question
        </Button>
      </Box>

      {questions.map((q) => (
        <QuestionCard key={q.id} question={q} />
      ))}
    </Container>
  );
}

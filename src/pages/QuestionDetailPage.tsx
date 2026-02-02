import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  TextField,
  Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useQuestions } from "../context/QuestionContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import CommentItem from "../components/CommentItem";

export default function QuestionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { questions, setQuestions } = useQuestions();
  const { user } = useAuth();

  const question = questions.find((q) => q.id === id);

  const [comment, setComment] = useState("");

  // 🔹 Edit question state
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedDescription, setEditedDescription] = useState("");

  if (!question) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Question not found</Typography>
      </Container>
    );
  }

  const isOwner = user?.username === question.author;
  const isClosed = question.status === "closed";

  // 🔹 Save edited question
  const handleSaveEdit = () => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === question.id
          ? {
              ...q,
              title: editedTitle,
              description: editedDescription,
            }
          : q
      )
    );
    setIsEditing(false);
  };

  // 🔹 Add comment (auto answered)
  const handleAddComment = () => {
    if (!comment.trim()) return;

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === question.id
          ? {
              ...q,
              status: q.status === "open" ? "answered" : q.status,
              comments: [
                ...q.comments,
                {
                  id: Date.now().toString(),
                  content: comment,
                  author: user!.username,
                  createdAt: new Date().toLocaleString(),
                },
              ],
            }
          : q
      )
    );
    setComment("");
  };

  // 🔹 Close question
  const handleCloseQuestion = () => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === question.id ? { ...q, status: "closed" } : q
      )
    );
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {/* TITLE */}
      {!isEditing ? (
        <Typography variant="h4" gutterBottom>
          {question.title}
        </Typography>
      ) : (
        <TextField
          fullWidth
          label="Title"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          sx={{ mb: 2 }}
        />
      )}

      {/* META */}
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <Chip label={question.status} />
        <Typography variant="caption">
          Asked by <strong>{question.author}</strong> • {question.createdAt}
        </Typography>
      </Box>

      {/* DESCRIPTION */}
      {!isEditing ? (
        <Typography sx={{ mb: 2 }}>{question.description}</Typography>
      ) : (
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Description"
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
        />
      )}

      {/* ACTION BUTTONS */}
      {isOwner && !isClosed && (
        <Box display="flex" gap={1} mb={3}>
          {!isEditing ? (
            <>
              <Button
                variant="outlined"
                onClick={() => {
                  setEditedTitle(question.title);
                  setEditedDescription(question.description);
                  setIsEditing(true);
                }}
              >
                Edit Question
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={handleCloseQuestion}
              >
                Close Question
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="contained"
                onClick={handleSaveEdit}
                disabled={!editedTitle.trim() || !editedDescription.trim()}
              >
                Save
              </Button>
              <Button
                variant="outlined"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
            </>
          )}
        </Box>
      )}

      <Divider sx={{ my: 3 }} />

      {/* COMMENTS */}
      <Typography variant="h6" gutterBottom>
        Comments ({question.comments.length})
      </Typography>

      {question.comments.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No comments yet.
        </Typography>
      )}

      <Box mb={3}>
        {question.comments.map((c) => (
          <CommentItem
            key={c.id}
            comment={c}
            questionId={question.id}
            questionStatus={question.status}
          />
        ))}
      </Box>

      {/* ADD COMMENT */}
      {!isClosed ? (
        <Box>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Add a comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={handleAddComment}
            disabled={!comment.trim()}
          >
            Submit Comment
          </Button>
        </Box>
      ) : (
        <Typography color="error">
          This question is closed. You can no longer add comments.
        </Typography>
      )}
    </Container>
  );
}

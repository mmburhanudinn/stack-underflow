import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import type { Comment } from "../types";
import { useAuth } from "../context/AuthContext";
import { useQuestions } from "../context/QuestionContext";

type Props = {
  comment: Comment;
  questionId: string;
  questionStatus: string;
};

export default function CommentItem({
  comment,
  questionId,
  questionStatus,
}: Props) {
  const { user } = useAuth();
  const { setQuestions } = useQuestions();

  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(comment.content);

  const isOwner = user?.username === comment.author;
  const isClosed = questionStatus === "closed";

  const handleSave = () => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              comments: q.comments.map((c) =>
                c.id === comment.id
                  ? {
                      ...c,
                      content: editedContent,
                      createdAt: new Date().toLocaleString(),
                    }
                  : c
              ),
            }
          : q
      )
    );
    setIsEditing(false);
  };

  return (
    <Card sx={{ mb: 1 }}>
      <CardContent>
        {!isEditing ? (
          <>
            <Typography>{comment.content}</Typography>

            <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
              by <strong>{comment.author}</strong> • {comment.createdAt}
            </Typography>

            {isOwner && !isClosed && (
              <Box mt={1}>
                <Button size="small" onClick={() => setIsEditing(true)}>
                  Edit
                </Button>
              </Box>
            )}
          </>
        ) : (
          <>
            <TextField
              fullWidth
              multiline
              rows={3}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
            />

            <Box mt={1} display="flex" gap={1}>
              <Button
                size="small"
                variant="contained"
                onClick={handleSave}
                disabled={!editedContent.trim()}
              >
                Save
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  setEditedContent(comment.content);
                  setIsEditing(false);
                }}
              >
                Cancel
              </Button>
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );
}

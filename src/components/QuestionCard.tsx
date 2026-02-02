import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";
import type { Question } from "../types";
import { Link } from "react-router-dom";

export default function QuestionCard({ question }: { question: Question }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography
          variant="h6"
          component={Link}
          to={`/questions/${question.id}`}
          sx={{ textDecoration: "none" }}
        >
          {question.title}
        </Typography>

        <Stack direction="row" spacing={2} mt={1}>
          <Chip label={question.status} size="small" />
          <Typography variant="caption">
            Created at {question.createdAt}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

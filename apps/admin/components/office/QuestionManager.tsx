"use client";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";

import { addQuestion, deleteQuestion } from "@/app/(office)/mock-test/actions";
import NoticeSnackbar, { type AuthNotice } from "@/components/NoticeSnackbar";
import type { TestQuestion } from "@/lib/mock-test";
import { cornerRadius } from "@/lib/ui";

function AddButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="contained" disabled={pending} sx={{ height: 40, minWidth: 112 }}>
      {pending ? <CircularProgress size={18} color="inherit" /> : "Add"}
    </Button>
  );
}

export default function QuestionManager({ questions }: { questions: TestQuestion[] }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [notice, setNotice] = useState<AuthNotice | null>(null);
  const [target, setTarget] = useState<TestQuestion | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function closeDialog() {
    if (pending) return;
    setTarget(null);
    setError(null);
  }

  function confirmDelete() {
    if (!target) return;
    setError(null);
    startTransition(async () => {
      const result = await deleteQuestion(target.id);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setTarget(null);
      setNotice({ id: crypto.randomUUID(), message: result.message, tone: "success" });
      router.refresh();
    });
  }

  return (
    <>
      <Box
        component="form"
        ref={formRef}
        action={async (formData: FormData) => {
          const result = await addQuestion(formData);
          setNotice({
            id: crypto.randomUUID(),
            message: result.message,
            tone: result.ok ? "success" : "error",
          });
          if (result.ok) {
            formRef.current?.reset();
            router.refresh();
          }
        }}
        sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}
      >
        <TextField
          name="prompt"
          placeholder="Type a new question"
          multiline
          minRows={1}
          maxRows={6}
          size="small"
          fullWidth
          required
          slotProps={{ htmlInput: { maxLength: 2000, "aria-label": "New question" } }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: cornerRadius, bgcolor: "#fff" } }}
        />
        <AddButton />
      </Box>

      {questions.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          No questions yet. Users see an empty test until you add one.
        </Typography>
      ) : (
        <Box component="ol" sx={{ listStyle: "none", m: 0, mt: 2, p: 0, display: "grid", gap: 1 }}>
          {questions.map((question, index) => (
            <Box
              component="li"
              key={question.id}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                pl: 2,
                pr: 0.5,
                py: 0.5,
                borderRadius: "12px",
                border: "1px solid #E6E1F2",
                bgcolor: "#FAF8FF",
              }}
            >
              <Typography sx={{ flex: 1, py: 1.25, fontSize: 14, whiteSpace: "pre-wrap" }}>
                <Box component="span" sx={{ fontWeight: 600, mr: 1 }}>
                  {index + 1}.
                </Box>
                {question.prompt}
              </Typography>
              <IconButton
                aria-label={`Delete question ${index + 1}`}
                onClick={() => {
                  setError(null);
                  setTarget(question);
                }}
                sx={{ width: 40, height: 40, color: "#2A2A2A", "&:hover": { bgcolor: "#F4F1FB" } }}
              >
                <DeleteOutlinedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          ))}
        </Box>
      )}

      <Dialog
        open={target !== null}
        onClose={closeDialog}
        fullWidth
        maxWidth="xs"
        slotProps={{ paper: { sx: { borderRadius: cornerRadius } } }}
      >
        <Box sx={{ px: 3, pt: 3, pb: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
            Delete question
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Users&apos; answers to this question are deleted with it. This cannot be undone.
          </Typography>
          {error ? (
            <Typography variant="body2" color="error" role="alert" sx={{ mt: 1.5 }}>
              {error}
            </Typography>
          ) : null}
        </Box>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button type="button" onClick={closeDialog} disabled={pending}>
            Cancel
          </Button>
          <Button type="button" variant="contained" color="error" onClick={confirmDelete} disabled={pending}>
            {pending ? <CircularProgress size={18} color="inherit" /> : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
      <NoticeSnackbar notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}

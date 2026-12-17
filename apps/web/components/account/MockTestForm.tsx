"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { submitTest, type SubmitTestResult } from "@/app/review/actions";
import { accountFace, answerFieldSx, goldPillSx, questionLabelSx } from "@/components/account/theme";
import InquirySnackbar, { type InquiryNotice } from "@/components/InquirySnackbar";
import type { Locale } from "@/lib/locale";

type Question = { id: string; prompt: string };

const COPY = {
  en: {
    submit: "Submit",
    submitting: "Submitting…",
    saved: "Submitted",
    placeholder: "Your answer",
    errors: {
      forbidden: "Please sign in again.",
      empty: "There are no questions yet.",
      missing: "Please answer every question.",
      too_long: "One of your answers is too long (5000 characters max).",
      error: "Could not submit. Please try again.",
    },
  },
  zh: {
    submit: "提交",
    submitting: "提交中…",
    saved: "已提交",
    placeholder: "你的答案",
    errors: {
      forbidden: "请重新登录。",
      empty: "目前还没有题目。",
      missing: "请回答所有题目。",
      too_long: "有答案太长了（最多 5000 字）。",
      error: "提交失败，请再试一次。",
    },
  },
} as const;

export default function MockTestForm({ questions, locale }: { questions: Question[]; locale: Locale }) {
  const copy = COPY[locale === "zh" ? "zh" : "en"];
  const face = accountFace(locale);
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [notice, setNotice] = useState<InquiryNotice | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const answers = Object.fromEntries(questions.map((question) => [question.id, String(data.get(question.id) ?? "")]));
    if (questions.some((question) => !answers[question.id].trim())) {
      setNotice({ id: Date.now(), message: copy.errors.missing, tone: "error" });
      return;
    }
    startTransition(async () => {
      let result: SubmitTestResult = "error";
      try {
        result = await submitTest(answers);
      } catch {
        result = "error";
      }
      if (result === "ok") {
        formRef.current?.reset();
        setNotice({ id: Date.now(), message: copy.saved, tone: "success" });
        router.refresh();
        return;
      }
      setNotice({ id: Date.now(), message: copy.errors[result], tone: "error" });
    });
  };

  return (
    <Box
      component="form"
      ref={formRef}
      onSubmit={onSubmit}
      sx={{ display: "flex", flex: 1, flexDirection: "column", gap: 3, minHeight: 0 }}
    >
      <Box
        component="ol"
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          gap: 3,
          minHeight: 0,
          m: 0,
          p: 0,
          pr: 1,
          listStyle: "none",
          overflowY: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {questions.map((question, index) => (
          <Box component="li" key={question.id} sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography component="label" htmlFor={`q-${question.id}`} sx={{ ...questionLabelSx, ...face }}>
              {index + 1}. {question.prompt}
            </Typography>
            <Box
              component="textarea"
              id={`q-${question.id}`}
              name={question.id}
              rows={4}
              maxLength={5000}
              required
              disabled={pending}
              placeholder={copy.placeholder}
              sx={{ ...answerFieldSx, ...face }}
            />
          </Box>
        ))}
      </Box>
      <Box
        component="button"
        type="submit"
        disabled={pending}
        className="hover-grow-sm"
        sx={{
          ...goldPillSx,
          ...face,
          flexShrink: 0,
          alignSelf: { xs: "stretch", sm: "flex-end" },
          minWidth: { sm: 140 },
        }}
      >
        {pending ? copy.submitting : copy.submit}
      </Box>
      <InquirySnackbar notice={notice} onClose={() => setNotice(null)} />
    </Box>
  );
}

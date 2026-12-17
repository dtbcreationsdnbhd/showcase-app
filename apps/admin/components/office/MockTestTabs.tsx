"use client";

import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useState, type ReactNode } from "react";

type TabId = "questions" | "answers";

export default function MockTestTabs({
  questions,
  answers,
  answerCount,
}: {
  questions: ReactNode;
  answers: ReactNode;
  answerCount: number;
}) {
  const [tab, setTab] = useState<TabId>("questions");

  return (
    <Box>
      <Tabs
        value={tab}
        onChange={(_, next: TabId) => setTab(next)}
        aria-label="Mock test sections"
        sx={{ mb: 2.5, borderBottom: "1px solid #E4E0EE" }}
      >
        <Tab value="questions" label="Questions" id="mock-test-tab-questions" aria-controls="mock-test-panel-questions" sx={{ textTransform: "none", fontWeight: 600 }} />
        <Tab value="answers" label={`Answers (${answerCount})`} id="mock-test-tab-answers" aria-controls="mock-test-panel-answers" sx={{ textTransform: "none", fontWeight: 600 }} />
      </Tabs>
      <Box role="tabpanel" id="mock-test-panel-questions" aria-labelledby="mock-test-tab-questions" hidden={tab !== "questions"}>
        {questions}
      </Box>
      <Box role="tabpanel" id="mock-test-panel-answers" aria-labelledby="mock-test-tab-answers" hidden={tab !== "answers"}>
        {answers}
      </Box>
    </Box>
  );
}

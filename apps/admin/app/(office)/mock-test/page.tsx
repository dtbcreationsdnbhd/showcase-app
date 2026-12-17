import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import ContentFrame from "@/components/office/ContentFrame";
import MockTestTabs from "@/components/office/MockTestTabs";
import QuestionManager from "@/components/office/QuestionManager";
import SubmissionsList from "@/components/office/SubmissionsList";
import { getMockTest } from "@/lib/mock-test";

export default async function MockTestPage() {
  const result = await getMockTest();

  return (
    <ContentFrame
      header={
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
            Review
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Users can submit this review more than once. Each submit is kept.
          </Typography>
        </Box>
      }
    >
      {result.ok ? (
        <MockTestTabs
          answerCount={result.submissions.length}
          questions={<QuestionManager questions={result.questions} />}
          answers={
            <>
              {result.notice ? (
                <Typography variant="body2" color="error" role="alert" sx={{ mb: 1.5 }}>
                  {result.notice}
                </Typography>
              ) : null}
              <SubmissionsList submissions={result.submissions} />
            </>
          }
        />
      ) : (
        <Typography variant="body2" color="error" role="alert" sx={{ maxWidth: 560 }}>
          {result.message}
        </Typography>
      )}
    </ContentFrame>
  );
}

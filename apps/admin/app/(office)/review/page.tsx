import Typography from "@mui/material/Typography";

import ContentFrame from "@/components/office/ContentFrame";
import MockTestTabs from "@/components/office/MockTestTabs";
import QuestionManager from "@/components/office/QuestionManager";
import SubmissionsSearch from "@/components/office/SubmissionsSearch";
import { getMockTest } from "@/lib/mock-test";

export default async function MockTestPage() {
  const result = await getMockTest();

  return (
    <ContentFrame header={<Typography variant="h5">Review</Typography>}>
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
              <SubmissionsSearch submissions={result.submissions} />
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

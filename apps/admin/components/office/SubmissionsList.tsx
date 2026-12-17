import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import type { Submission } from "@/lib/mock-test";
import { formatProjectDate } from "@/lib/projects";

export default function SubmissionsList({ submissions }: { submissions: Submission[] }) {
  if (submissions.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        No one has submitted the test yet.
      </Typography>
    );
  }

  return (
    <Box sx={{ display: "grid", gap: 1 }}>
      {submissions.map((submission) => (
        <Accordion
          key={submission.attemptId}
          disableGutters
          elevation={0}
          sx={{
            border: "1px solid #E6E1F2",
            borderRadius: "12px !important",
            "&::before": { display: "none" },
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between", gap: 2, pr: 1 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{submission.login}</Typography>
              <Typography variant="body2" color="text.secondary">
                {submission.submittedAt ? formatProjectDate(submission.submittedAt) : "—"}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails sx={{ display: "grid", gap: 2, pt: 0 }}>
            {submission.items.map((item, index) => (
              <Box key={item.questionId}>
                <Typography sx={{ fontWeight: 600, fontSize: 14, whiteSpace: "pre-wrap" }}>
                  {index + 1}. {item.prompt}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mt: 0.75, px: 1.5, py: 1, borderRadius: "8px", bgcolor: "#FAF8FF", whiteSpace: "pre-wrap" }}
                >
                  {item.answer}
                </Typography>
              </Box>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}

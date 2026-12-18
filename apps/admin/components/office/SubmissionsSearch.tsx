"use client";

import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import SubmissionsList from "@/components/office/SubmissionsList";
import { filterSubmissions, type Submission } from "@/lib/mock-test-rules";
import { emptyStateSx, muted, searchControlSx, subtle } from "@/lib/ui";

export default function SubmissionsSearch({ submissions }: { submissions: Submission[] }) {
  const [query, setQuery] = useState("");
  const matched = filterSubmissions(submissions, query);

  return (
    <Box>
      {submissions.length > 0 ? (
        <Box component="form" role="search" onSubmit={(event) => event.preventDefault()} sx={{ mb: 2 }}>
          <TextField
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search answers by account"
            hiddenLabel
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": searchControlSx,
              "& .MuiOutlinedInput-input": {
                fontSize: 14,
                "&::placeholder": { color: subtle, opacity: 1 },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 18, color: muted }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      ) : null}
      {submissions.length > 0 && matched.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ ...emptyStateSx, mx: 0, mb: 0 }}>
          No matching answers.
        </Typography>
      ) : (
        <SubmissionsList submissions={matched} />
      )}
    </Box>
  );
}

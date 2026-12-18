"use client";

import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { useEffect, useState } from "react";

import { useInquiryPending } from "@/components/office/InquiryPending";
import { projectPageHref } from "@/lib/project-filters";
import { muted, searchControlSx, subtle } from "@/lib/ui";

export default function ProjectSearch({
  query,
  pageSize,
}: {
  query: string;
  pageSize: number;
}) {
  const { replace } = useInquiryPending();
  const [value, setValue] = useState(query);
  const [previousQuery, setPreviousQuery] = useState(query);

  if (query !== previousQuery) {
    setPreviousQuery(query);
    if (query !== value.trim()) setValue(query);
  }

  useEffect(() => {
    const next = value.trim();
    if (next === query) return;

    const timer = window.setTimeout(() => {
      replace(projectPageHref(1, next, pageSize));
    }, 300);

    return () => window.clearTimeout(timer);
  }, [pageSize, query, replace, value]);

  return (
    <Box
      component="form"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        replace(projectPageHref(1, value.trim(), pageSize));
      }}
      sx={{ mt: 2.5 }}
    >
      <TextField
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search"
        aria-label="Search projects"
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
  );
}

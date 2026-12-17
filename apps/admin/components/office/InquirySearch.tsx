"use client";

import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";

import { useInquiryPending } from "@/components/office/InquiryPending";

import { inquiryPageHref, type InquiryQuery } from "@/lib/inquiry-filters";
import { muted, searchControlSx, subtle } from "@/lib/ui";

export default function InquirySearch({
  filters,
  pageSize,
}: {
  filters: InquiryQuery;
  pageSize: number;
}) {
  const { replace } = useInquiryPending();
  const [value, setValue] = useState(filters.query);
  const [previousQuery, setPreviousQuery] = useState(filters.query);

  if (filters.query !== previousQuery) {
    setPreviousQuery(filters.query);
    if (filters.query !== value.trim()) setValue(filters.query);
  }

  useEffect(() => {
    const next = value.trim();
    if (next === filters.query) return;

    const timer = window.setTimeout(() => {
      replace(inquiryPageHref(1, { query: next, source: "" }, pageSize));
    }, 300);

    return () => window.clearTimeout(timer);
  }, [filters.query, pageSize, replace, value]);

  return (
    <Box component="section">
      <Typography variant="h5">Inquiries</Typography>
      <Box
        component="form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          replace(inquiryPageHref(1, { query: value.trim(), source: "" }, pageSize));
        }}
        sx={{ mt: 2.5 }}
      >
        <TextField
          name="q"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search"
          aria-label="Search form submissions"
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
    </Box>
  );
}

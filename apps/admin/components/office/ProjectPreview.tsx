"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { cardBorder, cornerRadius, focusRing, ink, muted, wash } from "@/lib/ui";

const WEB_ORIGIN = process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";

const OPTIONS = [
  { id: "en", label: "EN" },
  { id: "zh", label: "中文" },
] as const;

type PreviewLocale = (typeof OPTIONS)[number]["id"];

export default function ProjectPreview({ id, name }: { id: string; name: string }) {
  const [locale, setLocale] = useState<PreviewLocale>("en");
  const src =
    locale === "zh" ? `${WEB_ORIGIN}/zh/preview/${id}` : `${WEB_ORIGIN}/preview/${id}`;

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
        <Typography
          component="h2"
          sx={{
            m: 0,
            fontSize: 15,
            fontWeight: 600,
            color: ink,
          }}
        >
          Preview
        </Typography>
        <Box
          role="group"
          aria-label="Preview language"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            p: 0.5,
            borderRadius: cornerRadius,
            border: cardBorder,
            bgcolor: wash,
          }}
        >
          {OPTIONS.map((option) => {
            const active = option.id === locale;
            return (
              <Box
                key={option.id}
                component="button"
                type="button"
                aria-pressed={active}
                onClick={() => setLocale(option.id)}
                sx={{
                  border: 0,
                  px: 1.5,
                  height: 28,
                  borderRadius: "6px",
                  bgcolor: active ? "#fff" : "transparent",
                  boxShadow: active ? "0 1px 2px rgba(0, 0, 0, 0.08)" : "none",
                  cursor: "pointer",
                  font: "inherit",
                  fontSize: 13,
                  fontWeight: active ? 600 : 500,
                  color: active ? ink : muted,
                  fontFamily: option.id === "zh" ? '"PingFang SC", "Microsoft YaHei", sans-serif' : "inherit",
                  "&:hover": { color: ink },
                  "&:focus-visible": focusRing,
                }}
              >
                {option.label}
              </Box>
            );
          })}
        </Box>
      </Box>
      <Box
        sx={{
          width: "100%",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          borderRadius: cornerRadius,
          border: cardBorder,
          bgcolor: ink,
        }}
      >
        <Box
          key={locale}
          component="iframe"
          title={`${name} on the ${locale === "zh" ? "Chinese" : "English"} website`}
          src={src}
          sx={{ display: "block", width: "100%", height: "100%", border: 0 }}
        />
      </Box>
    </Box>
  );
}

import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { GOLD_INK, goldButtonSx } from "@/lib/gold-theme";

export default function PillButton({
  children,
  href = "#",
  width,
  height = 52,
  fontSize = 18,
  fontFamily,
  arrowSize = 40,
  arrowUpRight = false,
  target,
  rel,
}: {
  children: ReactNode;
  href?: string;
  width?: number;
  height?: number;
  fontSize?: number;
  fontFamily?: string;
  arrowSize?: number;
  arrowUpRight?: boolean;
  target?: string;
  rel?: string;
}) {
  return (
    <Box
      component="a"
      href={href}
      target={target}
      rel={rel}
      className="hover-grow"
      sx={{
        boxSizing: "border-box",
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: width ?? "auto",
        height,
        pl: "20px",
        pr: "6px",
        ...goldButtonSx,
        borderRadius: "9999px",
        textDecoration: "none",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "12px",
          height: arrowSize,
        }}
      >
        <Box
          component="span"
          sx={{
            fontFamily:
              fontFamily ??
              'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
            fontStyle: "normal",
            fontWeight: 600,
            fontSize,
            lineHeight: "22px",
            color: GOLD_INK,
            whiteSpace: "nowrap",
          }}
        >
          {children}
        </Box>
        <Box
          aria-hidden
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: arrowSize,
            height: arrowSize,
            boxSizing: "border-box",
            background: GOLD_INK,
            borderRadius: "99px",
            flexShrink: 0,
          }}
        >
          <Box
            component="svg"
            viewBox="0 0 16 16"
            sx={{
              width: Math.round(arrowSize * 0.4),
              height: Math.round(arrowSize * 0.4),
              display: "block",
              transform: arrowUpRight ? "rotate(-45deg)" : "none",
            }}
          >
            <path
              d="M2 8h10.5M9.2 3.8 13.8 8 9.2 12.2"
              fill="none"
              stroke="#FFD866"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import type {
  SolutionIcon,
  SolutionStepIcon as StepIconName,
} from "@/lib/landing-content";

export const SOLUTION_GOLD = "#F8B33A";

const CARD_ICONS: Record<SolutionIcon, ReactNode> = {
  film: (
    <>
      <rect x="6" y="20" width="36" height="22" rx="3" />
      <path d="M6 20l3-10 33 0-3 10M15 10l-3 10M25 10l-3 10M35 10l-3 10" />
      <path d="M21 26v10l8-5z" />
    </>
  ),
  target: (
    <>
      <circle cx="22" cy="26" r="16" />
      <circle cx="22" cy="26" r="9" />
      <circle cx="22" cy="26" r="2.5" />
      <path d="M22 26L40 8M33 8h7v7" />
    </>
  ),
  landing: (
    <>
      <rect x="4" y="8" width="38" height="28" rx="3" />
      <path d="M4 15h38M9 11.5h1M13 11.5h1M10 30l7-7 5 4 5-5 6 6" />
      <path d="M32 28l12 5-5 2-2 5z" />
    </>
  ),
  bot: (
    <>
      <rect x="8" y="18" width="28" height="22" rx="6" />
      <circle cx="17" cy="29" r="2" />
      <circle cx="27" cy="29" r="2" />
      <path d="M22 18v-5M4 26v6M40 26v6" />
      <path d="M30 4h14v9h-8l-3 3v-3h-3z" />
    </>
  ),
  chart: (
    <>
      <rect x="4" y="8" width="38" height="28" rx="3" />
      <path d="M11 30v-5M17 30v-9M23 30v-6" />
      <circle cx="32" cy="27" r="5" />
      <path d="M36 31l6 6" />
    </>
  ),
  code: (
    <>
      <rect x="4" y="8" width="34" height="28" rx="3" />
      <path d="M4 15h34M15 21l-4 4 4 4M25 21l4 4-4 4M22 20l-3 10" />
      <circle cx="38" cy="37" r="5" />
      <path d="M38 30v2M38 42v2M31 37h2M43 37h2" />
    </>
  ),
};

const STEP_ICONS: Record<StepIconName, ReactNode> = {
  megaphone: (
    <path d="M3 9v6h4l8 5V4L7 9zM18 8a5 5 0 010 8M7 15l2 6h3l-1.5-5" />
  ),
  cursor: (
    <>
      <path d="M10 10l10 4-4 1.5L14.5 20z" />
      <path d="M7 3v3M2 8h3M3.5 4.5l2 2M12 4.5l-2 2" />
    </>
  ),
  bars: <path d="M5 20v-5M10 20v-9M15 20v-12M20 20V4" />,
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
};

const strokeSx = {
  flexShrink: 0,
  fill: "none",
  stroke: SOLUTION_GOLD,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function SolutionCardIcon({
  name,
  size,
}: {
  name: SolutionIcon;
  size: number;
}) {
  return (
    <Box
      component="svg"
      viewBox="0 0 48 48"
      aria-hidden
      sx={{
        ...strokeSx,
        width: size,
        height: size,
        strokeWidth: 2.4,
        filter: "drop-shadow(0 0 8px rgba(255, 176, 72, 0.45))",
      }}
    >
      {CARD_ICONS[name]}
    </Box>
  );
}

export function SolutionStepIcon({
  name,
  size,
}: {
  name: StepIconName;
  size: number;
}) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      sx={{ ...strokeSx, width: size, height: size, strokeWidth: 2.2 }}
    >
      {STEP_ICONS[name]}
    </Box>
  );
}

import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import type { ServiceIcon } from "@/lib/landing-nav";

const PATHS: Record<ServiceIcon, ReactNode> = {
  send: (
    <>
      <path d="M21 3 10 14" />
      <path d="M21 3 14.5 21 10 14 3 9.5 21 3Z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </>
  ),
  character: (
    <>
      <circle cx="11" cy="9" r="3.5" />
      <path d="M4 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
      <path d="m19 2.5.7 1.6 1.6.7-1.6.7L19 7.1l-.7-1.6-1.6-.7 1.6-.7.7-1.6Z" />
    </>
  ),
  drama: (
    <>
      <rect x="3" y="10" width="18" height="10" rx="2" />
      <path d="m3 10 16.5-4.5.7 2.6L3 10" />
      <path d="m8.5 8.5 1.6-3M13.5 7.2l1.6-3" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l11-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  adult: (
    <>
      <circle cx="12" cy="12" r="9" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="sans-serif"
      >
        18+
      </text>
    </>
  ),
};

export default function MenuGlyph({
  name,
  size = 24,
}: {
  name: ServiceIcon;
  size?: number;
}) {
  return (
    <Box
      component="svg"
      className="services-item-icon"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      sx={{
        flexShrink: 0,
        width: size,
        height: size,
        color: "rgba(255, 255, 255, 0.55)",
        transition: "color 0.15s ease, transform 0.15s ease",
      }}
    >
      {PATHS[name]}
    </Box>
  );
}

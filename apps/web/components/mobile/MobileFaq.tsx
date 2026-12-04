"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useId, useState } from "react";
import { usePathname } from "next/navigation";
import { faqCopy, type FaqItem } from "@/lib/landing-content";
import { GLASS_SHADOW, GOLD_RIM, GOLD_TEXT, goldTextSx } from "@/lib/gold-theme";
import { CJK_FONT, type Locale } from "@/lib/locale";
import { MOBILE_HERO_HEIGHT, mobileAnchorId } from "@/lib/landing-layout-mobile";

/** Same wash the hero lays over its stage. */
const SHADE = "rgba(30, 4, 16, 0.45)";
/** Climbs into the Why Choose feather, then fades in over the same short band as the cards section. */
const CLIMB = 100;
const TOP_FADE = 48;
const TOP_FADE_MASK = `linear-gradient(to bottom, transparent 0px, #000 ${TOP_FADE}px, #000 calc(100% - 110px), transparent 100%)`;

const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;

function groupOffsets(groups: readonly { items: readonly unknown[] }[]) {
  return groups.map((_, index) =>
    groups.slice(0, index).reduce((sum, group) => sum + group.items.length, 0),
  );
}

function PlusIcon({ open }: { open: boolean }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      sx={{
        width: 18,
        height: 18,
        flexShrink: 0,
        display: "block",
        transform: open ? "rotate(45deg)" : "none",
        transition: "transform 0.3s ease",
      }}
    >
      <path
        d="M12 4v16M4 12h16"
        fill="none"
        stroke={open ? "#FFD866" : "rgba(255, 255, 255, 0.7)"}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Box>
  );
}

function Answer({ item, face }: { item: FaqItem; face: { fontFamily: string } }) {
  const textSx = {
    ...face,
    m: 0,
    fontWeight: 500,
    fontSize: 14,
    lineHeight: "160%",
    color: "rgba(255, 255, 255, 0.9)",
  } as const;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "8px", px: "16px", pb: "16px" }}>
      {item.answer ? <Typography sx={textSx}>{item.answer}</Typography> : null}
      {item.points ? (
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
          {item.points.map((point) => (
            <Box
              key={point.label}
              component="li"
              sx={{
                ...textSx,
                position: "relative",
                pl: "14px",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  top: "0.55em",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: GOLD_TEXT,
                },
              }}
            >
              <Box component="strong" sx={{ color: "#fff", fontWeight: 600 }}>
                {point.label}:
              </Box>{" "}
              {point.text}
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
  );
}

export default function MobileFaq({ heroSrc }: { heroSrc: string | null }) {
  const baseId = useId();
  const pathname = usePathname();
  const locale: Locale = pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
  const copy = faqCopy(locale);
  const face = locale === "zh" ? { fontFamily: CJK_FONT } : barlow;
  const offsets = groupOffsets(copy.groups);
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const items = copy.groups[group].items;

  return (
    <Box
      component="section"
      id={mobileAnchorId("faq")}
      sx={{
        position: "relative",
        width: "100%",
        minHeight: MOBILE_HERO_HEIGHT,
        mt: `-${CLIMB}px`,
        maskImage: TOP_FADE_MASK,
        WebkitMaskImage: TOP_FADE_MASK,
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 0,
          height: MOBILE_HERO_HEIGHT,
          pointerEvents: "none",
          backgroundImage: heroSrc
            ? `linear-gradient(${SHADE}, ${SHADE}), url("${heroSrc}")`
            : SHADE,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      />
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          mt: `-${MOBILE_HERO_HEIGHT}px`,
          minHeight: MOBILE_HERO_HEIGHT,
          px: "22px",
          pt: "180px",
          pb: "56px",
          ...face,
        }}
      >
        <Typography
          component="h2"
          className="solutions-title-3d"
          sx={{ m: 0, fontWeight: 700, fontSize: 40, lineHeight: 1, ...goldTextSx, ...face }}
        >
          {copy.title}
        </Typography>
        <Typography
          sx={{
            m: 0,
            mt: "12px",
            maxWidth: 320,
            fontWeight: 500,
            fontSize: 15,
            lineHeight: 1.45,
            color: "rgba(255, 255, 255, 0.72)",
            ...face,
          }}
        >
          {copy.subtitle}
        </Typography>

        <Box
          role="tablist"
          aria-label={copy.topicsLabel}
          sx={{
            display: "flex",
            gap: "8px",
            mt: "28px",
            overflowX: "auto",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {copy.groups.map((item, index) => {
            const active = index === group;
            return (
              <Box
                key={item.title}
                component="button"
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={active}
                aria-controls={`${baseId}-panel`}
                onClick={() => {
                  setGroup(index);
                  setOpen(0);
                }}
                sx={{
                  ...face,
                  flexShrink: 0,
                  border: 0,
                  borderRadius: "999px",
                  px: "14px",
                  py: "8px",
                  cursor: "pointer",
                  appearance: "none",
                  fontWeight: 700,
                  fontSize: 13,
                  lineHeight: 1.2,
                  color: active ? "#4A0A1E" : "rgba(255,255,255,0.78)",
                  background: active ? GOLD_TEXT : "rgba(255, 214, 128, 0.1)",
                  boxShadow: active ? "0 0 0 1px #FFE7A3" : "none",
                }}
              >
                {item.title}
              </Box>
            );
          })}
        </Box>

        <Box
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${group}`}
          sx={{ display: "flex", flexDirection: "column", gap: "10px", mt: "18px" }}
        >
          {items.map((item, index) => {
            const isOpen = open === index;
            const answerId = `${baseId}-answer-${group}-${index}`;
            const number = String(offsets[group] + index + 1).padStart(2, "0");
            return (
              <Box
                key={item.question}
                sx={{
                  border: "1px solid",
                  borderColor: isOpen ? GOLD_RIM : "rgba(255, 214, 128, 0.22)",
                  borderRadius: "14px",
                  background: isOpen ? "rgba(20, 6, 14, 0.82)" : "rgba(20, 6, 14, 0.45)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  boxShadow: isOpen ? GLASS_SHADOW : "none",
                }}
              >
                <Box
                  component="button"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpen(isOpen ? null : index)}
                  sx={{
                    ...face,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    py: "14px",
                    px: "14px",
                    border: 0,
                    bgcolor: "transparent",
                    textAlign: "left",
                    cursor: "pointer",
                    appearance: "none",
                    color: "#fff",
                  }}
                >
                  <Box component="span" sx={{ width: 24, flexShrink: 0, fontWeight: 700, fontSize: 13, color: "#FFD866" }}>
                    {number}
                  </Box>
                  <Box component="span" sx={{ flex: 1, fontWeight: 600, fontSize: 15, lineHeight: 1.35, color: "#FFD866" }}>
                    {item.question}
                  </Box>
                  <PlusIcon open={isOpen} />
                </Box>
                <Box
                  id={answerId}
                  role="region"
                  aria-hidden={!isOpen}
                  sx={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: "grid-template-rows 0.35s ease",
                    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                  }}
                >
                  <Box sx={{ overflow: "hidden", minHeight: 0 }}>
                    <Answer item={item} face={face} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

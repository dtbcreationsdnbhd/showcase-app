"use client";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { useLayoutEffect, useRef, useState } from "react";

import { isVideoUrl } from "@/lib/project-media";
import { cardBorder, ink, scrim, wash } from "@/lib/ui";

const VISIBLE = 4;
const GAP = 12;

export default function DetailMediaRail({
  items,
}: {
  items: { url: string; label: string }[];
}) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const maxIndex = Math.max(0, items.length - VISIBLE);
  const canSlide = maxIndex > 0;

  useLayoutEffect(() => {
    const el = windowRef.current;
    if (!el) return;
    const measure = () => {
      const next = (el.clientWidth + GAP) / VISIBLE;
      setStep((current) => (Math.abs(current - next) < 0.5 ? current : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  function nudge(direction: -1 | 1) {
    setIndex((current) => Math.min(maxIndex, Math.max(0, current + direction)));
  }

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, width: "100%" }}>
      {canSlide ? (
        <RailArrow
          direction="prev"
          disabled={index === 0}
          onClick={() => nudge(-1)}
        />
      ) : null}
      <Box
        ref={windowRef}
        sx={{
          flex: "1 1 auto",
          minWidth: 0,
          overflow: "hidden",
          containerType: "inline-size",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: `${GAP}px`,
            width: "max-content",
            transform: step > 0 ? `translateX(-${index * step}px)` : undefined,
            transition: "transform 280ms ease",
          }}
        >
          {items.map((photo) => (
            <DetailCard key={`${photo.label}-${photo.url}`} url={photo.url} label={photo.label} />
          ))}
        </Box>
      </Box>
      {canSlide ? (
        <RailArrow
          direction="next"
          disabled={index >= maxIndex}
          onClick={() => nudge(1)}
        />
      ) : null}
    </Box>
  );
}

function DetailCard({ url, label }: { url: string; label: string }) {
  const frame = {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    bgcolor: "#111",
    display: "block",
  };

  return (
    <Box
      sx={{
        position: "relative",
        flex: "0 0 auto",
        width: `calc((100cqi - ${(VISIBLE - 1) * GAP}px) / ${VISIBLE})`,
        aspectRatio: "3 / 2",
        borderRadius: "8px",
        overflow: "hidden",
        bgcolor: "#111",
      }}
    >
      {isVideoUrl(url) ? (
        <Box component="video" src={url} controls playsInline preload="metadata" sx={frame} />
      ) : (
        <Box component="img" src={url} alt="" sx={frame} />
      )}
      <Box
        sx={{
          position: "absolute",
          top: 8,
          left: 8,
          px: 0.75,
          height: 22,
          display: "inline-flex",
          alignItems: "center",
          borderRadius: "999px",
          bgcolor: scrim,
          color: "#fff",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.02em",
          pointerEvents: "none",
        }}
      >
        {label}
      </Box>
    </Box>
  );
}

function RailArrow({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const isPrev = direction === "prev";
  return (
    <IconButton
      type="button"
      aria-label={isPrev ? "Previous detail media" : "Next detail media"}
      disabled={disabled}
      onClick={onClick}
      sx={{
        flexShrink: 0,
        width: 36,
        height: 36,
        border: cardBorder,
        borderRadius: "50%",
        bgcolor: "#fff",
        color: ink,
        "&:hover": { bgcolor: wash },
        "&.Mui-disabled": { opacity: 0.35 },
      }}
    >
      {isPrev ? <ChevronLeftIcon sx={{ fontSize: 20 }} /> : <ChevronRightIcon sx={{ fontSize: 20 }} />}
    </IconButton>
  );
}

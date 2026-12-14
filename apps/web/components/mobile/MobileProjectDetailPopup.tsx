"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/landing/BrandLogo";
import { FeatureIcon } from "@/components/landing/ProjectDetailPopup";
import ShowcaseMedia from "@/components/landing/ShowcaseMedia";
import { useTelegramHref } from "@/components/landing/TelegramHref";
import { useMobileSheet } from "@/components/mobile/use-mobile-sheet";
import { GOLD_INK, GOLD_SOLID, GOLD_TEXT, GOLD_TEXT_GLOW, goldButtonSx } from "@/lib/gold-theme";
import { MOBILE_BREAKPOINT } from "@/lib/landing-layout-mobile";
import { CJK_FONT, sheetCopy, type Locale } from "@/lib/locale";
import { isVideoUrl } from "@/lib/project-media";
import {
  landingPageUrl,
  projectGalleryMedia,
  visibleSiteLinks,
  type ShowcaseProject,
} from "@/lib/projects";

/** Shown until a project is saved with its own popup copy. Same stand-in as the web popup. */
const SAMPLE_SHEET = {
  subtitle: "Search Growth Solutions for Long-Term Visibility.",
  features: [
    { label: "Keyword Research", icon: "search" as const },
    { label: "On-Page SEO", icon: "gear" as const },
    { label: "Content Creation", icon: "doc" as const },
    { label: "Backlink Building", icon: "link" as const },
    { label: "SEO Reporting", icon: "chart" as const },
    { label: "Expert Consultation", icon: "headset" as const },
  ],
  whyIt:
    "Paid ads can bring quick visibility, but long-term growth needs more than advertising alone. Without a strong Google presence, potential customers may find your competitors instead.",
  howWeHelp:
    "We help businesses increase their Google visibility and attract relevant organic traffic through strategic keyword research, on-page optimization, quality content, and backlink building. With customized strategies and weekly reporting, we support sustainable growth and reduce reliance on paid advertising.",
  ctaText: "Get Your Free SEO Audit",
  footerText: "Build Visibility. Drive Traffic. Grow Your Business.",
};

const barlow = {
  fontFamily: 'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;

const GOLD = "#F6C15A";
const VISIBLE_THUMBS = 4;

export default function MobileProjectDetailPopup({
  project,
  onClose,
}: {
  project: ShowcaseProject | null;
  onClose: () => void;
}) {
  const open = project !== null;
  const { present, shown, reduced } = useMobileSheet(open);
  const pathname = usePathname();
  const telegramHref = useTelegramHref();
  const locale: Locale = pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
  const labels = sheetCopy(locale);
  const face = locale === "zh" ? { fontFamily: CJK_FONT } : null;
  const [slide, setSlide] = useState(0);
  const [thumbWindow, setThumbWindow] = useState(0);

  useEffect(() => {
    setSlide(0);
    setThumbWindow(0);
  }, [project?.id]);

  useEffect(() => {
    if (!present) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const media = window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT}px)`);
    const onBreakpointChange = () => {
      if (media.matches) onClose();
    };
    media.addEventListener("change", onBreakpointChange);
    onBreakpointChange();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onBreakpointChange);
    };
  }, [present, onClose]);

  if (!present || !project || typeof document === "undefined") return null;

  const hasSheet =
    Boolean(project.subtitle || project.whyIt || project.howWeHelp || project.ctaText || project.footerText) ||
    project.features.length > 0;
  const sheet = hasSheet ? project : { ...project, ...SAMPLE_SHEET };
  const mainSrc = project.mainImageUrl.trim();
  const details = mainSrc
    ? projectGalleryMedia(project).media.filter((url) => url !== mainSrc)
    : [];
  const media = mainSrc ? [mainSrc, ...details] : [];
  const imageSrc = media[slide] ?? null;
  const canSlide = media.length > 1;
  const siteLinks = visibleSiteLinks(project.siteLinks);
  const buttonUrl = landingPageUrl(project.buttonUrl);

  function goTo(index: number) {
    if (media.length < 1) return;
    const next = ((index % media.length) + media.length) % media.length;
    setSlide(next);
    const detailIndex = mainSrc ? next - 1 : next;
    if (detailIndex < 0) return;
    setThumbWindow((current) => {
      if (detailIndex < current) return detailIndex;
      if (detailIndex >= current + VISIBLE_THUMBS) return detailIndex - VISIBLE_THUMBS + 1;
      return current;
    });
  }

  const maxThumbWindow = Math.max(0, details.length - VISIBLE_THUMBS);
  const thumbSlice = details.slice(thumbWindow, thumbWindow + VISIBLE_THUMBS);

  return createPortal(
    <div
      className="mobile-portal-root"
      style={{ position: "fixed", inset: 0, zIndex: 220 }}
    >
      <Box
        onClick={onClose}
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: "16px",
          boxSizing: "border-box",
          bgcolor: "rgba(34, 6, 15, 0.45)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          opacity: shown ? 1 : 0,
          transition: reduced ? "none" : "opacity 280ms ease",
        }}
      >
        <Box
          id="mobile-project-detail"
          role="dialog"
          aria-modal
          aria-labelledby="mobile-project-detail-title"
          onClick={(event) => event.stopPropagation()}
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            width: "100%",
            maxWidth: 420,
            maxHeight: "100%",
            boxSizing: "border-box",
            bgcolor: "rgba(22, 9, 4, 0.42)",
            backdropFilter: "blur(22px) saturate(1.4)",
            WebkitBackdropFilter: "blur(22px) saturate(1.4)",
            border: "1.5px solid rgba(255, 196, 92, 0.92)",
            boxShadow: "0 0 28px rgba(255, 150, 30, 0.38), inset 0 0 48px rgba(255, 140, 20, 0.08)",
            borderRadius: "22px",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: "16px",
              pt: "14px",
              pb: "10px",
              pointerEvents: "none",
            }}
          >
            <Box
              aria-hidden
              sx={{
                position: "absolute",
                inset: 0,
                background: "rgba(72, 28, 44, 0.34)",
                backdropFilter: "blur(18px) saturate(1.5)",
                WebkitBackdropFilter: "blur(18px) saturate(1.5)",
                boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.16)",
                maskImage: "linear-gradient(180deg, #000 0%, #000 55%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 55%, transparent 100%)",
              }}
            />
            <Box sx={{ pointerEvents: "auto" }}>
              <BrandLogo src="/landing/logo_v1.png" markHeight={28} />
            </Box>
            <Box
              component="button"
              type="button"
              aria-label="Close"
              onClick={onClose}
              sx={{
                width: 32,
                height: 32,
                p: 0,
                border: "1.5px solid rgba(255, 196, 92, 0.9)",
                borderRadius: "50%",
                bgcolor: "rgba(20, 8, 4, 0.35)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                boxShadow: "0 0 12px rgba(255, 160, 40, 0.35)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "auto",
              }}
            >
              <Box component="svg" viewBox="0 0 16 16" aria-hidden sx={{ width: 14, height: 14, display: "block" }}>
                <path d="M3 3 13 13M13 3 3 13" fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              overscrollBehavior: "contain",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
              px: "16px",
              pt: "56px",
              pb: "20px",
            }}
          >
            {mainSrc ? (
            <>
            <Box sx={{ position: "relative", width: "100%" }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  overflow: "hidden",
                  bgcolor: "transparent",
                  border: "1.5px solid rgba(255, 196, 92, 0.85)",
                  boxShadow: "0 0 18px rgba(255, 160, 40, 0.28)",
                  borderRadius: "14px",
                }}
              >
                {imageSrc ? (
                  <ShowcaseMedia
                    src={imageSrc}
                    alt={project.name}
                    sizes="100vw"
                    objectFit="contain"
                    playOnClick={isVideoUrl(imageSrc)}
                  />
                ) : null}
              </Box>
              {canSlide ? (
                <>
                  <Arrow direction="prev" onClick={() => goTo(slide - 1)} />
                  <Arrow direction="next" onClick={() => goTo(slide + 1)} />
                </>
              ) : null}
            </Box>

            {details.length > 0 ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: "6px", mt: "16px" }}>
                {details.length > VISIBLE_THUMBS ? (
                  <Arrow
                    direction="prev"
                    inline
                    disabled={thumbWindow === 0}
                    label="Scroll thumbnails back"
                    onClick={() => setThumbWindow((current) => Math.max(0, current - 1))}
                  />
                ) : null}
                <Box sx={{ flex: 1, display: "flex", gap: "8px", minWidth: 0 }}>
                  {thumbSlice.map((src, offset) => {
                    const detailIndex = thumbWindow + offset;
                    const mediaIndex = mainSrc ? detailIndex + 1 : detailIndex;
                    return (
                      <Box
                        key={`${src}-${detailIndex}`}
                        component="button"
                        type="button"
                        aria-label={`Media ${detailIndex + 1}`}
                        onClick={() => goTo(mediaIndex)}
                        sx={{
                          position: "relative",
                          flex: "0 0 auto",
                          width: "calc((100% - 24px) / 4)",
                          aspectRatio: "3 / 2",
                          p: 0,
                          overflow: "hidden",
                          borderRadius: "8px",
                          cursor: "pointer",
                          bgcolor: "#120804",
                          border: mediaIndex === slide ? `1.5px solid ${GOLD}` : "1.5px solid rgba(255, 196, 92, 0.35)",
                        }}
                      >
                        <ShowcaseMedia src={src} alt="" sizes="80px" objectFit="contain" autoPlay={false} />
                      </Box>
                    );
                  })}
                </Box>
                {details.length > VISIBLE_THUMBS ? (
                  <Arrow
                    direction="next"
                    inline
                    disabled={thumbWindow >= maxThumbWindow}
                    label="Scroll thumbnails forward"
                    onClick={() => setThumbWindow((current) => Math.min(maxThumbWindow, current + 1))}
                  />
                ) : null}
              </Box>
            ) : null}
            </>
            ) : null}

            <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", mt: "18px" }}>
              <Box>
                <Label locale={locale}>{labels.productName}</Label>
                <Typography
                  id="mobile-project-detail-title"
                  component="h2"
                  sx={{
                    ...barlow,
                    m: 0,
                    mt: "4px",
                    fontWeight: 700,
                    fontSize: 28,
                    lineHeight: "34px",
                    backgroundImage: GOLD_TEXT,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: GOLD_TEXT_GLOW,
                    overflowWrap: "anywhere",
                  }}
                >
                  {sheet.name}
                </Typography>
                {sheet.subtitle ? (
                  <Typography sx={{ ...barlow, ...face, m: 0, mt: "6px", fontSize: 14, lineHeight: 1.5, color: "rgba(255,255,255,0.88)" }}>
                    {sheet.subtitle}
                  </Typography>
                ) : null}
              </Box>

              {sheet.features.length > 0 ? (
                <Box>
                  <Label locale={locale}>{labels.keyFeatures}</Label>
                  <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", mt: "8px" }}>
                    {sheet.features.map((feature, index) => (
                      <Box
                        key={`${feature.icon}-${feature.label}-${index}`}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          minWidth: 0,
                          px: "10px",
                          py: "7px",
                          border: "1px solid rgba(255, 196, 92, 0.55)",
                          borderRadius: "999px",
                          bgcolor: "rgba(40, 16, 6, 0.55)",
                        }}
                      >
                        <FeatureIcon name={feature.icon} size={16} />
                        <Typography sx={{ ...barlow, m: 0, fontSize: 12, lineHeight: 1.2, color: "#FFFFFF" }}>
                          {feature.label}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ) : null}

              {sheet.whyIt ? (
                <Box>
                  <Label locale={locale}>{labels.whyYouNeedIt}</Label>
                  <Typography sx={{ ...barlow, ...face, m: 0, mt: "6px", fontSize: 14, lineHeight: 1.55, color: "#FFFFFF", whiteSpace: "pre-wrap" }}>
                    {sheet.whyIt}
                  </Typography>
                </Box>
              ) : null}

              {sheet.howWeHelp ? (
                <Box>
                  <Label locale={locale}>{labels.howWeHelp}</Label>
                  <Typography sx={{ ...barlow, ...face, m: 0, mt: "6px", fontSize: 14, lineHeight: 1.55, color: "#FFFFFF", whiteSpace: "pre-wrap" }}>
                    {sheet.howWeHelp}
                  </Typography>
                </Box>
              ) : null}

              {siteLinks.length > 0 ? (
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
                  <Label locale={locale}>{labels.visitSite}</Label>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                    {siteLinks.map((link, index) => (
                      <Box
                        key={`${link.href}-${index}`}
                        component="a"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 40,
                          px: "18px",
                          borderRadius: "999px",
                          textDecoration: "none",
                          whiteSpace: "nowrap",
                          ...goldButtonSx,
                          ...barlow,
                          ...face,
                          fontWeight: 600,
                          fontSize: 15,
                          color: GOLD_INK,
                        }}
                      >
                        {link.label}
                      </Box>
                    ))}
                  </Box>
                </Box>
              ) : null}

              {sheet.ctaText || sheet.footerText ? (
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", pt: "4px" }}>
                  {sheet.ctaText ? (
                    <Box
                      component="a"
                      href={buttonUrl ?? telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        height: 44,
                        px: "22px",
                        borderRadius: "999px",
                        textDecoration: "none",
                        ...goldButtonSx,
                        ...barlow,
                        ...face,
                        fontWeight: 600,
                        fontSize: 15,
                        color: GOLD_INK,
                      }}
                    >
                      {sheet.ctaText}
                      <Box component="span" aria-hidden>→</Box>
                    </Box>
                  ) : null}
                  {sheet.footerText ? (
                    <Typography sx={{ ...barlow, ...face, m: 0, textAlign: "center", fontSize: 13, color: "rgba(255, 220, 160, 0.78)" }}>
                      {sheet.footerText}
                    </Typography>
                  ) : null}
                </Box>
              ) : null}
            </Box>
          </Box>
        </Box>
      </Box>
    </div>,
    document.body,
  );
}

function Label({ children, locale }: { children: string; locale: Locale }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <Box sx={{ width: 3, height: 16, borderRadius: 2, background: GOLD_SOLID, flexShrink: 0 }} />
      <Typography
        sx={{
          ...(locale === "zh" ? { fontFamily: CJK_FONT } : barlow),
          m: 0,
          fontWeight: 600,
          fontSize: 14,
          letterSpacing: "0.04em",
          color: GOLD,
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}

function Arrow({
  direction,
  onClick,
  inline = false,
  disabled = false,
  label,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  inline?: boolean;
  disabled?: boolean;
  label?: string;
}) {
  const prev = direction === "prev";
  return (
    <Box
      component="button"
      type="button"
      aria-label={label ?? (prev ? "Previous" : "Next")}
      disabled={disabled}
      onClick={onClick}
      sx={{
        position: inline ? "relative" : "absolute",
        top: inline ? undefined : "50%",
        left: inline ? undefined : prev ? 8 : "auto",
        right: inline ? undefined : prev ? "auto" : 8,
        transform: inline ? undefined : "translateY(-50%)",
        zIndex: inline ? undefined : 3,
        flexShrink: 0,
        width: 28,
        height: 28,
        p: 0,
        border: inline ? "1px solid rgba(255, 255, 255, 0.18)" : 0,
        borderRadius: "50%",
        bgcolor: "rgba(20, 8, 4, 0.55)",
        color: "#FFFFFF",
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.35 : 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box component="svg" viewBox="0 0 16 16" aria-hidden sx={{ width: 14, height: 14, display: "block" }}>
        <path
          d={prev ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Box>
    </Box>
  );
}

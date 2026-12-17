"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useCallback, useState } from "react";
import { signOutAccount } from "@/app/review/actions";
import BrandLogo from "@/components/landing/BrandLogo";
import { usePathname } from "next/navigation";
import LanguageSwitch from "@/components/landing/LanguageSwitch";
import MobileMenu from "@/components/mobile/MobileMenu";
import { GOLD_INK, goldButtonSx } from "@/lib/gold-theme";
import { chromeCopy, type Locale } from "@/lib/locale";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import {
  MOBILE_NAV_HEIGHT,
  mobileAnchorId,
} from "@/lib/landing-layout-mobile";
import type { ShowcaseProject } from "@/lib/projects";

const headerFont = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
  fontStyle: "normal",
  fontWeight: 500,
} as const;

/** Three bars fold into a cross. One box, so the swap is a move instead of a cut. */
function MenuIcon({ open }: { open: boolean }) {
  const reduced = usePrefersReducedMotion();
  const line = {
    fill: "none",
    stroke: "#FFFFFF",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    transformBox: "fill-box" as const,
    transformOrigin: "center",
    transition: reduced
      ? "none"
      : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease",
  };
  return (
    <Box
      component="svg"
      viewBox="0 0 18 18"
      aria-hidden
      sx={{ width: 15, height: 15, display: "block", overflow: "visible" }}
    >
      <path
        d="M2 5h14"
        style={{
          ...line,
          transform: open ? "translateY(4px) rotate(45deg)" : "none",
        }}
      />
      <path
        d="M2 9h14"
        style={{
          ...line,
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0)" : "none",
        }}
      />
      <path
        d="M2 13h14"
        style={{
          ...line,
          transform: open ? "translateY(-4px) rotate(-45deg)" : "none",
        }}
      />
    </Box>
  );
}

export default function MobileNavbar({
  hrefPrefix = "",
  logoSrc = null,
  projects = [],
  account = false,
}: {
  hrefPrefix?: string;
  logoSrc?: string | null;
  projects?: readonly ShowcaseProject[];
  /** Signed-in pages keep the logo, the language switch, and a logout button. */
  account?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const pathname = usePathname();
  const locale: Locale = pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";

  return (
    <>
      <Box
        component="header"
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          height: open ? 0 : MOBILE_NAV_HEIGHT,
          overflow: open ? "hidden" : "visible",
          pointerEvents: open ? "none" : "auto",
          pl: "22px",
          pr: "16px",
          boxSizing: "border-box",
          ...headerFont,
        }}
      >
        {open ? null : (
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 140,
              pointerEvents: "none",
              background:
                "linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 100%)",
            }}
          />
        )}
        <Box
          component="a"
          href={`${hrefPrefix}#${mobileAnchorId("top")}`}
          onClick={close}
          sx={{
            position: "relative",
            zIndex: 1,
            textDecoration: "none",
            cursor: "pointer",
            visibility: open ? "hidden" : "visible",
          }}
        >
          {logoSrc ? (
            <BrandLogo src={logoSrc} markHeight={40} priority />
          ) : (
            <Typography
              component="span"
              sx={{
                ...headerFont,
                fontWeight: 700,
                fontSize: 22,
                lineHeight: "26px",
                letterSpacing: "0.02em",
                color: "#FFFFFF",
              }}
            >
              LOGO
            </Typography>
          )}
        </Box>

        <Box
          sx={{
            ml: "auto",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box sx={{ visibility: open ? "hidden" : "visible", pointerEvents: open ? "none" : "auto" }}>
            <LanguageSwitch
              locale={locale}
              pathname={pathname}
              fontFamily={headerFont.fontFamily}
              fontSize={14}
            />
          </Box>
          {account ? (
            <Box component="form" action={signOutAccount}>
              <Box
                component="button"
                type="submit"
                sx={{
                  ...headerFont,
                  height: 44,
                  px: "16px",
                  border: 0,
                  borderRadius: "9999px",
                  ...goldButtonSx,
                  fontWeight: 600,
                  fontSize: 14,
                  color: GOLD_INK,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                {chromeCopy(locale).logout}
              </Box>
            </Box>
          ) : (
          <Box
            component="button"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: 36,
              height: 36,
              p: 0,
              border: "1px solid rgba(255, 214, 128, 0.7)",
              borderRadius: "10px",
              background: "rgba(255, 255, 255, 0.12)",
              boxShadow: "0 0 14px rgba(255, 184, 72, 0.3)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <MenuIcon open={open} />
          </Box>
          )}
        </Box>
      </Box>

      {account ? null : (
      <MobileMenu
        open={open}
        onClose={close}
        hrefPrefix={hrefPrefix}
        logoSrc={logoSrc}
        projects={projects}
      />
      )}
    </>
  );
}

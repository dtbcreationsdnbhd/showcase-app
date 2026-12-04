"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import PillButton from "@/components/landing/PillButton";
import { useTelegramHref } from "@/components/landing/TelegramHref";
import MobileProjectDetailPopup from "@/components/mobile/MobileProjectDetailPopup";
import { COPYRIGHT_LINES, copyrightText } from "@/lib/landing-content";
import { findServiceProject, NAV_LINKS, SERVICES_MENU, type ServiceGroup } from "@/lib/landing-nav";
import { GOLD_RIM } from "@/lib/gold-theme";
import { CJK_FONT, chromeCopy, navLabel, type Locale } from "@/lib/locale";
import { localizeProject, type ShowcaseProject } from "@/lib/projects";
import {
  MOBILE_BREAKPOINT,
  MOBILE_DESIGN_WIDTH,
  MOBILE_STAGE_ZOOM,
  MOBILE_VIEWPORT_HEIGHT_CSS,
  mobileAnchorId,
} from "@/lib/landing-layout-mobile";
import {
  mobileSheetMotion,
  useMobileSheet,
} from "@/components/mobile/use-mobile-sheet";

const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
  fontStyle: "normal",
} as const;

const GROUP_TINT: Record<ServiceGroup["accent"], string> = {
  pink: "rgba(255, 45, 120, 0.28)",
  service: "rgba(120, 196, 255, 0.22)",
  gradient: "rgba(255, 196, 92, 0.2)",
  orange: "rgba(255, 138, 31, 0.26)",
};

const menuCardSx = {
  boxSizing: "border-box",
  width: "100%",
  borderRadius: "18px",
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid rgba(255, 214, 128, 0.28)",
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
} as const;

const linkSx = {
  ...barlow,
  fontWeight: 600,
  fontSize: 16,
  lineHeight: "22px",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "#FFFFFF",
  whiteSpace: "nowrap",
} as const;

export default function MobileMenu({
  open,
  onClose,
  hrefPrefix = "",
  logoSrc = null,
  projects = [],
}: {
  open: boolean;
  onClose: () => void;
  hrefPrefix?: string;
  logoSrc?: string | null;
  projects?: readonly ShowcaseProject[];
}) {
  const { present, shown, reduced, onTransitionEnd } = useMobileSheet(open);
  const telegramHref = useTelegramHref();
  const pathname = usePathname();
  const locale: Locale = pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
  const face = locale === "zh" ? { fontFamily: CJK_FONT } : barlow;
  const chrome = chromeCopy(locale);
  const copyrightLines = locale === "zh" ? [copyrightText(locale)] : COPYRIGHT_LINES;
  const [selected, setSelected] = useState<ShowcaseProject | null>(null);
  /** Scroll to restore when the lock lifts. Set when a link moves the pinned page. */
  const destination = useRef<number | null>(null);

  useEffect(() => {
    if (!present) {
      return;
    }
    // `overflow: hidden` on body does not stop touch scrolling on mobile
    // Safari — the document keeps moving under the menu. Pin the page instead.
    const scrollY = window.scrollY;
    const hashAtOpen = window.location.hash;
    const html = document.documentElement;
    const body = document.body;
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
    };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const onTouchMove = (event: TouchEvent) => {
      const panel = document.getElementById("mobile-menu-panel");
      const dialog = document.getElementById("mobile-project-detail");
      const target = event.target;
      if (!(target instanceof Node)) {
        event.preventDefault();
        return;
      }
      if (panel?.contains(target) || dialog?.contains(target)) return;
      event.preventDefault();
    };
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    // Widening past the breakpoint hands over to the desktop tree; without this
    // the menu stays open off-screen and its scroll lock freezes the page.
    const media = window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT}px)`);
    const onBreakpointChange = () => {
      if (media.matches) {
        onClose();
      }
    };
    media.addEventListener("change", onBreakpointChange);
    onBreakpointChange();
    // Move the pinned page as soon as the hash changes, while the sheet still
    // covers it. Waiting until the lock lifts made the section flash in late.
    const onHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === hashAtOpen) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      const pinned = Math.abs(parseFloat(body.style.top) || 0);
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.position = "";
      body.style.top = "";
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, pinned);
      const next = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
      window.scrollTo(0, next);
      const y = window.scrollY;
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      body.style.position = "fixed";
      body.style.top = `-${y}px`;
      destination.current = y;
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      const y = destination.current ?? scrollY;
      destination.current = null;
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.left = previous.bodyLeft;
      body.style.right = previous.bodyRight;
      body.style.width = previous.bodyWidth;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, y);
      html.style.scrollBehavior = "";
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("touchmove", onTouchMove);
      media.removeEventListener("change", onBreakpointChange);
    };
  }, [present, onClose]);

  const popup = (
    <MobileProjectDetailPopup project={selected} onClose={() => setSelected(null)} />
  );

  if (!present) {
    return popup;
  }

  const [home, ...rest] = NAV_LINKS;

  return (
    <>
    {popup}
    {createPortal(
    <div
      className="mobile-portal-root"
      // The root spans the viewport but only the panel should catch taps —
      // otherwise it swallows the close button sitting above it.
      style={{ position: "fixed", inset: 0, zIndex: 200, pointerEvents: "none" }}
    >
        <Box
          sx={{
            position: "relative",
            width: MOBILE_DESIGN_WIDTH,
            height: MOBILE_VIEWPORT_HEIGHT_CSS,
            zoom: MOBILE_STAGE_ZOOM,
          }}
        >
        <Box
          id="mobile-menu-panel"
          component="nav"
          aria-label="Mobile"
          onTransitionEnd={onTransitionEnd}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxSizing: "border-box",
            borderRadius: 0,
            overflow: "hidden",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            overscrollBehavior: "contain",
            touchAction: "pan-y",
            ...mobileSheetMotion(shown, reduced),
            // Glows are read off the Figma export, not sampled — tune on device.
            background:
              "radial-gradient(120% 55% at 50% 0%, rgba(180, 30, 80, 0.42) 0%, rgba(42, 8, 22, 0) 70%), radial-gradient(70% 38% at 45% 58%, rgba(255, 120, 40, 0.20) 0%, rgba(42, 8, 22, 0) 75%), rgba(42, 8, 22, 0.86)",
            backdropFilter: "blur(48px)",
            WebkitBackdropFilter: "blur(48px)",
          }}
        >
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pt: "40px",
            pb: "24px",
            boxSizing: "border-box",
            overflowY: "auto",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            overscrollBehavior: "contain",
            touchAction: "pan-y",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 44,
            }}
          >
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt="VisionCraft"
                width={415}
                height={225}
                style={{ height: 44, width: "auto" }}
              />
            ) : (
              <Typography
                component="span"
                sx={{
                  ...barlow,
                  fontWeight: 700,
                  fontSize: 18,
                  lineHeight: "22px",
                  letterSpacing: "0.02em",
                  color: "#FFFFFF",
                }}
              >
                LOGO
              </Typography>
            )}
            <Box
              component="button"
              type="button"
              aria-label={chrome.closeMenu}
              onClick={onClose}
              sx={{
                position: "absolute",
                right: 16,
                top: "50%",
                transform: "translateY(-50%)",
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
              }}
            >
              <Box component="svg" viewBox="0 0 18 18" aria-hidden sx={{ width: 15, height: 15, display: "block" }}>
                <path d="M4 4 14 14M14 4 4 14" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              mt: "36px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              width: "100%",
              px: "24px",
              boxSizing: "border-box",
            }}
          >
            <MenuLink href={`${hrefPrefix}#${mobileAnchorId(home.hash.slice(1))}`} onClick={onClose}>
              {navLabel(locale, home.hash)}
            </MenuLink>

            <Box sx={{ ...menuCardSx, px: "12px", pt: "16px", pb: "12px" }}>
              <Typography component="span" sx={{ ...linkSx, ...face, display: "block", mb: "14px", textAlign: "center" }}>
                {navLabel(locale, "#services")}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                {SERVICES_MENU.map((group, index) => (
                  <Box
                    key={group.id}
                    sx={{
                      boxSizing: "border-box",
                      px: "6px",
                      pt: index === 0 ? "2px" : "14px",
                      pb: "16px",
                      borderTop: index === 0 ? "none" : "1px solid rgba(255, 255, 255, 0.14)",
                    }}
                  >
                    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", mb: "4px" }}>
                      <Typography
                        component="span"
                        sx={{
                          ...face,
                          fontWeight: 600,
                          fontSize: 13,
                          lineHeight: "18px",
                          letterSpacing: "0.02em",
                          color: "#FFE08A",
                          px: "12px",
                          py: "5px",
                          borderRadius: "9999px",
                          background: GROUP_TINT[group.accent],
                          border: `1px solid ${GOLD_RIM}`,
                        }}
                      >
                        {group.title[locale] ?? group.title.en}
                      </Typography>
                      {group.badge ? (
                        <Typography
                          component="span"
                          sx={{
                            ...face,
                            fontWeight: 500,
                            fontSize: 11,
                            lineHeight: "14px",
                            color: "rgba(255, 255, 255, 0.72)",
                            px: "8px",
                            py: "4px",
                            borderRadius: "9999px",
                            border: "1px solid rgba(255, 255, 255, 0.22)",
                          }}
                        >
                          {group.badge[locale] ?? group.badge.en}
                        </Typography>
                      ) : null}
                    </Box>
                    {group.items.map((item) => (
                      <Box
                        key={item.id}
                        component="button"
                        type="button"
                        onClick={() => {
                          const project = findServiceProject(group.id, item, projects);
                          if (!project) return;
                          setSelected(localizeProject(project, locale));
                        }}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "10px",
                          width: "100%",
                          minHeight: 52,
                          mt: "8px",
                          px: "12px",
                          py: "10px",
                          border: "1px solid rgba(255, 214, 128, 0.28)",
                          borderRadius: "14px",
                          background: "rgba(255, 255, 255, 0.05)",
                          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
                          textAlign: "left",
                          cursor: "pointer",
                        }}
                      >
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                            <Typography
                              component="span"
                              sx={{ ...face, fontWeight: 600, fontSize: 16, lineHeight: "22px", color: "#FFFFFF" }}
                            >
                              {item.label[locale] ?? item.label.en}
                            </Typography>
                            {item.tag ? (
                              <Typography
                                component="span"
                                sx={{
                                  ...face,
                                  fontWeight: 500,
                                  fontSize: 11,
                                  lineHeight: "14px",
                                  px: "8px",
                                  py: "2px",
                                  borderRadius: "9999px",
                                  background: "rgba(255, 45, 120, 0.22)",
                                  color: "#FFB3CC",
                                }}
                              >
                                {item.tag[locale] ?? item.tag.en}
                              </Typography>
                            ) : null}
                          </Box>
                          <Typography
                            component="span"
                            sx={{ ...face, display: "block", mt: "2px", fontWeight: 400, fontSize: 13, lineHeight: "18px", color: "rgba(255, 255, 255, 0.62)" }}
                          >
                            {item.desc[locale] ?? item.desc.en}
                          </Typography>
                        </Box>
                        <Box
                          component="svg"
                          viewBox="0 0 16 16"
                          aria-hidden
                          sx={{ width: 16, height: 16, flexShrink: 0, display: "block" }}
                        >
                          <path
                            d="M6 3l5 5-5 5"
                            fill="none"
                            stroke="rgba(255, 214, 128, 0.9)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Box>
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
            </Box>

            {rest.map((link) => (
              <MenuLink
                key={link.hash}
                href={`${hrefPrefix}#${mobileAnchorId(link.hash.slice(1))}`}
                onClick={onClose}
              >
                {navLabel(locale, link.hash)}
              </MenuLink>
            ))}
          </Box>

          <Box sx={{ mt: "36px" }} onClick={onClose}>
            <PillButton
              width={196}
              height={42}
              fontSize={15}
              arrowSize={30}
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              arrowUpRight
              fontFamily={locale === "zh" ? CJK_FONT : undefined}
            >
              {chrome.getInTouch}
            </PillButton>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              mt: "28px",
            }}
          >
            {copyrightLines.map((line) => (
              <Typography
                key={line}
                component="span"
                sx={{
                  ...face,
                  fontWeight: 500,
                  fontSize: 12,
                  lineHeight: "16px",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                {line}
              </Typography>
            ))}
          </Box>
        </Box>
        </Box>
      </Box>
    </div>,
    document.body)}
    </>
  );
}

function MenuLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: string;
}) {
  return (
    <Box
      component="a"
      href={href}
      onClick={onClick}
      sx={{
        ...menuCardSx,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 56,
        textDecoration: "none",
      }}
    >
      <Typography component="span" sx={linkSx}>
        {children}
      </Typography>
    </Box>
  );
}

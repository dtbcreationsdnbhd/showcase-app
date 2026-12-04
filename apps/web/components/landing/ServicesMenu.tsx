"use client";

import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import MenuGlyph from "@/components/landing/MenuGlyph";
import ProjectDetailPopup from "@/components/landing/ProjectDetailPopup";
import {
  isMenuIcon,
  menuProjectDesc,
  menuProjectLabel,
  projectsInMenuGroup,
  SERVICES_MENU,
  type ServiceGroup,
} from "@/lib/landing-nav";
import { localizeProject, type ShowcaseProject } from "@/lib/projects";
import { GOLD_RIM } from "@/lib/gold-theme";
import { LANDING_DESIGN_WIDTH } from "@/lib/landing-layout";
import { CJK_FONT, type Locale } from "@/lib/locale";

const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
  fontStyle: "normal",
} as const;

const ACCENT_BG: Record<ServiceGroup["accent"], string> = {
  pink: "rgba(255, 45, 120, 0.28)",
  service: "rgba(120, 196, 255, 0.22)",
  gradient: "rgba(255, 196, 92, 0.2)",
  orange: "rgba(255, 138, 31, 0.26)",
};

const PANEL_CLASS = "services-panel";
const PANEL_FADE = 90;
const CARET_CLASS = "services-caret";

const SERVICES_MENU_CLASS = "services-menu";
const SERVICES_BG = "#560A2C";
const PANEL_TOP_FADE = 44;
const PANEL_MASK = `linear-gradient(180deg, transparent 0, #000 ${PANEL_TOP_FADE}px, #000 calc(100% - ${PANEL_FADE}px), transparent 100%)`;

/** Hover/focus target: wraps the SERVICES link and owns the dropdown panel. */
export default function ServicesMenu({
  locale,
  projects,
  children,
}: {
  locale: Locale;
  projects: readonly ShowcaseProject[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const [selected, setSelected] = useState<ShowcaseProject | null>(null);

  return (
    <Box
      className={SERVICES_MENU_CLASS}
      onMouseEnter={() => {
        setInstant(false);
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => {
        setInstant(false);
        setOpen(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      sx={{
        display: "flex",
        [`& .${CARET_CLASS}`]: open ? { transform: "rotate(180deg)" } : {},
      }}
    >
      {children}
      <ServicesPanel
        locale={locale}
        projects={projects}
        open={open}
        instant={instant}
        onNavigate={() => {
          setInstant(true);
          setOpen(false);
        }}
        onOpen={(project) => {
          setSelected(project);
          setInstant(true);
          setOpen(false);
        }}
      />
      {selected ? (
        <ProjectDetailPopup
          project={localizeProject(selected, locale)}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </Box>
  );
}

export function ServicesCaret() {
  return (
    <Box
      component="svg"
      className={CARET_CLASS}
      viewBox="0 0 12 12"
      aria-hidden
      sx={{
        position: "absolute",
        right: 2,
        top: "50%",
        mt: "-6px",
        width: 12,
        height: 12,
        transition: "transform 0.2s ease",
      }}
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        fill="none"
        stroke="rgba(255, 255, 255, 0.9)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
}

/** Anchored to the 1680 navbar row (the nearest positioned ancestor) and
 *  centred on it, so 1920 spans the whole stage. Its top padding bridges the
 *  gap under the link so the pointer can cross into it, and lands the panel
 *  flush with the header's bottom edge. */
function ServicesPanel({
  locale,
  projects,
  open,
  instant,
  onNavigate,
  onOpen,
}: {
  locale: Locale;
  projects: readonly ShowcaseProject[];
  open: boolean;
  instant: boolean;
  onNavigate: () => void;
  onOpen: (project: ShowcaseProject) => void;
}) {
  const textFont = locale === "zh" ? { fontFamily: CJK_FONT } : barlow;
  const type =
    locale === "zh"
      ? { pill: 16, pillLine: "20px", badge: 12, badgeLine: "16px", title: 18, titleLine: "24px", desc: 13, descLine: "18px" }
      : { pill: 20, pillLine: "24px", badge: 14, badgeLine: "18px", title: 22, titleLine: "28px", desc: 16, descLine: "22px" };
  return (
    <Box
      className={PANEL_CLASS}
      onClick={onNavigate}
      sx={{
        position: "absolute",
        top: 78,
        left: "50%",
        width: LANDING_DESIGN_WIDTH,
        pt: "24px",
        opacity: open ? 1 : 0,
        visibility: open ? "visible" : "hidden",
        pointerEvents: open ? "auto" : "none",
        transform: open ? "translate(-50%, 0)" : "translate(-50%, -8px)",
        transition:
          open && !instant
            ? "opacity 0.2s ease, transform 0.2s ease, visibility 0s"
            : "none",
      }}
    >
      <Box
        sx={{
          // No backdrop blur: its edge sampling draws a seam against the navbar.
          background: SERVICES_BG,
          maskImage: PANEL_MASK,
          WebkitMaskImage: PANEL_MASK,
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "48px",
          pt: "56px",
          pb: `${64 + PANEL_FADE}px`,
          px: "72px",
        }}
      >
        {SERVICES_MENU.map((group) => (
          <Box component="section" key={group.id}>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "12px",
                mb: "14px",
              }}
            >
              <Box
                component="span"
                sx={{
                  ...textFont,
                  fontWeight: 600,
                  fontSize: type.pill,
                  lineHeight: type.pillLine,
                  letterSpacing: "0.02em",
                  color: "#FFE08A",
                  px: "18px",
                  py: "9px",
                  borderRadius: "9999px",
                  background: ACCENT_BG[group.accent],
                  border: `1.5px solid ${GOLD_RIM}`,
                  boxShadow:
                    "inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 0 16px rgba(255, 184, 72, 0.25)",
                }}
              >
                {group.title[locale] ?? group.title.en}
              </Box>
              {group.badge ? (
                <Box
                  component="span"
                  sx={{
                    ...textFont,
                    fontWeight: 500,
                    fontSize: type.badge,
                    lineHeight: type.badgeLine,
                    color: "rgba(255, 255, 255, 0.7)",
                    px: "10px",
                    py: "4px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  {group.badge[locale] ?? group.badge.en}
                </Box>
              ) : null}
            </Box>

            {projectsInMenuGroup(group.category, projects).map((project) => (
              <Box
                key={project.id}
                component="button"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpen(project);
                }}
                sx={{
                  textDecoration: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                  width: "100%",
                  m: 0,
                  px: 0,
                  py: "18px",
                  border: "none",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: 0,
                  background: "none",
                  font: "inherit",
                  color: "inherit",
                  textAlign: "left",
                  "&:first-of-type": { borderTop: "none" },
                  "&:hover .services-item-title": { color: "#FFD866" },
                  "&:hover .services-item-dot": {
                    width: 8,
                    mr: 0,
                    opacity: 1,
                  },
                  "&:hover .services-item-icon": {
                    color: "#FFD866",
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Box
                    className="services-item-title"
                    sx={{
                      ...textFont,
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontWeight: 600,
                      fontSize: type.title,
                      lineHeight: type.titleLine,
                      color: "rgba(255, 255, 255, 0.88)",
                      transition: "color 0.15s ease",
                    }}
                  >
                    {/* Collapsed with a negative margin so it cancels the row gap until hover. */}
                    <Box
                      component="span"
                      className="services-item-dot"
                      aria-hidden
                      sx={{
                        flexShrink: 0,
                        width: 0,
                        height: 8,
                        mr: "-10px",
                        borderRadius: "50%",
                        background: "#FFD866",
                        boxShadow: "0 0 10px rgba(255, 216, 102, 0.8)",
                        opacity: 0,
                        transition:
                          "width 0.2s ease, margin 0.2s ease, opacity 0.2s ease",
                      }}
                    />
                    {menuProjectLabel(project, locale)}
                  </Box>
                  {menuProjectDesc(project, locale) ? (
                    <Box
                      sx={{
                        ...textFont,
                        mt: "4px",
                        fontWeight: 400,
                        fontSize: type.desc,
                        lineHeight: type.descLine,
                        color: "rgba(255, 255, 255, 0.72)",
                      }}
                    >
                      {menuProjectDesc(project, locale)}
                    </Box>
                  ) : null}
                </Box>
                {isMenuIcon(project.menuIcon) ? <MenuGlyph name={project.menuIcon} /> : null}
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import InquirySnackbar, { type InquiryNotice } from "@/components/InquirySnackbar";
import { useLocaleLoading } from "@/components/landing/LocaleLoading";
import type { ContactLink, ContactLinkId } from "@/lib/contact-links";
import { formCopy } from "@/lib/landing-content";
import { submitInquiry } from "@/lib/inquiries";
import { CJK_FONT, type Locale } from "@/lib/locale";
import { MOBILE_HERO_HEIGHT, mobileAnchorId } from "@/lib/landing-layout-mobile";
import { GOLD_RIM, glassPanelSx, goldButtonSx } from "@/lib/gold-theme";
import type { ShowcaseProject } from "@/lib/projects";

const SHADE = "rgba(30, 4, 16, 0.45)";
const CLIMB = 100;
const TOP_FADE = 48;
const TOP_FADE_MASK = `linear-gradient(to bottom, transparent 0px, #000 ${TOP_FADE}px)`;

const barlow = {
  fontFamily: 'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;

const CONNECT_BRAND = {
  whatsapp: {
    background: "linear-gradient(180deg, #7DFFB0 0%, #25D366 58%, #128C7E 100%)",
    glow: "rgba(37, 211, 102, 0.55)",
    rim: "#B8FFD4",
  },
  telegram: {
    background: "linear-gradient(180deg, #8FD8FF 0%, #2AABEE 58%, #1A8CC7 100%)",
    glow: "rgba(42, 171, 238, 0.55)",
    rim: "#C6ECFF",
  },
  facebook: {
    background: "linear-gradient(180deg, #6AABFF 0%, #1877F2 62%, #0C5DC4 100%)",
    glow: "rgba(24, 119, 242, 0.55)",
    rim: "#C5DEFF",
  },
  instagram: {
    background: "linear-gradient(135deg, #F9CE34 0%, #F77737 28%, #EE2A7B 58%, #6228D7 100%)",
    glow: "rgba(238, 42, 123, 0.5)",
    rim: "#FFD0E6",
  },
} as const;

type FormCopy = ReturnType<typeof formCopy>;
type Face = { fontFamily: string };

function ConnectIcon({ id }: { id: ContactLinkId }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      sx={{ width: 16, height: 16 }}
    >
      {id === "whatsapp" ? (
        <path d="M22 16.9v2.2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 1.1h2.2a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.1 8.9a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.8 2.2Z" />
      ) : null}
      {id === "telegram" ? <path d="M21 4 3.5 11.2l6.2 2.1L17 8l-5.6 6.4.2 5.1 2.6-4.2L20 18.5 21 4Z" /> : null}
      {id === "facebook" ? <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> : null}
      {id === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </>
      ) : null}
    </Box>
  );
}

const TALK_ICONS = [
  <path key="bolt" d="M13 2 4.5 13.5H11L10 22 20 9.5H13.2L13 2Z" />,
  <>
    <path d="M16 19v-1.2A3.8 3.8 0 0 0 12.2 14H7.8A3.8 3.8 0 0 0 4 17.8V19" />
    <circle cx="10" cy="8" r="3" />
    <path d="M20 19v-1.1A3.2 3.2 0 0 0 17.4 15" />
    <path d="M16.2 5.2a3 3 0 0 1 0 5.6" />
  </>,
  <>
    <rect x="4" y="4.2" width="16" height="3.6" rx="1.2" />
    <rect x="4" y="10.2" width="16" height="3.6" rx="1.2" />
    <rect x="4" y="16.2" width="16" height="3.6" rx="1.2" />
  </>,
];

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        width: 40,
        height: 40,
        borderRadius: "12px",
        color: "#FFD866",
        background: "rgba(255, 196, 92, 0.08)",
        boxShadow: `inset 0 0 0 1px ${GOLD_RIM}`,
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 24 24"
        aria-hidden
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        sx={{ width: 20, height: 20 }}
      >
        {children}
      </Box>
    </Box>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        boxSizing: "border-box",
        width: "100%",
        p: "20px",
        borderRadius: "24px",
        ...glassPanelSx,
      }}
    >
      {children}
    </Box>
  );
}

function FieldLabel({
  htmlFor,
  children,
  required,
  face,
}: {
  htmlFor?: string;
  children: ReactNode;
  required?: boolean;
  face: Face;
}) {
  return (
    <Box component="label" htmlFor={htmlFor} sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
      <Typography component="span" sx={{ ...face, m: 0, fontWeight: 600, fontSize: 13, lineHeight: "18px", color: "#fff" }}>
        {children}
      </Typography>
      {required ? (
        <Typography component="span" aria-hidden sx={{ ...face, m: 0, fontWeight: 600, fontSize: 13, color: "#FFD27A" }}>
          *
        </Typography>
      ) : null}
    </Box>
  );
}

const controlSx = {
  boxSizing: "border-box" as const,
  width: "100%",
  m: 0,
  height: 44,
  px: "14px",
  border: 0,
  outline: 0,
  borderRadius: "9999px",
  background: "rgba(255, 255, 255, 0.04)",
  boxShadow: "inset 0 0 0 1px rgba(255, 214, 128, 0.28)",
  fontWeight: 500,
  fontSize: 14,
  lineHeight: "18px",
  color: "#FFFFFF",
  caretColor: "#FFFFFF",
  "&::placeholder": { color: "rgba(255, 255, 255, 0.38)" },
  "&:focus": { outline: 0, boxShadow: "inset 0 0 0 1px rgba(255, 196, 107, 0.7)" },
};

function ServicePicker({
  projects,
  selectedIds,
  onChange,
  placeholder,
  face,
}: {
  projects: readonly ShowcaseProject[];
  selectedIds: readonly string[];
  onChange: (ids: string[]) => void;
  placeholder: string;
  face: Face;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = projects.filter((project) => selectedIds.includes(project.id));
  const label = selected.map((project) => project.name).join(", ");

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <Box ref={rootRef} sx={{ position: "relative", zIndex: open ? 30 : 1 }}>
      <Box
        component="button"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        sx={{
          ...controlSx,
          ...face,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          cursor: "pointer",
          textAlign: "left",
          color: label ? "#FFFFFF" : "rgba(255, 255, 255, 0.38)",
        }}
      >
        <Box component="span" sx={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {label || placeholder}
        </Box>
        <Box component="svg" viewBox="0 0 12 12" aria-hidden sx={{ width: 12, height: 12, flexShrink: 0, transform: open ? "rotate(180deg)" : "none" }}>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="#FFD866" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </Box>
      </Box>
      {open ? (
        <Box
          role="listbox"
          aria-multiselectable="true"
          sx={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            zIndex: 30,
            p: "6px",
            maxHeight: 220,
            overflowY: "auto",
            borderRadius: "16px",
            backgroundColor: "#16040C",
            border: "1px solid rgba(255, 214, 128, 0.4)",
            boxShadow: "0 18px 40px rgba(12, 0, 6, 0.55)",
          }}
        >
          {projects.map((project) => {
            const on = selectedIds.includes(project.id);
            return (
              <Box
                key={project.id}
                component="button"
                type="button"
                role="option"
                aria-selected={on}
                onClick={() =>
                  onChange(on ? selectedIds.filter((id) => id !== project.id) : [...selectedIds, project.id])
                }
                sx={{
                  ...face,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  px: "12px",
                  py: "10px",
                  border: 0,
                  borderRadius: "10px",
                  background: on ? "rgba(255, 196, 92, 0.14)" : "transparent",
                  color: on ? "#FFD866" : "rgba(255, 255, 255, 0.9)",
                  fontWeight: 500,
                  fontSize: 14,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 16,
                    height: 16,
                    flexShrink: 0,
                    borderRadius: "4px",
                    boxSizing: "border-box",
                    border: on ? "none" : "1.5px solid rgba(255, 214, 128, 0.55)",
                    background: on ? "#FFD866" : "transparent",
                  }}
                />
                {project.name}
              </Box>
            );
          })}
        </Box>
      ) : null}
    </Box>
  );
}

export default function MobileContactForm({
  projects,
  connectLinks,
}: {
  projects: readonly ShowcaseProject[];
  connectLinks: readonly ContactLink[];
}) {
  const pathname = usePathname();
  const locale: Locale = pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
  const copy = formCopy(locale);
  const face: Face = locale === "zh" ? { fontFamily: CJK_FONT } : barlow;
  const links = connectLinks.filter((link) => link.href.trim());
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [serviceIds, setServiceIds] = useState<string[]>([]);
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const { begin: beginLoading, end: endLoading } = useLocaleLoading();
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<InquiryNotice | null>(null);

  async function handleSubmit() {
    if (submitting) return;
    const selectedServices = projects.filter((project) => serviceIds.includes(project.id)).map((project) => project.name);
    if (!fullName.trim() || !contact.trim() || selectedServices.length === 0) {
      setNotice({ id: Date.now(), message: copy.required, tone: "error" });
      return;
    }
    setSubmitting(true);
    beginLoading();
    let result: Awaited<ReturnType<typeof submitInquiry>>;
    try {
      result = await submitInquiry({
        source: "web",
        services: selectedServices,
        budget: null,
        projectCycle: null,
        fullName,
        contact: "",
        lookingToBuild: "",
        projectDetails,
        telegram: contact,
        service: selectedServices.join(", "),
        brandName: company,
        region: market,
      });
    } finally {
      setSubmitting(false);
      endLoading();
    }
    if (!result.ok) {
      setNotice({ id: Date.now(), message: result.message, tone: "error" });
      return;
    }
    setFullName("");
    setContact("");
    setServiceIds([]);
    setCompany("");
    setMarket("");
    setProjectDetails("");
    setNotice({ id: Date.now(), message: copy.submitted, tone: "success" });
  }

  return (
    <Box
      component="section"
      id={mobileAnchorId("contact")}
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
          backgroundImage: `linear-gradient(${SHADE}, ${SHADE}), url("/landing/hero-cards-mobile.jpg")`,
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
          ...face,
        }}
      >
        <Box
          sx={{
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: MOBILE_HERO_HEIGHT,
            px: "16px",
          }}
        >
          <Box sx={{ width: "100%", transform: "translateY(-28px)" }}>
            <Card>
              <Talk copy={copy} face={face} locale={locale} links={links} />
            </Card>
          </Box>
        </Box>
        <Box id={mobileAnchorId("contact-form")} sx={{ px: "16px", pb: "48px", scrollMarginTop: "120px" }}>
        <Card>
          <FormFields
            copy={copy}
            face={face}
            locale={locale}
            projects={projects}
            fullName={fullName}
            contact={contact}
            serviceIds={serviceIds}
            company={company}
            market={market}
            projectDetails={projectDetails}
            submitting={submitting}
            onFullName={setFullName}
            onContact={setContact}
            onServices={setServiceIds}
            onCompany={setCompany}
            onMarket={setMarket}
            onDetails={setProjectDetails}
            onSubmit={() => {
              void handleSubmit();
            }}
          />
        </Card>
        </Box>
      </Box>
      <InquirySnackbar notice={notice} onClose={() => setNotice(null)} />
    </Box>
  );
}

function Talk({
  copy,
  face,
  locale,
  links,
}: {
  copy: FormCopy;
  face: Face;
  locale: Locale;
  links: readonly ContactLink[];
}) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
        <Box sx={{ position: "relative", flexShrink: 0, width: 72, height: 72 }}>
          <Image src="/landing/talk-chat.png" alt="" fill sizes="72px" style={{ objectFit: "contain" }} />
        </Box>
        <Box sx={{ minWidth: 0, pt: "4px" }}>
          <Typography component="h2" sx={{ ...face, m: 0, fontWeight: 700, fontSize: 22, lineHeight: "28px", color: "#FFC46B" }}>
            {copy.talkTitle}
          </Typography>
          <Typography sx={{ ...face, m: 0, mt: "6px", fontWeight: 500, fontSize: locale === "zh" ? 13 : 14, lineHeight: 1.5, color: "rgba(255, 214, 150, 0.88)" }}>
            {copy.talkIntro}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {copy.points.map((point, index) => (
          <Box key={point.title} sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <IconFrame>{TALK_ICONS[index]}</IconFrame>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ ...face, m: 0, fontWeight: 600, fontSize: 15, lineHeight: "20px", color: "#fff" }}>
                {point.title}
              </Typography>
              <Typography sx={{ ...face, m: 0, mt: "2px", fontWeight: 500, fontSize: 13, lineHeight: 1.45, color: "rgba(255,255,255,0.72)" }}>
                {point.body}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
      {links.length > 0 ? (
        <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.12)", pt: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <Typography sx={{ ...face, m: 0, fontWeight: 600, fontSize: 15, color: "#FFC46B" }}>{copy.connect}</Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {links.map((link) => (
              <Box
                key={link.id}
                component="a"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: "9999px",
                  textDecoration: "none",
                  color: "#fff",
                  background: CONNECT_BRAND[link.id].background,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.7), 0 0 0 1.5px ${CONNECT_BRAND[link.id].rim}, 0 6px 18px ${CONNECT_BRAND[link.id].glow}`,
                }}
              >
                <ConnectIcon id={link.id} />
              </Box>
            ))}
          </Box>
        </Box>
      ) : null}
    </Box>
  );
}

function FormFields({
  copy,
  face,
  locale,
  projects,
  fullName,
  contact,
  serviceIds,
  company,
  market,
  projectDetails,
  submitting,
  onFullName,
  onContact,
  onServices,
  onCompany,
  onMarket,
  onDetails,
  onSubmit,
}: {
  copy: FormCopy;
  face: Face;
  locale: Locale;
  projects: readonly ShowcaseProject[];
  fullName: string;
  contact: string;
  serviceIds: readonly string[];
  company: string;
  market: string;
  projectDetails: string;
  submitting: boolean;
  onFullName: (value: string) => void;
  onContact: (value: string) => void;
  onServices: (ids: string[]) => void;
  onCompany: (value: string) => void;
  onMarket: (value: string) => void;
  onDetails: (value: string) => void;
  onSubmit: () => void;
}) {
  const field = { ...controlSx, ...face };
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <Box>
        <Typography component="h2" sx={{ ...face, m: 0, fontWeight: 700, fontSize: 20, lineHeight: "26px", color: "#FFC46B" }}>
          {copy.convoTitle}
        </Typography>
        <Typography sx={{ ...face, m: 0, mt: "4px", fontSize: locale === "zh" ? 12 : 13, lineHeight: 1.45, color: "rgba(255,255,255,0.55)" }}>
          {copy.convoIntro}
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <FieldLabel htmlFor="m-contact-name" required face={face}>{copy.name}</FieldLabel>
        <Box component="input" id="m-contact-name" value={fullName} placeholder={copy.namePlaceholder} onChange={(event) => onFullName(event.target.value)} sx={field} />
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <FieldLabel htmlFor="m-contact-telegram" required face={face}>{copy.contact}</FieldLabel>
        <Box component="input" id="m-contact-telegram" value={contact} placeholder={copy.contactPlaceholder} onChange={(event) => onContact(event.target.value)} sx={field} />
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <FieldLabel required face={face}>{copy.service}</FieldLabel>
        <ServicePicker projects={projects} selectedIds={serviceIds} onChange={onServices} placeholder={copy.servicePlaceholder} face={face} />
      </Box>
      <Typography sx={{ ...face, m: 0, mt: "4px", fontWeight: 600, fontSize: 13, color: "#FFC46B" }}>
        {copy.extra}{" "}
        <Box component="span" sx={{ color: "rgba(255, 196, 107, 0.72)", fontWeight: 500 }}>{copy.optional}</Box>
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <FieldLabel htmlFor="m-contact-company" face={face}>{copy.company}</FieldLabel>
        <Box component="input" id="m-contact-company" value={company} placeholder={copy.companyPlaceholder} onChange={(event) => onCompany(event.target.value)} sx={field} />
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <FieldLabel htmlFor="m-contact-market" face={face}>{copy.market}</FieldLabel>
        <Box component="input" id="m-contact-market" value={market} placeholder={copy.marketPlaceholder} onChange={(event) => onMarket(event.target.value)} sx={field} />
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <FieldLabel htmlFor="m-contact-needs" face={face}>{copy.needs}</FieldLabel>
        <Box
          component="textarea"
          id="m-contact-needs"
          value={projectDetails}
          placeholder={copy.needsPlaceholder}
          onChange={(event) => onDetails(event.target.value)}
          sx={{ ...field, height: 88, py: "12px", borderRadius: "16px", resize: "none" }}
        />
      </Box>
      <Box
        component="button"
        type="button"
        disabled={submitting}
        onClick={onSubmit}
        sx={{
          ...face,
          mt: "6px",
          width: "100%",
          height: 46,
          border: 0,
          borderRadius: "9999px",
          ...goldButtonSx,
          fontWeight: 700,
          fontSize: 15,
          cursor: submitting ? "default" : "pointer",
          opacity: submitting ? 0.7 : 1,
        }}
      >
        {submitting ? copy.submitting : `${copy.submit} →`}
      </Box>
    </Box>
  );
}

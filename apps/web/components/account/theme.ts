import { glassPanelSx, goldButtonSx, goldTextSx } from "@/lib/gold-theme";
import { CJK_FONT, type Locale } from "@/lib/locale";

export const PAGE_BG = {
  backgroundImage:
    'linear-gradient(rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.58)), url("/landing/contact-form-bg.png")',
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
} as const;

const LATIN_FACE = {
  fontFamily: 'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
  fontStyle: "normal",
} as const;

export function accountFace(locale: Locale) {
  return locale === "zh" ? { fontFamily: CJK_FONT } : LATIN_FACE;
}

export const accountTitleSx = {
  ...goldTextSx,
  m: 0,
  fontWeight: 600,
  fontSize: { xs: 32, sm: 40 },
  lineHeight: 1.15,
} as const;

export const answerFieldSx = {
  boxSizing: "border-box",
  width: "100%",
  m: 0,
  minHeight: 120,
  px: 2,
  py: 1.5,
  border: 0,
  outline: 0,
  borderRadius: "16px",
  resize: "vertical",
  background: "rgba(255, 255, 255, 0.04)",
  boxShadow: "inset 0 0 0 1px rgba(255, 214, 128, 0.28)",
  fontWeight: 500,
  fontSize: 16,
  lineHeight: 1.5,
  color: "#FFFFFF",
  caretColor: "#FFFFFF",
  "&::placeholder": { color: "rgba(255, 255, 255, 0.38)" },
  "&:focus": { outline: 0, boxShadow: "inset 0 0 0 1px rgba(255, 196, 107, 0.7)" },
  "&:disabled": { opacity: 0.7 },
} as const;

export const questionLabelSx = {
  m: 0,
  fontWeight: 600,
  fontSize: 16,
  lineHeight: 1.5,
  color: "#FFFFFF",
  whiteSpace: "pre-wrap",
} as const;

export const goldPillSx = {
  ...goldButtonSx,
  border: 0,
  borderRadius: "9999px",
  minHeight: 44,
  px: 3,
  fontWeight: 600,
  fontSize: 16,
  lineHeight: 1,
  cursor: "pointer",
  "&:disabled": { cursor: "default", opacity: 0.7 },
  "&:focus-visible": { outline: "2px solid #FFE7A3", outlineOffset: 3 },
} as const;

export const glassCardSx = {
  position: "relative",
  width: "100%",
  maxWidth: 720,
} as const;

export const glassFillSx = {
  position: "absolute",
  inset: 0,
  borderRadius: "30px",
  pointerEvents: "none",
  ...glassPanelSx,
} as const;

"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { signInAccount } from "@/app/login/actions";
import InquirySnackbar, { type InquiryNotice } from "@/components/InquirySnackbar";
import { glassPanelSx, goldButtonSx, goldTextSx } from "@/lib/gold-theme";
import { CJK_FONT, withLocale, type Locale } from "@/lib/locale";

type Copy = {
  title: string;
  email: string;
  password: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  remember: string;
  notRobot: string;
  captchaRequired: string;
  captchaFailed: string;
  invalid: string;
  forbidden: string;
  submit: string;
};

const latin = {
  fontFamily: 'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
  fontStyle: "normal",
} as const;

type CaptchaStatus = "idle" | "checking";

export default function LoginForm({
  copy,
  locale,
  siteKey,
  compact = false,
}: {
  copy: Copy;
  locale: Locale;
  siteKey: string;
  compact?: boolean;
}) {
  const face = locale === "zh" ? { fontFamily: CJK_FONT } : latin;
  // Desktop sizes match the old scaled stage (Figma px on a 1440 frame) but
  // live in viewport space, so the text caret is not inside a transform.
  const len = (figma: number, mobile: number) =>
    compact ? `${mobile}px` : `calc(${figma} * 100vw / 2050)`;
  // The reCAPTCHA widget doesn't shrink, so the desktop card stops shrinking once it would no longer fit it.
  const card = compact ? "360px" : "max(calc(440 * 100vw / 2050), 300px)";
  const pad = len(40, 12);
  const radius = len(30, 24);
  const title = len(40, 32);
  const label = len(16, 14);
  const controlH = len(52, 48);
  const controlPx = len(18, 16);
  const font = len(16, 16);
  const gap = len(18, 18);
  const buttonH = len(56, 52);
  const check = len(18, 16);
  const [remember, setRemember] = useState(false);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<CaptchaStatus>("idle");
  const [notice, setNotice] = useState<InquiryNotice | null>(null);
  const widgetId = useRef<number | null>(null);

  const showError = (message: string) => {
    setNotice({ id: Date.now(), message, tone: "error" });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) {
      showError(copy.captchaRequired);
      return;
    }
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");
    setStatus("checking");
    let message = copy.captchaFailed;
    try {
      const result = await signInAccount({ email, password, token, remember });
      if (result === "ok") {
        window.location.assign(withLocale("/account", locale));
        return;
      }
      message =
        result === "invalid" ? copy.invalid : result === "forbidden" ? copy.forbidden : copy.captchaFailed;
    } catch {
      message = copy.captchaFailed;
    }
    setToken("");
    setStatus("idle");
    showError(message);
    const widget = widgetId.current;
    if (widget !== null) window.grecaptcha?.reset(widget);
  };

  return (
    <Box sx={{ position: "relative", width: card, maxWidth: "100%" }}>
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          pointerEvents: "none",
          ...glassPanelSx,
        }}
      />
      <Box
        component="form"
        onSubmit={onSubmit}
        aria-label={copy.title}
        sx={{
          position: "relative",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          p: pad,
          gap,
        }}
      >
      <Typography
        component="h1"
        sx={{
          ...face,
          m: 0,
          fontWeight: 600,
          fontSize: title,
          lineHeight: 1.15,
          letterSpacing: locale === "zh" ? "0.04em" : "-0.02em",
          textAlign: "center",
          ...goldTextSx,
        }}
      >
        {copy.title}
      </Typography>

      <Field
        id={compact ? "login-email-mobile" : "login-email"}
        name="email"
        label={copy.email}
        placeholder={copy.emailPlaceholder}
        type="email"
        autoComplete="username"
        face={face}
        labelSize={label}
        controlH={controlH}
        controlPx={controlPx}
        font={font}
      />
      <Field
        id={compact ? "login-password-mobile" : "login-password"}
        name="password"
        label={copy.password}
        placeholder={copy.passwordPlaceholder}
        type="password"
        autoComplete="current-password"
        face={face}
        labelSize={label}
        controlH={controlH}
        controlPx={controlPx}
        font={font}
      />

      <Box
        component="label"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: len(10, 8),
          width: "fit-content",
          cursor: "pointer",
        }}
      >
        <Box
          component="input"
          type="checkbox"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
          sx={{
            width: check,
            height: check,
            m: 0,
            accentColor: "#FFD866",
            cursor: "pointer",
          }}
        />
        <Typography
          component="span"
          sx={{ ...face, fontSize: font, lineHeight: 1.3, color: "rgba(255, 255, 255, 0.88)" }}
        >
          {copy.remember}
        </Typography>
      </Box>

      <RobotCheck
        siteKey={siteKey}
        locale={locale}
        label={copy.notRobot}
        scale={compact ? 1 : 0.7}
        widgetId={widgetId}
        onToken={(next) => {
          setToken(next);
        }}
      />

      <Box
        component="button"
        type="submit"
        disabled={status === "checking"}
        className="hover-grow"
        sx={{
          ...face,
          mt: len(8, 6),
          height: buttonH,
          border: 0,
          borderRadius: "9999px",
          cursor: status === "checking" ? "default" : "pointer",
          opacity: status === "checking" ? 0.7 : 1,
          ...goldButtonSx,
          fontWeight: 600,
          fontSize: font,
          lineHeight: 1,
        }}
      >
        {copy.submit}
      </Box>
      </Box>
      <InquirySnackbar notice={notice} onClose={() => setNotice(null)} />
    </Box>
  );
}

function Field({
  id,
  name,
  label,
  placeholder,
  type,
  autoComplete,
  face,
  labelSize,
  controlH,
  controlPx,
  font,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type: "email" | "password";
  autoComplete: string;
  face: { fontFamily: string };
  labelSize: string;
  controlH: string;
  controlPx: string;
  font: string;
}) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <Typography
        component="label"
        htmlFor={id}
        sx={{
          ...face,
          fontWeight: 600,
          fontSize: labelSize,
          lineHeight: 1.3,
          color: "#FFFFFF",
        }}
      >
        {label}
      </Typography>
      <Box
        component="input"
        id={id}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        sx={{
          ...face,
          boxSizing: "border-box",
          width: "100%",
          m: 0,
          height: controlH,
          px: controlPx,
          py: 0,
          lineHeight: 1.2,
          border: 0,
          outline: 0,
          borderRadius: "9999px",
          background: "rgba(255, 255, 255, 0.04)",
          boxShadow: "inset 0 0 0 1px rgba(255, 214, 128, 0.28)",
          fontWeight: 500,
          fontSize: font,
          color: "#FFFFFF",
          caretColor: "#FFFFFF",
          "&::placeholder": { color: "rgba(255, 255, 255, 0.38)" },
          "&:focus": {
            outline: 0,
            boxShadow: "inset 0 0 0 1px rgba(255, 196, 107, 0.7)",
          },
        }}
      />
    </Box>
  );
}

type Grecaptcha = {
  ready: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "light";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => number;
  reset: (widgetId: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

const WIDGET_W = 304;
const WIDGET_H = 78;

function RobotCheck({
  siteKey,
  locale,
  label,
  scale,
  widgetId,
  onToken,
}: {
  siteKey: string;
  locale: Locale;
  label: string;
  scale: number;
  widgetId: { current: number | null };
  onToken: (token: string) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  const renderWidget = () => {
    const grecaptcha = window.grecaptcha;
    const node = host.current;
    if (!siteKey || !grecaptcha || !node || widgetId.current !== null) return;
    grecaptcha.ready(() => {
      if (!host.current || widgetId.current !== null || !window.grecaptcha) return;
      widgetId.current = window.grecaptcha.render(host.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token) => onTokenRef.current(token),
        "expired-callback": () => onTokenRef.current(""),
        "error-callback": () => onTokenRef.current(""),
      });
    });
  };

  useEffect(() => {
    renderWidget();
  }, [siteKey]);

  if (!siteKey) return null;

  const scaled = scale !== 1;

  return (
    <Box
      aria-label={label}
      sx={{
        width: scaled ? WIDGET_W * scale : WIDGET_W,
        height: scaled ? WIDGET_H * scale : WIDGET_H,
        overflow: scaled ? "hidden" : "visible",
      }}
    >
      <Script
        src={`https://www.google.com/recaptcha/api.js?hl=${locale === "zh" ? "zh-CN" : "en"}&render=explicit`}
        strategy="afterInteractive"
        onLoad={renderWidget}
      />
      <Box
        ref={host}
        sx={{
          width: WIDGET_W,
          height: WIDGET_H,
          ...(scaled ? { transform: `scale(${scale})`, transformOrigin: "top left" } : null),
        }}
      />
    </Box>
  );
}

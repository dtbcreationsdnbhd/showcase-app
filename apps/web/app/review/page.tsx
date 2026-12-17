import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { redirect } from "next/navigation";
import MockTestForm from "@/components/account/MockTestForm";
import { PAGE_BG, accountFace, accountTitleSx, glassCardSx, glassFillSx } from "@/components/account/theme";
import Navbar from "@/components/landing/Navbar";
import ViewportFrame from "@/components/landing/ViewportFrame";
import MobileNavbar from "@/components/mobile/MobileNavbar";
import { getLocale } from "@/lib/get-locale";
import { getLandingLogoSrc } from "@/lib/landing-assets";
import { LANDING_DESIGN_WIDTH } from "@/lib/landing-layout";
import { MOBILE_DESIGN_WIDTH, MOBILE_NAV_HEIGHT, MOBILE_STAGE_ZOOM } from "@/lib/landing-layout-mobile";
import { withLocale, type Locale } from "@/lib/locale";
import { mockTestTable } from "@/lib/mock-test";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "VISECONNECT",
};

type Question = { id: string; prompt: string };

export default async function ReviewPage() {
  const locale = await getLocale();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || roleOf(user) !== "user") redirect(withLocale("/login", locale));

  const questionsResult = await supabase
    .from(mockTestTable("questions"))
    .select("id, prompt")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  const loadFailed = Boolean(questionsResult.error);
  const questions = (questionsResult.data ?? []) as Question[];
  const logoSrc = getLandingLogoSrc();
  const card = (
    <ReviewCard locale={locale} email={user.email ?? ""} loadFailed={loadFailed} questions={questions} />
  );

  return (
    <ViewportFrame
      waitForViewport
      desktop={
        <Box component="main" className="landing-frame" sx={{ height: "100vh", overflow: "hidden", ...PAGE_BG }}>
          <Box sx={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 80, pointerEvents: "none" }}>
            <Box
              sx={{
                width: LANDING_DESIGN_WIDTH,
                transform: `scale(calc(100vw / ${LANDING_DESIGN_WIDTH}px))`,
                transformOrigin: "top left",
                pointerEvents: "auto",
              }}
            >
              <Navbar logoSrc={logoSrc} account />
            </Box>
          </Box>
          <Box
            sx={{
              position: "relative",
              zIndex: 10,
              boxSizing: "border-box",
              display: "flex",
              justifyContent: "center",
              height: "100%",
              overflow: "hidden",
              px: 3,
              pt: "calc(120 * 100vw / 1920)",
              pb: 3,
            }}
          >
            {card}
          </Box>
        </Box>
      }
      mobile={
        <Box component="main" sx={{ position: "relative", height: "100dvh", overflow: "hidden", ...PAGE_BG }}>
          <Box sx={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 210, pointerEvents: "none" }}>
            <Box sx={{ width: MOBILE_DESIGN_WIDTH, zoom: MOBILE_STAGE_ZOOM, pointerEvents: "auto" }}>
              <MobileNavbar logoSrc={logoSrc} account />
            </Box>
          </Box>
          <Box
            sx={{
              position: "relative",
              zIndex: 10,
              boxSizing: "border-box",
              display: "flex",
              justifyContent: "center",
              height: "100%",
              overflow: "hidden",
              px: "16px",
              pt: `calc(${MOBILE_NAV_HEIGHT} * 100vw / ${MOBILE_DESIGN_WIDTH} + 16px)`,
              pb: "16px",
            }}
          >
            {card}
          </Box>
        </Box>
      }
    />
  );
}

function ReviewCard({
  locale,
  email,
  loadFailed,
  questions,
}: {
  locale: Locale;
  email: string;
  loadFailed: boolean;
  questions: Question[];
}) {
  const zh = locale === "zh";
  const face = accountFace(locale);

  return (
    <Box sx={{ ...glassCardSx, height: "100%", minHeight: 0 }}>
      <Box aria-hidden sx={glassFillSx} />
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 3,
          height: "100%",
          minHeight: 0,
          p: { xs: 2.5, sm: 5 },
        }}
      >
        <Box sx={{ display: "flex", flexShrink: 0, alignItems: "center", justifyContent: "space-between", gap: 2 }}>
          <Typography component="h1" sx={{ ...accountTitleSx, ...face, letterSpacing: zh ? "0.04em" : "-0.02em" }}>
            {zh ? "评价" : "Review"}
          </Typography>
          <Typography
            sx={{
              ...face,
              minWidth: 0,
              fontSize: 14,
              lineHeight: 1.4,
              color: "rgba(255, 255, 255, 0.72)",
              textAlign: "right",
              overflowWrap: "anywhere",
            }}
          >
            {zh ? "账户" : "Account"}: {email}
          </Typography>
        </Box>

        {loadFailed ? (
          <Typography role="alert" sx={{ ...face, m: 0, fontSize: 16, lineHeight: 1.5, color: "#FFD6D6" }}>
            {zh ? "无法加载，请稍后再试。" : "Could not load. Please try again later."}
          </Typography>
        ) : questions.length === 0 ? (
          <Typography sx={{ ...face, m: 0, fontSize: 16, lineHeight: 1.5, color: "rgba(255, 255, 255, 0.72)" }}>
            {zh ? "目前还没有题目，请稍后再来。" : "There are no questions yet. Please check back later."}
          </Typography>
        ) : (
          <MockTestForm questions={questions} locale={locale} />
        )}
      </Box>
    </Box>
  );
}

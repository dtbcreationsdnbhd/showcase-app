import type { Metadata } from "next";
import Box from "@mui/material/Box";
import LoginForm from "@/components/landing/LoginForm";
import Navbar from "@/components/landing/Navbar";
import ViewportFrame from "@/components/landing/ViewportFrame";
import MobileNavbar from "@/components/mobile/MobileNavbar";
import { getLocale } from "@/lib/get-locale";
import { getLandingLogoSrc } from "@/lib/landing-assets";
import { LANDING_DESIGN_WIDTH } from "@/lib/landing-layout";
import {
  MOBILE_DESIGN_WIDTH,
  MOBILE_NAV_HEIGHT,
  MOBILE_STAGE_ZOOM,
  MOBILE_VIEWPORT_HEIGHT_CSS,
} from "@/lib/landing-layout-mobile";
import { loginCopy } from "@/lib/locale";
import { listProjects } from "@/lib/projects";

const PAGE_BG = {
  backgroundImage:
    'linear-gradient(rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.58)), url("/landing/contact-form-bg.png")',
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = loginCopy(locale);
  return { title: `${copy.title} · VISECONNECT` };
}

export default async function LoginPage() {
  const locale = await getLocale();
  const copy = loginCopy(locale);
  const catalog = await listProjects();
  const logoSrc = getLandingLogoSrc();

  return (
    <ViewportFrame
      desktop={
        <Box component="main">
          <Box
            className="landing-frame"
            style={{
              height: "100vh",
              overflow: "hidden",
              ...PAGE_BG,
            }}
          >
            <Box
              sx={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                zIndex: 80,
                pointerEvents: "none",
              }}
            >
              <Box
                sx={{
                  width: LANDING_DESIGN_WIDTH,
                  transform: `scale(calc(100vw / ${LANDING_DESIGN_WIDTH}px))`,
                  transformOrigin: "top left",
                  pointerEvents: "auto",
                }}
              >
                <Navbar logoSrc={logoSrc} projects={catalog} />
              </Box>
            </Box>

            <Box
              sx={{
                position: "fixed",
                inset: 0,
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                pt: "calc(102 * 100vw / 1920)",
                pointerEvents: "none",
              }}
            >
              <Box sx={{ pointerEvents: "auto" }}>
                <LoginForm
                  copy={copy}
                  locale={locale}
                  siteKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      }
      mobile={
        <Box
          component="main"
          sx={{ position: "relative", width: "100%", height: "100dvh", overflow: "hidden", ...PAGE_BG }}
        >
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              zIndex: 210,
              pointerEvents: "none",
            }}
          >
            <Box
              sx={{
                width: MOBILE_DESIGN_WIDTH,
                zoom: MOBILE_STAGE_ZOOM,
                pointerEvents: "auto",
              }}
            >
              <MobileNavbar logoSrc={logoSrc} projects={catalog} />
            </Box>
          </Box>

          <Box
            sx={{
              width: MOBILE_DESIGN_WIDTH,
              zoom: MOBILE_STAGE_ZOOM,
              minHeight: MOBILE_VIEWPORT_HEIGHT_CSS,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: "24px",
              pt: `${MOBILE_NAV_HEIGHT}px`,
              pb: "32px",
            }}
          >
            <LoginForm
              copy={copy}
              locale={locale}
              compact
              siteKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
            />
          </Box>
        </Box>
      }
    />
  );
}

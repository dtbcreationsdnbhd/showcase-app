import Box from "@mui/material/Box";
import ContactForm from "@/components/landing/ContactForm";
import Faq from "@/components/landing/Faq";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import HeroCardsSection from "@/components/landing/HeroCardsSection";
import LandingBackgrounds from "@/components/landing/LandingBackgrounds";
import HowWeWork from "@/components/landing/HowWeWork";
import Navbar from "@/components/landing/Navbar";
import TargetedSolutions from "@/components/landing/TargetedSolutions";
import ViewportFrame from "@/components/landing/ViewportFrame";
import MobileLanding from "@/components/mobile/MobileLanding";
import {
  getLandingHeroDesktopSrc,
  getLandingHeroMobileSrc,
  getLandingHeroSrc,
  getLandingLogoSrc,
} from "@/lib/landing-assets";
import {
  LANDING_DESIGN_WIDTH,
  landingFrameHeightCss,
} from "@/lib/landing-layout";
import { getLocale } from "@/lib/get-locale";
import { listContactLinks } from "@/lib/contact-links";
import { listProjects, localizeProjects, projectToHeroSlide, showsWebsiteCard } from "@/lib/projects";

export default async function Home() {
  const locale = await getLocale();
  const catalog = await listProjects();
  const connectLinks = await listContactLinks();
  const projects = localizeProjects(catalog, locale);
  const logoSrc = getLandingLogoSrc();
  const heroDesktopSrc = getLandingHeroDesktopSrc();
  const heroSrc = getLandingHeroMobileSrc() ?? getLandingHeroSrc();
  const heroSlides = projects.filter(showsWebsiteCard).map((project) => projectToHeroSlide(project, locale));

  return (
    <ViewportFrame
      desktop={
        <Box component="main">
          <Box
            className="landing-frame"
            style={{
              height: landingFrameHeightCss(),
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
              className="landing-stage"
              style={{
                transform: `scale(calc(100vw / ${LANDING_DESIGN_WIDTH}px))`,
                transformOrigin: "top left",
              }}
            >
              <Hero heroSrc={heroDesktopSrc} />
              <HeroCardsSection slides={heroSlides} projects={projects} />
              <TargetedSolutions />
              <LandingBackgrounds heroSrc={heroDesktopSrc} />
              <HowWeWork />
              <Faq />
              <ContactForm waveSrc={null} projects={projects} connectLinks={connectLinks} />
              <Footer />
            </Box>
          </Box>
        </Box>
      }
      mobile={
        <MobileLanding
          heroSrc={heroSrc}
          logoSrc={logoSrc}
          heroSlides={heroSlides}
          projects={projects}
          connectLinks={connectLinks}
        />
      }
    />
  );
}

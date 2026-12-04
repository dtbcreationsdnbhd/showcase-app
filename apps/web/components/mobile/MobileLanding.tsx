import Box from "@mui/material/Box";
import type { HeroSlide } from "@/components/landing/HeroCarousel";
import MobileContactForm from "@/components/mobile/MobileContactForm";
import MobileFaq from "@/components/mobile/MobileFaq";
import MobileFooter from "@/components/mobile/MobileFooter";
import MobileHero from "@/components/mobile/MobileHero";
import MobileHeroCards from "@/components/mobile/MobileHeroCards";
import MobileNavbar from "@/components/mobile/MobileNavbar";
import MobileTargetedSolutions from "@/components/mobile/MobileTargetedSolutions";
import MobileWhyChoose from "@/components/mobile/MobileWhyChoose";
import type { ContactLink } from "@/lib/contact-links";
import type { ShowcaseProject } from "@/lib/projects";
import {
  MOBILE_DESIGN_WIDTH,
  MOBILE_STAGE_ZOOM,
  mobileAnchorId,
} from "@/lib/landing-layout-mobile";

/** hero-cards-mobile.jpg is 720×1280. The frame uses that ratio so the hall is not side-cropped. */
const CARDS_BG_H = Math.round((MOBILE_DESIGN_WIDTH * 1280) / 720);
/** Top of the hall sits in the hero feather, so the two pictures meet. */
const SECTION_CLIMB = 100;
/** The picture starts above the section, so box-center sits low on the hall. */
const CARDS_LIFT = 48;
const SECTION_TAIL_MASK = "linear-gradient(to bottom, transparent 0px, #000 48px)";

export default function MobileLanding({
  heroSrc,
  logoSrc,
  heroSlides = [],
  projects,
  connectLinks,
}: {
  heroSrc: string | null;
  logoSrc: string | null;
  heroSlides?: readonly HeroSlide[];
  projects: readonly ShowcaseProject[];
  connectLinks: readonly ContactLink[];
}) {
  const mobileSlides = heroSlides.map((slide) => ({
    ...slide,
    // Desktop hashes point at the desktop tree; remap onto mobile anchors.
    href: `#${mobileAnchorId(slide.href.replace(/^#/, "") || "projects")}`,
  }));

  return (
    <Box sx={{ position: "relative", width: "100%", overflowX: "clip" }}>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          // Above the menu panel (200) so the close button stays tappable.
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
          <MobileNavbar logoSrc={logoSrc} projects={projects} />
        </Box>
      </Box>

      <Box sx={{ width: MOBILE_DESIGN_WIDTH, zoom: MOBILE_STAGE_ZOOM }}>
        <MobileHero heroSrc={heroSrc} />
        <Box
          component="section"
          id={mobileAnchorId("hero-cards")}
          sx={{
            position: "relative",
            zIndex: 0,
            width: "100%",
            height: CARDS_BG_H - SECTION_CLIMB,
            display: "flex",
            alignItems: "center",
            overflow: "visible",
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              top: -SECTION_CLIMB,
              height: CARDS_BG_H,
              zIndex: 0,
              pointerEvents: "none",
              backgroundImage:
                'linear-gradient(rgba(30, 4, 16, 0.45), rgba(30, 4, 16, 0.45)), url("/landing/hero-cards-mobile.jpg")',
              backgroundRepeat: "no-repeat",
              backgroundSize: "100% 100%",
              backgroundPosition: "center top",
              maskImage: SECTION_TAIL_MASK,
              WebkitMaskImage: SECTION_TAIL_MASK,
            }}
          />
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              transform: `translateY(-${CARDS_LIFT}px)`,
            }}
          >
            <MobileHeroCards slides={mobileSlides} projects={projects} />
          </Box>
        </Box>
        <MobileTargetedSolutions heroSrc={heroSrc} />
        <MobileWhyChoose />
        <MobileFaq heroSrc={heroSrc} />
        <MobileContactForm projects={projects} connectLinks={connectLinks} />
        <MobileFooter />
      </Box>
    </Box>
  );
}

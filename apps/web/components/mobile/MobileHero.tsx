import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import PillButton from "@/components/landing/PillButton";
import { getLocale } from "@/lib/get-locale";
import { goldTextSx } from "@/lib/gold-theme";
import { CJK_FONT, heroCopy } from "@/lib/locale";
import {
  MOBILE_DESIGN_WIDTH,
  MOBILE_HERO_HEIGHT,
  mobileAnchorId,
} from "@/lib/landing-layout-mobile";

const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;

const jakarta = {
  fontFamily: 'var(--font-plus-jakarta), "Plus Jakarta Sans", sans-serif',
} as const;

/** Short feather at the bottom edge, so the next picture can show through. */
const HERO_TAIL = 110;
const HERO_FADE_MASK = `linear-gradient(180deg, #000 0, #000 calc(100% - ${HERO_TAIL}px), transparent 100%)`;

export default async function MobileHero({
  heroSrc,
}: {
  heroSrc: string | null;
}) {
  const locale = await getLocale();
  const copy = heroCopy(locale);
  const titleFont = locale === "zh" ? { fontFamily: CJK_FONT } : jakarta;
  const bodyFont = locale === "zh" ? { fontFamily: CJK_FONT } : barlow;

  return (
    <Box
      component="section"
      id={mobileAnchorId("top")}
      sx={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        height: MOBILE_HERO_HEIGHT,
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          maskImage: HERO_FADE_MASK,
          WebkitMaskImage: HERO_FADE_MASK,
        }}
      >
        {heroSrc ? (
          <Image
            src={heroSrc}
            alt=""
            width={MOBILE_DESIGN_WIDTH}
            height={MOBILE_HERO_HEIGHT}
            sizes="100vw"
            priority
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              display: "block",
            }}
          />
        ) : null}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "rgba(30, 4, 16, 0.45)",
          }}
        />
      </Box>

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // Box-center sits low: the floor fades out in the tail, so the
          // words belong in the dark space between the chandelier and the floor.
          transform: "translateY(-78px)",
          pointerEvents: "none",
          "& a": { pointerEvents: "auto" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "32px",
            width: "100%",
            px: "28px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "18px",
              width: "100%",
            }}
          >
            <Box
              component="h1"
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
                m: 0,
              }}
            >
              {copy.lines.map(({ before, accent, after }) => (
                <Typography
                  key={accent}
                  component="span"
                  sx={{
                    ...titleFont,
                    fontWeight: 800,
                    fontSize: 38,
                    lineHeight: "46px",
                    letterSpacing: locale === "zh" ? "0.02em" : "-0.02em",
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  {before}
                  <Box
                    component="span"
                    className="solutions-title-3d"
                    sx={{
                      backgroundImage: goldTextSx.backgroundImage,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                    }}
                  >
                    {accent}
                  </Box>
                  {after}
                </Typography>
              ))}
            </Box>

            <Typography
              sx={{
                ...bodyFont,
                maxWidth: 340,
                fontWeight: 500,
                fontSize: locale === "zh" ? 12 : 13,
                lineHeight: "160%",
                letterSpacing: "0.02em",
                textAlign: "center",
                color: "#E6D3D9",
                textShadow: "0 2px 12px rgba(0, 0, 0, 0.8)",
              }}
            >
              {copy.body}
            </Typography>
          </Box>

          <PillButton
            width={216}
            height={44}
            fontSize={15}
            arrowSize={32}
            href={`#${mobileAnchorId("contact-form")}`}
            fontFamily={locale === "zh" ? CJK_FONT : undefined}
          >
            {copy.cta}
          </PillButton>
        </Box>
      </Box>
    </Box>
  );
}

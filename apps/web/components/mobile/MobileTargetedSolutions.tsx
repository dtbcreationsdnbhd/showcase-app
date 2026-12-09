import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { getLocale } from "@/lib/get-locale";
import { solutionsCopy } from "@/lib/landing-content";
import { CJK_FONT } from "@/lib/locale";
import { GLASS_SHADOW, GOLD_RIM, goldTextSx } from "@/lib/gold-theme";
import {
  MOBILE_DESIGN_WIDTH,
  MOBILE_GUTTER,
  MOBILE_HERO_HEIGHT,
  MOBILE_NAV_HEIGHT,
  mobileAnchorId,
} from "@/lib/landing-layout-mobile";
import {
  SOLUTION_GOLD as GOLD,
  SolutionCardIcon,
  SolutionStepIcon,
} from "@/components/landing/SolutionIcons";

/** Same wash the hero lays over its stage. */
const SHADE = "rgba(30, 4, 16, 0.45)";
/** Short feather so the cards floor can show through where the two pictures meet. */
const TOP_FADE = 48;
const TOP_FADE_MASK = `linear-gradient(to bottom, transparent 0px, #000 ${TOP_FADE}px)`;

const jakarta = {
  fontFamily: 'var(--font-plus-jakarta), "Plus Jakarta Sans", sans-serif',
} as const;
const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;
const cjk = { fontFamily: CJK_FONT } as const;

export default async function MobileTargetedSolutions({
  heroSrc,
}: {
  heroSrc: string | null;
}) {
  const locale = await getLocale();
  const zh = locale === "zh";
  const t = solutionsCopy(zh ? "zh" : "en");
  const headFace = zh ? cjk : jakarta;
  const labelFace = zh ? cjk : barlow;

  return (
    <Box
      component="section"
      id={mobileAnchorId("solutions")}
      sx={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        minHeight: MOBILE_HERO_HEIGHT,
        mt: `-${TOP_FADE}px`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          maskImage: TOP_FADE_MASK,
          WebkitMaskImage: TOP_FADE_MASK,
        }}
      >
        {heroSrc ? (
          <Image
            src={heroSrc}
            alt=""
            width={MOBILE_DESIGN_WIDTH}
            height={MOBILE_HERO_HEIGHT}
            sizes="100vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              display: "block",
            }}
          />
        ) : null}
        <Box sx={{ position: "absolute", inset: 0, background: SHADE }} />
      </Box>

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          boxSizing: "border-box",
          px: `${MOBILE_GUTTER}px`,
          pt: `${TOP_FADE + MOBILE_NAV_HEIGHT}px`,
          pb: "48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          color: "#fff",
        }}
      >
        <Typography
          sx={{
            ...labelFace,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: GOLD,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            "&::before, &::after": {
              content: '""',
              width: 28,
              height: "1px",
              background: GOLD,
            },
          }}
        >
          {t.eyebrow}
        </Typography>

        <Typography
          component="h2"
          sx={{
            ...headFace,
            mt: "10px",
            fontSize: zh ? 24 : 28,
            fontWeight: 800,
            fontStyle: zh ? "normal" : "italic",
            lineHeight: 1.2,
            letterSpacing: zh ? "0.02em" : "-0.01em",
            textAlign: "center",
            textShadow: "0 3px 12px rgba(0, 0, 0, 0.45)",
          }}
        >
          {t.titleLead}
          <Box
            component="span"
            sx={{ ...goldTextSx, display: "block", textShadow: "none" }}
          >
            {t.titleGold}
          </Box>
        </Typography>

        <Typography
          sx={{
            ...headFace,
            mt: "12px",
            fontSize: 13.5,
            fontWeight: 500,
            lineHeight: 1.6,
            textAlign: "center",
            color: "rgba(255, 255, 255, 0.9)",
          }}
        >
          {t.intro}
        </Typography>

        <Box
          component="ol"
          sx={{
            m: 0,
            mt: "20px",
            p: 0,
            width: "100%",
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {t.steps.map((step, i) => (
            <Box
              key={step.label}
              component="li"
              sx={{ display: "flex", alignItems: "center", gap: "4px" }}
            >
              {i > 0 ? (
                <Box
                  component="span"
                  aria-hidden
                  sx={{ fontSize: 12, lineHeight: 1, color: "#fff" }}
                >
                  →
                </Box>
              ) : null}
              <Box
                sx={{
                  ...labelFace,
                  width: 76,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                  borderRadius: 999,
                  border: `1px solid ${GOLD_RIM}`,
                  background: "rgba(40, 6, 20, 0.55)",
                  boxShadow: "0 0 10px rgba(255, 176, 72, 0.18)",
                  fontSize: zh ? 11.5 : 12,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                <SolutionStepIcon name={step.icon} size={14} />
                {step.label}
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: "22px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {t.cards.map((card) => (
            <Box
              key={card.title}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: 84,
                p: "14px 16px",
                boxSizing: "border-box",
                borderRadius: "12px",
                background:
                  "linear-gradient(160deg, rgba(78, 16, 38, 0.72) 0%, rgba(36, 6, 18, 0.8) 100%)",
                border: `1px solid ${GOLD_RIM}`,
                boxShadow: GLASS_SHADOW,
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              <SolutionCardIcon name={card.icon} size={38} />
              <Box
                aria-hidden
                sx={{
                  alignSelf: "stretch",
                  width: "1px",
                  my: "4px",
                  flexShrink: 0,
                  background: "rgba(255, 214, 128, 0.45)",
                }}
              />
              <Box>
                <Typography
                  component="h3"
                  sx={{
                    ...headFace,
                    fontSize: zh ? 15 : 15.5,
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    ...headFace,
                    mt: "4px",
                    fontSize: 12.5,
                    lineHeight: 1.5,
                    color: "rgba(255, 255, 255, 0.82)",
                  }}
                >
                  {card.body}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

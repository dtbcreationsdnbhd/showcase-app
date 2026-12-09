import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { getLocale } from "@/lib/get-locale";
import { solutionsCopy } from "@/lib/landing-content";
import { CJK_FONT } from "@/lib/locale";
import { GLASS_SHADOW, GOLD_RIM, goldTextSx } from "@/lib/gold-theme";
import {
  SOLUTIONS_VIEWPORT_PAGES,
  STAGE_VIEWPORT_PAGE_HEIGHT_CSS,
} from "@/lib/landing-layout";
import {
  SOLUTION_GOLD as GOLD,
  SolutionCardIcon,
  SolutionStepIcon,
} from "@/components/landing/SolutionIcons";

/** Navbar height on the 1920 stage, so the content sits below it. */
const NAV_CLEARANCE = 102;
const CONTENT_W = 1240;

const jakarta = {
  fontFamily: 'var(--font-plus-jakarta), "Plus Jakarta Sans", sans-serif',
} as const;
const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;
const cjk = { fontFamily: CJK_FONT } as const;

export default async function TargetedSolutions() {
  const locale = await getLocale();
  const zh = locale === "zh";
  const t = solutionsCopy(zh ? "zh" : "en");
  const headFace = zh ? cjk : jakarta;
  const labelFace = zh ? cjk : barlow;

  return (
    <Box
      component="section"
      id="solutions"
      sx={{
        position: "relative",
        width: "100%",
        height: `calc(${SOLUTIONS_VIEWPORT_PAGES} * ${STAGE_VIEWPORT_PAGE_HEIGHT_CSS})`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pt: `${NAV_CLEARANCE}px`,
        pb: "24px",
        boxSizing: "border-box",
        color: "#fff",
      }}
    >
      <Box
        sx={{
          width: CONTENT_W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            ...labelFace,
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            color: GOLD,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            "&::after": {
              content: '""',
              width: 56,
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
            fontSize: zh ? 46 : 52,
            fontWeight: 800,
            fontStyle: zh ? "normal" : "italic",
            lineHeight: 1.15,
            letterSpacing: zh ? "0.02em" : "-0.01em",
            textAlign: "center",
            whiteSpace: "nowrap",
            textShadow: "0 4px 18px rgba(0, 0, 0, 0.45)",
          }}
        >
          {t.titleLead}
          <Box component="span" sx={{ ...goldTextSx, textShadow: "none" }}>
            {t.titleGold}
          </Box>
        </Typography>

        <Typography
          sx={{
            ...headFace,
            mt: "16px",
            maxWidth: 900,
            fontSize: 18,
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
            mt: "28px",
            p: 0,
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          {t.steps.map((step, i) => (
            <Box
              key={step.label}
              component="li"
              sx={{ display: "flex", alignItems: "center", gap: "18px" }}
            >
              {i > 0 ? (
                <Box
                  component="span"
                  aria-hidden
                  sx={{ fontSize: 24, lineHeight: 1, color: "#fff" }}
                >
                  →
                </Box>
              ) : null}
              <Box
                sx={{
                  ...labelFace,
                  width: 210,
                  height: 52,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  borderRadius: 999,
                  border: `1.5px solid ${GOLD_RIM}`,
                  background: "rgba(40, 6, 20, 0.55)",
                  boxShadow: "0 0 18px rgba(255, 176, 72, 0.18)",
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: zh ? "0.08em" : "0.04em",
                  textTransform: "uppercase",
                }}
              >
                <SolutionStepIcon name={step.icon} size={22} />
                {step.label}
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: "30px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "22px",
          }}
        >
          {t.cards.map((card) => (
            <Box
              key={card.title}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                minHeight: 156,
                p: "20px 22px",
                boxSizing: "border-box",
                borderRadius: "14px",
                background:
                  "linear-gradient(160deg, rgba(78, 16, 38, 0.72) 0%, rgba(36, 6, 18, 0.8) 100%)",
                border: `1px solid ${GOLD_RIM}`,
                boxShadow: GLASS_SHADOW,
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              <SolutionCardIcon name={card.icon} size={52} />
              <Box
                aria-hidden
                sx={{
                  alignSelf: "stretch",
                  width: "1px",
                  my: "8px",
                  flexShrink: 0,
                  background: "rgba(255, 214, 128, 0.45)",
                }}
              />
              <Box>
                <Typography
                  component="h3"
                  sx={{
                    ...headFace,
                    fontSize: zh ? 19 : 21,
                    fontWeight: 700,
                    lineHeight: 1.25,
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    ...headFace,
                    mt: "8px",
                    fontSize: 15,
                    lineHeight: 1.55,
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

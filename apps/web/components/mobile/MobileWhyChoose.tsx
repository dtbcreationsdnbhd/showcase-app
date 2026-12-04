import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { getLocale } from "@/lib/get-locale";
import { GOLD_FILL, GOLD_INK, goldTextSx } from "@/lib/gold-theme";
import { CJK_FONT, whyCopy, type Locale } from "@/lib/locale";
import { MOBILE_HERO_HEIGHT, mobileAnchorId } from "@/lib/landing-layout-mobile";

/** Same picture and wash as the cards section. */
const SHADE = "rgba(30, 4, 16, 0.45)";
/** Same short feather the hero uses, so the next picture shows through the bottom edge. */
const TAIL = 110;
const TAIL_MASK = `linear-gradient(180deg, #000 0, #000 calc(100% - ${TAIL}px), transparent 100%)`;

const ROW_ICONS = ["layers", "spark", "target"] as const;

const barlow = {
  fontFamily:
    'var(--font-barlow-semi-condensed), "Barlow Semi Condensed", sans-serif',
} as const;

function RowIcon({ name }: { name: (typeof ROW_ICONS)[number] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      sx={{ width: 32, height: 32, display: "block" }}
    >
      {name === "layers" ? (
        <>
          <path {...common} d="M12 4.2 20 8.2 12 12.2 4 8.2 12 4.2Z" />
          <path {...common} d="M4 12 12 16l8-4" />
          <path {...common} d="M4 15.6 12 19.6l8-4" />
        </>
      ) : null}
      {name === "spark" ? (
        <path
          {...common}
          d="M12 3.2 13.4 8.8 19 10.2 13.4 11.6 12 17.2 10.6 11.6 5 10.2 10.6 8.8 12 3.2Z"
        />
      ) : null}
      {name === "target" ? (
        <>
          <circle {...common} cx="12" cy="12" r="7.2" />
          <circle {...common} cx="12" cy="12" r="3.2" />
          <path {...common} d="M12 3.2V6M12 18v2.8M3.2 12H6M18 12h2.8" />
        </>
      ) : null}
    </Box>
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        height: MOBILE_HERO_HEIGHT,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: "28px",
          transform: "translateY(-36px)",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default async function MobileWhyChoose() {
  const locale = await getLocale();
  const copy = whyCopy(locale);
  const face = locale === "zh" ? { fontFamily: CJK_FONT } : barlow;

  const pages = 1 + copy.rows.length;

  return (
    <Box
      component="section"
      id={mobileAnchorId("why-us")}
      sx={{
        position: "relative",
        width: "100%",
        maskImage: TAIL_MASK,
        WebkitMaskImage: TAIL_MASK,
      }}
    >
      <Box sx={{ position: "relative", height: pages * MOBILE_HERO_HEIGHT }}>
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
        <Box sx={{ position: "relative", zIndex: 1, mt: `-${MOBILE_HERO_HEIGHT}px` }}>
          <Page>
            <Intro locale={locale} face={face} copy={copy} />
          </Page>
          {copy.rows.map((row, index) => (
            <Page key={row.title}>
              <RowPage
                face={face}
                icon={ROW_ICONS[index]}
                title={row.title}
                kicker={row.kicker}
                body={row.body}
                tags={row.tags}
              />
            </Page>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Intro({
  locale,
  face,
  copy,
}: {
  locale: Locale;
  face: { fontFamily: string };
  copy: ReturnType<typeof whyCopy>;
}) {
  return (
    <Box sx={{ width: "100%", textAlign: "center", ...face }}>
      <Typography
        component="h2"
        sx={{
          m: 0,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: locale === "zh" ? "0.08em" : "0.18em",
          lineHeight: 1.2,
          color: "rgba(255, 220, 160, 0.86)",
          ...face,
        }}
      >
        {copy.eyebrow}
      </Typography>
      <Typography
        component="p"
        className="solutions-title-3d"
        sx={{
          m: 0,
          mt: "8px",
          fontWeight: 700,
          fontSize: 48,
          lineHeight: 1,
          letterSpacing: "-0.02em",
          ...goldTextSx,
          ...face,
        }}
      >
        {copy.title}
      </Typography>
      <Typography
        sx={{
          m: "18px auto 0",
          maxWidth: 340,
          fontSize: 16,
          lineHeight: 1.4,
          fontWeight: 600,
          color: "#fff",
          ...face,
        }}
      >
        {copy.partner}
      </Typography>
      <Typography
        sx={{
          m: "10px auto 0",
          maxWidth: 320,
          fontSize: 13,
          lineHeight: 1.45,
          letterSpacing: "0.04em",
          color: "rgba(255, 220, 160, 0.78)",
          ...face,
        }}
      >
        {copy.promise}
      </Typography>
      <Box sx={{ display: "flex", gap: "8px", mt: "28px" }}>
        {copy.stats.map(([value, label]) => (
          <Box key={label} sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              className="solutions-title-3d"
              sx={{ m: 0, fontSize: 28, fontWeight: 700, lineHeight: 1, ...goldTextSx, ...face }}
            >
              {value}
            </Typography>
            <Typography
              sx={{
                m: 0,
                mt: "6px",
                fontSize: 12,
                lineHeight: 1.3,
                color: "rgba(255,255,255,0.72)",
                ...face,
              }}
            >
              {label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function RowPage({
  face,
  icon,
  title,
  kicker,
  body,
  tags,
}: {
  face: { fontFamily: string };
  icon: (typeof ROW_ICONS)[number];
  title: string;
  kicker: string;
  body: string;
  tags: readonly string[];
}) {
  return (
    <Box sx={{ width: "100%", textAlign: "center", ...face }}>
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          width: 64,
          height: 64,
          mx: "auto",
          borderRadius: "18px",
          color: "#F6C15A",
          border: "1px solid rgba(246, 193, 90, 0.45)",
          bgcolor: "rgba(246, 193, 90, 0.08)",
        }}
      >
        <RowIcon name={icon} />
      </Box>
      <Typography
        component="h3"
        sx={{ m: 0, mt: "28px", fontSize: 32, fontWeight: 700, lineHeight: 1.15, color: "#fff", ...face }}
      >
        {title}
      </Typography>
      <Typography
        sx={{
          m: 0,
          mt: "14px",
          fontSize: 15,
          fontWeight: 600,
          lineHeight: 1.35,
          color: "#F6C15A",
          ...face,
        }}
      >
        {kicker}
      </Typography>
      <Typography
        sx={{
          m: "22px auto 0",
          maxWidth: 340,
          fontSize: 15,
          lineHeight: 1.65,
          color: "rgba(255,255,255,0.9)",
          ...face,
        }}
      >
        {body}
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", mt: "28px" }}>
        {tags.map((tag) => (
          <Box
            key={tag}
            sx={{
              px: "14px",
              py: "7px",
              borderRadius: "999px",
              background: GOLD_FILL,
              boxShadow: "0 0 0 1px #FFE7A3, 0 4px 14px rgba(255, 168, 56, 0.45)",
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1.3,
              color: GOLD_INK,
            }}
          >
            {tag}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

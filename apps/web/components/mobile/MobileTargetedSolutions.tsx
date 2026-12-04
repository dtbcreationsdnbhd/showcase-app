import Box from "@mui/material/Box";
import Image from "next/image";
import { getLocale } from "@/lib/get-locale";
import {
  MOBILE_DESIGN_WIDTH,
  MOBILE_HERO_HEIGHT,
  mobileAnchorId,
} from "@/lib/landing-layout-mobile";

/** Same wash the hero lays over its stage. */
const SHADE = "rgba(30, 4, 16, 0.45)";
/** Short feather so the cards floor can show through where the two pictures meet. */
const TOP_FADE = 48;
const TOP_FADE_MASK = `linear-gradient(to bottom, transparent 0px, #000 ${TOP_FADE}px)`;

export default async function MobileTargetedSolutions({
  heroSrc,
}: {
  heroSrc: string | null;
}) {
  const locale = await getLocale();
  const zh = locale === "zh";
  const src = zh
    ? "/landing/solution-content-mobile-cn.png"
    : "/landing/solution-content-mobile-en.png";
  const alt = zh
    ? "精准的解决方案，助力企业实现更智慧的业务增长"
    : "Smart solutions for smarter business growth";

  return (
    <Box
      component="section"
      id={mobileAnchorId("solutions")}
      sx={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        height: MOBILE_HERO_HEIGHT,
        mt: `-${TOP_FADE}px`,
        overflow: "hidden",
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
          position: "absolute",
          inset: 0,
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="img"
          src={src}
          alt={alt}
          sx={{
            display: "block",
            width: "100%",
            height: "auto",
            pointerEvents: "none",
            userSelect: "none",
          }}
        />
      </Box>
    </Box>
  );
}

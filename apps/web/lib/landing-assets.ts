import { existsSync } from "node:fs";
import { join } from "node:path";

function publicUrl(relativeFromPublic: string): string | null {
  const abs = join(process.cwd(), "public", relativeFromPublic);
  if (!existsSync(abs)) {
    return null;
  }
  return `/${relativeFromPublic.replaceAll("\\", "/")}`;
}

/** Drop `logo.svg` or `logo_v1.png` into `apps/web/public/landing/`. */
export function getLandingLogoSrc(): string | null {
  return publicUrl("landing/logo.svg") ?? publicUrl("landing/logo_v1.png");
}

/** Drop `hero-bg.png` or `hero.png` (or `.jpg` / `.webp`) into `apps/web/public/landing/`. */
export function getLandingHeroSrc(): string | null {
  return (
    publicUrl("landing/hero-bg.png") ??
    publicUrl("landing/hero.png") ??
    publicUrl("landing/hero.jpg") ??
    publicUrl("landing/hero.webp")
  );
}

/** Drop `hero-bg-desktop.jpg` (or `.png` / `.webp`) into `apps/web/public/landing/`. */
export function getLandingHeroDesktopSrc(): string | null {
  return (
    publicUrl("landing/hero-bg-desktop.jpg") ??
    publicUrl("landing/hero-bg-desktop.png") ??
    publicUrl("landing/hero-bg-desktop.webp")
  );
}

/** Portrait crop of the desktop stage. */
export function getLandingHeroMobileSrc(): string | null {
  return publicUrl("landing/hero-mobile-stage.jpg");
}

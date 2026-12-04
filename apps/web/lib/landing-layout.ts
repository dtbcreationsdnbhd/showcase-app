/** 1920-wide stage the landing scales from. Add a section's height here when it lands. */
export const LANDING_DESIGN_WIDTH = 1920;
export const FIGMA_FRAME_WIDTH = 1440;

/** Figma desktop frame is 1440; map those px onto the 1920 stage. */
export function figmaPx(px: number): number {
  return (px * LANDING_DESIGN_WIDTH) / FIGMA_FRAME_WIDTH;
}

export const HERO_DESIGN_HEIGHT = 1200;
/**
 * Stage px for one viewport tall page: after `scale(100vw/1920)` it reads as 100vh.
 * Use in CSS height: `calc(${LANDING_DESIGN_WIDTH}px * 100vh / 100vw)`.
 */
export const STAGE_VIEWPORT_PAGE_HEIGHT_CSS = `calc(${LANDING_DESIGN_WIDTH}px * 100vh / 100vw)`;
/** Outer project card on the 1920 stage. Figma 276×414.75 maps to 368×553. */
export const SHOWCASE_CARD_W = figmaPx(276);
export const SHOWCASE_CARD_H = figmaPx(414.75);
export const SHOWCASE_COLUMNS = 3;
const SHOWCASE_CARD_GAP = figmaPx(24);
/** FAQ fills one viewport and scrolls away with the section. */
export const FAQ_VIEWPORT_PAGES = 1;
/** Contact form is one full viewport on the scaled stage (not fixed Figma px). */
export const CONTACT_FORM_VIEWPORT_PAGES = 1;
export const CONTACT_FORM_HEIGHT_CSS = STAGE_VIEWPORT_PAGE_HEIGHT_CSS;
/** Short fade from the hero photo into the solutions background. */
export const HERO_BOTTOM_FADE = figmaPx(110);
/**
 * Hold transparency over the dark field, then fade the image in across the glow.
 */
export const CONTACT_WAVE_MASK_HOLD_PCT = 46;
export const CONTACT_WAVE_MASK_FADE = HERO_BOTTOM_FADE * 1.8;
export const FOOTER_HEIGHT = figmaPx(220);
/** Projects page grid: wider than the landing's 3-card row. */
export const PROJECTS_PAGE_COLUMNS = 4;

export function projectsGridHeight(projectCount: number, columns: number) {
  const rows = Math.max(1, Math.ceil(projectCount / columns));
  return rows * SHOWCASE_CARD_H + (rows - 1) * SHOWCASE_CARD_GAP;
}

/**
 * Why Choose: three scrolling copy rows. Each row is one viewport, then holds
 * still in the middle for another viewport so it takes extra scrolling to leave.
 * The tail keeps the picture full-screen until the last row's pause ends.
 */
export const WHY_US_HOLD_PAGES = 1;
export const WHY_US_TAIL_PAGES = 0.5;
export const WHY_US_VIEWPORT_PAGES = 3 * (1 + WHY_US_HOLD_PAGES) + WHY_US_TAIL_PAGES;
/** Solutions poster fills one viewport. */
export const SOLUTIONS_VIEWPORT_PAGES = 1;
/** Project cards fill one viewport and scroll away with the section. */
export const HERO_CARDS_VIEWPORT_PAGES = 1;

/** Fixed stage sections. Why Us / Solutions / Contact / FAQ use viewport pages. */
export const LANDING_HEIGHT_WITHOUT_SOLUTIONS = HERO_DESIGN_HEIGHT + FOOTER_HEIGHT;

/**
 * Approximate design height assuming a 16:9 viewport for one page.
 * Prefer `landingFrameHeightCss()` for the live scaled frame.
 */
export const LANDING_DESIGN_HEIGHT =
  LANDING_HEIGHT_WITHOUT_SOLUTIONS +
  SOLUTIONS_VIEWPORT_PAGES * (LANDING_DESIGN_WIDTH * (9 / 16)) +
  WHY_US_VIEWPORT_PAGES * (LANDING_DESIGN_WIDTH * (9 / 16)) +
  CONTACT_FORM_VIEWPORT_PAGES * (LANDING_DESIGN_WIDTH * (9 / 16)) +
  FAQ_VIEWPORT_PAGES * (LANDING_DESIGN_WIDTH * (9 / 16));

/** Screen-space height of the scaled landing frame (vh pages + fixed stage sections). */
export function landingFrameHeightCss(): string {
  const fixed = LANDING_HEIGHT_WITHOUT_SOLUTIONS;
  return `calc(100vw * ${fixed} / ${LANDING_DESIGN_WIDTH} + ${HERO_CARDS_VIEWPORT_PAGES + SOLUTIONS_VIEWPORT_PAGES + WHY_US_VIEWPORT_PAGES + CONTACT_FORM_VIEWPORT_PAGES + FAQ_VIEWPORT_PAGES} * 100vh)`;
}

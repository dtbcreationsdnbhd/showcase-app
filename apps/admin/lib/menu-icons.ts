/** Keep these ids aligned with MENU_ICONS in apps/web/lib/landing-nav.ts. */
export const MENU_ICONS = [
  "send",
  "search",
  "page",
  "link",
  "chart",
  "test",
  "video",
  "character",
  "drama",
  "music",
  "screen",
  "adult",
] as const;

export type MenuIconName = (typeof MENU_ICONS)[number];

export const MENU_ICON_LABELS: Record<MenuIconName, string> = {
  send: "Send",
  search: "Search",
  page: "Page",
  link: "Link",
  chart: "Chart",
  test: "Test",
  video: "Video",
  character: "Character",
  drama: "Drama",
  music: "Music",
  screen: "Screen",
  adult: "18+",
};

export function isMenuIcon(value: string): value is MenuIconName {
  return (MENU_ICONS as readonly string[]).includes(value);
}

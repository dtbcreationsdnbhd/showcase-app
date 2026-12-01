import type { ProjectCategory } from "@/lib/project-categories";

/** Keep these ids aligned with SERVICES_MENU in apps/web/lib/landing-nav.ts. */
export const NAV_MENU_ITEMS: readonly {
  id: string;
  label: string;
  category: ProjectCategory;
  match?: readonly string[];
}[] = [
  { id: "teleflies", label: "TeleFlies", category: "digital_tools", match: ["Telefies"] },
  { id: "seo", label: "SEO", category: "service" },
  { id: "ai-video", label: "AI Video", category: "website_designs" },
  { id: "ai-ip-video", label: "AI IP Video", category: "website_designs" },
  { id: "ai-drama", label: "AI Drama", category: "website_designs", match: ["Short Drama"] },
  { id: "ai-mv", label: "AI MV", category: "website_designs", match: ["Music"] },
  { id: "movie-site", label: "Movie Site", category: "platform_creation" },
  { id: "porn-site", label: "Porn Site", category: "platform_creation" },
];

const NAV_MENU_IDS = new Set(NAV_MENU_ITEMS.map((item) => item.id));

export function isNavMenuKey(value: string) {
  return NAV_MENU_IDS.has(value);
}

function compactName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Saved key, or the menu item the current name would open. */
export function suggestMenuKey(project?: {
  menuKey?: string;
  name?: string;
  nameZh?: string;
  category?: string;
} | null) {
  const current = project?.menuKey?.trim() ?? "";
  if (current && isNavMenuKey(current)) return current;
  if (!project) return "";

  const names = [project.name ?? "", project.nameZh ?? ""].map(compactName).filter(Boolean);
  if (names.length === 0) return "";

  let best: { id: string; score: number } | null = null;
  for (const item of NAV_MENU_ITEMS) {
    if (project.category && item.category !== project.category) continue;
    const needles = [item.label, ...(item.match ?? [])]
      .map(compactName)
      .filter((needle) => needle.length >= 3);
    let score = 0;
    for (const needle of needles) {
      for (const name of names) {
        if (name === needle) score = Math.max(score, 100);
        else if (name.startsWith(needle)) score = Math.max(score, 80);
        else if (needle.length >= 4 && name.includes(needle)) score = Math.max(score, 50);
      }
    }
    if (score >= 50 && (!best || score > best.score)) best = { id: item.id, score };
  }

  return best?.id ?? "";
}

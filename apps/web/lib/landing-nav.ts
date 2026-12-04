import type { ProjectCategory } from "@/lib/project-categories";
import type { ShowcaseProject } from "@/lib/projects";

/** Mobile menu links. Services are listed in the menu itself. */
export const NAV_LINKS = [
  { label: "HOME", hash: "#top", center: false },
  { label: "SOLUTIONS", hash: "#solutions", center: true },
  { label: "WHY US", hash: "#why-us", center: true },
  { label: "FAQ", hash: "#faq", center: true },
] as const;

/** Desktop navbar links: projects live in the SERVICES dropdown instead. */
export const DESKTOP_NAV_LINKS = [
  { label: "HOME", hash: "#top", center: false },
  { label: "SERVICES/PROJECTS", hash: "#services", center: true },
  { label: "SOLUTIONS", hash: "#solutions", center: true },
  { label: "WHY US", hash: "#why-us", center: true },
  { label: "FAQ", hash: "#faq", center: true },
] as const;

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

export type ServiceIcon = (typeof MENU_ICONS)[number];

export function isMenuIcon(value: string): value is ServiceIcon {
  return (MENU_ICONS as readonly string[]).includes(value);
}

type Localized = { en: string; zh?: string };

/** The four navbar columns. Rows come from projects in `category`. */
export type ServiceGroup = {
  id: string;
  title: Localized;
  accent: "pink" | "service" | "gradient" | "orange";
  badge?: Localized;
  category: ProjectCategory;
};

/** Kept for the hero-card anchor. Menu items open that service's detail popup. */
export const SERVICES_MENU_HASH = "#hero-cards";
export const SERVICES_MENU: ServiceGroup[] = [
  {
    id: "digital-tools",
    title: { en: "Digital Tools", zh: "数字化工具" },
    accent: "pink",
    category: "digital_tools",
  },
  {
    id: "service",
    title: { en: "SEO Services", zh: "SEO 服务" },
    accent: "service",
    category: "service",
  },
  {
    id: "website-designs",
    title: { en: "Website Designs", zh: "网站设计" },
    accent: "gradient",
    category: "website_designs",
  },
  {
    id: "platform-creation",
    title: { en: "Platform Creation", zh: "平台搭建" },
    accent: "orange",
    badge: { en: "with Ads Dashboard", zh: "配备广告数据管理后台" },
    category: "platform_creation",
  },
];

/** Projects that belong in this navbar column, in list order. */
export function projectsInMenuGroup(
  category: ProjectCategory,
  projects: readonly ShowcaseProject[],
): ShowcaseProject[] {
  return projects.filter((project) => project.category === category);
}

export function menuProjectLabel(project: ShowcaseProject, locale: "en" | "zh") {
  if (locale === "zh" && project.nameZh.trim()) return project.nameZh;
  return project.name;
}

export function menuProjectDesc(project: ShowcaseProject, locale: "en" | "zh") {
  if (locale === "zh" && project.menuDescZh.trim()) return project.menuDescZh;
  return project.menuDesc;
}

/** True while a navbar/hash scroll is in flight — How We Work scrubs 1:1 (fast-forward). */
let landingNavDepth = 0;

export function isLandingNav(): boolean {
  return landingNavDepth > 0;
}

function releaseLandingNav() {
  landingNavDepth = Math.max(0, landingNavDepth - 1);
  if (landingNavDepth === 0) {
    window.dispatchEvent(new Event("scroll"));
  }
}

/** Smooth-scroll to a hash target. How We Work fast-forwards with the trip. */
export function scrollLandingBy(delta: number): void {
  landingNavDepth += 1;
  window.scrollBy({ top: delta, behavior: "smooth" });
  const onEnd = () => {
    window.removeEventListener("scrollend", onEnd);
    window.clearTimeout(timeout);
    requestAnimationFrame(() => requestAnimationFrame(releaseLandingNav));
  };
  window.addEventListener("scrollend", onEnd);
  const timeout = window.setTimeout(onEnd, 2000);
}

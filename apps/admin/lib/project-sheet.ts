export const FEATURE_ICONS = [
  "search",
  "gear",
  "doc",
  "link",
  "chart",
  "headset",
  "display",
  "image",
  "users",
  "eye",
  "clapper",
  "megaphone",
  "star",
  "video",
  "share",
  "music",
  "waveform",
  "sliders",
  "headphones",
  "layers",
  "pencil",
  "sparkle",
  "camera",
  "robot",
  "chat",
] as const;

export type FeatureIconName = (typeof FEATURE_ICONS)[number];

export type ProjectFeature = {
  label: string;
  icon: FeatureIconName;
  /** Optional Chinese label. Empty means the site shows `label`. */
  labelZh?: string;
};

export const MAX_PROJECT_FEATURES = 6;

export const FEATURE_ICON_LABELS: Record<FeatureIconName, string> = {
  search: "Search",
  gear: "Gear",
  doc: "Document",
  link: "Link",
  chart: "Chart",
  headset: "Headset",
  display: "Display",
  image: "Image",
  users: "Users",
  eye: "Eye",
  clapper: "Clapper",
  megaphone: "Megaphone",
  star: "Star",
  video: "Video",
  share: "Share",
  music: "Music",
  waveform: "Waveform",
  sliders: "Sliders",
  headphones: "Headphones",
  layers: "Layers",
  pencil: "Pencil",
  sparkle: "Sparkle",
  camera: "Camera",
  robot: "Robot",
  chat: "Chat",
};

export function isFeatureIcon(value: unknown): value is FeatureIconName {
  return (
    typeof value === "string" &&
    (FEATURE_ICONS as readonly string[]).includes(value)
  );
}

export function parseProjectFeatures(value: unknown): ProjectFeature[] {
  if (!Array.isArray(value)) return [];

  const features: ProjectFeature[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as { label?: unknown; labelZh?: unknown; icon?: unknown };
    const label = String(record.label ?? "").trim();
    const labelZh = String(record.labelZh ?? "").trim();
    if (!label || !isFeatureIcon(record.icon)) continue;
    features.push({
      label,
      icon: record.icon,
      ...(labelZh ? { labelZh } : {}),
    });
    if (features.length === MAX_PROJECT_FEATURES) break;
  }

  return features;
}

export type SiteLink = {
  label: string;
  /** Optional Chinese label. Empty means the site shows `label`. */
  labelZh?: string;
  url: string;
};

export const MAX_SITE_LINKS = 6;

/** Saved links win. An older single landing URL becomes one Link button. */
export function parseSiteLinks(value: unknown, legacyUrl = ""): SiteLink[] {
  const links: SiteLink[] = [];
  if (Array.isArray(value)) {
    for (const item of value) {
      if (!item || typeof item !== "object") continue;
      const record = item as { label?: unknown; labelZh?: unknown; url?: unknown };
      const label = String(record.label ?? "").trim();
      const labelZh = String(record.labelZh ?? "").trim();
      const url = String(record.url ?? "").trim();
      if (!label || !url) continue;
      links.push({ label, url, ...(labelZh ? { labelZh } : {}) });
      if (links.length === MAX_SITE_LINKS) break;
    }
  }
  if (links.length > 0) return links;

  const legacy = legacyUrl.trim();
  if (!legacy) return [];
  return [{ label: "Link", url: legacy }];
}

"use server";

import { revalidatePath } from "next/cache";

import { ownedProjectMediaPath } from "@/lib/project-media";
import { isProjectCategory, projectTable } from "@/lib/projects";
import {
  MAX_PROJECT_FEATURES,
  MAX_SITE_LINKS,
  isFeatureIcon,
  type ProjectFeature,
  type SiteLink,
} from "@/lib/project-sheet";
import { isMenuIcon } from "@/lib/menu-icons";
import { roleOf } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "project-images";

type ActionResult = { ok: true } | { ok: false; message: string };

const PROJECT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function createShowcaseProject(
  formData: FormData,
): Promise<ActionResult> {
  const id = String(formData.get("id") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const categoryRaw = String(formData.get("category") ?? "").trim();
  const sheet = readSheet(formData);
  const mainMedia = readUploadedMedia(formData.get("uploadedMainUrl"), id);
  const detailMedia = formData.getAll("uploadedDetailUrls").map((value) => readUploadedMedia(value, id));

  if (!PROJECT_ID.test(id)) {
    return { ok: false, message: "Could not save the project." };
  }

  if (!isProjectCategory(categoryRaw)) {
    return { ok: false, message: "Pick a category." };
  }
  const category = categoryRaw;

  if (!name) {
    return { ok: false, message: "Fill in every field." };
  }

  if (!sheet.ok) return sheet;
  const menu = readMenu(formData);
  if (!menu.ok) return menu;

  if (!mainMedia.ok) {
    return { ok: false, message: "Could not save the project." };
  }

  if (detailMedia.some((item) => !item.ok)) {
    return { ok: false, message: "Could not save the project." };
  }
  const details = detailMedia.flatMap((item) => (item.ok && item.media ? [item.media] : []));

  let table: ReturnType<typeof projectTable>;
  try {
    table = projectTable();
  } catch {
    return {
      ok: false,
      message: "Missing NEXT_PUBLIC_PROJECT_TABLE.",
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (roleOf(user) !== "admin") {
    return { ok: false, message: user ? "Admin access is required." : "Sign in to create a project." };
  }

  const uploaded = [
    ...(mainMedia.media ? [mainMedia.media.path] : []),
    ...details.map((item) => item.path),
  ];
  const mainUrl = mainMedia.media?.url ?? "";
  const detailUrls = details.map((item) => item.url);
  const showCard = readShowCard(formData);
  if (showCard && !mainUrl) {
    if (uploaded.length > 0) await supabase.storage.from(BUCKET).remove(uploaded);
    return { ok: false, message: "Upload a main image or video to show the card." };
  }

  const row = {
    id,
    name,
    category,
    menu_desc: menu.desc,
    menu_desc_zh: menu.descZh,
    menu_icon: menu.icon,
    show_card: showCard,
    tags: [],
    subtitle: sheet.subtitle,
    features: sheet.features,
    why_it: sheet.whyIt,
    how_we_help: sheet.howWeHelp,
    cta_text: sheet.ctaText,
    footer_text: sheet.footerText,
    challenge: "",
    solution: "",
    main_image_url: mainUrl,
    detail_image_urls: detailUrls,
    updated_at: new Date().toISOString(),
  };
  const saved = await writeProject(supabase, table, "insert", row, sheet);

  if (!saved.ok) {
    await supabase.storage.from(BUCKET).remove(uploaded);
    return saved;
  }

  revalidatePath("/projects");
  return { ok: true };
}

export async function updateShowcaseProject(
  formData: FormData,
): Promise<ActionResult> {
  const id = String(formData.get("id") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const categoryRaw = String(formData.get("category") ?? "").trim();
  const sheet = readSheet(formData);
  const mainMedia = readUploadedMedia(formData.get("uploadedMainUrl"), id);
  const detailMedia = formData.getAll("uploadedDetailUrls").map((value) => readUploadedMedia(value, id));
  const keptMain = String(formData.get("keptMainImage") ?? "").trim();
  const keptDetailInputs = formData
    .getAll("keptDetailImages")
    .map((value) => String(value).trim())
    .filter(Boolean);

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return { ok: false, message: "Could not save the project." };
  }

  if (!isProjectCategory(categoryRaw)) {
    return { ok: false, message: "Pick a category." };
  }
  const category = categoryRaw;

  if (!name) {
    return { ok: false, message: "Fill in every field." };
  }

  if (!sheet.ok) return sheet;
  const menu = readMenu(formData);
  if (!menu.ok) return menu;

  if (!mainMedia.ok || detailMedia.some((item) => !item.ok)) {
    return { ok: false, message: "Could not save the project." };
  }
  const uploadedMain = mainMedia.media;
  const uploadedDetails = detailMedia.flatMap((item) => (item.ok && item.media ? [item.media] : []));

  let table: ReturnType<typeof projectTable>;
  try {
    table = projectTable();
  } catch {
    return {
      ok: false,
      message: "Missing NEXT_PUBLIC_PROJECT_TABLE.",
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (roleOf(user) !== "admin") {
    return { ok: false, message: user ? "Admin access is required." : "Sign in to update a project." };
  }

  const uploaded = [
    ...(uploadedMain ? [uploadedMain.path] : []),
    ...uploadedDetails.map((item) => item.path),
  ];
  const discardUploads = async () => {
    if (uploaded.length > 0) await supabase.storage.from(BUCKET).remove(uploaded);
  };

  const { data: existing, error: readError } = await supabase
    .from(table)
    .select("id, main_image_url, detail_image_urls")
    .eq("id", id)
    .maybeSingle();

  if (readError) {
    await discardUploads();
    return { ok: false, message: saveError(readError.message) };
  }

  if (!existing) {
    await discardUploads();
    return { ok: false, message: "Could not save the project." };
  }

  const currentMain =
    typeof existing.main_image_url === "string" ? existing.main_image_url : "";
  const currentDetails: string[] = Array.isArray(existing.detail_image_urls)
    ? existing.detail_image_urls.filter(
        (item: unknown): item is string => typeof item === "string",
      )
    : [];
  if (keptMain && keptMain !== currentMain) {
    await discardUploads();
    return { ok: false, message: "Could not save the project." };
  }

  if (keptDetailInputs.some((url) => !currentDetails.includes(url))) {
    await discardUploads();
    return { ok: false, message: "Could not save the project." };
  }

  const keptDetailUrls = currentDetails.filter((url) =>
    keptDetailInputs.includes(url),
  );

  const mainUrl = uploadedMain?.url ?? keptMain;
  const detailUrls = [...keptDetailUrls, ...uploadedDetails.map((item) => item.url)];
  const showCard = readShowCard(formData);
  if (showCard && !mainUrl) {
    await discardUploads();
    return { ok: false, message: "Upload a main image or video to show the card." };
  }

  const saved = await writeProject(
    supabase,
    table,
    "update",
    {
      name,
      category,
      menu_desc: menu.desc,
      menu_desc_zh: menu.descZh,
      menu_icon: menu.icon,
      show_card: showCard,
      subtitle: sheet.subtitle,
      features: sheet.features,
      why_it: sheet.whyIt,
      how_we_help: sheet.howWeHelp,
      cta_text: sheet.ctaText,
      footer_text: sheet.footerText,
      main_image_url: mainUrl,
      detail_image_urls: detailUrls,
    },
    sheet,
    id,
  );

  if (!saved.ok) {
    await supabase.storage.from(BUCKET).remove(uploaded);
    return saved;
  }

  const dropped = [
    ...(mainUrl === currentMain || !currentMain ? [] : [currentMain]),
    ...currentDetails.filter((url) => !detailUrls.includes(url)),
  ];
  const droppedPaths = dropped
    .map(storagePath)
    .filter((path): path is string => path !== null && path.startsWith(`${id}/`) && !path.includes(".."));

  if (droppedPaths.length > 0) {
    await supabase.storage.from(BUCKET).remove(droppedPaths);
  }

  revalidatePath("/projects");
  return { ok: true };
}

export async function deleteShowcaseProject(id: string): Promise<ActionResult> {
  if (!PROJECT_ID.test(id)) {
    return { ok: false, message: "Could not delete the project." };
  }

  let table: ReturnType<typeof projectTable>;
  try {
    table = projectTable();
  } catch {
    return {
      ok: false,
      message: "Missing NEXT_PUBLIC_PROJECT_TABLE.",
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (roleOf(user) !== "admin") {
    return { ok: false, message: user ? "Admin access is required." : "Sign in to delete a project." };
  }

  const { data, error } = await supabase
    .from(table)
    .delete()
    .eq("id", id)
    .select("id");

  if (error || !data?.length) {
    return {
      ok: false,
      message: error ? deleteError(error.message) : "Could not delete the project.",
    };
  }

  const listed = await supabase.storage.from(BUCKET).list(id);
  if (!listed.error && listed.data?.length) {
    await supabase.storage.from(BUCKET).remove(
      listed.data.map((file) => `${id}/${file.name}`),
    );
  }

  revalidatePath("/projects");
  return { ok: true };
}

type ProjectSheet = {
  subtitle: string;
  features: ProjectFeature[];
  whyIt: string;
  howWeHelp: string;
  ctaText: string;
  footerText: string;
  siteLinks: SiteLink[];
  buttonUrl: string;
  nameZh: string;
  subtitleZh: string;
  whyItZh: string;
  howWeHelpZh: string;
  ctaTextZh: string;
  footerTextZh: string;
};

function zhColumns(sheet: ProjectSheet) {
  return {
    name_zh: sheet.nameZh,
    subtitle_zh: sheet.subtitleZh,
    why_it_zh: sheet.whyItZh,
    how_we_help_zh: sheet.howWeHelpZh,
    cta_text_zh: sheet.ctaTextZh,
    footer_text_zh: sheet.footerTextZh,
  };
}

function landingColumns(sheet: ProjectSheet) {
  return {
    landing_url: sheet.siteLinks[0]?.url ?? "",
  };
}

function siteLinkColumns(sheet: ProjectSheet) {
  return {
    site_links: sheet.siteLinks,
  };
}

function buttonColumns(sheet: ProjectSheet) {
  return {
    button_url: sheet.buttonUrl,
  };
}

const ZH_COLUMNS_MISSING =
  "Chinese fields need the new project columns. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

const LANDING_COLUMNS_MISSING =
  "Landing page fields need the new project columns. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

const SITE_LINKS_COLUMN_MISSING =
  "Visit site links need the new project column. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

const BUTTON_COLUMN_MISSING =
  "The button link needs the new project column. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

const MENU_KEY_COLUMN_MISSING =
  "The navbar link needs the new menu_key column. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

const MENU_COLUMNS_MISSING =
  "The navbar description needs the new menu columns. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

const SHOW_CARD_COLUMN_MISSING =
  "The website card switch needs the new show_card column. Run apps/web/supabase/schema.sql in the Supabase SQL Editor, then save again.";

function sheetHasZhColumns(sheet: ProjectSheet) {
  return Object.values(zhColumns(sheet)).some((value) => value.length > 0);
}

function missingZhColumn(message: string) {
  return message.includes("name_zh") || message.includes("schema cache");
}

function missingLandingColumn(message: string) {
  return message.includes("landing_url");
}

function missingSiteLinksColumn(message: string) {
  return message.includes("site_links");
}

function missingButtonColumn(message: string) {
  return message.includes("button_url");
}

function missingMenuKeyColumn(message: string) {
  return message.includes("menu_key");
}

function missingMenuColumn(message: string) {
  return message.includes("menu_desc") || message.includes("menu_icon");
}

function missingShowCardColumn(message: string) {
  return message.includes("show_card");
}

function sheetHasLanding(sheet: ProjectSheet) {
  return Object.values(landingColumns(sheet)).some((value) => value.length > 0);
}

type OfficeClient = Awaited<ReturnType<typeof createClient>>;

async function writeProject(
  supabase: OfficeClient,
  table: ReturnType<typeof projectTable>,
  mode: "insert" | "update",
  row: Record<string, unknown>,
  sheet: ProjectSheet,
  id?: string,
): Promise<ActionResult> {
  const withSheet = {
    ...row,
    ...zhColumns(sheet),
    ...landingColumns(sheet),
    ...siteLinkColumns(sheet),
    ...buttonColumns(sheet),
  };
  let wrote =
    mode === "insert"
      ? await supabase.from(table).insert(withSheet)
      : await supabase.from(table).update(withSheet).eq("id", id ?? "").select("id");

  if (wrote.error && missingSiteLinksColumn(wrote.error.message)) {
    if (sheet.siteLinks.length > 0) {
      return { ok: false, message: SITE_LINKS_COLUMN_MISSING };
    }
    const withoutSiteLinks = { ...row, ...zhColumns(sheet), ...landingColumns(sheet), ...buttonColumns(sheet) };
    wrote =
      mode === "insert"
        ? await supabase.from(table).insert(withoutSiteLinks)
        : await supabase.from(table).update(withoutSiteLinks).eq("id", id ?? "").select("id");
  }

  if (wrote.error && missingShowCardColumn(wrote.error.message)) {
    return { ok: false, message: SHOW_CARD_COLUMN_MISSING };
  }

  if (wrote.error && missingMenuColumn(wrote.error.message)) {
    return { ok: false, message: MENU_COLUMNS_MISSING };
  }

  if (wrote.error && missingMenuKeyColumn(wrote.error.message)) {
    if (String(row.menu_key ?? "").length > 0) {
      return { ok: false, message: MENU_KEY_COLUMN_MISSING };
    }
    const withoutMenuKey: Record<string, unknown> = { ...withSheet };
    delete withoutMenuKey.menu_key;
    wrote =
      mode === "insert"
        ? await supabase.from(table).insert(withoutMenuKey)
        : await supabase.from(table).update(withoutMenuKey).eq("id", id ?? "").select("id");
  }

  if (wrote.error && missingButtonColumn(wrote.error.message)) {
    if (sheet.buttonUrl) {
      return { ok: false, message: BUTTON_COLUMN_MISSING };
    }
    const withoutButton = {
      ...row,
      ...zhColumns(sheet),
      ...landingColumns(sheet),
      ...siteLinkColumns(sheet),
    };
    wrote =
      mode === "insert"
        ? await supabase.from(table).insert(withoutButton)
        : await supabase.from(table).update(withoutButton).eq("id", id ?? "").select("id");
  }

  if (!wrote.error && (mode === "insert" || (wrote.data?.length ?? 0) > 0)) {
    return { ok: true };
  }

  if (wrote.error && missingLandingColumn(wrote.error.message)) {
    if (sheetHasLanding(sheet)) {
      return { ok: false, message: LANDING_COLUMNS_MISSING };
    }
    const withoutLanding = { ...row, ...zhColumns(sheet) };
    wrote =
      mode === "insert"
        ? await supabase.from(table).insert(withoutLanding)
        : await supabase.from(table).update(withoutLanding).eq("id", id ?? "").select("id");
    if (!wrote.error && (mode === "insert" || (wrote.data?.length ?? 0) > 0)) {
      return { ok: true };
    }
  }

  if (wrote.error && missingZhColumn(wrote.error.message)) {
    if (sheetHasZhColumns(sheet)) return { ok: false, message: ZH_COLUMNS_MISSING };
    const plain =
      mode === "insert"
        ? await supabase.from(table).insert(row)
        : await supabase.from(table).update(row).eq("id", id ?? "").select("id");
    if (!plain.error && (mode === "insert" || (plain.data?.length ?? 0) > 0)) {
      return { ok: true };
    }
    return {
      ok: false,
      message: plain.error
        ? saveError(plain.error.message)
        : "Could not save the project. Run the showcase SQL in the Supabase SQL Editor first.",
    };
  }

  if (wrote.error) return { ok: false, message: saveError(wrote.error.message) };
  return {
    ok: false,
    message: "Could not save the project. Run the showcase SQL in the Supabase SQL Editor first.",
  };
}

function readShowCard(formData: FormData) {
  const value = String(formData.get("showCard") ?? "").trim().toLowerCase();
  return value === "on" || value === "true" || value === "1";
}

function readMenu(
  formData: FormData,
):
  | { ok: true; desc: string; descZh: string; icon: string }
  | { ok: false; message: string } {
  const desc = String(formData.get("menuDesc") ?? "").trim();
  const descZh = String(formData.get("menuDescZh") ?? "").trim();
  const icon = String(formData.get("menuIcon") ?? "").trim();
  if (!desc) return { ok: false, message: "Fill in the menu description." };
  if (!isMenuIcon(icon)) return { ok: false, message: "Pick a menu icon." };
  return { ok: true, desc, descZh, icon };
}

function readSheet(formData: FormData):
  | ({ ok: true } & ProjectSheet)
  | { ok: false; message: string } {
  const subtitle = String(formData.get("subtitle") ?? "").trim();
  const whyIt = String(formData.get("whyIt") ?? "").trim();
  const howWeHelp = String(formData.get("howWeHelp") ?? "").trim();
  const ctaText = String(formData.get("ctaText") ?? "").trim();
  const footerText = String(formData.get("footerText") ?? "").trim();
  const nameZh = String(formData.get("nameZh") ?? "").trim();
  const subtitleZh = String(formData.get("subtitleZh") ?? "").trim();
  const whyItZh = String(formData.get("whyItZh") ?? "").trim();
  const howWeHelpZh = String(formData.get("howWeHelpZh") ?? "").trim();
  const ctaTextZh = String(formData.get("ctaTextZh") ?? "").trim();
  const footerTextZh = String(formData.get("footerTextZh") ?? "").trim();
  const buttonUrl = String(formData.get("buttonUrl") ?? "").trim();
  const siteLinks = readSiteLinks(formData);
  if (!siteLinks.ok) return siteLinks;

  if (buttonUrl && !landingPageUrl(buttonUrl)) {
    return {
      ok: false,
      message: "Button link must start with http:// or https://.",
    };
  }

  if (!subtitle || !whyIt || !howWeHelp || !ctaText || !footerText) {
    return { ok: false, message: "Fill in every field." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(String(formData.get("features") ?? ""));
  } catch {
    return { ok: false, message: "Add between 1 and 6 key features." };
  }

  if (
    !Array.isArray(parsed) ||
    parsed.length === 0 ||
    parsed.length > MAX_PROJECT_FEATURES
  ) {
    return { ok: false, message: "Add between 1 and 6 key features." };
  }

  const features: ProjectFeature[] = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object") {
      return { ok: false, message: "Each key feature needs a name and an icon." };
    }
    const label = String((item as { label?: unknown }).label ?? "").trim();
    const labelZh = String((item as { labelZh?: unknown }).labelZh ?? "").trim();
    const icon = (item as { icon?: unknown }).icon;
    if (!label || !isFeatureIcon(icon)) {
      return { ok: false, message: "Each key feature needs a name and an icon." };
    }
    features.push(labelZh ? { label, labelZh, icon } : { label, icon });
  }

  return {
    ok: true,
    subtitle,
    features,
    whyIt,
    howWeHelp,
    ctaText,
    footerText,
    siteLinks: siteLinks.siteLinks,
    buttonUrl,
    nameZh,
    subtitleZh,
    whyItZh,
    howWeHelpZh,
    ctaTextZh,
    footerTextZh,
  };
}

function readSiteLinks(
  formData: FormData,
): { ok: true; siteLinks: SiteLink[] } | { ok: false; message: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(String(formData.get("siteLinks") ?? "[]"));
  } catch {
    return { ok: false, message: "Could not read the visit site links." };
  }
  if (!Array.isArray(parsed)) {
    return { ok: false, message: "Could not read the visit site links." };
  }

  const siteLinks: SiteLink[] = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object") {
      return { ok: false, message: "Each visit site link needs a label and a URL." };
    }
    const label = String((item as { label?: unknown }).label ?? "").trim();
    const labelZh = String((item as { labelZh?: unknown }).labelZh ?? "").trim();
    const url = String((item as { url?: unknown }).url ?? "").trim();
    if (!label && !labelZh && !url) continue;
    if (!label || !url) {
      return { ok: false, message: "Each visit site link needs a label and a URL." };
    }
    if (!landingPageUrl(url)) {
      return { ok: false, message: "Visit site links must start with http:// or https://." };
    }
    siteLinks.push(labelZh ? { label, labelZh, url } : { label, url });
  }

  if (siteLinks.length > MAX_SITE_LINKS) {
    return { ok: false, message: `Add up to ${MAX_SITE_LINKS} visit site links.` };
  }

  return { ok: true, siteLinks };
}

function landingPageUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function readUploadedMedia(value: FormDataEntryValue | null, projectId: string) {
  const url = String(value ?? "").trim();
  if (!url) return { ok: true as const, media: null };
  const path = ownedProjectMediaPath(url, projectId);
  if (!path) return { ok: false as const, media: null };
  return { ok: true as const, media: { url, path } };
}

function storagePath(url: string) {
  const markers = [
    `/storage/v1/object/public/${BUCKET}/`,
    `/object/public/${BUCKET}/`,
  ];

  for (const marker of markers) {
    const index = url.indexOf(marker);
    if (index === -1) continue;
    return decodeURIComponent(url.slice(index + marker.length).split("?")[0]);
  }

  return null;
}

function saveError(message: string) {
  if (/does not exist|Bucket not found|relation|row-level security|permission denied/i.test(message)) {
    return "Could not save the project. Run the showcase SQL in the Supabase SQL Editor first.";
  }

  return "Could not save the project.";
}

function deleteError(message: string) {
  if (/does not exist|permission denied|row-level security/i.test(message)) {
    return "Could not delete the project. Run the showcase SQL in the Supabase SQL Editor first.";
  }

  return "Could not delete the project.";
}

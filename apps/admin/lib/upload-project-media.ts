import { createClient } from "@/lib/supabase/client";

const BUCKET = "project-images";
const PROJECT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type UploadResult = { ok: true } | { ok: false; message: string };

function mediaFile(value: FormDataEntryValue | null) {
  if (!(value instanceof File) || value.size === 0) return null;
  return value;
}

function extension(file: File) {
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "video/mp4") return "mp4";
  if (file.type === "video/webm") return "webm";
  return "jpg";
}

function uploadError(message: string) {
  if (/size|too large|payload/i.test(message)) {
    return "Each video must be 50 MB or smaller, and each image 5 MB or smaller.";
  }
  return "Could not upload the media. Try again.";
}

/**
 * Uploads new media straight to Storage, then removes the files from the form.
 * The save request only carries the public URLs, so it stays under the host body limit.
 */
export async function uploadProjectFiles(formData: FormData): Promise<UploadResult> {
  const id = String(formData.get("id") ?? "").trim();
  const main = mediaFile(formData.get("mainImage"));
  const details = formData.getAll("detailImages").flatMap((value) => {
    const file = mediaFile(value);
    return file ? [file] : [];
  });
  formData.delete("mainImage");
  formData.delete("detailImages");

  if (!main && details.length === 0) return { ok: true };
  if (!PROJECT_ID.test(id)) return { ok: false, message: "Could not save the project." };

  const supabase = createClient();
  const uploaded: string[] = [];

  async function send(file: File, kind: "main" | "detail") {
    const path = `${id}/${kind}-${crypto.randomUUID()}.${extension(file)}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      contentType: file.type,
      upsert: false,
    });
    if (error) {
      if (uploaded.length > 0) await supabase.storage.from(BUCKET).remove(uploaded);
      return { ok: false as const, message: uploadError(error.message) };
    }
    uploaded.push(path);
    return {
      ok: true as const,
      url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl,
    };
  }

  if (main) {
    const saved = await send(main, "main");
    if (!saved.ok) return saved;
    formData.set("uploadedMainUrl", saved.url);
  }

  for (const file of details) {
    const saved = await send(file, "detail");
    if (!saved.ok) return saved;
    formData.append("uploadedDetailUrls", saved.url);
  }

  return { ok: true };
}

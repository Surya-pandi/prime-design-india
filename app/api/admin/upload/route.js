import { randomUUID } from "node:crypto";
import { requireAdmin } from "../../../../lib/admin-auth";

export const runtime = "nodejs";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export async function POST(request) {
  const session = await requireAdmin();
  if (session.error) return session.error;

  const formData = await request.formData();
  const file = formData.get("file");
  const folder = String(formData.get("folder") || "general").replace(/[^a-z0-9-]/gi, "");

  if (!file || typeof file.arrayBuffer !== "function" || !ALLOWED_TYPES.has(file.type)) {
    return Response.json({ error: "Choose a JPG, PNG, WebP, or GIF image." }, { status: 400 });
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return Response.json({ error: "Images must be 8 MB or smaller." }, { status: 400 });
  }

  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${folder}/${Date.now()}-${randomUUID()}.${extension}`;
  const { error } = await session.admin.storage.from("site-media").upload(path, file, {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false
  });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  const { data } = session.admin.storage.from("site-media").getPublicUrl(path);
  return Response.json({ url: data.publicUrl, path });
}

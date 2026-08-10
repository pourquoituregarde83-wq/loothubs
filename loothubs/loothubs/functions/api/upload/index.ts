import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { requireAdmin } from "../../_lib/auth";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 60 * 1024 * 1024;

const ALLOWED = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/webp": "image",
  "image/gif": "image",
  "video/mp4": "video",
  "video/webm": "video",
} as const;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!file || !(file instanceof File)) return errorJson("Aucun fichier reçu.", 422);

  const kind = ALLOWED[file.type as keyof typeof ALLOWED];
  if (!kind) return errorJson("Format non supporté.", 415);

  const maxBytes = kind === "image" ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES;
  if (file.size > maxBytes) return errorJson("Fichier trop volumineux.", 413);

  const ext = file.name.split(".").pop() ?? "bin";
  const key = `${kind}s/${crypto.randomUUID()}.${ext}`;

  await env.MEDIA.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type },
  });

  return json({ type: kind, url: `/api/files/${key}` }, { status: 201 });
};

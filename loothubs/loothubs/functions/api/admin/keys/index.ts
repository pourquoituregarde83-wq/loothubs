import { z } from "zod";
import { type Env } from "../../../_lib/types";
import { json, errorJson } from "../../../_lib/responses";
import { requireAdmin } from "../../../_lib/auth";
import { generateKey, hashKey, previewOf } from "../../../_lib/keys";
import { newId } from "../../../_lib/ids";

// Liste des clés — jamais la valeur en clair, seulement l'aperçu (4 derniers caractères).
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const { results } = await env.DB.prepare(
    `SELECT id, key_preview, role, status, note, created_at, redeemed_at
     FROM access_keys ORDER BY created_at DESC`
  ).all();

  return json({ keys: results });
};

const schema = z.object({
  count: z.number().int().min(1).max(50).default(1),
  note: z.string().trim().max(120).optional(),
});

// Génère une ou plusieurs clés client. La valeur en clair n'est renvoyée
// qu'à cet instant précis, pour que l'admin la copie — elle ne sera plus
// jamais accessible ensuite (seul le hash est conservé en base).
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const body = schema.safeParse(await request.json().catch(() => ({})));
  if (!body.success) return errorJson("Requête invalide.", 422);

  const created: { id: string; key: string }[] = [];

  for (let i = 0; i < body.data.count; i++) {
    const key = generateKey();
    const keyHash = await hashKey(key);
    const id = newId("key");
    await env.DB.prepare(
      "INSERT INTO access_keys (id, key_hash, key_preview, role, status, note) VALUES (?, ?, ?, 'customer', 'unused', ?)"
    )
      .bind(id, keyHash, previewOf(key), body.data.note ?? null)
      .run();
    created.push({ id, key });
  }

  return json({ keys: created }, { status: 201 });
};

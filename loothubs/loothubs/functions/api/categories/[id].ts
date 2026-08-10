import { z } from "zod";
import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { requireAdmin } from "../../_lib/auth";
import { slugify } from "../../_lib/ids";

const schema = z.object({
  name: z.string().trim().min(2).max(60),
});

export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return errorJson("Nom invalide.", 422);

  const slug = slugify(body.data.name);
  await env.DB.prepare("UPDATE categories SET name = ?, slug = ? WHERE id = ?")
    .bind(body.data.name, slug, params.id as string)
    .run();

  return json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env> = async ({ request, env, params }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const inUse = await env.DB.prepare("SELECT id FROM products WHERE category_id = ? LIMIT 1")
    .bind(params.id as string)
    .first();
  if (inUse) return errorJson("Cette catégorie contient encore des produits.", 409);

  await env.DB.prepare("DELETE FROM categories WHERE id = ?").bind(params.id as string).run();
  return json({ ok: true });
};

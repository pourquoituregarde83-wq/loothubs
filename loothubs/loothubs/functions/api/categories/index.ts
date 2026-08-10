import { z } from "zod";
import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { requireAdmin } from "../../_lib/auth";
import { newId, slugify } from "../../_lib/ids";

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const { results } = await env.DB.prepare(
    "SELECT id, name, slug FROM categories ORDER BY name ASC"
  ).all();
  return json({ categories: results });
};

const schema = z.object({
  name: z.string().trim().min(2).max(60),
});

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return errorJson("Nom de catégorie invalide.", 422);

  const id = newId("cat");
  const slug = slugify(body.data.name);

  const existing = await env.DB.prepare("SELECT id FROM categories WHERE slug = ?").bind(slug).first();
  if (existing) return errorJson("Une catégorie avec ce nom existe déjà.", 409);

  await env.DB.prepare("INSERT INTO categories (id, name, slug) VALUES (?, ?, ?)")
    .bind(id, body.data.name, slug)
    .run();

  return json({ category: { id, name: body.data.name, slug } }, { status: 201 });
};

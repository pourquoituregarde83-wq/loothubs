import { z } from "zod";
import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { requireAdmin } from "../../_lib/auth";

const mediaSchema = z.object({
  type: z.enum(["image", "video"]),
  url: z.string().url(),
});

const schema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  categoryId: z.string().min(1).optional(),
  price: z.number().min(0).max(100000).optional(),
  description: z.string().trim().max(2000).optional(),
  status: z.enum(["published", "draft"]).optional(),
  media: z.array(mediaSchema).max(12).optional(),
});

export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return errorJson("Champs invalides.", 422);
  const productId = params.id as string;
  const data = body.data;

  const updates: string[] = [];
  const bindings: unknown[] = [];

  if (data.name !== undefined) { updates.push("name = ?"); bindings.push(data.name); }
  if (data.categoryId !== undefined) { updates.push("category_id = ?"); bindings.push(data.categoryId); }
  if (data.price !== undefined) { updates.push("price_cents = ?"); bindings.push(Math.round(data.price * 100)); }
  if (data.description !== undefined) { updates.push("description = ?"); bindings.push(data.description); }
  if (data.status !== undefined) { updates.push("status = ?"); bindings.push(data.status); }

  if (updates.length) {
    updates.push("updated_at = datetime('now')");
    await env.DB.prepare(`UPDATE products SET ${updates.join(", ")} WHERE id = ?`)
      .bind(...bindings, productId)
      .run();
  }

  if (data.media !== undefined) {
    await env.DB.prepare("DELETE FROM product_media WHERE product_id = ?").bind(productId).run();
    for (let i = 0; i < data.media.length; i++) {
      await env.DB.prepare(
        "INSERT INTO product_media (id, product_id, type, url, sort_order) VALUES (?, ?, ?, ?, ?)"
      )
        .bind(crypto.randomUUID(), productId, data.media[i].type, data.media[i].url, i)
        .run();
    }
  }

  return json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env> = async ({ request, env, params }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  await env.DB.prepare("DELETE FROM products WHERE id = ?").bind(params.id as string).run();
  return json({ ok: true });
};

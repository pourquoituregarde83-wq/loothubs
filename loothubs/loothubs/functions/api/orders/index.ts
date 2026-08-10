import { z } from "zod";
import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { getAuthUser } from "../../_lib/auth";
import { newId } from "../../_lib/ids";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const user = await getAuthUser(request, env);
  if (!user) return errorJson("Non connecté.", 401);

  const { results } = await env.DB.prepare(
    `SELECT o.id, o.amount_cents, o.status, o.created_at, p.name as product
     FROM orders o JOIN products p ON p.id = o.product_id
     WHERE o.key_id = ? ORDER BY o.created_at DESC`
  )
    .bind(user.id)
    .all();

  const orders = (results as any[]).map((o) => ({ ...o, amount: o.amount_cents / 100 }));
  return json({ orders });
};

const schema = z.object({ productId: z.string().min(1) });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const user = await getAuthUser(request, env);
  if (!user) return errorJson("Non connecté.", 401);

  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return errorJson("Produit invalide.", 422);

  const product = await env.DB.prepare("SELECT id, price_cents FROM products WHERE id = ?")
    .bind(body.data.productId)
    .first<{ id: string; price_cents: number }>();
  if (!product) return errorJson("Produit introuvable.", 404);

  const id = newId("ord");
  await env.DB.prepare(
    "INSERT INTO orders (id, key_id, product_id, amount_cents, status) VALUES (?, ?, ?, ?, 'paid')"
  )
    .bind(id, user.id, product.id, product.price_cents)
    .run();

  return json({ order: { id } }, { status: 201 });
};

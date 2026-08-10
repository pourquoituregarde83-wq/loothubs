import { type Env } from "../_lib/types";
import { json, errorJson } from "../_lib/responses";
import { getAuthUser } from "../_lib/auth";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const user = await getAuthUser(request, env);
  if (!user) return errorJson("Non connecté.", 401);

  const { results } = await env.DB.prepare(
    `SELECT DISTINCT p.id, p.name, p.slug, c.name as category, MAX(o.created_at) as purchased_at
     FROM orders o
     JOIN products p ON p.id = o.product_id
     JOIN categories c ON c.id = p.category_id
     WHERE o.key_id = ? AND o.status = 'paid'
     GROUP BY p.id
     ORDER BY purchased_at DESC`
  )
    .bind(user.id)
    .all();

  return json({ library: results });
};

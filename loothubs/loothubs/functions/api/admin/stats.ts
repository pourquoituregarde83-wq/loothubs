import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { requireAdmin } from "../../_lib/auth";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const [categories, products, orders, revenue, customers] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) as n FROM categories").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) as n FROM products").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) as n FROM orders").first<{ n: number }>(),
    env.DB.prepare("SELECT COALESCE(SUM(amount_cents), 0) as total FROM orders WHERE status = 'paid'").first<{ total: number }>(),
    env.DB.prepare("SELECT COUNT(*) as n FROM access_keys WHERE role = 'customer' AND status = 'used'").first<{ n: number }>(),
  ]);

  const { results: recentOrders } = await env.DB.prepare(
    `SELECT o.id, o.amount_cents, o.created_at, p.name as product, k.key_preview as customer
     FROM orders o
     JOIN products p ON p.id = o.product_id
     JOIN access_keys k ON k.id = o.key_id
     ORDER BY o.created_at DESC LIMIT 6`
  ).all();

  return json({
    categories: categories?.n ?? 0,
    products: products?.n ?? 0,
    orders: orders?.n ?? 0,
    revenue: (revenue?.total ?? 0) / 100,
    customers: customers?.n ?? 0,
    recentOrders: (recentOrders as any[]).map((o) => ({ ...o, amount: o.amount_cents / 100, customer: `••••${o.customer}` })),
  });
};

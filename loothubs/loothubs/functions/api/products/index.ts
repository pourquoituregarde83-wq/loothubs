import { z } from "zod";
import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { requireAdmin, getAuthUser } from "../../_lib/auth";
import { newId, slugify } from "../../_lib/ids";

const PAGE_SIZE = 6;
const ADMIN_PAGE_SIZE = 20;

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  const category = url.searchParams.get("category");
  const sort = url.searchParams.get("sort") ?? "recent";
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
  const wantsAll = url.searchParams.get("all") === "1";

  const admin = wantsAll ? await getAuthUser(request, env) : null;
  const isAdminView = wantsAll && admin?.role === "admin";
  const pageSize = isAdminView ? ADMIN_PAGE_SIZE : PAGE_SIZE;

  const conditions: string[] = isAdminView ? [] : ["p.status = 'published'"];
  const bindings: unknown[] = [];

  if (q) {
    conditions.push("p.name LIKE ?");
    bindings.push(`%${q}%`);
  }
  if (category && category !== "Tous") {
    conditions.push("c.slug = ?");
    bindings.push(category);
  }

  const orderBy =
    sort === "price-asc"
      ? "p.price_cents ASC"
      : sort === "price-desc"
        ? "p.price_cents DESC"
        : "p.created_at DESC";

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const countRow = await env.DB.prepare(
    `SELECT COUNT(*) as total FROM products p JOIN categories c ON c.id = p.category_id ${where}`
  )
    .bind(...bindings)
    .first<{ total: number }>();

  const total = countRow?.total ?? 0;
  const offset = (page - 1) * pageSize;

  const { results } = await env.DB.prepare(
    `SELECT p.id, p.name, p.slug, p.description, p.price_cents, p.status, p.category_id,
            c.name as category, c.slug as category_slug
     FROM products p JOIN categories c ON c.id = p.category_id
     ${where}
     ORDER BY ${orderBy}
     LIMIT ? OFFSET ?`
  )
    .bind(...bindings, pageSize, offset)
    .all();

  const productIds = (results as { id: string }[]).map((r) => r.id);
  let mediaByProduct: Record<string, { type: string; url: string }[]> = {};

  if (productIds.length) {
    const placeholders = productIds.map(() => "?").join(",");
    const { results: media } = await env.DB.prepare(
      `SELECT product_id, type, url FROM product_media WHERE product_id IN (${placeholders}) ORDER BY sort_order ASC`
    )
      .bind(...productIds)
      .all();

    mediaByProduct = (media as { product_id: string; type: string; url: string }[]).reduce(
      (acc, m) => {
        (acc[m.product_id] ??= []).push({ type: m.type, url: m.url });
        return acc;
      },
      {} as Record<string, { type: string; url: string }[]>
    );
  }

  const products = (results as any[]).map((p) => ({
    ...p,
    price: p.price_cents / 100,
    media: mediaByProduct[p.id] ?? [],
  }));

  return json({ products, total, page, pageSize, totalPages: Math.max(1, Math.ceil(total / pageSize)) });
};

const mediaSchema = z.object({
  type: z.enum(["image", "video"]),
  url: z.string().url(),
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  categoryId: z.string().min(1),
  price: z.number().min(0).max(100000),
  description: z.string().trim().max(2000).default(""),
  media: z.array(mediaSchema).max(12).default([]),
});

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return errorJson("Champs de produit invalides.", 422);
  const { name, categoryId, price, description, media } = body.data;

  const category = await env.DB.prepare("SELECT id FROM categories WHERE id = ?").bind(categoryId).first();
  if (!category) return errorJson("Catégorie introuvable.", 404);

  const id = newId("prd");
  const slug = `${slugify(name)}-${id.slice(-6)}`;

  await env.DB.prepare(
    "INSERT INTO products (id, category_id, name, slug, description, price_cents) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind(id, categoryId, name, slug, description, Math.round(price * 100))
    .run();

  for (let i = 0; i < media.length; i++) {
    await env.DB.prepare(
      "INSERT INTO product_media (id, product_id, type, url, sort_order) VALUES (?, ?, ?, ?, ?)"
    )
      .bind(newId("med"), id, media[i].type, media[i].url, i)
      .run();
  }

  return json({ product: { id, slug } }, { status: 201 });
};

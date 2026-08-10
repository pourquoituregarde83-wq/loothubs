export type Role = "customer" | "admin";

export interface AuthUser {
  id: string;
  role: Role;
}

export interface AccessKey {
  id: string;
  key_preview: string;
  role: Role;
  status: "unused" | "used" | "revoked";
  note: string | null;
  created_at: string;
  redeemed_at: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductMedia {
  type: "image" | "video";
  url: string;
}

export interface ApiProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  category_slug: string;
  category_id?: string;
  status?: "published" | "draft";
  media: ProductMedia[];
}

export interface ProductListResponse {
  products: ApiProduct[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface Order {
  id: string;
  product: string;
  amount: number;
  status: "paid" | "processing" | "refunded";
  created_at: string;
}

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    credentials: "include",
    headers: {
      "content-type": "application/json",
      ...init?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Une erreur est survenue." }));
    throw new ApiError(body.error ?? "Une erreur est survenue.", res.status);
  }

  return res.json();
}

export const api = {
  me: () => request<{ user: AuthUser }>("/api/auth/me"),
  redeemKey: (key: string) =>
    request<{ user: AuthUser }>("/api/auth/redeem", {
      method: "POST",
      body: JSON.stringify({ key }),
    }),
  logout: () => request<{ ok: true }>("/api/auth/logout", { method: "POST" }),
  account: () =>
    request<{
      account: { key_preview: string; role: Role; created_at: string; redeemed_at: string | null };
    }>("/api/account"),

  adminKeys: () => request<{ keys: AccessKey[] }>("/api/admin/keys"),
  generateKeys: (count: number, note?: string) =>
    request<{ keys: { id: string; key: string }[] }>("/api/admin/keys", {
      method: "POST",
      body: JSON.stringify({ count, note }),
    }),
  revokeKey: (id: string) => request<{ ok: true }>(`/api/admin/keys/${id}`, { method: "DELETE" }),

  categories: () => request<{ categories: Category[] }>("/api/categories"),
  createCategory: (name: string) =>
    request<{ category: Category }>("/api/categories", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),
  updateCategory: (id: string, name: string) =>
    request<{ ok: true }>(`/api/categories/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ name }),
    }),
  deleteCategory: (id: string) =>
    request<{ ok: true }>(`/api/categories/${id}`, { method: "DELETE" }),

  products: (
    params: { q?: string; category?: string; sort?: string; page?: number; all?: boolean } = {}
  ) => {
    const search = new URLSearchParams();
    if (params.q) search.set("q", params.q);
    if (params.category) search.set("category", params.category);
    if (params.sort) search.set("sort", params.sort);
    if (params.page) search.set("page", String(params.page));
    if (params.all) search.set("all", "1");
    return request<ProductListResponse>(`/api/products?${search.toString()}`);
  },
  createProduct: (data: {
    name: string;
    categoryId: string;
    price: number;
    description: string;
    media: ProductMedia[];
  }) =>
    request<{ product: { id: string; slug: string } }>("/api/products", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateProduct: (
    id: string,
    data: Partial<{
      name: string;
      categoryId: string;
      price: number;
      description: string;
      status: "published" | "draft";
      media: ProductMedia[];
    }>
  ) =>
    request<{ ok: true }>(`/api/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  deleteProduct: (id: string) => request<{ ok: true }>(`/api/products/${id}`, { method: "DELETE" }),

  upload: async (file: File): Promise<ProductMedia> => {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", credentials: "include", body: form });
    if (!res.ok) {
      const body = await res.json().catch(() => ({ error: "Échec de l'upload." }));
      throw new ApiError(body.error ?? "Échec de l'upload.", res.status);
    }
    return res.json();
  },

  orders: () => request<{ orders: Order[] }>("/api/orders"),
  library: () =>
    request<{ library: { id: string; name: string; slug: string; category: string; purchased_at: string }[] }>(
      "/api/library"
    ),
  adminStats: () =>
    request<{
      categories: number;
      products: number;
      orders: number;
      revenue: number;
      customers: number;
      recentOrders: { id: string; product: string; customer: string; amount: number; created_at: string }[];
    }>("/api/admin/stats"),
  createOrder: (productId: string) =>
    request<{ order: { id: string } }>("/api/orders", {
      method: "POST",
      body: JSON.stringify({ productId }),
    }),
};

export { ApiError };

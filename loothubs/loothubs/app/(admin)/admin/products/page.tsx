"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Package, ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductForm } from "@/components/admin/product-form";
import { api, type ApiProduct, type Category } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ApiProduct[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ApiProduct | null>(null);

  const load = () => api.products({ all: true }).then((r) => setProducts(r.products));

  useEffect(() => {
    load();
    api.categories().then((r) => setCategories(r.categories));
  }, []);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (product: ApiProduct) => {
    setEditing(product);
    setFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    await api.deleteProduct(id);
    await load();
  };

  return (
    <div className="mx-auto max-w-[1040px]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Produits</h1>
          <p className="mt-1.5 text-[14px] text-muted">
            Créez et gérez les produits affichés dans la boutique.
          </p>
        </div>
        <Button
          onClick={openCreate}
          icon={<Plus className="size-4" />}
          disabled={categories.length === 0}
        >
          Nouveau produit
        </Button>
      </div>

      {categories.length === 0 && products !== null && (
        <p className="mt-4 text-[13.5px] text-muted">
          Créez d'abord une catégorie avant d'ajouter un produit.
        </p>
      )}

      <Card className="mt-8 overflow-hidden p-0">
        {products === null ? (
          <div className="flex items-center justify-center py-16">
            <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <Package className="size-6 text-muted" strokeWidth={1.5} />
            <p className="text-[14px] text-muted">Aucun produit pour le moment.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {products.map((p) => {
              const cover = p.media.find((m) => m.type === "image");
              return (
                <li key={p.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mist">
                    {cover ? (
                      <img src={cover.url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <ImageIcon className="size-4 text-muted" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-[14px] font-medium text-ink">{p.name}</p>
                      {p.status === "draft" && <Badge>Brouillon</Badge>}
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-muted">{p.category}</p>
                  </div>
                  <span className="font-mono text-[14px] text-ink">{formatPrice(p.price)}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(p)}
                      className="flex size-8 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-mist hover:text-ink"
                      aria-label={`Modifier ${p.name}`}
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="flex size-8 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-mist hover:text-ink"
                      aria-label={`Supprimer ${p.name}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <ProductForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={load}
        categories={categories}
        product={editing}
      />
    </div>
  );
}

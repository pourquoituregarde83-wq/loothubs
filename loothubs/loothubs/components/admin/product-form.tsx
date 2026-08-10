"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, AlertCircle } from "lucide-react";
import { Label, Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MediaUploader } from "@/components/admin/media-uploader";
import { api, type ApiProduct, type Category, type ProductMedia, ApiError } from "@/lib/api";

interface ProductFormProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  categories: Category[];
  product: ApiProduct | null;
}

export function ProductForm({ open, onClose, onSaved, categories, product }: ProductFormProps) {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"published" | "draft">("published");
  const [media, setMedia] = useState<ProductMedia[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategoryId(product.category_id ?? "");
      setPrice(String(product.price));
      setDescription(product.description);
      setStatus(product.status ?? "published");
      setMedia(product.media);
    } else {
      setName("");
      setCategoryId(categories[0]?.id ?? "");
      setPrice("");
      setDescription("");
      setStatus("published");
      setMedia([]);
    }
    setError(null);
  }, [product, open, categories]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!categoryId) { setError("Choisissez une catégorie."); return; }
    setSaving(true);
    try {
      const data = {
        name: name.trim(),
        categoryId,
        price: Number(price),
        description: description.trim(),
        media,
      };
      if (product) {
        await api.updateProduct(product.id, { ...data, status });
      } else {
        await api.createProduct(data);
      }
      onSaved();
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-ink/20 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-[520px] flex-col bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="text-[15px] font-semibold">
                {product ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-full transition-colors duration-300 hover:bg-mist"
                aria-label="Fermer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto">
              <div className="flex flex-1 flex-col gap-5 px-6 py-6">
                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-line bg-mist px-3.5 py-3 text-[13px] text-ink-soft">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    {error}
                  </div>
                )}

                <div>
                  <Label htmlFor="p-name">Nom du produit</Label>
                  <Input id="p-name" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="p-category">Catégorie</Label>
                    <select
                      id="p-category"
                      required
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="h-11 w-full rounded-xl border border-line-strong bg-paper px-3.5 text-[14px] text-ink outline-none transition-all duration-300 focus:border-ink focus:ring-4 focus:ring-ink/5"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="p-price">Prix (€)</Label>
                    <Input
                      id="p-price"
                      type="number"
                      min={0}
                      step="0.01"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="p-description">Description</Label>
                  <Textarea
                    id="p-description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {product && (
                  <div>
                    <Label htmlFor="p-status">Statut</Label>
                    <select
                      id="p-status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value as "published" | "draft")}
                      className="h-11 w-full rounded-xl border border-line-strong bg-paper px-3.5 text-[14px] text-ink outline-none transition-all duration-300 focus:border-ink focus:ring-4 focus:ring-ink/5"
                    >
                      <option value="published">Publié</option>
                      <option value="draft">Brouillon</option>
                    </select>
                  </div>
                )}

                <div>
                  <Label>Images et vidéos</Label>
                  <MediaUploader media={media} onChange={setMedia} />
                </div>
              </div>

              <div className="border-t border-line px-6 py-5">
                <Button type="submit" className="w-full" disabled={saving}>
                  {saving ? "Enregistrement…" : product ? "Enregistrer les modifications" : "Créer le produit"}
                </Button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

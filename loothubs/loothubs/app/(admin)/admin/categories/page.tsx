"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, FolderTree, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api, type Category, ApiError } from "@/lib/api";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const load = () => api.categories().then((r) => setCategories(r.categories));

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setError(null);
    setCreating(true);
    try {
      await api.createCategory(name.trim());
      setName("");
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    try {
      await api.deleteCategory(id);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    }
  };

  return (
    <div className="mx-auto max-w-[760px]">
      <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Catégories</h1>
      <p className="mt-1.5 text-[14px] text-muted">
        Organisez vos produits par catégorie (ex. Comptes, Scripts, Interfaces).
      </p>

      <Card className="mt-8 p-6 md:p-7">
        <form onSubmit={handleCreate} className="flex flex-col gap-3 sm:flex-row">
          <Input
            placeholder="Nom de la nouvelle catégorie"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button type="submit" icon={<Plus className="size-4" />} disabled={creating} className="shrink-0">
            {creating ? "Ajout…" : "Ajouter"}
          </Button>
        </form>
        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-mist px-3.5 py-3 text-[13.5px] text-ink-soft">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            {error}
          </div>
        )}
      </Card>

      <Card className="mt-6 overflow-hidden p-0">
        {categories === null ? (
          <div className="flex items-center justify-center py-16">
            <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
          </div>
        ) : categories.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <FolderTree className="size-6 text-muted" strokeWidth={1.5} />
            <p className="text-[14px] text-muted">Aucune catégorie pour le moment.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {categories.map((cat) => (
              <li key={cat.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-[14px] font-medium text-ink">{cat.name}</p>
                  <p className="mt-0.5 font-mono text-[12px] text-muted">/{cat.slug}</p>
                </div>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="flex size-8 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-mist hover:text-ink"
                  aria-label={`Supprimer ${cat.name}`}
                >
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

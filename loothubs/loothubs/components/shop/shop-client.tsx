"use client";

import { useEffect, useState } from "react";
import { Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api, type ApiProduct, type Category } from "@/lib/api";
import { ProductCard } from "@/components/shop/product-card";
import { ShopFilters } from "@/components/shop/filters";
import { Pagination } from "@/components/shop/pagination";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ShopClient() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState<ApiProduct[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    api.categories().then(({ categories }) => setCategories(categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    setLoading(true);
    api
      .products({ q: debouncedQuery, category, sort, page })
      .then((res) => {
        setProducts(res.products);
        setTotalPages(res.totalPages);
        setTotal(res.total);
      })
      .finally(() => setLoading(false));
  }, [debouncedQuery, category, sort, page]);

  const addToCart = (product: ApiProduct) => {
    setCart((c) => (c.find((i) => i.id === product.id) ? c : [...c, product]));
    setCartOpen(true);
  };

  return (
    <>
      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <div className="hidden md:block">
          <ShopFilters
            categories={categories}
            active={category}
            onChange={(c) => { setCategory(c); setPage(1); }}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <Input
                placeholder="Rechercher un produit…"
                className="pl-11"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              />
            </div>
            <Button
              variant="secondary"
              className="sm:hidden"
              icon={<SlidersHorizontal className="size-4" />}
              onClick={() => setFiltersOpen(true)}
            >
              Filtres
            </Button>
            <Button
              variant="secondary"
              icon={<ShoppingBag className="size-4" />}
              onClick={() => setCartOpen(true)}
            >
              Panier{cart.length > 0 ? ` (${cart.length})` : ""}
            </Button>
          </div>

          <p className="mt-5 text-[13px] text-muted">
            {loading ? "Chargement…" : `${total} produit${total > 1 ? "s" : ""} trouvé${total > 1 ? "s" : ""}`}
          </p>

          {!loading && products.length === 0 ? (
            <div className="mt-16 text-center">
              <p className="text-[15px] font-medium text-ink">Aucun résultat</p>
              <p className="mt-1.5 text-[14px] text-muted">
                Essayez une autre recherche ou une autre catégorie.
              </p>
            </div>
          ) : (
            <motion.div layout className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {(loading ? Array.from({ length: 6 }) : products).map((product, i) =>
                loading ? (
                  <div key={i} className="h-[280px] animate-pulse rounded-2xl bg-mist" />
                ) : (
                  <div key={(product as ApiProduct).id} className="group/item relative">
                    <ProductCard product={product as ApiProduct} />
                    <button
                      onClick={(e) => { e.preventDefault(); addToCart(product as ApiProduct); }}
                      className="absolute bottom-[4.5rem] right-6 rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-medium text-paper opacity-0 transition-opacity duration-300 hover:bg-ink-soft group-hover/item:opacity-100 focus-visible:opacity-100"
                    >
                      Ajouter
                    </button>
                  </div>
                )
              )}
            </motion.div>
          )}

          <div className="mt-12">
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </div>
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onRemove={(id) => setCart((c) => c.filter((i) => i.id !== id))}
        onCleared={() => setCart([])}
      />

      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/20 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 bottom-0 z-[70] rounded-t-3xl border-t border-line bg-paper p-6 pb-10 md:hidden"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">Filtres</h2>
                <button onClick={() => setFiltersOpen(false)} aria-label="Fermer">
                  <X className="size-5" />
                </button>
              </div>
              <div className="mt-6">
                <ShopFilters
                  categories={categories}
                  active={category}
                  onChange={(c) => { setCategory(c); setPage(1); }}
                  sort={sort}
                  onSortChange={setSort}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

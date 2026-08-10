"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Trash2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { type ApiProduct, api, ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useAuth } from "@/components/auth/auth-provider";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: ApiProduct[];
  onRemove: (id: string) => void;
  onCleared: () => void;
}

export function CartDrawer({ open, onClose, items, onRemove, onCleared }: CartDrawerProps) {
  const total = items.reduce((sum, i) => sum + i.price, 0);
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!user) {
      onClose();
      router.push("/login");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      for (const item of items) {
        await api.createOrder(item.id);
      }
      onCleared();
      onClose();
      router.push("/orders");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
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
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-[420px] flex-col bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold">
                <ShoppingBag className="size-4" />
                Panier ({items.length})
              </h2>
              <button
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-full transition-colors duration-300 hover:bg-mist"
                aria-label="Fermer le panier"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {!user && items.length > 0 && (
                <div className="mb-4 flex items-start gap-2 rounded-xl border border-line bg-mist px-3.5 py-3 text-[13px] text-ink-soft">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  Connectez-vous pour finaliser votre achat.
                </div>
              )}
              {error && (
                <div className="mb-4 flex items-start gap-2 rounded-xl border border-line bg-mist px-3.5 py-3 text-[13px] text-ink-soft">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  {error}
                </div>
              )}
              {items.length === 0 ? (
                <p className="mt-10 text-center text-[14px] text-muted">
                  Votre panier est vide pour l'instant.
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line p-4"
                    >
                      <div>
                        <p className="text-[14px] font-medium text-ink">{item.name}</p>
                        <p className="mt-0.5 font-mono text-[13px] text-muted">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="flex size-8 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-mist hover:text-ink"
                        aria-label={`Retirer ${item.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-line px-6 py-6">
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-muted">Total</span>
                <span className="font-mono text-[18px] font-semibold text-ink">
                  {formatPrice(total)}
                </span>
              </div>
              <Button className="mt-4 w-full" disabled={items.length === 0 || loading} onClick={handleCheckout}>
                {loading ? "Traitement…" : user ? "Passer au paiement" : "Se connecter pour continuer"}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

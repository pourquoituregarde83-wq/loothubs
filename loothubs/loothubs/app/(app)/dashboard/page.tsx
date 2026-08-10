"use client";

import { useEffect, useState } from "react";
import { Wallet, Package, Download, ArrowUpRight, FileDown } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api, type Order } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

interface LibraryItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  purchased_at: string;
}

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [library, setLibrary] = useState<LibraryItem[] | null>(null);

  useEffect(() => {
    api.orders().then((r) => setOrders(r.orders)).catch(() => setOrders([]));
    api.library().then((r) => setLibrary(r.library)).catch(() => setLibrary([]));
  }, []);

  const totalSpent = orders?.reduce((sum, o) => sum + (o.status !== "refunded" ? o.amount : 0), 0) ?? 0;
  const loading = orders === null || library === null;

  const stats = [
    { label: "Dépense totale", value: formatPrice(totalSpent), icon: Wallet },
    { label: "Produits actifs", value: String(library?.length ?? 0), icon: Package },
    { label: "Commandes", value: String(orders?.length ?? 0), icon: Download },
  ];

  return (
    <div className="mx-auto max-w-[1040px]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[13px] font-medium text-muted">Bon retour</p>
          <h1 className="mt-1 text-[26px] font-semibold tracking-[-0.02em] text-ink">
            Votre tableau de bord
          </h1>
        </div>
        <Button href="/shop" size="sm" icon={<ArrowUpRight className="size-4" />}>
          Découvrir de nouveaux produits
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-[130px] animate-pulse rounded-2xl bg-mist" />
            ))
          : stats.map((s) => <StatCard key={s.label} label={s.label} value={s.value} delta="" icon={s.icon} />)}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card className="p-6 md:p-7">
          <h2 className="text-[15px] font-semibold text-ink">Vos produits</h2>
          {loading ? (
            <div className="mt-5 flex justify-center py-8">
              <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
            </div>
          ) : library!.length === 0 ? (
            <div className="mt-5 flex flex-col items-center gap-3 py-8 text-center">
              <p className="text-[14px] text-muted">Vous n'avez encore rien acheté.</p>
              <Button href="/shop" size="sm">Découvrir la boutique</Button>
            </div>
          ) : (
            <ul className="mt-5 flex flex-col divide-y divide-line">
              {library!.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div>
                    <p className="text-[14px] font-medium text-ink">{p.name}</p>
                    <p className="mt-0.5 text-[12.5px] text-muted">{p.category}</p>
                  </div>
                  <button className="flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors duration-300 hover:bg-mist">
                    <FileDown className="size-3.5" />
                    Télécharger
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6 md:p-7">
          <h2 className="text-[15px] font-semibold text-ink">Commandes récentes</h2>
          {loading ? (
            <div className="mt-5 flex justify-center py-8">
              <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
            </div>
          ) : orders!.length === 0 ? (
            <p className="mt-5 text-[14px] text-muted">Aucune commande pour le moment.</p>
          ) : (
            <ul className="mt-5 flex flex-col gap-5">
              {orders!.slice(0, 5).map((o) => (
                <li key={o.id} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ink" />
                  <div>
                    <p className="text-[13.5px] leading-snug text-ink-soft">{o.product}</p>
                    <p className="mt-1 text-[12px] text-muted">{formatDate(o.created_at)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

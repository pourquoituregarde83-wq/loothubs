"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, FolderTree, Receipt, Users, ArrowUpRight, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

type Stats = Awaited<ReturnType<typeof api.adminStats>>;

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.adminStats().then(setStats);
  }, []);

  const cards = stats
    ? [
        { label: "Chiffre d'affaires", value: formatPrice(stats.revenue), icon: Wallet },
        { label: "Commandes", value: String(stats.orders), icon: Receipt },
        { label: "Produits", value: String(stats.products), icon: Package },
        { label: "Clients", value: String(stats.customers), icon: Users },
      ]
    : [];

  return (
    <div className="mx-auto max-w-[1040px]">
      <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Vue d'ensemble</h1>
      <p className="mt-1.5 text-[14px] text-muted">L'état actuel de votre boutique LootHubs.</p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats === null
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-[110px] animate-pulse rounded-2xl bg-mist" />
            ))
          : cards.map((c) => (
              <Card key={c.label} className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-medium text-muted">{c.label}</p>
                  <div className="flex size-8 items-center justify-center rounded-lg bg-mist text-ink-soft">
                    <c.icon className="size-4" strokeWidth={1.75} />
                  </div>
                </div>
                <p className="mt-4 font-mono text-[26px] font-medium tracking-tight text-ink">{c.value}</p>
              </Card>
            ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-6 md:p-7">
          <h2 className="text-[15px] font-semibold text-ink">Commandes récentes</h2>
          {stats === null ? (
            <div className="mt-5 flex justify-center py-8">
              <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
            </div>
          ) : stats.recentOrders.length === 0 ? (
            <p className="mt-5 text-[14px] text-muted">Aucune commande pour le moment.</p>
          ) : (
            <ul className="mt-5 flex flex-col divide-y divide-line">
              {stats.recentOrders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div>
                    <p className="text-[14px] font-medium text-ink">{o.product}</p>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      {o.customer} · {formatDate(o.created_at)}
                    </p>
                  </div>
                  <span className="font-mono text-[13.5px] text-ink">{formatPrice(o.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6 md:p-7">
          <h2 className="text-[15px] font-semibold text-ink">Raccourcis</h2>
          <div className="mt-5 flex flex-col gap-2">
            <Link
              href="/admin/categories"
              className="group flex items-center justify-between rounded-xl border border-line px-4 py-3 text-[14px] font-medium text-ink transition-colors duration-300 hover:bg-mist"
            >
              <span className="flex items-center gap-2.5">
                <FolderTree className="size-4 text-muted" />
                Gérer les catégories
              </span>
              <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/admin/products"
              className="group flex items-center justify-between rounded-xl border border-line px-4 py-3 text-[14px] font-medium text-ink transition-colors duration-300 hover:bg-mist"
            >
              <span className="flex items-center gap-2.5">
                <Package className="size-4 text-muted" />
                Gérer les produits
              </span>
              <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

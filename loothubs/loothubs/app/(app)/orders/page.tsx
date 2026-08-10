"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { api, type Order } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";
import { Receipt } from "lucide-react";

const statusTone: Record<string, "neutral" | "ink" | "signal"> = {
  paid: "signal",
  processing: "neutral",
  refunded: "neutral",
};

const statusLabel: Record<string, string> = {
  paid: "Payée",
  processing: "En traitement",
  refunded: "Remboursée",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    api.orders().then(({ orders }) => setOrders(orders)).catch(() => setOrders([]));
  }, []);

  return (
    <div className="mx-auto max-w-[1040px]">
      <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Commandes</h1>
      <p className="mt-1.5 text-[14px] text-muted">
        L'historique complet de vos achats sur LootHubs.
      </p>

      <Card className="mt-8 overflow-hidden p-0">
        <div className="hidden grid-cols-[1fr_1.4fr_1fr_0.8fr_0.9fr] gap-4 border-b border-line px-6 py-3.5 text-[12.5px] font-medium uppercase tracking-wide text-muted md:grid">
          <span>Référence</span>
          <span>Produit</span>
          <span>Date</span>
          <span>Montant</span>
          <span>Statut</span>
        </div>

        {orders === null ? (
          <div className="flex items-center justify-center py-16">
            <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
          </div>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[14px] text-muted">Aucune commande pour le moment.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {orders.map((order) => (
              <li
                key={order.id}
                className="grid grid-cols-2 gap-3 px-6 py-4 md:grid-cols-[1fr_1.4fr_1fr_0.8fr_0.9fr] md:items-center md:gap-4"
              >
                <span className="font-mono text-[13px] text-ink-soft">{order.id}</span>
                <span className="text-[14px] font-medium text-ink">{order.product}</span>
                <span className="text-[13.5px] text-muted">{formatDate(order.created_at)}</span>
                <span className="font-mono text-[13.5px] text-ink">{formatPrice(order.amount)}</span>
                <div>
                  <Badge tone={statusTone[order.status]}>{statusLabel[order.status]}</Badge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="mt-6 flex items-center gap-2 text-[13px] text-muted">
        <Receipt className="size-4" />
        Une facture PDF est disponible pour chaque commande payée.
      </div>
    </div>
  );
}

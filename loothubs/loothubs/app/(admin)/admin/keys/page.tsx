"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, KeyRound, AlertCircle, Copy, Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api, type AccessKey, ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";

const statusLabel: Record<AccessKey["status"], string> = {
  unused: "Non utilisée",
  used: "Utilisée",
  revoked: "Révoquée",
};

export default function AdminKeysPage() {
  const [keys, setKeys] = useState<AccessKey[] | null>(null);
  const [note, setNote] = useState("");
  const [count, setCount] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [generated, setGenerated] = useState<string[] | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const load = () => api.adminKeys().then((r) => setKeys(r.keys));

  useEffect(() => {
    load();
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const { keys: created } = await api.generateKeys(count, note.trim() || undefined);
      setGenerated(created.map((k) => k.key));
      setNote("");
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (id: string) => {
    setError(null);
    try {
      await api.revokeKey(id);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    }
  };

  const copy = async (key: string, index: number) => {
    await navigator.clipboard.writeText(key);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="mx-auto max-w-[820px]">
      <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Clés d'accès</h1>
      <p className="mt-1.5 text-[14px] text-muted">
        Générez des clés à remettre à vos clients. Chaque clé est unique et n'est utilisable qu'une seule fois.
      </p>

      {generated && (
        <Card className="mt-6 border-ink/10 bg-mist p-6 md:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-ink">
              {generated.length > 1 ? `${generated.length} clés générées` : "Clé générée"}
            </h2>
            <button
              onClick={() => setGenerated(null)}
              className="flex size-7 items-center justify-center rounded-full text-muted hover:bg-paper hover:text-ink transition-colors duration-300"
              aria-label="Fermer"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-1 text-[13px] text-muted">
            Copiez-la maintenant : elle ne sera plus jamais affichée après avoir quitté cette page.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {generated.map((key, i) => (
              <li
                key={key}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3"
              >
                <span className="font-mono text-[14px] tracking-widest text-ink">{key}</span>
                <button
                  onClick={() => copy(key, i)}
                  className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-muted hover:bg-mist hover:text-ink transition-colors duration-300"
                >
                  {copiedIndex === i ? (
                    <>
                      <Check className="size-3.5" /> Copié
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" /> Copier
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="mt-6 p-6 md:p-7">
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-[100px_1fr]">
            <div>
              <Label htmlFor="count">Quantité</Label>
              <Input
                id="count"
                type="number"
                min={1}
                max={50}
                value={count}
                onChange={(e) => setCount(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
              />
            </div>
            <div>
              <Label htmlFor="note">Note (optionnel)</Label>
              <Input
                id="note"
                placeholder="ex. commande Discord #482"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" icon={<Plus className="size-4" />} disabled={creating} className="self-start">
            {creating ? "Génération…" : "Générer"}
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
        {keys === null ? (
          <div className="flex items-center justify-center py-16">
            <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
          </div>
        ) : keys.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <KeyRound className="size-6 text-muted" strokeWidth={1.5} />
            <p className="text-[14px] text-muted">Aucune clé générée pour le moment.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {keys.map((k) => (
              <li key={k.id} className="flex items-center justify-between gap-3 px-6 py-4">
                <div>
                  <p className="font-mono text-[14px] tracking-widest text-ink">••••-••••-••••-{k.key_preview}</p>
                  <p className="mt-0.5 text-[12px] text-muted">
                    {k.role === "admin" ? "Admin" : "Client"}
                    {k.note ? ` · ${k.note}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11.5px] font-medium",
                      k.status === "unused" && "bg-mist text-ink-soft",
                      k.status === "used" && "bg-ink text-paper",
                      k.status === "revoked" && "bg-mist text-muted line-through"
                    )}
                  >
                    {statusLabel[k.status]}
                  </span>
                  {k.status !== "revoked" && k.role !== "admin" && (
                    <button
                      onClick={() => handleRevoke(k.id)}
                      className="flex size-8 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-mist hover:text-ink"
                      aria-label="Révoquer"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

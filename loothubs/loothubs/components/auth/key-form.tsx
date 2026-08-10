"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, AlertCircle } from "lucide-react";
import { Label, Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/auth-provider";
import { ApiError } from "@/lib/api";

export function KeyForm() {
  const [key, setKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { redeemKey } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await redeemKey(key);
      router.push(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-line bg-mist px-3.5 py-3 text-[13.5px] text-ink-soft">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {error}
        </div>
      )}

      <div>
        <Label htmlFor="key">Clé d'accès</Label>
        <Input
          id="key"
          type="text"
          placeholder="XXXX-XXXX-XXXX-XXXX"
          required
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          className="tracking-widest"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
      </div>

      <Button type="submit" className="mt-2 w-full" icon={<KeyRound className="size-4" />} disabled={loading}>
        {loading ? "Vérification…" : "Se connecter"}
      </Button>
    </form>
  );
}

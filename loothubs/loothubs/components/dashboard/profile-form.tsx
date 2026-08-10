"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { KeyRound, ShieldCheck, Clock } from "lucide-react";
import { api } from "@/lib/api";

export function ProfileForm() {
  const [account, setAccount] = useState<{
    key_preview: string;
    role: string;
    created_at: string;
    redeemed_at: string | null;
  } | null>(null);

  useEffect(() => {
    api.account().then(({ account }) => setAccount(account)).catch(() => setAccount(null));
  }, []);

  return (
    <Card className="p-6 md:p-7">
      <h2 className="text-[15px] font-semibold text-ink">Votre accès</h2>
      <p className="mt-1.5 text-[13.5px] text-muted">
        Votre accès repose entièrement sur votre clé — il n'y a ni e-mail ni mot de passe à gérer.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5">
          <KeyRound className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
          <div>
            <p className="text-[12px] text-muted">Clé</p>
            <p className="text-[14px] font-medium tracking-widest text-ink">
              {account ? `••••-••••-••••-${account.key_preview}` : "…"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5">
          <ShieldCheck className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
          <div>
            <p className="text-[12px] text-muted">Rôle</p>
            <p className="text-[14px] font-medium text-ink">
              {account?.role === "admin" ? "Administrateur" : "Client"}
            </p>
          </div>
        </div>
        {account?.redeemed_at && (
          <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 sm:col-span-2">
            <Clock className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
            <div>
              <p className="text-[12px] text-muted">Activée le</p>
              <p className="text-[14px] font-medium text-ink">{account.redeemed_at}</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

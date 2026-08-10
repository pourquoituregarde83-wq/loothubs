import { z } from "zod";
import { type Env, type Role, type KeyStatus } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { signSession, sessionCookie } from "../../_lib/auth";
import { hashKey } from "../../_lib/keys";

const schema = z.object({ key: z.string().trim().min(4).max(64) });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return errorJson("Clé invalide.", 422);

  const keyHash = await hashKey(body.data.key);

  const row = await env.DB.prepare(
    "SELECT id, role, status FROM access_keys WHERE key_hash = ?"
  )
    .bind(keyHash)
    .first<{ id: string; role: Role; status: KeyStatus }>();

  // Message volontairement générique : ne révèle pas si la clé existe ou non.
  if (!row || row.status === "revoked") {
    return errorJson("Clé invalide.", 401);
  }
  if (row.status === "used") {
    return errorJson("Cette clé a déjà été utilisée.", 401);
  }

  // Les clés admin restent réutilisables (statut inchangé) ; les clés client
  // sont marquées "used" dès la première connexion : une clé = un seul usage.
  if (row.role === "customer") {
    await env.DB.prepare(
      "UPDATE access_keys SET status = 'used', redeemed_at = datetime('now') WHERE id = ?"
    )
      .bind(row.id)
      .run();
  }

  const user = { id: row.id, role: row.role };
  const token = await signSession(user, env.JWT_SECRET);

  return json({ user }, { headers: { "set-cookie": sessionCookie(token) } });
};

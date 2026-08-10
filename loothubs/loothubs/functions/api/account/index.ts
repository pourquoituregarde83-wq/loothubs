import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { getAuthUser } from "../../_lib/auth";

// Lecture seule : il n'y a plus de mot de passe ni de profil à modifier,
// l'accès est entièrement porté par la clé.
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const authUser = await getAuthUser(request, env);
  if (!authUser) return errorJson("Non connecté.", 401);

  const row = await env.DB.prepare(
    "SELECT key_preview, role, created_at, redeemed_at FROM access_keys WHERE id = ?"
  )
    .bind(authUser.id)
    .first<{ key_preview: string; role: string; created_at: string; redeemed_at: string | null }>();

  if (!row) return errorJson("Compte introuvable.", 404);

  return json({ account: row });
};

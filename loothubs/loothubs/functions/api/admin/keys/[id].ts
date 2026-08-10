import { type Env } from "../../../_lib/types";
import { json, errorJson } from "../../../_lib/responses";
import { requireAdmin } from "../../../_lib/auth";

// Révoque une clé (elle ne pourra plus être utilisée pour se connecter).
export const onRequestDelete: PagesFunction<Env> = async ({ request, env, params }) => {
  const admin = await requireAdmin(request, env);
  if (!admin) return errorJson("Accès refusé.", 403);

  const id = params.id as string;
  await env.DB.prepare("UPDATE access_keys SET status = 'revoked' WHERE id = ?").bind(id).run();

  return json({ ok: true });
};

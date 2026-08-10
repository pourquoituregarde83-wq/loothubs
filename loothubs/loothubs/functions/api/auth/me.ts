import { type Env } from "../../_lib/types";
import { json, errorJson } from "../../_lib/responses";
import { getAuthUser } from "../../_lib/auth";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const user = await getAuthUser(request, env);
  if (!user) return errorJson("Non connecté.", 401);
  return json({ user });
};

import { json } from "../../_lib/responses";
import { clearSessionCookie } from "../../_lib/auth";

export const onRequestPost: PagesFunction = async () => {
  return json({ ok: true }, { headers: { "set-cookie": clearSessionCookie() } });
};

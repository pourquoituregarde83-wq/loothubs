import { type Env } from "../../_lib/types";

export const onRequestGet: PagesFunction<Env> = async ({ env, params }) => {
  const segments = params.path;
  const key = Array.isArray(segments) ? segments.join("/") : String(segments ?? "");
  if (!key) return new Response("Not found", { status: 404 });

  const object = await env.MEDIA.get(key);
  if (!object) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=31536000, immutable");

  return new Response(object.body, { headers });
};

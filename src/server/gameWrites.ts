/**
 * Shared checks for endpoints that change saved game progress.
 * Reads stay open (see GAMEPLAY.md). Writes are limited to this site, so another
 * website cannot change or delete a player's progress.
 */
const MAX_BODY_BYTES = 16 * 1024;
const USERNAME = /^[A-Za-z0-9_-]{1,64}$/;

const JSON_HEADERS = { "Content-Type": "application/json" };

export function reject(status: number, msg: string): Response {
  return Response.json({ msg }, { status, headers: JSON_HEADERS });
}

export function ok(msg: string): Response {
  return Response.json({ msg }, { headers: JSON_HEADERS });
}

/** True when the browser says the request came from this site. */
export function isSameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const origin = request.headers.get("origin");
  return origin !== null && origin === new URL(request.url).origin;
}

export function isValidUsername(value: unknown): value is string {
  return typeof value === "string" && USERNAME.test(value);
}

/**
 * Parses a JSON body after checking origin and size.
 * Returns a Response to send back when the request is refused.
 */
export async function readGameWrite(
  request: Request,
): Promise<{ body: Record<string, unknown> } | { error: Response }> {
  if (!isSameOrigin(request)) return { error: reject(403, "Forbidden") };

  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return { error: reject(413, "Too large") };
  }

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return { error: reject(400, "Invalid JSON") };
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { error: reject(400, "Invalid body") };
  }
  const record = body as Record<string, unknown>;
  if (!isValidUsername(record.username)) return { error: reject(400, "Invalid username") };
  return { body: record };
}

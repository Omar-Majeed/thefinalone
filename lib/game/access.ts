import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { Redis } from "@upstash/redis";
import { proposal } from "../../app/proposals/game-training/content";

export const path = "/proposals/game-training";
export const cookie = "__Host-ax-scope";
export const hash = (text: string) => createHash("sha256").update(text).digest("hex");
export const revision = hash(JSON.stringify(proposal));
export function same(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function invitation(host: string, now = Date.now()) {
  const local = proposal.status === "draft";
  const origin = local ? "http://localhost:3188" : process.env.GAME_ORIGIN;
  const digest = process.env.GAME_INVITE_SHA256,
    secret = process.env.GAME_SESSION_SECRET;
  const expires = Math.min(
    Date.parse(process.env.GAME_INVITE_EXPIRES || ""),
    local ? Infinity : Date.parse(proposal.expiresAt || ""),
  );
  if (
    !origin ||
    host !== new URL(origin).host ||
    !digest ||
    !/^[a-f0-9]{64}$/.test(digest) ||
    !secret ||
    secret.length < 43 ||
    !Number.isFinite(expires) ||
    expires <= now
  )
    return null;
  if (local) {
    if (process.env.GAME_OWNER_PREVIEW !== "1") return null;
  } else if (
    proposal.status !== "published" ||
    process.env.GAME_OWNER_PREVIEW === "1" ||
    origin !== "https://projects.axenity.com" ||
    Date.parse(proposal.issuedAt || "") > now
  )
    return null;
  return { digest, secret, origin, expires, local };
}
type Access = NonNullable<ReturnType<typeof invitation>>;
function sign(access: Access, value: string) {
  return createHmac("sha256", access.secret)
    .update([access.origin, access.digest, revision, value].join("|"))
    .digest("hex");
}
export function exchange(access: Access, token: string, now = Date.now()) {
  if (!/^[\w-]{43}$/.test(token) || !same(hash(token), access.digest) || now >= access.expires)
    return null;
  const until = Math.min(access.expires, now + 8 * 3600000);
  const value = until + "." + randomBytes(24).toString("hex");
  return { value: value + "." + sign(access, value), expires: new Date(until) };
}
export function authenticated(
  access: Access | null,
  session: string | undefined,
  now = Date.now(),
) {
  if (!access || !session || !/^\d{13}\.\w{48}\.[0-9a-f]{64}$/.test(session)) return false;
  const [expires, nonce, mac] = session.split(".");
  return (
    +expires > now && +expires <= access.expires && same(sign(access, expires + "." + nonce), mac)
  );
}
export function redis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN)
    throw new Error("Store unavailable");
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}
const localLimits = new Map<string, number>();
export async function allowed(access: Access, action: "access" | "request", now = Date.now()) {
  // A single invite has one shared budget across sessions. No IP addresses are retained.
  const key =
    "game:limit:" + access.digest.slice(0, 16) + ":" + action + ":" + Math.floor(now / 60000);
  const limit = action === "access" ? 20 : 5;
  if (access.local) {
    if (localLimits.size > 100) localLimits.clear();
    const count = (localLimits.get(key) ?? 0) + 1;
    localLimits.set(key, count);
    return count <= limit;
  }
  const count = await redis().eval<number[], number>(
    "local n=redis.call('INCR',KEYS[1]) if n==1 then redis.call('EXPIRE',KEYS[1],120) end return n",
    [key],
    [],
  );
  return count <= limit;
}
export function validOrigin(req: Request, access: Access) {
  return (
    req.headers.get("origin") === access.origin &&
    req.headers.get("content-type")?.split(";")[0] === "application/json" &&
    Number(req.headers.get("content-length") ?? 0) <= 16000
  );
}
export async function payload(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) return null;
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 16000) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

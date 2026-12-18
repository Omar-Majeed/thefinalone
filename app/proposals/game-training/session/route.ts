import { NextResponse } from "next/server";
import { invitation, cookie, exchange, allowed, validOrigin, payload } from "@/lib/game/access";
export async function POST(req: Request) {
  const access = invitation(req.headers.get("host") || "");
  if (!access || !validOrigin(req, access)) return new Response(null, { status: 403 });
  try {
    if (!(await allowed(access, "access"))) return new Response(null, { status: 429 });
    const body = await payload(req);
    const session = typeof body?.token === "string" && exchange(access, body.token);
    if (!session) return new Response(null, { status: 403 });
    const response = new NextResponse(null, { status: 204 });
    response.cookies.set(cookie, session.value, {
      httpOnly: true,
      sameSite: "strict",
      secure: true,
      path: "/",
      expires: session.expires,
    });
    return response;
  } catch {
    return new Response(null, { status: 503 });
  }
}

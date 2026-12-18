import { NextRequest } from "next/server";
import {
  allowed,
  authenticated,
  cookie,
  invitation,
  payload,
  validOrigin,
} from "@/lib/game/access";
import { canReceive, record, storage } from "@/lib/game/requests";
export async function POST(req: NextRequest) {
  const scope = invitation(req.headers.get("host") || "");
  if (!scope || !validOrigin(req, scope) || !authenticated(scope, req.cookies.get(cookie)?.value))
    return new Response(null, { status: 403 });
  if (scope.local || !canReceive()) return new Response(null, { status: 503 });
  try {
    if (!(await allowed(scope, "request"))) return new Response(null, { status: 429 });
    const { status, requestId } = await record(await payload(req), storage);
    return Response.json({ requestId }, { status });
  } catch {
    return new Response(null, { status: 503 });
  }
}

import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { authenticated, invitation, cookie, revision } from "@/lib/game/access";
import { canReceive } from "@/lib/game/requests";
import { proposal } from "./content";
import Proposal from "./Proposal";
export const metadata: Metadata = {
  title: "Private proposal",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};
export default async function Page() {
  const scope = invitation((await headers()).get("host") || "");
  if (!scope || !authenticated(scope, (await cookies()).get(cookie)?.value)) notFound();
  return <Proposal data={proposal} revision={revision} accepting={!scope.local && canReceive()} />;
}

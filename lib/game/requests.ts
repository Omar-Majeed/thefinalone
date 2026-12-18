import { randomUUID } from "node:crypto";
import { Resend } from "resend";
import { z } from "zod";
import { proposal } from "../../app/proposals/game-training/content";
import { calculate } from "../../app/proposals/game-training/plans";
import { sanitizeText, sanitizeMultiline } from "../contact/sanitize";
import { hash, revision, redis } from "./access";

const schema = z.object({
  proposalId: z.string(),
  version: z.string(),
  termsVersion: z.string(),
  revision: z.string(),
  packageId: z.string().max(32),
  timing: z.enum(["together", "later"]),
  months: z.number().int().min(1).max(12),
  name: z.string().trim().min(2).max(100).transform(sanitizeText).pipe(z.string().min(2)),
  email: z.string().trim().max(254).pipe(z.email()),
  message: z.string().trim().max(1500).transform(sanitizeMultiline).optional(),
  acknowledged: z.literal(true),
  key: z.uuid(),
});
export function canReceive() {
  const days = Number(process.env.GAME_RETENTION_DAYS);
  return (
    proposal.status === "published" &&
    Number.isSafeInteger(days) &&
    days > 0 &&
    days <= 3650 &&
    !!(
      process.env.UPSTASH_REDIS_REST_URL &&
      process.env.UPSTASH_REDIS_REST_TOKEN &&
      process.env.RESEND_API_KEY &&
      process.env.FROM_EMAIL &&
      process.env.CONTACT_EMAIL
    )
  );
}
type RecordData = {
  requestId: string;
  fingerprint: string;
  createdAt: string;
  selection: z.infer<typeof schema>;
  totals: ReturnType<typeof calculate>;
  snapshot: typeof proposal;
  notification: "pending" | "sent";
};
export type RequestStore = {
  save: (key: string, entry: RecordData) => Promise<{ created: boolean; entry: RecordData }>;
  notify: (entry: RecordData) => Promise<void>;
  sent: (key: string, entry: RecordData) => Promise<void>;
};
export const storage: RequestStore = {
  async save(key, entry) {
    const db = redis();
    const ok = await db.set(key, entry, {
      nx: true,
      ex: Number(process.env.GAME_RETENTION_DAYS) * 86400,
    });
    if (ok) return { created: true, entry };
    const prior = await db.get<RecordData>(key);
    if (!prior) throw new Error("Persistence unavailable");
    return { created: false, entry: prior };
  },
  async notify({ requestId, selection, totals }) {
    const result = await new Resend(process.env.RESEND_API_KEY).emails.send(
      {
        from: "Axenity <" + process.env.FROM_EMAIL + ">",
        to: process.env.CONTACT_EMAIL!,
        subject: "New nonbinding engagement preference",
        replyTo: selection.email,
        text: [
          "Request " + requestId,
          "Version " + selection.version,
          selection.packageId,
          selection.timing,
          "Planning months " + selection.months,
          "Kickoff USD " + totals.dueNow / 100,
          "Planning total USD " + totals.total / 100,
          selection.name,
          selection.email,
          selection.message,
        ].join("\n"),
      },
      { idempotencyKey: requestId },
    );
    if (result.error) throw new Error("Pending");
  },
  async sent(key, entry) {
    await redis().set(key, { ...entry, notification: "sent" }, { xx: true, keepTtl: true });
  },
};
export async function record(input: unknown, store: RequestStore) {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { status: 400 };
  const selection = parsed.data;
  if (
    selection.proposalId !== proposal.proposalId ||
    selection.version !== proposal.version ||
    selection.termsVersion !== proposal.termsVersion ||
    selection.revision !== revision
  )
    return { status: 409 };
  if (!proposal.packages.some((p) => p.id === selection.packageId)) return { status: 400 };
  const totals = calculate(proposal, selection.packageId, selection.timing, selection.months);
  const key = "game:preference:" + hash(selection.key);
  const fingerprint = hash(JSON.stringify(selection));
  const { created, entry } = await store.save(key, {
    requestId: randomUUID(),
    fingerprint,
    selection,
    totals,
    createdAt: new Date().toISOString(),
    snapshot: proposal,
    notification: "pending",
  });
  if (entry.fingerprint !== fingerprint) return { status: 409 };
  if (created) {
    try {
      await store.notify(entry);
      await store.sent(key, entry);
    } catch {
      /* Durable record stays pending for staff reconciliation. */
    }
  }
  return { status: created ? 201 : 200, requestId: entry.requestId };
}

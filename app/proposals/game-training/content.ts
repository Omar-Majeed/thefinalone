import type { Pricing } from "./plans";
import { assessment } from "./audit";
type Publication = {
  status: "draft" | "published" | "archived";
  issuedAt: string | null;
  expiresAt: string | null;
};
const release: Publication = { status: "draft", issuedAt: null, expiresAt: null };

import { createDecipheriv } from "node:crypto";
import sealed from "./sealed.json";
type Content = {
  proposalId: string;
  version: string;
  termsVersion: string;
  edition: string;
  client: string;
  wordmark: string;
  recipient: string;
  contact: string;
  company: string;
  websiteFeeCents: number;
  depositPercent: number;
  packages: Array<{
    name: string;
    id: string;
    monthlyCents: number;
    platforms: number;
    posts: number;
    reels: number;
    stories: number;
    units: number;
    campaigns: number;
    hours: number;
  }>;
  sections: Array<{ id: string; label: string; title: string }>;
  strap: string;
  intro: string;
  recommend: string;
  vision: Array<string>;
  partner: Array<string>;
  assessment: string;
  website: string;
  deliverables: Array<Array<string>>;
  milestones: Array<Array<string>>;
  marketing: string;
  execution: Array<Array<string>>;
  definitions: Array<Array<string>>;
  operations: string;
  expansion: string;
  groups: Array<string>;
  requirements: Array<{
    id: string;
    group: number;
    title: string;
    objective: string;
    solution: string;
    needs: string;
    deps: Array<string>;
    phases: Array<string>;
    metric: string;
  }>;
  phases: Array<{
    time: string;
    action: string;
    gate: string;
    name: string;
    needs: string;
    outcome: string;
    status: string;
  }>;
  roles: Array<Array<string>>;
  kpis: Array<Array<string>>;
  technology: Array<Array<string>>;
  steps: Array<string>;
  references: Array<Array<string>>;
  closing: string;
  terms: Array<Array<string>>;
  workflows: Array<{ title: string; nodes: Array<Array<string>> }>;
  safeguards: Array<Array<string>>;
  matrix: Array<Array<string>>;
};
function readContent(): Content | null {
  const key = process.env.GAME_CONTENT_KEY;
  if (!key) return null;
  const decipher = createDecipheriv(
    "aes-256-gcm",
    Buffer.from(key, "hex"),
    Buffer.from(sealed.iv, "hex"),
  );
  decipher.setAuthTag(Buffer.from(sealed.tag, "hex"));
  return JSON.parse(
    Buffer.concat([decipher.update(Buffer.from(sealed.data, "base64")), decipher.final()]).toString(
      "utf8",
    ),
  );
}
const data = readContent();
export type ProposalData = Content & Publication & Pricing & typeof assessment;
export const proposal: ProposalData = data
  ? { ...data, ...release, ...assessment }
  : ({ status: "archived" } as ProposalData);
export function validate(p: ProposalData) {
  if (
    p.status === "published" &&
    !(p.issuedAt && p.expiresAt && Date.parse(p.issuedAt) < Date.parse(p.expiresAt))
  )
    throw new Error("Issue and expiry dates required");
  if (
    p.packages.length !== 3 ||
    p.websiteFeeCents <= 0 ||
    !Number.isSafeInteger(p.websiteFeeCents) ||
    p.depositPercent !== 50 ||
    p.sections.length !== 12 ||
    p.requirements.length !== 32 ||
    p.kpis.length !== 12
  )
    throw new Error("Invalid proposal");
  for (const rows of [p.packages, p.sections, p.requirements])
    if (new Set(rows.map((r) => r.id)).size !== rows.length) throw new Error("Duplicate ID");
  for (const item of p.packages)
    if (
      !Number.isSafeInteger(item.monthlyCents) ||
      item.monthlyCents <= 0 ||
      item.units !== item.reels + item.stories + item.posts
    )
      throw new Error("Invalid package");
}
if (data) validate(proposal);

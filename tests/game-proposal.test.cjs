const assert = require("node:assert/strict"),
  { test } = require("node:test"),
  crypto = require("node:crypto"),
  ts = require("typescript"),
  fs = require("node:fs");
require.extensions[".ts"] = (m, f) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(f, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText,
    f,
  );
const { proposal, validate } = require("../app/proposals/game-training/content.ts");
// Synthetic scope keeps commercial data out of public fixtures.
Object.assign(proposal, {
  status: "draft",
  proposalId: "sample",
  version: "v1",
  termsVersion: "v1",
  websiteFeeCents: 20000,
  depositPercent: 50,
  packages: ["basic", "growth", "premium"].map((id, i) => ({
    id,
    monthlyCents: [2000, 4000, 7000][i],
  })),
});
const { calculate, money } = require("../app/proposals/game-training/plans.ts");
const {
  revision,
  authenticated,
  exchange,
  hash,
  invitation,
  allowed,
  validOrigin,
  payload,
} = require("../lib/game/access.ts");
const { record, canReceive } = require("../lib/game/requests.ts");
for (const [index, id] of ["basic", "growth", "premium"].entries())
  test(id + " timing, totals and horizon", () => {
    for (const timing of ["together", "later"])
      for (const months of [1, 3, 12]) {
        const t = calculate(proposal, id, timing, months);
        assert.equal(t.dueNow, timing === "later" ? 10000 : [12000, 14000, 17000][index]);
        assert.equal(t.threeMonths, [26000, 32000, 41000][index]);
        assert.equal(t.deposit, 10000);
        assert.equal(t.balance, 10000);
        assert.equal(t.total, 20000 + months * [2000, 4000, 7000][index]);
      }
  });
test("invalid selections, rounding and publication gate", () => {
  for (const n of [0, 13, -1, 1.2, NaN])
    assert.throws(() => calculate(proposal, "growth", "later", n));
  assert.throws(() => calculate(proposal, "other", "later", 3));
  assert.throws(() => calculate(proposal, "premium", "unknown", 3));
  assert.equal(money(123400), "$1,234");
  assert.equal(
    calculate({ ...proposal, websiteFeeCents: 100001 }, "basic", "later", 3).balance,
    50000,
  );
  assert.throws(() => validate({ ...proposal, status: "published" }));
  assert.equal(canReceive(), false);
});
test("origin, token, expiry, revocation, tampering and rate limits", async () => {
  const token = crypto.randomBytes(32).toString("base64url"),
    now = Date.now();
  Object.assign(process.env, {
    GAME_OWNER_PREVIEW: "1",
    GAME_SESSION_SECRET: token,
    GAME_INVITE_SHA256: hash(token),
    GAME_INVITE_EXPIRES: new Date(now + 50000).toISOString(),
  });
  const a = invitation("localhost:3188", now);
  assert.equal(invitation("example.com"), null);
  assert.equal(invitation("localhost:3188", now + 50000), null);
  assert.equal(exchange(a, "bad"), null);
  const session = exchange(a, token, now);
  assert(authenticated(a, session.value, now));
  assert(!authenticated(a, session.value, now + 50001));
  assert(!authenticated({ ...a, digest: hash("rotated") }, session.value, now));
  assert(!authenticated(a, session.value + "x"));
  assert(
    !validOrigin(
      new Request(a.origin, {
        headers: { origin: "https://example.com", "content-type": "application/json" },
      }),
      a,
    ),
  );
  assert.equal(
    await payload(
      new Request(a.origin, { method: "POST", body: JSON.stringify("a".repeat(16000)) }),
    ),
    null,
  );
  for (let i = 0; i < 21; i++) assert.equal(await allowed(a, "access", now), i < 20);
});
const body = {
  key: crypto.randomUUID(),
  proposalId: proposal.proposalId,
  revision,
  version: proposal.version,
  termsVersion: proposal.termsVersion,
  packageId: "growth",
  timing: "together",
  months: 3,
  name: "<b>Sample</b>",
  email: "sample@example.com",
  message: "<script>bad()</script>Hello",
  acknowledged: true,
  totals: { dueNow: 1 },
};
test("invalid, stale and unacknowledged requests rejected before persistence", async () => {
  for (const bad of [
    { termsVersion: "old" },
    { version: "old" },
    { revision: "old" },
    { proposalId: "invalid" },
    { months: 13 },
    { email: "bad" },
    { acknowledged: false },
    { message: "x".repeat(1501) },
    { packageId: "other" },
  ])
    assert([400, 409].includes((await record({ ...body, ...bad }, {})).status));
});
test("server totals, sanitization, duplicate requests, collision and notification failure", async () => {
  for (const fail of [true, false]) {
    let stored,
      calls = 0,
      sent = 0;
    const store = {
      save: async (k, e) => {
        const created = !stored;
        stored ??= e;
        return { created, entry: stored };
      },
      notify: async () => {
        calls++;
        if (fail) throw Error();
      },
      sent: async () => {
        sent++;
      },
    };
    const [a, b] = await Promise.all([record(body, store), record(body, store)]);
    assert.equal(a.status, 201);
    assert.equal(a.requestId, b.requestId);
    assert.equal(b.status, 200);
    assert.equal(stored.totals.dueNow, 14000);
    assert.equal(stored.selection.totals, undefined);
    assert.equal(stored.selection.name, "Sample");
    assert.equal(stored.selection.message, "Hello");
    assert.equal(calls, 1);
    assert.equal(sent, fail ? 0 : 1);
    assert.equal(stored.snapshot.version, proposal.version);
    assert.equal((await record({ ...body, months: 5 }, store)).status, 409);
  }
  await assert.rejects(
    record(body, {
      save: async () => {
        throw new Error("backend offline");
      },
    }),
  );
});

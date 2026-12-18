"use client";
import { useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Printer,
  X,
  LockKeyhole,
  ShoppingBag,
  ChartNoAxesCombined,
  Workflow,
  Globe,
  Smartphone,
  Tags,
  Store,
  ChartSpline,
  Boxes,
  ChevronRight,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProposalData } from "./content";
import { calculate, money, type Timing, type Package } from "./plans";
import weave from "./weave.webp";
import "./pitch.css";

const number = (n: number) => String(n + 1).padStart(2, "0");
const stages: Record<string, string> = { F: "Foundation", P: "Pilot", E: "Expansion" };
const dependencies: Record<string, string> = {
  D: "Axenity-led",
  I: "Integration dependent",
  S: "Specialist or client owner required",
};
const initial = ["overview", "website", "marketing", "investment", "roadmap"];
function Rows({ items }: { items: string[][] }) {
  return (
    <div className="gp-rows">
      {items.map(([title, text]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{text}</p>
        </details>
      ))}
    </div>
  );
}
function Navigation({ data }: { data: ProposalData }) {
  const dialog = useRef<HTMLDialogElement>(null),
    bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    function update() {
      const end = document.documentElement.scrollHeight - innerHeight;
      const items = Array.from(document.querySelectorAll<HTMLElement>(".gp-chapter"));
      let i = 0;
      items.forEach((el, j) => {
        if (el.getBoundingClientRect().top <= innerHeight * 0.32) i = j;
      });
      setActive(scrollY >= end - 2 ? items.length - 1 : i);
      if (bar.current)
        bar.current.style.transform = "scaleX(" + Math.min(1, scrollY / Math.max(1, end)) + ")";
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header className="gp-nav">
      <div className="gp-bound">
        <a href="#overview" aria-label="Axenity, back to overview" className="gp-brand">
          <Image src="/images/axenity-logo.png" width={168} height={112} alt="Axenity" priority />
        </a>
        <nav aria-label="Shortcuts">
          {data.sections.map(
            ({ id, label }, i) =>
              initial.includes(id) && (
                <a key={id} href={"#" + id} aria-current={active === i ? "location" : undefined}>
                  {label}
                </a>
              ),
          )}
        </nav>
        <button
          type="button"
          className="gp-index"
          onClick={() => dialog.current?.showModal()}
          aria-haspopup="dialog"
        >
          <span>{number(active)}</span> <b>{data.sections[active]?.label}</b>
          <span className="gp-desktop">Contents</span>
          <ChevronDown />
        </button>
        <button
          className="gp-print"
          type="button"
          aria-label="Print / Save PDF"
          title="Print / Save PDF"
          onClick={() => window.print()}
        >
          <Printer />
          <span>Print / Save PDF</span>
        </button>
      </div>
      <div className="gp-progress" ref={bar} />
      <dialog ref={dialog} aria-label="Table of contents">
        <div>
          <div className="gp-between">
            <h2>Contents</h2>
            <button aria-label="Close contents" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <nav aria-label="All sections">
            {data.sections.map(({ id, label }, i) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === i ? "location" : undefined}
                onClick={() => dialog.current?.close()}
              >
                <span>{number(i)}</span>
                {label}
                <ArrowUpRight />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
function Flow({ flow }: { flow: ProposalData["workflows"][number] }) {
  const [index, set] = useState(0);
  return (
    <div className="gp-flow">
      <h3>{flow.title}</h3>
      <div className="gp-nodes" role="group" aria-label={flow.title}>
        {flow.nodes.map(([name], i) => (
          <button key={name} aria-pressed={index === i} onClick={() => set(i)}>
            <span>{number(i)}</span>
            {name}
            {i < flow.nodes.length - 1 && <ChevronRight />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {flow.nodes.map(([name, work, hold], i) => (
          <div key={name} className="gp-flow-copy gp-switch" data-on={i === index}>
            <div>
              <strong>{name}</strong>
              <p>{work}</p>
            </div>
            <div>
              <strong>Exception handling</strong>
              <p>{hold}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function Roadmap({ data: d }: { data: ProposalData }) {
  const [index, set] = useState(0),
    [phase, setPhase] = useState(""),
    [dep, setDep] = useState("");
  const match = (r: ProposalData["requirements"][number]) =>
    (!phase || r.phases.includes(phase)) && (!dep || r.deps.includes(dep));
  const count = d.requirements.filter(match).length;
  return (
    <>
      <div className="gp-tabs" role="group" aria-label="Roadmap period">
        {d.phases.map((p, i) => (
          <button key={p.name} aria-pressed={i === index} onClick={() => set(i)}>
            <span>{p.time}</span>
            {p.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {d.phases.map((p, i) => (
          <article key={p.name} className="gp-phase gp-switch" data-on={i === index}>
            <div>
              <span className="gp-kicker">{p.time}</span>
              <h3>{p.name}</h3>
              <p>{p.action}</p>
            </div>
            <dl>
              {[
                ["Depends on", p.needs],
                ["Decision", p.gate],
                ["Measure", p.outcome],
                ["Investment", p.status],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <aside className="gp-note">
        <ShieldCheck />
        <div>
          <strong>How we protect your investment</strong>
          <p>
            Use native tools first and keep integrations modular. Assess time saved, errors avoided,
            customer impact and recurring costs before expanding. No unapproved expenditure. The
            dates are indicative. Early automation can run in parallel with separate approval.
          </p>
        </div>
      </aside>
      <h3 id="capabilities">Explore the full scope</h3>
      <p>
        The initial fees cover only the stated website and marketing deliverables. Wider
        capabilities require discovery, a separate quote and written approval.
      </p>
      <div className="gp-filters">
        <label>
          Phase
          <select value={phase} onChange={(e) => setPhase(e.target.value)}>
            <option value="">All phases</option>
            {Object.entries(stages).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Dependency
          <select value={dep} onChange={(e) => setDep(e.target.value)}>
            <option value="">All dependencies</option>
            {Object.entries(dependencies).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <output>
          {count} of {d.requirements.length} requirements
        </output>
        <button
          onClick={() => {
            setPhase("");
            setDep("");
          }}
        >
          Reset filters
        </button>
      </div>
      <div className="gp-rows gp-groups">
        {d.groups.map((group, i) => {
          const rows = d.requirements.filter((r) => r.group === i);
          const visible = rows.filter(match).length;
          return (
            <details key={group} data-filtered={!visible}>
              <summary>
                <span>{number(i)}</span>
                {group}
                <small>{visible}</small>
              </summary>
              {rows.map((r) => (
                <details key={r.id} data-filtered={!match(r)}>
                  <summary>{r.title}</summary>
                  <div className="gp-tags">
                    {r.phases.map((t) => (
                      <span key={t}>{stages[t]}</span>
                    ))}
                    {r.deps.map((t) => (
                      <span key={t}>{dependencies[t]}</span>
                    ))}
                  </div>
                  <dl>
                    {[
                      ["Objective", r.objective],
                      ["Approach", r.solution],
                      ["Prerequisites", r.needs],
                      ["Acceptance measure", r.metric],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ))}
            </details>
          );
        })}
      </div>
    </>
  );
}
type Choice = { id: string; timing: Timing; months: number };
function RequestForm({
  data: d,
  choice,
  revision,
  accepting,
}: {
  data: ProposalData;
  choice: Choice;
  revision: string;
  accepting: boolean;
}) {
  const [status, set] = useState(""),
    [busy, wait] = useState(false),
    [receipt, save] = useState("");
  const attempt = useRef({ body: "", key: "" });
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!accepting || busy || receipt) return;
    const input = Object.fromEntries(new FormData(e.currentTarget));
    const fields = {
      ...input,
      proposalId: d.proposalId,
      version: d.version,
      termsVersion: d.termsVersion,
      revision,
      packageId: choice.id,
      timing: choice.timing,
      months: choice.months,
      acknowledged: input.acknowledged === "on",
    };
    const body = JSON.stringify(fields);
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
    wait(true);
    set("Saving your preference…");
    try {
      const res = await fetch("/proposals/game-training/preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, key: attempt.current.key }),
      });
      if (!res.ok) {
        set(
          res.status === 409
            ? "This version or selection changed. Reload before sending."
            : res.status === 429
              ? "Please wait one minute and try again."
              : res.status === 400
                ? "Check the name, email and message."
                : res.status === 403
                  ? "Your session expired. Please reopen your invitation."
                  : "We could not confirm storage. Contact the team by email.",
        );
        return;
      }
      const result = await res.json();
      if (!result.requestId) throw new Error();
      save(result.requestId);
      set(
        "Preference recorded. Reference " +
          result.requestId +
          ". No contract or payment was created.",
      );
    } catch {
      set("We could not verify receipt. Retry or email the team.");
    } finally {
      wait(false);
    }
  }
  const total = calculate(d, choice.id, choice.timing, choice.months);
  return (
    <form id="preference" className="gp-request" onSubmit={submit}>
      <h3>Confirm preferred starting scope</h3>
      <p>
        <strong>
          {d.packages.find((p) => p.id === choice.id)?.name} ·{" "}
          {choice.timing === "together" ? "Start together" : "Website first"}
        </strong>
        <br />
        {money(total.dueNow)} at kickoff · {money(total.monthly)}/month from marketing start
      </p>
      <a href="#investment">Change selection ↑</a>
      {!accepting && (
        <p className="gp-unavailable">
          Online requests are closed.{" "}
          <a href={"mailto:" + d.contact}>Email the Client Relations Team</a> to discuss your
          preference.
        </p>
      )}
      <fieldset disabled={!accepting || busy || !!receipt}>
        <label>
          Name
          <input required minLength={2} maxLength={100} name="name" autoComplete="name" />
        </label>
        <label>
          Email
          <input required type="email" name="email" maxLength={254} autoComplete="email" />
        </label>
        <label>
          Message (optional)
          <textarea rows={3} maxLength={1500} name="message" />
        </label>
        <label className="gp-check">
          <input type="checkbox" name="acknowledged" required />{" "}
          <span>
            I understand this is a nonbinding request. Axenity will store my details and selection
            to respond to this inquiry. I acknowledge the{" "}
            <a href="/privacy" target="_blank" rel="noreferrer">
              privacy notice
            </a>
            .
          </span>
        </label>
        <button className="gp-btn" disabled={!accepting || busy || !!receipt}>
          Send engagement preference <ArrowRight />
        </button>
      </fieldset>
      <p role="status">{status}</p>
    </form>
  );
}
export default function Proposal({
  data: d,
  revision,
  accepting,
}: {
  data: ProposalData;
  revision: string;
  accepting: boolean;
}) {
  const [id, choose] = useState("growth"),
    [timing, start] = useState<Timing>("together"),
    [months, period] = useState(3);
  const selection = d.packages.find((p) => p.id === id)!;
  const totals = calculate(d, id, timing, months);
  const sections = d.sections;

  useEffect(() => {
    const previous = new Set<HTMLDetailsElement>();
    function before() {
      document.querySelectorAll<HTMLDetailsElement>(".gp details:not([open])").forEach((e) => {
        previous.add(e);
        e.open = true;
      });
    }
    function after() {
      previous.forEach((e) => (e.open = false));
      previous.clear();
    }
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);
  function chapter(i: number, body: ReactNode, headline?: string, intro?: string) {
    const s = sections[i];
    return (
      <section
        className={"gp-chapter gp-section gp-" + s.id}
        id={s.id}
        tabIndex={-1}
        aria-labelledby={s.id + "-title"}
      >
        <div className="gp-bound">
          <div className="gp-kicker">
            <span>{number(i)}</span>
            {headline ? s.title : s.label}
          </div>
          <div id={s.id + "-title"}>
            <SectionHeading title={headline || s.title} className="gp-heading">
              {intro}
            </SectionHeading>
          </div>
          {body}
        </div>
      </section>
    );
  }
  return (
    <div className="gp">
      <a className="gp-skip" href="#website">
        Skip to initial scope
      </a>
      <Navigation data={d} />
      <main>
        <section className="gp-chapter gp-hero" id="overview" tabIndex={-1}>
          <div className="gp-bound">
            <div className="gp-art">
              <Image priority unoptimized src={weave} alt="" />
            </div>
            <div className="gp-cover">
              <div className="gp-meta">
                <LockKeyhole />
                Confidential proposal <i />
                {d.edition}
              </div>
              <div className="gp-wordmark">
                {d.wordmark} <span>×</span> AXENITY
              </div>
              <h1>
                Strategic Digital
                <br />
                Development{" "}
                <em>
                  &amp;
                  <br />
                  Growth Partnership
                </em>
              </h1>
              <p>{d.strap}</p>
              <div className="gp-for">
                Prepared exclusively for <strong>{d.recipient}</strong>
                <br />
                Founder &amp; CEO, {d.client}
              </div>
              <div className="gp-actions">
                <a className="gp-btn" href="#website">
                  Explore the initial engagement <ArrowDown />
                </a>
                <a href="#roadmap">
                  Explore the strategic roadmap <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="gp-summary">
              {[
                ["Website redevelopment", money(totals.website), "one time", "website"],
                ["Digital growth", money(d.packages[0].monthlyCents), "/ month", "marketing"],
                ["Operational automation", "Phased", "separately scoped", "operations"],
              ].map(([label, value, unit, anchor], i) => {
                const Icon = [ShoppingBag, ChartNoAxesCombined, Workflow][i];
                return (
                  <a key={anchor} href={"#" + (i === 0 ? "investment" : anchor)}>
                    <Icon />
                    <div>
                      <span>{label}</span>
                      <p>
                        {i === 1 && <small>From </small>}
                        {value} <small>{unit}</small>
                      </p>
                    </div>
                    <ArrowUpRight />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
        <div className="gp-bound gp-intro">
          <div>
            <strong>Axenity</strong>
            <br />
            Digital Solutions &amp; Technology
          </div>
          <div>
            <p>{d.intro}</p>
            <p>
              <strong>Our recommendation</strong> — {d.recommend}
            </p>
          </div>
        </div>
        {chapter(
          1,
          <>
            <div className="gp-duo">
              {d.vision.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <div className="gp-mantra" aria-label="Grind. Achieve. Motivate. Excel.">
              {["Grind", "Achieve", "Motivate", "Excel"].map((s) => (
                <span key={s}>
                  {s}
                  <em>.</em>
                </span>
              ))}
            </div>
          </>,
        )}
        {chapter(
          2,
          <>
            <div className="gp-duo">
              {d.partner.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <details className="gp-fold" id="responsibilities">
              <summary>Proposed responsibilities across seven workstreams</summary>
              <div className="gp-triples">
                {d.roles.map(([title, ours, theirs]) => (
                  <article key={title}>
                    <h4>{title}</h4>
                    <p>
                      <b>Axenity</b>
                      {ours}
                    </p>
                    <p>
                      <b>{d.wordmark} and partners</b>
                      {theirs}
                    </p>
                  </article>
                ))}
              </div>
            </details>
          </>,
          "Technology. Digital growth. Operational solutions.",
        )}
        {chapter(
          3,
          <>
            <div className="gp-grid">
              {d.opportunities.map(([title, text], i) => {
                const Icon = [Globe, Smartphone, Tags, Store, ChartSpline, Boxes][i];
                return (
                  <article key={title}>
                    <Icon />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                );
              })}
            </div>
            {d.approvedEvidence.map((e) => (
              <p key={e.url}>
                <a href={e.url} rel="noreferrer" target="_blank">
                  {e.date}
                </a>{" "}
                {e.finding}
              </p>
            ))}
          </>,
          undefined,
          d.assessment,
        )}
        {chapter(
          4,
          <>
            <div className="gp-price">
              <div>
                <span>One-time investment</span>
                <strong>
                  {money(totals.website)} <small>USD</small>
                </strong>
              </div>
              <div>
                <span>50% before kickoff</span>
                <strong>{money(totals.deposit)}</strong>
              </div>
              <div>
                <span>50% after acceptance</span>
                <strong>{money(totals.balance)}</strong>
              </div>
              <div>
                <span>Estimated delivery</span>
                <strong>2–3 weeks</strong>
              </div>
            </div>
            <p>
              Timing starts after access, deposit, approved scope and assets are in place. Allow 3–4
              weeks if approvals or access take longer. Please aim to provide product assets, legal
              and policy copy and feedback within two business days where practical.
            </p>
            <aside className="gp-note">
              <Store />
              <div>
                <strong>Keep Shopify at the center</strong>
                <p>
                  Confirm architecture before signoff. Where ownership, theme and requirements
                  allow, use the primary brand domain for a Shopify-native store. Otherwise align
                  navigation, branding and tracking across both sites. Shopify stays the source for
                  products, variants, customers, orders and checkout. Keep one cart and one catalog.
                </p>
              </div>
            </aside>
            <div className="gp-split">
              <div>
                <h3>What we’ll deliver</h3>
                <Rows items={d.deliverables} />
              </div>
              <div>
                <h3>Milestones and approvals</h3>
                <ol className="gp-time">
                  {d.milestones.map(([when, what, gate]) => (
                    <li key={when}>
                      <b>{when}</b>
                      <p>{what}</p>
                      <small>Approval · {gate}</small>
                    </li>
                  ))}
                </ol>
                <a className="gp-link" href="#investment">
                  Plan your investment <ArrowRight />
                </a>
              </div>
            </div>
          </>,
          "A stronger storefront. A clearer customer journey.",
          d.website,
        )}
        {chapter(
          5,
          <>
            <p>
              Growth is recommended because it combines regular feed content, short-form creative
              and a manageable campaign cadence. Choose a package to explore your estimate.
            </p>
            <fieldset className="gp-plans">
              <legend className="sr-only">Preferred marketing package</legend>
              {d.packages.map((p) => (
                <label key={p.id} className={id === p.id ? "is-picked" : ""}>
                  <div>
                    <input
                      type="radio"
                      checked={id === p.id}
                      name="package"
                      value={p.id}
                      onChange={() => choose(p.id)}
                    />
                    {p.name}
                    {p.id === "growth" && <small>Recommended</small>}
                  </div>
                  <strong>
                    {money(p.monthlyCents)} <span>/ month</span>
                  </strong>
                  <p>
                    {p.units} unique assets · {p.platforms} platforms
                  </p>
                  <span>
                    {p.posts} posts · {p.reels} reels · {p.stories} story frames
                  </span>
                </label>
              ))}
            </fieldset>
            <p className="gp-note-text">
              Monthly counts span all channels. Cross-posting is included. Advertising spend is
              separate and paid directly to the platforms. Selection is illustrative.
            </p>
            <div className="gp-table">
              <table>
                <caption>Monthly deliverables</caption>
                <thead>
                  <tr>
                    <th>Scope</th>
                    {d.packages.map((p) => (
                      <th key={p.id} data-selected={id === p.id}>
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {d.matrix.map(([label, key]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {d.packages.map((p) => (
                        <td key={p.id} data-selected={id === p.id}>
                          {key in p ? p[key as keyof Package] : key}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="gp-split">
              <div>
                <h3>Scope and exclusions</h3>
                <Rows items={d.definitions} />
              </div>
              <div>
                <h3>First 90 days of marketing</h3>
                <ol className="gp-time">
                  {d.execution.map(([time, action]) => (
                    <li key={time}>
                      <b>{time}</b>
                      <p>{action[0].toUpperCase() + action.slice(1)}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </>,
          undefined,
          d.marketing,
        )}
        {chapter(
          6,
          <>
            <div className="gp-calc">
              <div className="gp-settings">
                <label>
                  Monthly marketing
                  <select value={id} onChange={(e) => choose(e.target.value)}>
                    {d.packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} · {money(p.monthlyCents)}
                      </option>
                    ))}
                  </select>
                </label>
                <fieldset>
                  <legend>When should marketing begin?</legend>
                  {(["together", "later"] as const).map((v, i) => (
                    <label key={v}>
                      <input
                        type="radio"
                        name="timing"
                        value={v}
                        checked={timing === v}
                        onChange={() => start(v)}
                      />
                      {i ? "Website first, marketing later" : "Start both together"}
                    </label>
                  ))}
                </fieldset>
                <label>
                  Planning horizon
                  <select value={months} onChange={(e) => period(+e.target.value)}>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} marketing month{i ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="gp-bill" aria-live="polite">
                <span>
                  {selection.name} · {timing === "together" ? "Start together" : "Website first"}
                </span>
                <h3>{money(totals.dueNow)}</h3>
                <p>Due at website kickoff</p>
                <dl>
                  {[
                    ["Website total", totals.website],
                    ["Deposit included at kickoff", totals.deposit],
                    ["Balance before deployment", totals.balance],
                    ["Monthly marketing", totals.monthly],
                    ["Website + 3 months", totals.threeMonths],
                    ...(months === 3 ? [] : [["Website + " + months + " mo.", totals.total]]),
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{money(+v)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p>
              All amounts are USD. Marketing is billed monthly in advance from its own start date.
              When delayed, only the website deposit is due at kickoff. Estimates include both
              website installments and the selected number of marketing months. They create no
              minimum term, discount or payment obligation.
            </p>
            <p>
              Ad spend, Shopify subscription, paid apps and themes, any taxes, maintenance and
              future development are separate.
            </p>
            <details className="gp-fold">
              <summary>Compare kickoff and three-month totals</summary>
              <div className="gp-triples">
                {d.packages.map((p) => {
                  const t = calculate(d, p.id, "together", 3);
                  return (
                    <article key={p.id}>
                      <h4>{p.name}</h4>
                      <p>
                        <b>Website / monthly</b>
                        {money(t.website)} / {money(t.monthly)}
                      </p>
                      <p>
                        <b>Together / balance</b>
                        {money(t.dueNow)} / {money(t.balance)}
                      </p>
                      <p>
                        <b>Three months</b>
                        {money(t.total)}
                      </p>
                    </article>
                  );
                })}
              </div>
            </details>
            <a href="#next-steps" className="gp-btn">
              Confirm preferred starting scope <ArrowRight />
            </a>
          </>,
          "A clear starting point, with no commitment to future development costs.",
        )}
        {chapter(
          7,
          <>
            <aside className="gp-note">
              <Workflow />
              <div>
                <strong>Illustrative workflows · separate approval required</strong>
                <p>
                  These diagrams are independent of live Shopify activity. Start with one supplier
                  and a small set of products. Confirm plan eligibility, API access and owner
                  approval rules before building.
                </p>
              </div>
            </aside>
            {d.workflows.map((f) => (
              <Flow key={f.title} flow={f} />
            ))}
            <Rows items={d.safeguards} />
            <details className="gp-fold">
              <summary>Technology choices</summary>
              <div className="gp-triples">
                {d.technology.map(([title, first, later]) => (
                  <article key={title}>
                    <h4>{title}</h4>
                    <p>
                      <b>Start with</b>
                      {first}
                    </p>
                    <p>
                      <b>If justified</b>
                      {later}
                    </p>
                  </article>
                ))}
              </div>
            </details>
            <a className="gp-link" href="#capabilities">
              View operational requirements <ArrowRight />
            </a>
          </>,
          "Prepare operations for growth, before complexity becomes a constraint.",
          d.operations,
        )}
        {chapter(8, <Roadmap data={d} />, "Build progressively. Invest responsibly.", d.expansion)}
        {chapter(
          9,
          <>
            <div className="gp-grid">
              {(
                [
                  [
                    CalendarDays,
                    "Weekly update",
                    "Completed work, next actions, risks, blockers, decisions and spend approvals.",
                  ],
                  [
                    ChartSpline,
                    "Monthly review",
                    "Results, lessons, acquisition economics and next priorities. Additional workshops are scoped separately.",
                  ],
                  [
                    ShieldCheck,
                    "Client control",
                    "Approved expenses, milestone acceptance and written changes. Use client-owned accounts, least privilege, multifactor access and a documented handover.",
                  ],
                ] as const
              ).map(([Icon, title, body]) => (
                <article key={String(title)}>
                  <Icon />
                  <h3>{String(title)}</h3>
                  <p>{String(body)}</p>
                </article>
              ))}
            </div>
            <h3>Measurement plan</h3>
            <p>
              We’ll agree on targets after establishing a baseline. Reports will identify date
              ranges and denominators, using N/A for a zero denominator. Sales, leads, followers,
              rankings and returns cannot be guaranteed.
            </p>
            <details className="gp-fold">
              <summary>12 performance measures · baseline pending</summary>
              <div className="gp-triples">
                {d.kpis.map(([metric, source, goal]) => (
                  <article key={metric}>
                    <h4>{metric}</h4>
                    <p>{source}</p>
                    <p>
                      <b>Initial objective</b>
                      {goal}
                    </p>
                  </article>
                ))}
              </div>
            </details>
            <a
              href="#responsibilities"
              className="gp-link"
              onClick={() => document.getElementById("responsibilities")?.setAttribute("open", "")}
            >
              View responsibility matrix <ArrowUp />
            </a>
          </>,
        )}
        {chapter(
          10,
          <>
            <Rows items={d.terms} />
            <details className="gp-fold">
              <summary>Platform and measurement references</summary>
              <div className="gp-sources">
                {d.references.map(([title, url]) => (
                  <a key={url} target="_blank" rel="noreferrer" href={url}>
                    {title} <ArrowUpRight />
                  </a>
                ))}
              </div>
            </details>
            <p>
              Confidential · {d.edition} · Proposal v{d.version} · Terms v{d.termsVersion}
            </p>
            {d.issuedAt && d.expiresAt && (
              <p>
                Issued {d.issuedAt} · Valid until {d.expiresAt}
              </p>
            )}
          </>,
        )}
        {chapter(
          11,
          <div className="gp-split">
            <div>
              <ol className="gp-steps">
                {d.steps.map((s, i) => (
                  <li key={s}>
                    <span>{number(i)}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p>{d.closing}</p>
              <a
                className="gp-link"
                href={"mailto:" + d.contact + "?subject=Discuss%20the%20strategic%20roadmap"}
              >
                Discuss the strategic roadmap <ArrowUpRight />
              </a>
              <p>
                Client Relations Team, Axenity
                <br />
                <a href={"mailto:" + d.contact}>{d.contact}</a>
                <br />
                <a href={d.company} target="_blank" rel="noreferrer">
                  www.axenity.com
                </a>
              </p>
            </div>
            <RequestForm
              data={d}
              choice={{ id, timing, months }}
              revision={revision}
              accepting={accepting}
            />
          </div>,
          "Start with the foundation. Build the partnership through execution.",
        )}
      </main>
      <footer className="gp-bound gp-bottom">
        <span>
          {d.client} × Axenity · Confidential · {d.edition} · v{d.version}
        </span>
        <a href="#overview">
          Back to top <ArrowUp />
        </a>
      </footer>
    </div>
  );
}

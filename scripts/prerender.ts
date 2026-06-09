import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import {
  attributionRecords,
  distributionEvents,
  getDashboardSummary,
  leads,
  partners,
  routingRules,
  territories
} from "../src/services/routingService.js";

const siteDir = join(process.cwd(), "site");
const baseUrl = "https://mizcausevic-dev.github.io/partner-lead-distribution-engine";

function write(relativePath: string, contents: string) {
  const target = join(siteDir, relativePath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, contents, "utf8");
}

function shell(title: string, body: string) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    :root { --bg:#080d16; --panel:#101b2c; --panel2:#0d1626; --line:#223b5a; --text:#f4efe7; --muted:#aab8cf; --cyan:#45d8ff; --mint:#5df0b4; --amber:#ffd166; --rose:#fb7185; }
    * { box-sizing:border-box; }
    body { margin:0; color:var(--text); font-family:Inter, "Segoe UI", sans-serif; background:radial-gradient(circle at top right, rgba(69,216,255,.18), transparent 32%), #080d16; }
    main { width:min(1180px, calc(100% - 36px)); margin:0 auto; padding:56px 0; }
    .hero, .card { border:1px solid var(--line); border-radius:28px; background:linear-gradient(180deg, rgba(16,27,44,.95), rgba(9,15,25,.96)); box-shadow:0 24px 70px rgba(0,0,0,.32); }
    .hero { padding:42px; }
    .eyebrow, .kicker, nav a { font:700 12px/1.2 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing:.2em; text-transform:uppercase; color:var(--mint); }
    h1 { margin:16px 0 18px; max-width:980px; font:800 clamp(48px, 7vw, 92px)/.92 Georgia, serif; letter-spacing:-.055em; }
    p { color:var(--muted); font-size:18px; line-height:1.65; }
    nav { display:flex; flex-wrap:wrap; gap:12px; margin:28px 0 0; }
    nav a { color:var(--text); text-decoration:none; border:1px solid var(--line); border-radius:999px; padding:12px 16px; background:rgba(255,255,255,.04); }
    .grid { display:grid; grid-template-columns:repeat(12, 1fr); gap:18px; margin-top:22px; }
    .card { padding:24px; }
    .metric { grid-column:span 3; }
    .wide { grid-column:span 6; }
    .full { grid-column:1 / -1; }
    .number { font:800 54px/1 Georgia, serif; color:var(--text); }
    .item { border:1px solid rgba(255,255,255,.1); border-radius:18px; padding:16px; background:rgba(255,255,255,.035); margin-top:12px; }
    .item strong { display:block; font-size:20px; margin-bottom:6px; }
    .depth { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:16px; margin-top:18px; }
    .depth .item { margin-top:0; min-height:210px; background:linear-gradient(180deg, rgba(16,27,44,.84), rgba(8,13,24,.92)); }
    .depth .item span { display:block; color:var(--mint); font:700 11px/1.2 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing:.18em; text-transform:uppercase; margin-bottom:12px; }
    .story { border-left:4px solid var(--mint); }
    .signal-row { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:14px; margin-top:16px; }
    .signal { border:1px solid rgba(69,216,255,.22); border-radius:18px; padding:16px; background:rgba(8,13,24,.72); }
    .signal strong { color:var(--text); }
    footer { color:var(--muted); font:700 12px/1.8 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing:.08em; margin-top:28px; display:flex; flex-wrap:wrap; gap:14px; }
    footer a { color:var(--cyan); text-decoration:none; }
    code { color:#dbeafe; }
    @media (max-width:950px) { .depth, .signal-row { grid-template-columns:1fr; } }
    @media (max-width:850px) { .metric, .wide { grid-column:1 / -1; } .hero { padding:28px; } }
  </style>
</head>
<body>
  <main>${body}
    <footer>
      <a href="${baseUrl}/">Overview</a>
      <a href="${baseUrl}/partners/">Partners</a>
      <a href="${baseUrl}/rules/">Rules</a>
      <a href="${baseUrl}/proof/">Proof</a>
      <a href="https://github.com/mizcausevic-dev/partner-lead-distribution-engine">GitHub</a>
      <a href="https://portfolio.kineticgain.com/">Portfolio</a>
    </footer>
  </main>
</body>
</html>`;
}

function productDepth() {
  return `<article class="card full story">
    <div class="kicker">What this product does</div>
    <h2>Partner distribution intelligence for channel motions where speed, credit, and capacity all matter.</h2>
    <p>This is not a generic lead-routing page. It models the operating questions revenue leaders actually need answered: which partner should receive the lead, whether that partner has capacity, whether the SLA is already stressed, and whether attribution evidence will survive the handoff.</p>
    <div class="depth">
      <div class="item"><span>GTM analyst lens</span><strong>Find the route leak.</strong><p>Surfaces where partner assignment is slowed by territory ambiguity, low specialization fit, constrained capacity, or stale response posture.</p></div>
      <div class="item"><span>SaaS value lens</span><strong>Protect pipeline economics.</strong><p>Connects routing quality to conversion timing, partner credit disputes, SLA exposure, and avoidable revenue-ops cleanup.</p></div>
      <div class="item"><span>Technical proof</span><strong>Show the evidence layer.</strong><p>Ships typed services, API payloads, prerendered public pages, tests, sitemap, robots file, and inspectable JSON endpoints.</p></div>
      <div class="item"><span>Suite pattern</span><strong>Make it board-readable.</strong><p>Turns channel complexity into owner, route, risk, evidence, recommendation, and next action instead of a pile of CRM notes.</p></div>
    </div>
  </article>`;
}

function overview() {
  const summary = getDashboardSummary();
  return shell(
    "Partner Lead Distribution Engine",
    `<section class="hero">
      <div class="eyebrow">Kinetic Gain · Partner Revenue Ops</div>
      <h1>Route partner leads before SLA pressure turns channel motion into conflict.</h1>
      <p>Partner Lead Distribution Engine turns territory fit, partner capacity, attribution confidence, and SLA posture into an operator-readable channel routing surface.</p>
      <nav><a href="./">Overview</a><a href="./partners/">Partners</a><a href="./rules/">Rules</a><a href="./proof/">Proof</a></nav>
    </section>
    <section class="grid">
      <article class="card metric"><div class="kicker">Leads</div><div class="number">${summary.leadCount}</div><p>Active partner-distribution opportunities.</p></article>
      <article class="card metric"><div class="kicker">Partners</div><div class="number">${summary.partnerCount}</div><p>Approved channel routes in the model.</p></article>
      <article class="card metric"><div class="kicker">Escalated</div><div class="number">${summary.escalatedLeadCount}</div><p>Leads already outside the clean routing lane.</p></article>
      <article class="card metric"><div class="kicker">Constrained</div><div class="number">${summary.constrainedPartnerCount}</div><p>Partners with limited active capacity.</p></article>
      ${productDepth()}
      <article class="card full"><div class="kicker">Top operational risks</div>${summary.topOperationalRisks.map((risk) => `<div class="item"><strong>${risk}</strong><p>Board-safe route visibility depends on catching this before attribution or SLA proof breaks.</p></div>`).join("")}</article>
    </section>`
  );
}

function partnerPage() {
  return shell(
    "Partner Coverage",
    `<section class="hero"><div class="eyebrow">Partner Coverage</div><h1>Capacity and specialization decide whether a partner route is real.</h1><p>Partner routing only works when region, product specialization, active capacity, and response posture remain visible together.</p><nav><a href="../">Overview</a><a href="./">Partners</a><a href="../rules/">Rules</a><a href="../proof/">Proof</a></nav></section>
    <section class="grid">${partners.map((partner) => `<article class="card wide"><div class="kicker">${partner.tier}</div><h2>${partner.name}</h2><p>${partner.regions.join(", ")} · ${partner.industries.join(", ")}</p><p>Capacity ${partner.activeCapacity}; SLA ${partner.responseSlaHours}h; products ${partner.productLines.join(", ")}</p></article>`).join("")}</section>`
  );
}

function rulesPage() {
  return shell(
    "Routing Rules",
    `<section class="hero"><div class="eyebrow">Routing Rules</div><h1>Rules keep channel assignment explainable when pressure rises.</h1><p>Territory, specialization, and capacity rules make the distribution decision auditable instead of political.</p><nav><a href="../">Overview</a><a href="../partners/">Partners</a><a href="./">Rules</a><a href="../proof/">Proof</a></nav></section>
    <section class="grid">${routingRules.map((rule) => `<article class="card wide"><div class="kicker">Priority ${rule.priority}</div><h2>${rule.name}</h2><p>${rule.description}</p></article>`).join("")}</section>`
  );
}

function proofPage() {
  return shell(
    "Distribution Proof",
    `<section class="hero"><div class="eyebrow">Distribution Proof</div><h1>Attribution and event history prove whether the channel motion stayed clean.</h1><p>Distribution events, lead sources, and attribution records stay inspectable so partner-credit disputes do not become board-story noise.</p><nav><a href="../">Overview</a><a href="../partners/">Partners</a><a href="../rules/">Rules</a><a href="./">Proof</a></nav></section>
    <section class="grid">
      <article class="card full story"><div class="kicker">What these repos have in common</div><h2>The proof object is the same across the suite: who owns the lane, what is at risk, what evidence exists, and what should move next.</h2><p>For channel revenue systems, that means partner route, capacity posture, source attribution, SLA pressure, and dispute-safe event history.</p>
        <div class="signal-row"><div class="signal"><strong>Leader answer</strong><p>Where are we exposed in partner follow-up?</p></div><div class="signal"><strong>Operator answer</strong><p>Which routing rule or capacity gate needs correction?</p></div><div class="signal"><strong>Technical answer</strong><p>Which API payload proves the handoff?</p></div></div>
      </article>
      <article class="card wide"><div class="kicker">Leads</div>${leads.map((lead) => `<div class="item"><strong>${lead.companyName}</strong><p>${lead.region} · ${lead.industry} · ${lead.productLine} · SLA ${lead.slaHoursRemaining}h</p></div>`).join("")}</article>
      <article class="card wide"><div class="kicker">Events</div>${distributionEvents.map((event) => `<div class="item"><strong>${event.outcome}</strong><p>${event.leadId} to ${event.partnerId} at ${event.timestamp}</p></div>`).join("")}</article>
      <article class="card full"><div class="kicker">Attribution</div>${attributionRecords.map((record) => `<div class="item"><strong>${record.campaign}</strong><p>${record.source} · influence ${record.influence}</p></div>`).join("")}</article>
    </section>`
  );
}

rmSync(siteDir, { recursive: true, force: true });
const pages = [
  ["index.html", overview()],
  ["partners/index.html", partnerPage()],
  ["rules/index.html", rulesPage()],
  ["proof/index.html", proofPage()]
] as const;
for (const [route, html] of pages) write(route, html);

write("api/dashboard/summary/index.json", `${JSON.stringify(getDashboardSummary(), null, 2)}\n`);
write("api/leads/index.json", `${JSON.stringify(leads, null, 2)}\n`);
write("api/partners/index.json", `${JSON.stringify(partners, null, 2)}\n`);
write("api/territories/index.json", `${JSON.stringify(territories, null, 2)}\n`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "partners/", "rules/", "proof/"].map((route) => `  <url><loc>${baseUrl}/${route}</loc></url>`).join("\n")}\n</urlset>\n`
);

console.log(`Prerendered ${pages.length} pages to ${siteDir}`);

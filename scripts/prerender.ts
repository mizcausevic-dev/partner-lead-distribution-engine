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
    :root { --bg:#080d16; --panel:#101b2c; --line:#223b5a; --text:#f4efe7; --muted:#aab8cf; --cyan:#45d8ff; --mint:#5df0b4; --amber:#ffd166; }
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
    code { color:#dbeafe; }
    @media (max-width:850px) { .metric, .wide { grid-column:1 / -1; } .hero { padding:28px; } }
  </style>
</head>
<body>
  <main>${body}</main>
</body>
</html>`;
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
      <article class="card full"><div class="kicker">Top operational risks</div>${summary.topOperationalRisks.map((risk) => `<div class="item"><strong>${risk}</strong><p>Board-safe route visibility depends on catching this before attribution or SLA proof breaks.</p></div>`).join("")}</article>
    </section>`
  );
}

function partnerPage() {
  return shell(
    "Partner Coverage",
    `<section class="hero"><div class="eyebrow">Partner Coverage</div><h1>Capacity and specialization decide whether a partner route is real.</h1><p>Partner routing only works when region, product specialization, active capacity, and response posture remain visible together.</p></section>
    <section class="grid">${partners.map((partner) => `<article class="card wide"><div class="kicker">${partner.tier}</div><h2>${partner.name}</h2><p>${partner.regions.join(", ")} · ${partner.industries.join(", ")}</p><p>Capacity ${partner.activeCapacity}; SLA ${partner.responseSlaHours}h; products ${partner.productLines.join(", ")}</p></article>`).join("")}</section>`
  );
}

function rulesPage() {
  return shell(
    "Routing Rules",
    `<section class="hero"><div class="eyebrow">Routing Rules</div><h1>Rules keep channel assignment explainable when pressure rises.</h1><p>Territory, specialization, and capacity rules make the distribution decision auditable instead of political.</p></section>
    <section class="grid">${routingRules.map((rule) => `<article class="card wide"><div class="kicker">Priority ${rule.priority}</div><h2>${rule.name}</h2><p>${rule.description}</p></article>`).join("")}</section>`
  );
}

function proofPage() {
  return shell(
    "Distribution Proof",
    `<section class="hero"><div class="eyebrow">Distribution Proof</div><h1>Attribution and event history prove whether the channel motion stayed clean.</h1><p>Distribution events, lead sources, and attribution records stay inspectable so partner-credit disputes do not become board-story noise.</p></section>
    <section class="grid">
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

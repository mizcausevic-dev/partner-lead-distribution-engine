# Changelog

All notable changes to this project are documented here.

## [1.1.0] - 2026-06-05

### Released
- Added repo-path GitHub Pages publishing without consuming a Kinetic Gain subdomain.
- Added static operator pages for overview, partner coverage, routing rules, and distribution proof.
- Added JSON artifacts, robots, sitemap, and `npm run verify` release gate.
- Refreshed README positioning, homepage metadata, and license marker.

## [1.0.0] - 2026-05-12

### Released
- Released **partner-lead-distribution-engine** publicly as a reviewable operating system for channel routing, partner capacity, and attribution-aware lead distribution.
- Packaged the current implementation, documentation, validation flow, and proof surfaces into a repo that can be reviewed by technical and operating stakeholders.
- Clarified the core problem the project is addressing: partner lead routing breaks when territory fit, SLA pressure, capacity, and attribution proof are reviewed in separate systems.

### Why this mattered
- Existing CRM, partner portal, and channel-reporting systems were useful for parts of the workflow.
- They still left out an operating model that made routing confidence, partner readiness, and attribution fairness easy to review.
- This release made the repo read like an operational capability rather than a narrow technical demo.

## [0.1.0] - 2026-02-16

### Shipped
- Cut the first coherent internal version of **partner-lead-distribution-engine** with stable domain objects, review surfaces, and decision outputs.
- Established the first reviewable version of the architecture described as: TypeScript platform for partner lead routing, territory governance, SLA-aware distribution, and attribution-conscious channel operations.
- Focused the repo around actionability instead of passive reporting.

## [Prototype] - 2025-09-21

### Built
- Built the first runnable prototype for the repo's main workflow and decision model.
- Validated the concept against pressure points such as partner capacity drift, territory conflict, SLA compression, and lagging attribution proof.
- Used the prototype phase to test whether the project could drive action, not just present information.

## [Design Phase] - 2025-09-21

### Designed
- Defined the system around operator-first and decision-legible outputs.
- Chose interfaces and examples that made sense for channel operations, partner sales, RevOps, and platform data teams.
- Avoided reducing the project to a generic dashboard, CRUD app, or fashionable wrapper around the stack.

## [Idea Origin] - 2025-02-21

### Observed
- The original idea surfaced while looking at how teams were handling partner-sourced leads, attribution disputes, and territory-based routing exceptions.
- The recurring pattern was that teams had data and tools, but still lacked a usable operating layer for the hardest decisions.

## [Background Signals] - 2022-08-09

### Context
- Earlier platform, governance, and operator-tooling work made one pattern hard to ignore: the systems that create the most drag are often the ones with partial controls and weak operational coherence, not the ones with no controls at all.
- That pattern shaped the thinking behind this repo well before the public version existed.

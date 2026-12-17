# For Hiring Managers: AI Tools & Technical Product Management

*A 10-minute guided read: the AI tools this demo project shows working, and the product thinking behind it.*

**Last Updated**: December 9, 2026

---

## What this is (and isn't)

**Nearest Nice Weather** is a production-deployed B2C web app that helps Minnesota outdoor enthusiasts find nearby parks, trails, and nature areas with nice weather *right now*. I conceived it, scoped it, built it, deployed it, and documented it, solo, with AI-assisted development. It is a **demo project**: I built it to show my AI tools working on a real, live product, and how I work as a technical product manager.

**Honest context, up front:**
- It is a **demo project**, maintained to demonstrate AI tools and product management, not an active business.
- It is **live and healthy**, with a real 2,664-POI database and real-time weather, but it has **never been launched to users**: **0 users, $0 revenue.**
- So the *engineering and product-reasoning* are real and verifiable; the *market traction* is unproven, and I label it that way everywhere.

I'd rather you evaluate honest work than a polished story, so throughout, you'll see me separate what's *proven* from what's *assumed*. The strongest signal here is the quality of the product decisions (below); the **[Retrospective](Retrospective-Lessons-Learned)** pairs them with the self-awareness to know which calls I'd make differently.

---

## The AI tools on display

Each of these runs on this project today, and each result is public:

| What the tool does | Why a manager cares | See it |
|---|---|---|
| **Grades code health every week** and writes a plain-language summary, with every measure grouped by business outcome (lower risk from change, faster delivery, less key-person risk) | One page tells you whether the product is getting healthier or riskier, without reading code | [Code Health Dashboard](Code-Health-Dashboard) |
| **Checks third-party packages for known vulnerabilities** and files a tracked issue for each new finding, with the recommended fix | Security risk is caught on a schedule, not when someone remembers | [Open security issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues?q=is%3Aissue%20state%3Aopen%20%22security(deps)%22%20in%3Atitle) |
| **Generates the new-developer guide from the product itself**: two commands set up a working copy and report exactly what is missing | Onboarding takes less of a senior person's time, and the guide can't drift out of date | [Getting Started](Getting-Started) |
| **Generates reference documentation from the code**, and blocks any change that would leave something undocumented | Less dependence on any one person's memory | [API Reference](Reference-Home) |
| **Fixes only safe, routine problems** automatically, and routes anything needing judgment to a person with the evidence | Automation with a human checkpoint where it matters | [quality-butler](https://github.com/PrairieAster-Ai/quality-butler) |

All of it comes from **[quality-butler](https://github.com/PrairieAster-Ai/quality-butler)**, an open-source AI agent I scoped and built: requirements, target users (developer, manager, budget owner), success measures, and AI-assisted delivery. On this product it took automated test coverage from 36% to 83% and documentation coverage from about a third to 100%, and removed about 750 lines of unused code.

---

## If you only read three pages

1. **[Product Decisions & Trade-offs](Product-Decisions-and-Trade-offs)**: six real decisions with the option space, the call, the trade-off accepted, and what I'd revisit. *(This is the core PM signal.)*
2. **[Assumptions & Validation](Assumptions-and-Validation)**: an honest register of what's proven vs. unproven, and the validation plan I'd run before building more. *(Shows I separate evidence from hypothesis.)*
3. **[Retrospective: Lessons Learned](Retrospective-Lessons-Learned)**: what I'd do differently, including my own biases. *(Shows self-awareness and outcome-orientation.)*

---

## The product thinking in one screen

- **Problem framing**: the user's job is a *decision* ("where do I go outside?"), not a *lookup* ("what's the forecast?"). The whole product is built around that distinction. See [Decisions](Product-Decisions-and-Trade-offs)
- **Strategy & positioning**: weather-first, outdoor-recreation vertical, free/ad-supported, Minnesota-first; deliberately *not* a general weather app and *not* B2B. See [Competitive Positioning](Competitive-Positioning)
- **Prioritization**: RICE-scored backlog where *validation out-scores features*, an explicit MVP cut line, and a Now/Next/Later roadmap gated on proving demand. See [Prioritization & Roadmap](Prioritization-and-Roadmap)
- **Measurement**: defined activation/retention/funnel metrics and a first-three-experiments plan (the demo stops *at* this gate). See [Product Metrics & Experiments](Product-Metrics-and-Experiments)
- **Execution**: a Capability to Epic to Story backlog (30 board items, story points, sprints) and a shipped, tested product. See [GitHub Project](https://github.com/orgs/PrairieAster-Ai/projects/2)
- **Communication**: an [example PRD](Sample-PRD) showing how I'd frame a feature for engineering + stakeholders.

---

## "Is this a PM or just an engineer who codes?"

A fair question: there's a lot of engineering here. My read: the engineering is **leverage, not the point.** It means I can:
- talk to engineers in their language and pressure-test vague estimates,
- de-risk delivery and prototype my own ideas instead of waiting on a team,
- and make *informed* technical trade-offs (caching vs. cost, PWA vs. native) rather than guessing.

What makes this a *product* sample rather than an engineering one is the surrounding reasoning: problem framing, prioritization, the assumptions register, and recognizing when I'd built the wrong thing first. The one thing a solo, pre-launch project can't fully show is **driving outcomes with real users and stakeholders**: the [Sample PRD](Sample-PRD) is how I demonstrate the stakeholder side, and a conversation is the best way to cover the rest.

---

## A quality bar that measures, and audits, itself

The engineering here is held to an **automated, self-auditing** bar, the kind I'd want a team to run:

- **Every PR is gated in CI** (lint, type-check, 900+ tests, build, secret scanning, dependency audit, and CodeQL), so quality isn't a hope, it's a merge condition.
- A **[Code Health Dashboard](Code-Health-Dashboard)** rolls maintainability, complexity, coupling, and duplication into one **live grade** (tracked on the dashboard, with the executive summary and ROI generated so they can't drift from the numbers), and a weekly **quality-butler** agent re-measures it, auto-fixes the safe mechanical things via PR, and surfaces the rest.
- A **[Quality-Coverage checklist](Quality-Coverage)** tracks *which* quality capabilities are actually switched on (27/27). It exists because an earlier audit **missed four**: metrics that were measured but never made merge-blocking gates; the checklist surfaced them and they were closed as ratchets.

That last point is the tell. A credible quality bar **audits itself, names what it missed, and fixes it**: the same intellectual honesty I apply to the product claims on this page. For a PM, the signal isn't that I can write the code; it's that I know what "good" looks like, build the system that checks it, and close the loop honestly.

---

## Verifiable facts (so you can trust the rest)

| Claim | How to verify |
|-------|---------------|
| Live in production | [www.nearestniceweather.com](https://www.nearestniceweather.com) |
| 2,664 POIs, ~220ms API | [Project Status Dashboard](Project-Status-Dashboard) (checked against live systems) |
| 82.6% test coverage; dependency & secret scanning in CI | CI on [the repo](https://github.com/PrairieAster-Ai/nearest-nice-weather) |
| CodeHealth grade tracked live, gaps published | [Code Health Dashboard](Code-Health-Dashboard) · [Quality-Coverage](Quality-Coverage) |
| Structured backlog | [GitHub Project board](https://github.com/orgs/PrairieAster-Ai/projects/2) |
| Security findings tracked automatically | [Code Health Dashboard](Code-Health-Dashboard) executive summary · [security issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues?q=is%3Aissue%20%22security(deps)%22%20in%3Atitle) |
| 0 users / $0 revenue | Stated plainly: there's no traction to verify, and I don't claim any |

---

*Thanks for reading. For a product role, judgment and intellectual honesty* are *the job, so this is the honest version by design. I'm happy to walk through any decision in detail.*

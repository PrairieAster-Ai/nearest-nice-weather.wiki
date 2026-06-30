# For Hiring Managers — Product Management Case Study

*A 10-minute guided read of this project as a product-management work sample.*

**Last Updated**: June 29, 2026

---

## What this is (and isn't)

**Nearest Nice Weather** is a production-deployed B2C web app that helps Minnesota outdoor enthusiasts find nearby parks, trails, and nature areas with nice weather *right now*. I conceived it, scoped it, built it, deployed it, and documented it — solo, with AI pairing — over about a year.

**Honest context, up front:**
- It is **paused** and maintained as a **work sample**, not an active business.
- It is **live and healthy**, with a real 2,664-POI database and real-time weather — but it has **never been launched to users**: **0 users, $0 revenue.**
- So the *engineering and product-reasoning* are real and verifiable; the *market traction* is unproven, and I label it that way everywhere.

I'd rather you evaluate honest work than a polished story. The most important thing on this page is the **[Retrospective](Retrospective-Lessons-Learned)**, where I'm candid that I made the classic mistake — *building before validating demand* — and what it taught me.

---

## If you only read three pages

1. **[Product Decisions & Trade-offs](Product-Decisions-and-Trade-offs)** — six real decisions with the option space, the call, the trade-off accepted, and what I'd revisit. *(This is the core PM signal.)*
2. **[Assumptions & Validation](Assumptions-and-Validation)** — an honest register of what's proven vs. unproven, and the validation plan I'd run before building more. *(Shows I separate evidence from hypothesis.)*
3. **[Retrospective — Lessons Learned](Retrospective-Lessons-Learned)** — what I'd do differently, including my own biases. *(Shows self-awareness and outcome-orientation.)*

---

## The product thinking in one screen

- **Problem framing**: the user's job is a *decision* ("where do I go outside?"), not a *lookup* ("what's the forecast?"). The whole product is built around that distinction. → [Decisions](Product-Decisions-and-Trade-offs)
- **Strategy & positioning**: weather-first, outdoor-recreation vertical, free/ad-supported, Minnesota-first; deliberately *not* a general weather app and *not* B2B. → [Competitive Positioning](Competitive-Positioning)
- **Prioritization**: RICE-scored backlog where *validation out-scores features*, an explicit MVP cut line, and a Now/Next/Later roadmap gated on proving demand. → [Prioritization & Roadmap](Prioritization-and-Roadmap)
- **Measurement**: defined activation/retention/funnel metrics and a first-three-experiments plan (the product is paused *at* this gate). → [Product Metrics & Experiments](Product-Metrics-and-Experiments)
- **Execution**: a Capability→Epic→Story backlog (30 board items, story points, sprints) and a shipped, tested product. → [GitHub Project](https://github.com/orgs/PrairieAster-Ai/projects/2)
- **Communication**: an [example PRD](Sample-PRD) showing how I'd frame a feature for engineering + stakeholders.

---

## "Is this a PM or just an engineer who codes?"

A fair question — there's a lot of engineering here. My read: the engineering is **leverage, not the point.** It means I can:
- talk to engineers in their language and call BS on hand-wavy estimates,
- de-risk delivery and prototype my own ideas instead of waiting on a team,
- and make *informed* technical trade-offs (caching vs. cost, PWA vs. native) rather than guessing.

What makes this a *product* sample rather than an engineering one is the surrounding reasoning: problem framing, prioritization, the assumptions register, and the willingness to say "I built the wrong thing first." The honest gap — and I'll name it before you do — is **evidence of driving outcomes with real users and stakeholders**, which a solo, pre-launch project can't fully demonstrate. The [Sample PRD](Sample-PRD) and [Assumptions](Assumptions-and-Validation) pages are how I bridge it; a conversation is how I'd close it.

---

## Verifiable facts (so you can trust the rest)

| Claim | How to verify |
|-------|---------------|
| Live in production | [www.nearestniceweather.com](https://www.nearestniceweather.com) |
| 2,664 POIs, ~220ms API | [Project Status Dashboard](Project-Status-Dashboard) (checked against live systems) |
| 82.6% test coverage, 0 vulnerabilities | CI on [the repo](https://github.com/PrairieAster-Ai/nearest-nice-weather) |
| Structured backlog | [GitHub Project board](https://github.com/orgs/PrairieAster-Ai/projects/2) |
| 0 users / $0 revenue | Stated plainly — there's no traction to verify, and I don't claim any |

---

*Thanks for reading. The honest version of this project is more useful to both of us than an impressive one — and I'm happy to walk through any decision in detail.*

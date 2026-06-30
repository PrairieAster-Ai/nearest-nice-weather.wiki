# Retrospective — Lessons Learned

*An honest look back at a year of building Nearest Nice Weather solo, what it taught me, and what I'd do differently.*

**Last Updated**: June 29, 2026
**Scope**: ~1 year, ~556 commits, solo (with AI pairing), from first commit to a paused, production-deployed product.

> Written for myself first, a hiring manager second. A retrospective is only worth anything if it's honest — so this is candid about what I'd change. The point isn't the missteps; it's the judgment I took from them.

---

## What went well

- **I shipped.** A real, production-deployed product with a 2,664-POI database, real-time weather, and a clean mobile experience — built and operated by one person. The *can-you-actually-deliver* question is answered.
- **Engineering discipline held up.** 82.6% test coverage, 0 dependency vulnerabilities, ~100% documented, automated CI gates. The codebase is something I'd hand to a team without apology.
- **Ruthless scope-fencing on B2B.** I refused the tempting B2B tourism-operator adjacency and kept the product a focused B2C consumer app. That discipline kept a solo project shippable.
- **I learned to recognize a rabbit hole mid-project.** The weather-filter tuning loop (see [Decision 5](Product-Decisions-and-Trade-offs)) was eating feature time; I stopped, wrote a stop-rule, and protected the roadmap. Knowing when *not* to optimize is a skill I didn't have at the start.

## What didn't go well

- **I built before I validated demand.** This is the big one. I spent a year on supply (product, data, infrastructure) and ~zero on proving anyone wants it. The product is excellent at answering a question I never confirmed users are asking. That's the cardinal product mistake, and I made it.
- **I optimized what I was good at, not what was decisive.** Engineering, documentation, and process are my comfort zone, so I did a lot of them. The uncomfortable, decisive work — talking to strangers, running a landing-page test, spending $300 on ads to see if anyone clicks — I kept deferring. Effort flowed to the safe work, not the important work.
- **More process than the moment needed.** I wrote a full Scrum charter — standups, stakeholder reviews, velocity targets — for a team of one. Articulating the process was useful practice, but a solo build didn't need the full ceremony; the honest version is the lightweight adaptation I actually ran.
- **Polish outran proof.** A detailed investor deck and competitive analysis for a product with zero users inverted the right order: I should have earned the polish with evidence, not produced it in advance of any.

## What I learned

1. **Desirability risk is the risk.** For a new consumer product, "can I build it" is almost never the binding constraint — "do they want it" is. I had that backwards in practice even though I'd have said the right thing on a whiteboard.
2. **Your calendar reveals your real priorities.** I'd have told you demand validation was priority #1; my commit history says infrastructure was. Watch what you *do*, not what you *plan*.
3. **Scope discipline and stop-rules compound.** The two best decisions (no B2B, stop tuning the filter) were both *subtractive*. Saying no protected the whole project.
4. **Honesty about status is a feature.** Reframing this from "seeking funding / production traction" to "paused work sample, here's what's proven vs. assumed" made the whole portfolio *stronger*, not weaker — because credibility is the currency.

## What I'd do differently

- **Spend the first month on demand, not code.** 8-10 problem interviews and a fake-door landing test *before* writing the data pipeline. Let real signal decide whether to build at all.
- **Set a kill/continue gate** with explicit thresholds (intent CTR, 7-day retention) and honor it — including killing the idea if it failed.
- **Time-box infrastructure and docs** to what the validation stage actually needs; resist gold-plating an unlaunched product.
- **Right-size process to reality** — lightweight, honest, solo; no ceremonies I'm not actually running.
- **Instrument first.** Stand up analytics + feedback on day one so every later decision has data behind it.

## Why this matters for a PM/PO role

The value of this project isn't the app — it's the evidence that I can **own a product end-to-end, make and defend trade-offs, recognize my own biases, and tell the truth about what's proven.** The biggest lesson — *validate demand before you build* — I learned the expensive way, by doing the opposite. I'd rather show a hiring manager that lesson honestly than hide it behind a polished launch that never happened.

*Related: [Product Decisions & Trade-offs](Product-Decisions-and-Trade-offs) · [Assumptions & Validation](Assumptions-and-Validation) · [For Hiring Managers](For-Hiring-Managers)*

# Project Status Dashboard

**Category**: Development Status & Engineering Health
**Last Updated**: June 29, 2026
**Status Source**: Manually verified against live production + the source-of-truth database

---

## 🟢 Project Status: Demo Project

**Nearest Nice Weather is a demo project.** It is a fully operational, production-deployed app built to demonstrate AI tools and technical product management: full-stack architecture, data engineering, testing discipline, and documentation that is generated and kept current by the [quality-butler](https://github.com/PrairieAster-Ai/quality-butler) agent.

The platform remains **live and healthy** (see metrics below); there is no active sprint or roadmap execution at this time. The future-capability notes in this page describe *documented* plans, not in-progress work.

---

## 📊 Live System Metrics *(verified June 29, 2026)*

### Production Health
| Metric | Current Value | Status |
|--------|---------------|--------|
| **Production API** | `/api/health` 200 OK, region `iad1`, DB connected | ✅ **Operational** |
| **API Response Time** | ~220 ms (health endpoint) | ✅ **Fast** |
| **POI Database** | **2,664** Minnesota outdoor recreation locations | ✅ **Loaded** |
| **User Experience** | <1 s page load | ✅ **Optimized** |

### POI Data Composition *(source-of-truth database)*
| Park Type | Count |
|-----------|------:|
| Nature Reserve | 2,424 |
| County Park | 168 |
| Wildlife Area | 30 |
| Recreation Area | 21 |
| State Park | 16 |
| Regional Park / Park | 5 |
| **Total** | **2,664** |

### Technical Infrastructure
- **Production URL**: [www.nearestniceweather.com](https://www.nearestniceweather.com) ✅ **Operational**
- **Preview Environment**: [p.nearestniceweather.com](https://p.nearestniceweather.com)
- **Database**: Neon PostgreSQL with PostGIS ✅ **Healthy**
- **Caching**: Redis (Upstash) ✅ **Active**
- **Revenue (AdSense)**: 🔜 **Planned — not yet live**

---

## 🧪 Engineering Health *(verified June 29, 2026)*

The quality bar maintained on this codebase — useful context when reviewing it as a work sample:

| Dimension | Value |
|-----------|-------|
| **Test coverage** | **82.6%** statements (915 unit tests, Vitest + Testing Library) |
| **Security** | 61 `npm audit` advisories as of Dec 9, 2026 (56 in dev/test tooling; 5 in production dependencies, fixes available). Live readings: [Code Health Dashboard](Code-Health-Dashboard) |
| **Documentation** | ~100% TSDoc on the exported surface; auto-generated API reference published to this wiki |
| **CI/CD** | GitHub Actions gates: lint, type-check, unit tests, CodeQL, security analysis, Vercel preview |

**Verified tech stack**: React 18.3 · Material-UI 9 · TypeScript 6 · Vite 6 · TanStack Query 5.101 · Neon PostgreSQL · Vercel serverless functions.

**API reference** (generated from source TSDoc): [Reference-Components](Reference-Components) · [Reference-Hooks](Reference-Hooks) · [Reference-Lib](Reference-Lib) · [Reference-Types](Reference-Types)

---

## 🎯 GitHub & Repository

- **Main Repository**: [PrairieAster-Ai/nearest-nice-weather](https://github.com/PrairieAster-Ai/nearest-nice-weather)
- **Project Board**: [NearestNiceWeather.com App Development](https://github.com/orgs/PrairieAster-Ai/projects/2)
- **Releases**: [Version History & Deployments](https://github.com/PrairieAster-Ai/nearest-nice-weather/releases)

**Active sprint**: none — the project is paused. The repository remains the single source of truth for code, and CI/CD continues to run on every change.

---

## 📈 Business Context *(documented targets — business plan, not current actuals)*

The product was built against this B2C thesis (retained for reference; not actively pursued while paused):

- **Target market**: casual mass-market outdoor enthusiasts, Minneapolis-St. Paul metro + statewide Minnesota
- **User goal**: 10,000+ active users (B2C)
- **Revenue model**: ad-supported free platform (~$36K annual potential via AdSense)
- **Core value**: constraint-based weather optimization for free/frugal local outdoor activities

---

## 🗺️ Documented Future Capability (not active)

Recorded for completeness; **not in progress** while the project is paused:

- **POI expansion via Overpass API / OpenStreetMap** — the source-of-truth database already holds 2,664 locations (predominantly nature reserves imported from OSM). Further expansion and automated refresh were scoped but are not scheduled.

---

## 🔧 Developer Resources

- **Quick Start**: [Getting Started](Getting-Started)
- **Architecture**: [Architecture Overview](Architecture-Overview)
- **API Reference**: [Reference-Lib](Reference-Lib) · [Reference-Components](Reference-Components) · [Reference-Hooks](Reference-Hooks)
- **Database Schema**: [POI Data Model](Database-Schema)

---

**Last Verified**: June 29, 2026 — production health, response time, and POI count checked against live systems; engineering metrics measured on `main`.
**Status**: Demo project; maintained to demonstrate AI tools and technical product management. Figures above reflect verified live/database values, not projections.

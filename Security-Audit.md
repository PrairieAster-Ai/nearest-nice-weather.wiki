# Security Audit

_Published by the **quality-butler** `security-audit` skill._ This is the **baseline full-repo
scan** run when the butler first adopts a project; on every pull request it runs the same engine
**differentially** (only the changed lines) and posts findings as a PR comment.

The skill's one rule: **better to miss a theoretical issue than flood the report with false
positives.** The value is in the funnel below — raw scanner output triaged down to what a security
engineer would actually raise.

## Result: 71 raw signals → **1 confirmed finding**

| Scanner | Type | Raw hits | Confirmed | Dismissed (with reason) |
|---|---:|---:|---:|---|
| **gitleaks** | secrets | 68 | **0** | 67 are hashed candidates inside `.secrets.baseline` (a detect-secrets audit file, not live secrets); 1 is a `YOUR_TOKEN` placeholder in `.mcp/SETUP-GUIDE.md` |
| **osv-scanner** | dependencies (SCA) | 0 | **0** | no known-vulnerable packages in `package-lock.json` |
| **semgrep** | code (SAST) | 3 | **1** | 2 "weak RNG" hits are non-security `Math.random()` (an A/B-test bucket and an analytics session id — neither is a token, nonce, or key) |
| **Total** | | **71** | **1** | 70 dismissed as non-exploitable |

## Confirmed finding

### 🟡 LOW — TLS certificate verification disabled on the dev DB connection

- **File:** `dev-api-server.js:93`
- **CWE-295** (Improper Certificate Validation) · **OWASP A02:2021** (Cryptographic Failures)
- **Tracked as** [issue #359](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues/359)

```js
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }   // ← disables cert verification
})
```

`rejectUnauthorized: false` accepts any certificate, which removes protection against a
man-in-the-middle on the database connection. **Severity is LOW because this is the
local *dev* API server** (`dev-api-server.js`), not production. The fix is to keep TLS on with a
verified CA — Neon supports `?sslmode=verify-full` with the pooled endpoint — rather than
disabling verification.

## Dismissed — and why (the false-positive memory)

The whole point of the verification pass. These are recorded so they're **never re-raised**:

| Raw hit | Verdict |
|---|---|
| 67× `generic-api-key` in `.secrets.baseline` | **Not a secret.** That file *is* the secret-scanning baseline — it stores SHA hashes of already-reviewed candidates. |
| `curl -H "Authorization: token YOUR_TOKEN"` in `.mcp/SETUP-GUIDE.md` | **Placeholder** in a documentation example, not a live credential. |
| `Math.random() > 0.5` A/B bucket (`AdManager.tsx:60`) | **Non-security randomness.** Predicting the bucket grants nothing. |
| `Math.random()` in an analytics `session_…` id (`dev-api-server.js:147`) | **Not an auth session.** Used to group feedback events, not to authenticate. |

## Scope & tools

- **Surface:** `apps/web/src`, `api`, `shared`, `dev-api-server.js` (excludes `node_modules`, `dist`, tests).
- **Secrets:** gitleaks `8.21.2` · **SCA:** osv-scanner `2.3.8` · **SAST:** semgrep `1.135.0` (js/ts/react/nodejsscan rule packs).
- **Verification:** each raw hit is triaged by the agent against the code context; only exploitable, in-context issues survive.

_The differential per-PR audit and the `--fix` / `--deep` modes are described in the
[quality-butler Features page](https://github.com/PrairieAster-Ai/quality-butler/wiki/Features#security-audit--the-security-scanner)._

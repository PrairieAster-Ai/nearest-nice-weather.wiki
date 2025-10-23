# Wiki Editing Lessons Learned - October 2025

**Category**: Developer Guides
**Last Updated**: October 23, 2025
**Status**: Active Reference Document

---

## 🎯 Purpose

This document captures critical lessons learned from comprehensive Wiki editing sessions to prevent recurring issues and improve documentation quality for investor-ready materials.

---

## 📋 Session Context: Investor-Ready Documentation Sprint

**Date**: October 23, 2025
**Duration**: Multi-phase session
**Scope**: Complete Wiki audit, investor documentation creation, and accuracy validation
**Outcome**: Successfully created investor-ready documentation with 100% B2C focus

---

## 🔴 Critical Lessons Learned

### 1. **Database State Claims Require Real-Time Validation**

**Issue**: Documented "138 POI" count throughout Wiki, which turned out to be incorrect due to production database error.

**Impact**: Required emergency removal of 13+ file references to prevent investor confusion.

**Lesson**:
- ✅ **DO**: Validate production database counts via API before documenting
- ✅ **DO**: Use generic terms like "Minnesota POI database" instead of specific counts
- ✅ **DO**: Document data sources and last validation dates
- ❌ **DON'T**: Hardcode specific counts that can change or be incorrect
- ❌ **DON'T**: Assume seed scripts reflect production reality

**Prevention**:
```bash
# Always verify POI count before documenting:
curl -s "https://www.nearestniceweather.com/api/poi-locations-with-weather?limit=1" | jq '.count'
```

**Future-Proof Pattern**:
```markdown
❌ BAD:  "Database contains 138 POI locations"
✅ GOOD: "Production POI database (verified: October 2025)"
✅ GOOD: "Minnesota outdoor recreation destinations"
```

---

### 2. **Technology Stack References Must Be Synchronized**

**Issue**: Found `Docs/appendices/investment-strategy.md` referencing **FastAPI** while main docs correctly showed **Vercel serverless functions**.

**Impact**: Contradictory investor-facing documentation showing wrong technology stack.

**Lesson**:
- ✅ **DO**: Search entire Wiki for technology references when architecture changes
- ✅ **DO**: Use deprecation warnings instead of deleting outdated docs (preserves history)
- ✅ **DO**: Audit `Docs/` subfolder separately (often overlooked)
- ❌ **DON'T**: Assume main Wiki files are the only source of truth
- ❌ **DON'T**: Delete historical documents without deprecation warnings

**Search Pattern**:
```bash
cd /tmp/nearest-nice-weather-wiki
grep -r "FastAPI" .
grep -r "PostGIS" .
grep -r "Directus" .
```

**Deprecation Template**:
```markdown
## ⚠️ **DEPRECATED DOCUMENT - DO NOT USE**

**Status**: This document contains outdated information from [DATE].

**Current Information**: See [Link to Updated Doc]

### **Outdated Information in This Document**:
- ❌ [Specific outdated claim 1]
- ❌ [Specific outdated claim 2]

**Deprecation Date**: [DATE]
**Replacement Document**: [Link]

---

[Original outdated content below...]
```

---

### 3. **Business Model Consistency is Critical for Investors**

**Issue**: Multiple documents contained B2B tourism operator references while current strategy is 100% B2C ad-supported.

**Impact**: Investor confusion about revenue model and market focus.

**Lesson**:
- ✅ **DO**: Add explicit "Business Model: 100% B2C" headers to financial docs
- ✅ **DO**: Remove ALL contradictory revenue streams from projections
- ✅ **DO**: Create single authoritative investment document (Investment-One-Pager)
- ❌ **DON'T**: Leave "future consideration" B2B features in main investor docs
- ❌ **DON'T**: Show multiple business models without clear prioritization

**B2C Clarification Pattern**:
```markdown
## ⚠️ Business Model Clarification

**IMPORTANT**: These projections reflect a **100% B2C ad-supported model**.
Previous versions included B2B tourism SaaS projections, which have been
**removed** to eliminate confusion. This project is exclusively focused on
the consumer market.

**Why B2C Only**:
- Lower customer acquisition cost ($25 vs. $600+ B2B)
- Faster validation cycles (weeks vs. months sales cycles)
- Larger addressable market (500K+ consumers vs. 2K businesses)
```

---

### 4. **Revenue Calculations Must Be Internally Consistent**

**Issue**: Found "$36K at 10,000 users" which should have been "$240K" based on documented $2/user/month rate.

**Impact**: Undermines confidence in financial projections.

**Lesson**:
- ✅ **DO**: Cross-reference all revenue claims against unit economics
- ✅ **DO**: Show calculation formulas in documentation
- ✅ **DO**: Validate math across multiple files
- ❌ **DON'T**: Copy revenue figures without verifying calculations
- ❌ **DON'T**: Mix different user count assumptions without labels

**Validation Pattern**:
```markdown
**Revenue Calculation** (showing work):
- Revenue per user: $2.00/month (Google AdSense industry standard)
- Target users: 10,000 monthly active
- Monthly revenue: 10,000 × $2.00 = $20,000
- Annual revenue: $20,000 × 12 = $240,000 ✅
```

---

### 5. **Status Claims Should Match Reality**

**Issue**: Documentation showed "🔄 Active Development" for POI expansion when it was actually "📋 Ready for Deployment (awaiting strategic timing)".

**Impact**: Creates false expectation that feature is currently being built.

**Lesson**:
- ✅ **DO**: Use precise status language: "Ready", "Planned", "In Development"
- ✅ **DO**: Add timeline context: "Post-market validation"
- ✅ **DO**: Explain strategic timing: "Prove demand, then scale"
- ❌ **DON'T**: Use "Active Development" for researched but unscheduled work
- ❌ **DON'T**: Create urgency where none exists

**Status Vocabulary**:
```markdown
✅ GOOD Status Language:
- 📋 "Ready for Deployment (awaiting strategic timing)"
- 🔬 "Research Complete, Implementation Planned"
- 🎯 "Scheduled for Q2 2026"
- ⏸️ "Paused pending market validation"

❌ BAD Status Language:
- 🔄 "Active Development" (when not actively building)
- 🚀 "Coming Soon" (vague timeline)
- 🔨 "In Progress" (when not started)
```

---

### 6. **"Last Updated" Dates Must Be Maintained**

**Issue**: Found files with "Last Updated: September 5, 2025" when major changes happened October 23.

**Impact**: Makes documentation appear stale and unmaintained.

**Lesson**:
- ✅ **DO**: Update dates in all modified files
- ✅ **DO**: Use consistent date format: "October 23, 2025"
- ✅ **DO**: Search for old dates after major editing sessions
- ❌ **DON'T**: Leave dates 1+ months old on frequently changing docs
- ❌ **DON'T**: Forget to update "Last Reviewed" fields

**Date Update Pattern**:
```bash
# Find files with old dates:
grep -r "Last Updated: September" /tmp/nearest-nice-weather-wiki/
grep -r "Last Updated: August" /tmp/nearest-nice-weather-wiki/

# Update in bulk (carefully):
find . -name "*.md" -exec sed -i 's/Last Updated: September 5, 2025/Last Updated: October 23, 2025/g' {} \;
```

---

### 7. **Docs/ Subfolder Requires Separate Audit**

**Issue**: Main Wiki files were accurate, but `Docs/appendices/`, `Docs/strategies/`, etc. contained outdated references.

**Impact**: Investors might find contradictory information in appendices.

**Lesson**:
- ✅ **DO**: Always audit `Docs/` subfolder separately
- ✅ **DO**: Check appendices, strategies, summaries, and guides
- ✅ **DO**: Use grep to find specific claims across all subdirectories
- ❌ **DON'T**: Assume main Wiki files are the only investor-facing docs
- ❌ **DON'T**: Skip subdirectories during accuracy audits

**Comprehensive Search Pattern**:
```bash
cd /tmp/nearest-nice-weather-wiki

# Search all markdown files recursively:
grep -r "138 POI" . --include="*.md"
grep -r "FastAPI" . --include="*.md"
grep -r "B2B tourism" . --include="*.md"
grep -r "\$140K" . --include="*.md"
```

---

## 🛠️ Technical Best Practices

### Git Workflow for Wiki Editing

**Pattern**:
```bash
# 1. Clone Wiki repository
cd /tmp
git clone https://github.com/PrairieAster-Ai/nearest-nice-weather.wiki.git

# 2. Make changes (Read, Edit, Write tools)

# 3. Batch commit related changes
cd /tmp/nearest-nice-weather-wiki
git add -A
git commit -m "fix: [descriptive message]"

# 4. Push to GitHub Wiki
git push origin master
```

**Commit Message Best Practices**:
- Use `fix:` prefix for corrections
- Use `docs:` prefix for new documentation
- Use `refactor:` prefix for reorganization
- Be specific: "fix: remove incorrect 138 POI references from 13 files"

---

### Batch Editing with sed vs Edit Tool

**When to Use sed**:
- ✅ Multiple files need same replacement
- ✅ Simple string replacements
- ✅ Search-and-replace patterns

**When to Use Edit Tool**:
- ✅ Complex multi-line changes
- ✅ Context-aware replacements
- ✅ Single file modifications

**sed Pattern** (for batch updates):
```bash
# Replace across multiple files:
find . -name "*.md" -exec sed -i 's/138 POI/Minnesota POI database/g' {} \;

# Verify changes:
git diff
```

**Common sed Pitfall**:
```bash
❌ BAD:  sed -i 's/138/comprehensive/g' file.md
# Problem: Replaces ALL 138, including "$138,000" → "$comprehensive,000"

✅ GOOD: sed -i 's/138 POI/comprehensive POI/g' file.md
# Solution: More specific pattern with context
```

---

### Read-Before-Edit Requirement

**Rule**: Claude's Edit tool requires reading file first.

**Pattern**:
```bash
# 1. Read file
Read tool: /tmp/nearest-nice-weather-wiki/File.md

# 2. Edit file
Edit tool: old_string → new_string

# Alternative: Use sed for batch changes
sed -i 's/old/new/g' /tmp/nearest-nice-weather-wiki/File.md
```

---

## 📊 Audit Checklist for Future Wiki Reviews

### Pre-Investor Meeting Audit

- [ ] **Business Model Consistency**
  - [ ] Search for "B2B" references not marked as future/deprecated
  - [ ] Verify revenue calculations match unit economics
  - [ ] Check all financial projections show same business model

- [ ] **Technical Accuracy**
  - [ ] Verify technology stack is current (no FastAPI, Directus, etc.)
  - [ ] Check API endpoints match production
  - [ ] Validate database schema documentation

- [ ] **Data Claims**
  - [ ] Verify POI counts via production API
  - [ ] Check user metrics are labeled as "current" vs "target"
  - [ ] Validate revenue figures are internally consistent

- [ ] **Status Claims**
  - [ ] Review "Active Development" vs "Planned" vs "Ready"
  - [ ] Add timeline context to future features
  - [ ] Clarify strategic timing for deferred features

- [ ] **Dates and Freshness**
  - [ ] Update "Last Updated" dates in modified files
  - [ ] Check for dates >2 months old
  - [ ] Add "Last Reviewed" dates to critical docs

- [ ] **Docs/ Subfolder**
  - [ ] Audit appendices/ for outdated content
  - [ ] Check strategies/ for consistency
  - [ ] Review summaries/ for accuracy
  - [ ] Scan guides/ for deprecated procedures

---

## 🎯 Document Quality Standards

### Investor-Facing Documents Must Have:

1. **Clear "Last Updated" Date**
   - Format: "October 23, 2025"
   - Update whenever content changes
   - Add "Last Reviewed" for accuracy audits

2. **Business Model Clarity**
   - State "100% B2C" or business focus explicitly
   - Remove contradictory revenue streams
   - Link to authoritative investment document

3. **Verified Claims Only**
   - Show calculations for financial figures
   - Link to data sources
   - Add verification dates for metrics

4. **Consistent Terminology**
   - Use same terms across all docs
   - Define acronyms on first use
   - Maintain glossary for technical terms

5. **Deprecation Warnings**
   - Mark outdated docs prominently
   - Link to current replacements
   - List specific outdated information

---

## 🚀 Process Improvements

### Lessons for Future Documentation Work

1. **Start with Data Validation**
   - Verify production database state FIRST
   - Check API endpoints before documenting
   - Validate metrics against live systems

2. **Use Generic Language When Possible**
   - "Production POI database" vs "138 POI"
   - "Minnesota outdoor locations" vs specific counts
   - "Current revenue infrastructure" vs specific tools

3. **Create Single Source of Truth**
   - Investment-One-Pager as primary investor doc
   - Link other docs to authoritative sources
   - Avoid duplicating detailed information

4. **Implement Regular Audits**
   - Quarterly Wiki accuracy reviews
   - Pre-investor meeting validation
   - Post-architecture change sweeps

5. **Document as You Go**
   - Update dates immediately after edits
   - Commit changes with descriptive messages
   - Create deprecation warnings, don't delete

---

## 📝 Templates

### Deprecation Warning Template

```markdown
## ⚠️ **DEPRECATED DOCUMENT - DO NOT USE FOR CURRENT [PURPOSE]**

**Status**: This document contains outdated information from [QUARTER YEAR].

**Current [Type] Information**: See **[Link to Current Doc]** for up-to-date details.

### **Outdated Information in This Document**:
- ❌ **[Category 1]**: [Specific outdated claim]
- ❌ **[Category 2]**: [Specific outdated claim]
- ❌ **[Category 3]**: [Specific outdated claim]

**Last Updated**: [Original Date]
**Deprecation Date**: [Today's Date]
**Replacement Document**: [Link to Current Doc]

---

## [Original Document Content Below]
```

### Business Model Clarification Template

```markdown
## ⚠️ Business Model Clarification

**IMPORTANT**: These [projections/features/docs] reflect a **100% [MODEL]** model.
Previous versions included [OLD MODEL] assumptions, which have been **removed**
to eliminate confusion. This project is exclusively focused on the [MARKET] market.

**Why [MODEL] Only**:
- [Reason 1 with metrics]
- [Reason 2 with comparison]
- [Reason 3 with validation]
- [Reason 4 with evidence]
```

### Revenue Calculation Template

```markdown
**Revenue Calculation** (showing work):
- [Metric]: [Value] ([Source/justification])
- [Target]: [Value] ([Context])
- [Calculation 1]: [Formula] = [Result]
- [Calculation 2]: [Formula] = [Result] ✅

**Assumptions**:
- [Assumption 1]: [Justification]
- [Assumption 2]: [Justification]

**Validation**: [Link to source document or verification method]
```

---

## 🎓 Key Takeaways

### For Future Wiki Editors:

1. **Verify Before Documenting**: Always validate production state before writing claims
2. **Search Comprehensively**: Grep entire Wiki including Docs/ subfolder
3. **Deprecate, Don't Delete**: Mark outdated docs with warnings, preserve history
4. **Show Your Work**: Include calculations and sources for financial claims
5. **Be Specific with Status**: Use "Ready/Planned/In Development" with timeline context
6. **Update Dates**: Maintain "Last Updated" in all modified files
7. **Business Model Clarity**: Explicitly state B2C/B2B focus in investor docs
8. **Single Source of Truth**: Create authoritative investment doc, link from others

### For Preventing Future Issues:

- **Pre-Commit Checklist**: Run searches for common issues before pushing
- **Quarterly Audits**: Schedule regular Wiki accuracy reviews
- **Production Validation**: Always verify claims against live systems
- **Investor Review**: Read docs from investor perspective before meetings
- **Technology Sweeps**: Search for outdated tech references after architecture changes

---

**Document History**:
- Created: October 23, 2025 (after comprehensive Wiki audit)
- Purpose: Prevent recurring documentation issues
- Audience: Future Wiki editors and documentation maintainers

**Related Documentation**:
- [Investment-One-Pager](../../Investment-One-Pager) - Authoritative investment document
- [Financial-Projections](../../Financial-Projections) - B2C-only revenue model
- [Architecture-Overview](../../Architecture-Overview) - Current technical implementation

---

*This lessons learned document should be referenced before any major Wiki editing session to prevent recurring issues and maintain documentation quality.*

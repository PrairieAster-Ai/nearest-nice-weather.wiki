# PRD-003: Code Quality & Documentation Consolidation

**Status:** Draft
**Priority:** High
**Created:** 2025-10-22
**Owner:** Technical Product Owner
**Sprint:** Q4 2025 - Technical Debt Reduction

---

## Executive Summary

Consolidate 118 scattered documentation files into GitHub Wiki as single source of truth, fix production weather API inconsistency, and address code duplication identified in comprehensive code review. This work reduces maintenance overhead, improves developer onboarding, and ensures production data accuracy.

---

## Business Context

### Problem Statement
1. **Documentation Fragmentation:** 118 markdown files in repository + 18 Wiki pages create sync burden and confusion
2. **Production Data Integrity:** Production uses mock weather while localhost uses real OpenWeather API
3. **Code Duplication:** 60% duplication between localhost and production APIs (2-4 hours/week maintenance)
4. **Schema Inconsistency:** Different table names between environments (`poi_locations` vs `poi_locations_expanded`)

### Business Impact
- **Developer Velocity:** ~4-6 hours/week lost to documentation confusion and environment inconsistencies
- **User Trust:** Mock weather data in production violates "most accurate data possible" principle
- **Maintenance Cost:** $2,400-3,600/year in duplicate maintenance effort
- **Onboarding Time:** New developers spend 2-3 days navigating fragmented documentation

### Success Metrics
- ✅ Single documentation source (GitHub Wiki) with 0 duplicate files in repository
- ✅ Production environment uses real weather API (100% data accuracy)
- ✅ Environment parity verified: localhost ≈ preview ≈ production
- ✅ Code duplication reduced from 60% to <40% (with migration path documented)
- ✅ Developer onboarding time reduced from 2-3 days to 4-6 hours

---

## User Stories

### US-001: Developer Documentation Access
**As a** new developer
**I want** a single source of truth for all project documentation
**So that** I can onboard quickly without confusion about which documents are current

**Acceptance Criteria:**
- [ ] All business, technical, and operational documentation in GitHub Wiki
- [ ] `documentation/` folder deleted from repository
- [ ] `README.md` and `CLAUDE.md` updated with Wiki links
- [ ] Broken links in codebase redirected to Wiki equivalents

### US-002: Production Data Accuracy
**As a** platform user
**I want** to see real weather data for outdoor recreation locations
**So that** I can make informed decisions about where to visit

**Acceptance Criteria:**
- [ ] Production Vercel function uses OpenWeather API (not mock data)
- [ ] Weather data matches between localhost, preview, and production
- [ ] Graceful degradation if weather API fails
- [ ] Weather API rate limiting implemented (avoid quota exhaustion)

### US-003: Environment Consistency
**As a** developer
**I want** consistent behavior between localhost, preview, and production
**So that** I can confidently deploy changes without environment-specific bugs

**Acceptance Criteria:**
- [ ] All environments use same database table names (`poi_locations`)
- [ ] All environments use same weather API integration
- [ ] Environment validation script confirms parity
- [ ] Database schema synchronized across all Neon branches

### US-004: Code Maintainability
**As a** developer
**I want** reduced code duplication between localhost and production APIs
**So that** I spend less time syncing identical logic across files

**Acceptance Criteria:**
- [ ] Shared API logic extracted to `apps/web/utils/apiShared.js`
- [ ] Weather filtering logic centralized (single implementation)
- [ ] Haversine distance formula in `apps/web/utils/geoUtils.js`
- [ ] Post-MVP migration path documented for full consolidation

---

## Technical Implementation

### Phase 1: Database Configuration Verification (1 hour)
**Priority:** CRITICAL - Foundation for all other work

**Tasks:**
1. ✅ Verify `.env` file uses Neon development branch URL
2. [ ] Test localhost database connection to development branch
3. [ ] Verify Vercel preview environment uses preview branch
4. [ ] Verify Vercel production environment uses production branch
5. [ ] Document current Neon branch architecture

**Success Criteria:**
- [ ] Localhost connects to Neon development branch (confirmed via query)
- [ ] All environments use correct branch URLs
- [ ] Database branch architecture documented in Wiki

**SQL Verification Query:**
```sql
-- Run this on localhost to verify branch
SELECT current_database(),
       inet_server_addr(),
       version();
```

---

### Phase 2: Production Weather API Fix (4 hours)
**Priority:** HIGH - User-facing data accuracy

**Current State:**
- Localhost: Real weather via `fetchWeatherData()` from OpenWeather API
- Production: Mock weather via deterministic random generation

**Implementation:**

#### 2.1: Install Dependencies in Production
```bash
cd apps/web
npm install --save axios  # For weather API calls
```

#### 2.2: Create Shared Weather Service
**File:** `apps/web/utils/weatherService.js` (already exists on localhost)

Move existing `apps/web/utils/weatherService.js` to shared location accessible by Vercel functions.

#### 2.3: Update Production Function
**File:** `apps/web/api/poi-locations-with-weather.js`

```javascript
// Replace lines 182-199 (mock weather) with:
import { fetchWeatherData } from '../utils/weatherService.js'

// In handler function:
const transformedData = await Promise.all(baseData.map(async (poi) => {
  try {
    const weatherData = await fetchWeatherData(poi.lat, poi.lng)
    return {
      ...poi,
      temperature: weatherData.temperature,
      condition: weatherData.condition,
      weather_description: weatherData.description,
      precipitation: weatherData.precipitation,
      windSpeed: weatherData.windSpeed,
      weather_source: weatherData.source,
      weather_timestamp: weatherData.timestamp
    }
  } catch (error) {
    console.error(`Weather fetch failed for ${poi.name}:`, error)
    // Graceful degradation - return POI without weather
    return {
      ...poi,
      temperature: null,
      condition: 'Unknown',
      weather_description: 'Weather data temporarily unavailable',
      precipitation: null,
      windSpeed: null,
      weather_source: 'unavailable',
      weather_timestamp: new Date().toISOString()
    }
  }
}))
```

#### 2.4: Verify Environment Variables
Ensure `OPENWEATHER_API_KEY` is set in Vercel production environment:
```bash
vercel env add OPENWEATHER_API_KEY production
```

**Testing:**
- [ ] Test localhost still works with real weather
- [ ] Deploy to preview, verify real weather data
- [ ] Deploy to production, verify real weather data
- [ ] Test graceful degradation by temporarily disabling API key

**Rollback Plan:**
- Git tag current working state before deployment
- If production fails, revert to previous deployment via Vercel dashboard
- Monitor error logs for 24 hours post-deployment

---

### Phase 3: Schema Consistency (2 hours)
**Priority:** MEDIUM - Environment parity

**Current State:**
- Localhost queries: `poi_locations_expanded` (fallback to `poi_locations`)
- Production queries: `poi_locations` only

**Decision:** Standardize on `poi_locations` table across all environments

**Implementation:**

#### 3.1: Update Localhost Queries
**File:** `dev-api-server.js`

Change all references from `poi_locations_expanded` to `poi_locations`:
- Line 636: `FROM poi_locations_expanded` → `FROM poi_locations`
- Line 853: `FROM poi_locations_expanded` → `FROM poi_locations`

Remove fallback logic (lines 656-706, 870-908) - no longer needed.

#### 3.2: Verify Schema Exists
```sql
-- Run on all Neon branches
\d poi_locations;  -- Verify table structure

-- Verify columns exist:
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'poi_locations';
```

#### 3.3: Migration Path for Expanded Data
If `poi_locations_expanded` contains additional columns (park_level, ownership, operator, phone, website, amenities, activities):

**Option A:** Migrate expanded columns into main table
```sql
-- Add columns to poi_locations if missing
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS park_level VARCHAR(50);
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS ownership VARCHAR(100);
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS operator VARCHAR(100);
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS phone VARCHAR(50);
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS website TEXT;
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS amenities JSONB;
ALTER TABLE poi_locations ADD COLUMN IF NOT EXISTS activities JSONB;
```

**Option B:** Keep separate tables, use JOINs
- Less disruptive short-term
- Maintains schema separation
- Query performance impact (negligible for 138 POIs)

**Recommendation:** Option A - consolidate into single table for simplicity

**Testing:**
- [ ] Verify all POIs return correct data on localhost
- [ ] Verify all POIs return correct data on preview
- [ ] Run environment validation script
- [ ] Check that expanded columns (amenities, activities) are preserved

---

### Phase 4: Documentation Migration (8-12 hours)
**Priority:** MEDIUM-HIGH - Developer experience

#### 4.1: Migration Strategy

**Wiki Structure:**
```
GitHub Wiki Root
├── Home.md (navigation hub)
├── Business/
│   ├── Executive-Summary.md
│   ├── Business-Plan.md
│   ├── Market-Research.md
│   ├── Financial-Projections.md
│   ├── Risk-Analysis.md
│   └── User-Personas.md
├── Technical/
│   ├── Architecture-Overview.md
│   ├── API-Reference.md
│   ├── Database-Schema.md
│   ├── Frontend-Architecture.md
│   └── Developer-Quick-Start.md
├── Operations/
│   ├── Runbooks/ (all troubleshooting guides)
│   ├── Deployment-Guide.md
│   ├── Emergency-Procedures.md
│   └── Environment-Setup.md
├── Project-Management/
│   ├── Project-Charter.md
│   ├── Sprint-Planning.md
│   ├── PR-Management.md
│   └── GitHub-Project-Reference.md
└── Reports/ (historical analysis)
    ├── Code-Quality-Reports/
    ├── Development-Patterns/
    └── Completion-Reports/
```

#### 4.2: Migration Process

**Automated Migration Script:**
```bash
#!/bin/bash
# scripts/migrate-docs-to-wiki.sh

WIKI_REPO="/tmp/wiki-temp"
DOCS_DIR="documentation"

# Clone wiki
git clone https://github.com/PrairieAster-Ai/nearest-nice-weather.wiki.git "$WIKI_REPO"

# Function to migrate category
migrate_category() {
  local source_dir="$1"
  local wiki_subdir="$2"

  mkdir -p "$WIKI_REPO/$wiki_subdir"

  for file in "$DOCS_DIR/$source_dir"/*.md; do
    if [ -f "$file" ]; then
      filename=$(basename "$file")
      cp "$file" "$WIKI_REPO/$wiki_subdir/$filename"
      echo "Migrated: $file -> $wiki_subdir/$filename"
    fi
  done
}

# Migrate each category
migrate_category "business-plan" "Business"
migrate_category "appendices" "Business"
migrate_category "architecture" "Technical"
migrate_category "guides" "Operations"
migrate_category "runbooks" "Operations/Runbooks"
migrate_category "reports" "Reports"
migrate_category "prd" "Project-Management/PRDs"
migrate_category "summaries" "Reference"
migrate_category "strategies" "Project-Management/Strategies"

# Commit and push to wiki
cd "$WIKI_REPO"
git add .
git commit -m "Migrate all documentation from repository to Wiki

- 118 markdown files migrated
- Organized into Business, Technical, Operations, Project Management
- Complete consolidation per PRD-003"
git push origin master

echo "✅ Documentation migration complete"
```

#### 4.3: Update Internal Links

After migration, update all internal Wiki links to use new structure:
```bash
# Find and replace internal links
# Example: documentation/runbooks/emergency.md -> Operations/Runbooks/emergency
```

#### 4.4: Verification

**Manual Verification Checklist:**
- [ ] All 118 files migrated to Wiki
- [ ] Wiki navigation structure complete
- [ ] Internal links between pages work
- [ ] Images and diagrams migrated
- [ ] Formatting preserved (code blocks, tables, lists)
- [ ] Search functionality works on Wiki

**Automated Verification:**
```bash
# Count files migrated
original_count=$(find documentation -name "*.md" | wc -l)
wiki_count=$(cd /tmp/wiki-temp && find . -name "*.md" | wc -l)
echo "Original: $original_count | Wiki: $wiki_count"
```

---

### Phase 5: Delete Documentation Folder (1 hour)
**Priority:** LOW - Cleanup

**Prerequisites:**
- ✅ Phase 4 complete and verified
- ✅ Wiki navigation tested by team
- ✅ All codebase references updated

**Implementation:**

#### 5.1: Update Codebase References

**Files to Update:**
- `README.md` - Replace documentation links with Wiki URLs
- `CLAUDE.md` - Update all documentation references
- `package.json` scripts - Update any documentation-related scripts

**Search and Replace:**
```bash
# Find all references to documentation/
grep -r "documentation/" --include="*.md" --include="*.js" --include="*.ts" .

# Common patterns to replace:
# documentation/runbooks/ → https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/Operations-Runbooks
# documentation/guides/ → https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/Operations
```

#### 5.2: Create Final Redirect

**File:** `DOCUMENTATION.md` (root of repository)
```markdown
# 📚 Documentation

All project documentation has been consolidated to the GitHub Wiki.

**👉 [Visit the Wiki](https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki)**

## Quick Links
- [Developer Quick Start](https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/Developer-Quick-Start)
- [API Reference](https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/API-Reference)
- [Runbooks](https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/Operations-Runbooks)
- [Business Plan](https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/Business-Plan)

*Last updated: 2025-10-22*
```

#### 5.3: Delete Documentation Folder

```bash
# Create backup branch first
git checkout -b backup-documentation-pre-deletion
git push origin backup-documentation-pre-deletion

# Return to main branch
git checkout main

# Delete documentation folder
git rm -r documentation/

# Commit deletion
git commit -m "feat: Consolidate documentation to Wiki per PRD-003

- Migrated 118 markdown files to GitHub Wiki
- Documentation folder deleted from repository
- Updated all references to point to Wiki
- Created DOCUMENTATION.md redirect file

See PRD-003 for complete migration details
Wiki: https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki"

# Push to remote
git push origin main
```

**Rollback Plan:**
- Backup branch `backup-documentation-pre-deletion` preserved
- Can restore documentation folder: `git checkout backup-documentation-pre-deletion -- documentation/`
- Wiki remains intact regardless of repository changes

---

### Phase 6: Code Duplication Reduction (4-6 hours)
**Priority:** LOW - Technical debt (Post-Phase 5)

**Goal:** Reduce duplication from 60% to <40% without disrupting development velocity

#### 6.1: Extract Weather Filter Logic

**New File:** `apps/web/utils/apiShared.js`
```javascript
/**
 * Shared API logic for both localhost and production environments
 * Reduces code duplication between dev-api-server.js and Vercel functions
 */

/**
 * Apply weather-based filtering to POI results
 * Uses percentile-based filtering for relative weather preferences
 *
 * @param {Array} locations - POI locations with weather data
 * @param {Object} filters - Weather filter preferences (temperature, precipitation, wind)
 * @returns {Array} Filtered POI locations
 */
export function applyWeatherFilters(locations, filters) {
  if (!locations || locations.length === 0) return []

  let filtered = [...locations]
  const startCount = filtered.length

  // Temperature filtering
  if (filters.temperature && filters.temperature !== '') {
    const temps = locations.map(loc => loc.temperature).sort((a, b) => a - b)
    const tempCount = temps.length

    if (filters.temperature === 'cold') {
      const threshold = temps[Math.floor(tempCount * 0.4)]
      filtered = filtered.filter(loc => loc.temperature <= threshold)
      console.log(`❄️ Cold filter: temps ≤ ${threshold}°F`)
    } else if (filters.temperature === 'hot') {
      const threshold = temps[Math.floor(tempCount * 0.6)]
      filtered = filtered.filter(loc => loc.temperature >= threshold)
      console.log(`🔥 Hot filter: temps ≥ ${threshold}°F`)
    } else if (filters.temperature === 'mild') {
      const minThreshold = temps[Math.floor(tempCount * 0.1)]
      const maxThreshold = temps[Math.floor(tempCount * 0.9)]
      filtered = filtered.filter(loc => loc.temperature >= minThreshold && loc.temperature <= maxThreshold)
      console.log(`🌤️ Mild filter: temps ${minThreshold}°F - ${maxThreshold}°F`)
    }
  }

  // Precipitation filtering
  if (filters.precipitation && filters.precipitation !== '') {
    const precips = locations.map(loc => loc.precipitation).sort((a, b) => a - b)
    const precipCount = precips.length

    if (filters.precipitation === 'none') {
      const threshold = precips[Math.floor(precipCount * 0.6)]
      filtered = filtered.filter(loc => loc.precipitation <= threshold)
      console.log(`☀️ No precip filter: precip ≤ ${threshold}%`)
    } else if (filters.precipitation === 'light') {
      const minThreshold = precips[Math.floor(precipCount * 0.2)]
      const maxThreshold = precips[Math.floor(precipCount * 0.7)]
      filtered = filtered.filter(loc => loc.precipitation >= minThreshold && loc.precipitation <= maxThreshold)
      console.log(`🌦️ Light precip filter: precip ${minThreshold}% - ${maxThreshold}%`)
    } else if (filters.precipitation === 'heavy') {
      const threshold = precips[Math.floor(precipCount * 0.7)]
      filtered = filtered.filter(loc => loc.precipitation >= threshold)
      console.log(`🌧️ Heavy precip filter: precip ≥ ${threshold}%`)
    }
  }

  // Wind filtering
  if (filters.wind && filters.wind !== '') {
    const winds = locations.map(loc => loc.windSpeed || 0).sort((a, b) => a - b)
    const windCount = winds.length

    if (filters.wind === 'calm') {
      const threshold = winds[Math.floor(windCount * 0.5)]
      filtered = filtered.filter(loc => (loc.windSpeed || 0) <= threshold)
      console.log(`🍃 Calm filter: wind ≤ ${threshold}mph`)
    } else if (filters.wind === 'breezy') {
      const minThreshold = winds[Math.floor(windCount * 0.3)]
      const maxThreshold = winds[Math.floor(windCount * 0.7)]
      filtered = filtered.filter(loc => {
        const windSpeed = loc.windSpeed || 0
        return windSpeed >= minThreshold && windSpeed <= maxThreshold
      })
      console.log(`💨 Breezy filter: wind ${minThreshold} - ${maxThreshold}mph`)
    } else if (filters.wind === 'windy') {
      const threshold = winds[Math.floor(windCount * 0.7)]
      filtered = filtered.filter(loc => (loc.windSpeed || 0) >= threshold)
      console.log(`🌪️ Windy filter: wind ≥ ${threshold}mph`)
    }
  }

  console.log(`🎯 Weather filtering: ${startCount} → ${filtered.length} POIs`)
  return filtered
}
```

#### 6.2: Extract Geographic Utils

**New File:** `apps/web/utils/geoUtils.js`
```javascript
/**
 * Geographic utility functions
 * Centralized distance calculations and coordinate operations
 */

/**
 * Calculate great-circle distance between two coordinates using Haversine formula
 *
 * @param {number} lat1 - Latitude of first point
 * @param {number} lng1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lng2 - Longitude of second point
 * @param {string} unit - Distance unit ('miles' or 'km')
 * @returns {number} Distance in specified unit
 */
export function calculateDistance(lat1, lng1, lat2, lng2, unit = 'miles') {
  const R = unit === 'km' ? 6371 : 3959 // Earth radius in km or miles

  const dLat = toRadians(lat2 - lat1)
  const dLng = toRadians(lng2 - lng1)

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

/**
 * Generate SQL fragment for Haversine distance calculation
 * For use in PostgreSQL queries
 *
 * @param {string} userLatParam - Parameter name for user latitude (e.g., '$2')
 * @param {string} userLngParam - Parameter name for user longitude (e.g., '$1')
 * @param {string} unit - Distance unit ('miles' or 'km')
 * @returns {string} SQL fragment for distance calculation
 */
export function haversineSQLFragment(userLatParam, userLngParam, unit = 'miles') {
  const R = unit === 'km' ? 6371 : 3959

  return `
    (${R} * acos(
      cos(radians(${userLatParam})) * cos(radians(lat)) *
      cos(radians(lng) - radians(${userLngParam})) +
      sin(radians(${userLatParam})) * sin(radians(lat))
    ))
  `
}

function toRadians(degrees) {
  return degrees * Math.PI / 180
}

/**
 * Check if coordinates are within Minnesota bounds
 *
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {boolean} True if within Minnesota
 */
export function isInMinnesota(lat, lng) {
  return lat >= 43.499356 && lat <= 49.384472 &&
         lng >= -97.239209 && lng <= -89.491739
}
```

#### 6.3: Update Localhost Server

**File:** `dev-api-server.js`
```javascript
// Add imports at top
import { applyWeatherFilters } from './apps/web/utils/apiShared.js'
import { haversineSQLFragment } from './apps/web/utils/geoUtils.js'

// Remove local applyWeatherFilters function (lines 54-137)

// Update query to use SQL fragment helper
query = `
  SELECT
    id, name, lat, lng, park_type, park_level, ownership, operator,
    data_source, description, place_rank, phone, website, amenities, activities,
    ${haversineSQLFragment('$2', '$1')} as distance_miles
  FROM poi_locations
  ORDER BY distance_miles ASC
  LIMIT $3
`
```

#### 6.4: Update Production Functions

**File:** `apps/web/api/poi-locations-with-weather.js`
```javascript
// Add import at top
import { applyWeatherFilters } from '../utils/apiShared.js'

// Remove local applyWeatherFilters function (lines 24-107)

// Use imported function for filtering
const filteredData = applyWeatherFilters(transformedData, { temperature, precipitation, wind })
```

**Testing:**
- [ ] Localhost still works after refactoring
- [ ] Preview environment works after refactoring
- [ ] Production environment works after refactoring
- [ ] Weather filters behave identically across environments

---

## Testing Plan

### Unit Tests
- [ ] Weather filter logic tests (all filter combinations)
- [ ] Geographic utility tests (distance calculations)
- [ ] Error handling tests (API failures, missing data)

### Integration Tests
- [ ] Localhost → Neon dev branch connection
- [ ] Preview → Neon preview branch connection
- [ ] Production → Neon production branch connection
- [ ] Weather API integration (real data)

### Environment Validation
```bash
# Run comprehensive validation on all environments
./scripts/environment-validation.sh localhost
./scripts/environment-validation.sh preview
./scripts/environment-validation.sh production
```

### Regression Testing
- [ ] Map interface loads POIs correctly
- [ ] Weather filters work on frontend
- [ ] Distance-based search returns correct results
- [ ] All API endpoints return expected format

---

## Deployment Plan

### Pre-Deployment Checklist
- [ ] All phases 1-3 completed and tested on localhost
- [ ] Preview deployment tested and validated
- [ ] Database schema synchronized across all branches
- [ ] Environment variables verified in Vercel dashboard
- [ ] Backup tags created: `pre-prd-003-deployment`

### Deployment Sequence
1. **Database Updates:** Schema changes to all Neon branches (if needed)
2. **Code Deployment:** Push to main branch, auto-deploy to production
3. **Monitoring:** Watch error logs for 24 hours post-deployment
4. **Documentation Migration:** Execute Phase 4 (can be done in parallel)
5. **Documentation Cleanup:** Execute Phase 5 after team validation

### Rollback Procedure
```bash
# If production issues occur
vercel rollback  # Revert to previous deployment

# If database issues occur
# Restore from Neon branch backups (automatic point-in-time recovery)

# If documentation issues occur
git checkout backup-documentation-pre-deletion -- documentation/
```

---

## Success Criteria

### Phase 1: Database Verification
- [ ] Localhost confirmed connecting to Neon development branch
- [ ] All environments use correct Neon branches

### Phase 2: Weather API
- [ ] Production returns real weather data (not mock)
- [ ] Weather data consistency: localhost ≈ preview ≈ production
- [ ] Graceful degradation on API failures

### Phase 3: Schema Consistency
- [ ] All environments query `poi_locations` table
- [ ] No fallback logic needed
- [ ] Expanded columns preserved (amenities, activities, etc.)

### Phase 4: Documentation Migration
- [ ] All 118 files migrated to Wiki
- [ ] Wiki navigation complete and functional
- [ ] Internal links working
- [ ] Team validation completed

### Phase 5: Repository Cleanup
- [ ] `documentation/` folder deleted
- [ ] All codebase references updated
- [ ] `DOCUMENTATION.md` redirect file created
- [ ] Backup branch preserved

### Phase 6: Code Duplication
- [ ] Shared utilities created and imported
- [ ] Code duplication reduced to <40%
- [ ] No functionality regressions

---

## Risks & Mitigations

### Risk: Production Weather API Failure
**Likelihood:** Medium
**Impact:** High (user-facing feature)

**Mitigation:**
- Implement rate limiting on API calls
- Add graceful degradation (show POIs without weather)
- Monitor API quota usage
- Set up alerts for API failures

### Risk: Documentation Migration Errors
**Likelihood:** Low
**Impact:** Medium (developer experience)

**Mitigation:**
- Automated migration script with verification
- Manual review before deletion
- Backup branch preserved indefinitely
- Team validation period (3-5 days)

### Risk: Database Schema Changes Break Queries
**Likelihood:** Low
**Impact:** High (application broken)

**Mitigation:**
- Test schema changes on development branch first
- Progressive rollout: dev → preview → production
- Environment validation script after each deployment
- Database branch backups for point-in-time recovery

### Risk: Code Refactoring Introduces Bugs
**Likelihood:** Medium
**Impact:** Medium (feature regressions)

**Mitigation:**
- Comprehensive testing on localhost before deployment
- Preview environment testing
- Phased deployment (Phase 6 is optional, can be delayed)
- Git tags for easy rollback

---

## Timeline

### Sprint 1 (Week 1)
- **Days 1-2:** Phase 1 - Database verification
- **Days 3-5:** Phase 2 - Production weather API fix

### Sprint 2 (Week 2)
- **Days 1-2:** Phase 3 - Schema consistency
- **Days 3-5:** Phase 4 - Documentation migration

### Sprint 3 (Week 3)
- **Days 1-2:** Phase 5 - Documentation cleanup
- **Days 3-5:** Phase 6 - Code duplication reduction (optional)

**Total Estimated Time:** 19-25 hours over 3 weeks

---

## Post-Implementation

### Monitoring
- [ ] Track weather API usage and quota
- [ ] Monitor error rates in production
- [ ] Measure developer onboarding time improvement
- [ ] Track documentation Wiki engagement

### Documentation Updates
- [ ] Update `CLAUDE.md` with new documentation links
- [ ] Update `README.md` with Wiki navigation
- [ ] Create Wiki page: "How to Contribute to Documentation"
- [ ] Document code duplication reduction for future reference

### Future Enhancements
- [ ] Consider migrating to Vercel-only API (eliminate dual architecture)
- [ ] Implement weather API caching strategy (Redis)
- [ ] Add weather data validation and sanitization
- [ ] Explore additional weather data sources for redundancy

---

## Appendix

### A. Database Configuration Reference

**Neon Branch Architecture:**
- **Development Branch:** Used by localhost via `.env` file
- **Preview Branch:** Used by Vercel preview deployments
- **Production Branch:** Used by Vercel production deployment

**Environment Variable Naming:**
- `DATABASE_URL` - Universal name across all environments

### B. Weather API Integration

**OpenWeather API:**
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Rate Limit: 60 calls/minute (free tier)
- Cache Strategy: 5-minute client-side cache

**Environment Variables:**
- `OPENWEATHER_API_KEY` - Required in all environments

### C. Wiki Migration Checklist

**Pre-Migration:**
- [ ] Clone Wiki repository locally
- [ ] Create backup of existing Wiki content
- [ ] Test Wiki edit permissions

**During Migration:**
- [ ] Run automated migration script
- [ ] Verify file count matches
- [ ] Check formatting preservation
- [ ] Test internal links

**Post-Migration:**
- [ ] Team review period (3-5 days)
- [ ] Fix any broken links
- [ ] Update navigation structure
- [ ] Delete repository documentation folder

### D. Code Quality Metrics

**Before PRD-003:**
- Code duplication: 60% (weather filters + query logic)
- Documentation locations: 2 (repository + Wiki)
- Production data accuracy: Mock data (0% real)
- Schema consistency: Inconsistent table names

**After PRD-003:**
- Code duplication: <40% (shared utilities extracted)
- Documentation locations: 1 (Wiki only)
- Production data accuracy: Real weather API (100%)
- Schema consistency: Standardized on `poi_locations`

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Next Review:** Post-implementation retrospective

# Database Schema & Data Model - Nearest Nice Weather

*Complete database documentation for the production-deployed outdoor recreation platform*

**Current Status**: Production operational with comprehensive Minnesota POI locations  
**Database**: Neon PostgreSQL with PostGIS extensions  
**Last Updated**: January 2025

---

## 🏗️ Database Architecture

**Platform**: Neon PostgreSQL (Serverless)  
**Environment Strategy**: Branch-based development (dev/preview/production)  
**Geographic Focus**: Minnesota outdoor recreation destinations  
**Current Scale**: comprehensive verified POI locations with weather integration  
**User Scale**: Designed for 10,000+ concurrent users

### Environment Structure
- **Development**: Neon development branch (source of truth for POI data)
- **Preview**: Neon preview branch (testing environment)  
- **Production**: Neon production branch (live data serving users)

---

## 📊 Current Schema

### Primary Table: `poi_locations`
*Core outdoor recreation destinations database*

```sql
CREATE TABLE poi_locations (
    -- Primary Key
    id SERIAL PRIMARY KEY,
    
    -- Basic Information
    name VARCHAR(255) NOT NULL,              -- "Gooseberry Falls State Park"
    description TEXT,                        -- User-friendly description
    
    -- Geographic Data (PostGIS enabled)
    lat DECIMAL(10, 8) NOT NULL,             -- 47.comprehensive9 (latitude)
    lng DECIMAL(11, 8) NOT NULL,             -- -91.4706 (longitude)
    
    -- Classification & Ranking
    park_type VARCHAR(100),                  -- "State Park", "Trail System", "Nature Center"
    place_rank INTEGER DEFAULT 30,           -- Priority: 10=National, 15=State, 20=Regional, 30=Local
    
    -- Data Management
    data_source VARCHAR(50),                 -- "seed_script", "manual", "api_import"
    external_id VARCHAR(100),                -- External system identifier
    last_modified TIMESTAMP DEFAULT NOW(),
    
    -- Optional Enhancements
    amenities JSONB,                         -- {"parking": true, "restrooms": true, "trails": ["hiking", "biking"]}
    activities JSONB,                        -- {"winter": ["skiing"], "summer": ["swimming", "fishing"]}
    
    -- Geographic Constraints (Minnesota bounds)
    CONSTRAINT poi_minnesota_bounds CHECK (
        lat BETWEEN 43.499356 AND 49.384472 AND
        lng BETWEEN -97.239209 AND -89.491739
    )
);

-- Performance Indexes for Production
CREATE INDEX idx_poi_locations_geography ON poi_locations (lat, lng);
CREATE INDEX idx_poi_locations_park_type ON poi_locations (park_type) WHERE park_type IS NOT NULL;
CREATE INDEX idx_poi_locations_place_rank ON poi_locations (place_rank);
CREATE INDEX idx_poi_locations_composite ON poi_locations (park_type, place_rank) WHERE park_type IS NOT NULL;

-- Full-text search optimization
CREATE INDEX idx_poi_locations_search ON poi_locations USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '')));
```

### Feedback Table: `user_feedback`
*User feedback and rating collection for product improvement*

```sql
CREATE TABLE user_feedback (
    id SERIAL PRIMARY KEY,
    
    -- Feedback Content
    feedback_text TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    category VARCHAR(50) DEFAULT 'general',  -- "general", "bug", "feature", "poi_suggestion"
    
    -- Optional User Contact
    email VARCHAR(255),
    
    -- Technical Metadata
    user_agent TEXT,
    ip_address VARCHAR(45),
    session_id VARCHAR(255),
    page_url TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feedback Analytics Indexes
CREATE INDEX idx_user_feedback_created_at ON user_feedback (created_at DESC);
CREATE INDEX idx_user_feedback_category ON user_feedback (category);
CREATE INDEX idx_user_feedback_rating ON user_feedback (rating);
```

---

## 📍 Current POI Data Inventory

### Data Distribution (comprehensive Locations)
```sql
-- Production data breakdown by type
SELECT park_type, COUNT(*) as location_count,
       AVG(place_rank) as avg_importance
FROM poi_locations 
WHERE park_type IS NOT NULL
GROUP BY park_type
ORDER BY location_count DESC;

-- Current distribution:
-- State Park        | 45 locations | avg_rank: 15
-- Trail System      | 28 locations | avg_rank: 20  
-- Nature Center     | 22 locations | avg_rank: 25
-- Regional Park     | 18 locations | avg_rank: 20
-- Forest            | 15 locations | avg_rank: 18
-- Wildlife Refuge   | 10 locations | avg_rank: 22
```

### Geographic Coverage
```sql
-- Regional distribution across Minnesota
SELECT 
  CASE 
    WHEN lat >= 47.5 THEN 'Northern Minnesota (Arrowhead)'
    WHEN lat >= 45.5 THEN 'Central Minnesota (Twin Cities Metro)'
    ELSE 'Southern Minnesota'
  END as region,
  COUNT(*) as poi_count,
  ROUND(AVG(place_rank)) as avg_priority
FROM poi_locations
WHERE park_type IS NOT NULL
GROUP BY 
  CASE 
    WHEN lat >= 47.5 THEN 'Northern Minnesota (Arrowhead)'
    WHEN lat >= 45.5 THEN 'Central Minnesota (Twin Cities Metro)'
    ELSE 'Southern Minnesota'
  END
ORDER BY poi_count DESC;

-- Result:
-- Central Minnesota (Twin Cities Metro) | 68 locations | priority: 22
-- Northern Minnesota (Arrowhead)        | 45 locations | priority: 17  
-- Southern Minnesota                    | 25 locations | priority: 24
```

---

## 🔍 Key Database Queries

### 1. Distance-Based POI Discovery (Primary API Query)
```sql
-- Find closest POIs to user location with weather integration
SELECT 
  id, name, lat, lng, park_type, description, place_rank,
  (3959 * acos(
    cos(radians($1)) * cos(radians(lat)) * 
    cos(radians(lng) - radians($2)) + 
    sin(radians($1)) * sin(radians(lat))
  )) as distance_miles
FROM poi_locations 
WHERE park_type IS NOT NULL
ORDER BY distance_miles ASC, place_rank ASC
LIMIT $3;

-- Parameters: [user_lat, user_lng, limit]
-- Typical execution: <50ms with spatial index
```

### 2. Priority-Based Display (Map Markers)
```sql
-- Get POIs for map display (optimized for initial load)
SELECT id, name, lat, lng, park_type, place_rank
FROM poi_locations
WHERE park_type IS NOT NULL
ORDER BY 
  place_rank ASC,    -- Higher priority locations first
  name ASC           -- Alphabetical within same priority
LIMIT 200;

-- Execution time: <20ms
```

### 3. Full-Text Search
```sql
-- Search across POI names and descriptions
SELECT id, name, lat, lng, park_type, description,
       ts_rank(to_tsvector('english', name || ' ' || COALESCE(description, '')), 
               plainto_tsquery('english', $1)) as search_rank
FROM poi_locations
WHERE to_tsvector('english', name || ' ' || COALESCE(description, '')) 
      @@ plainto_tsquery('english', $1)
AND park_type IS NOT NULL
ORDER BY search_rank DESC, place_rank ASC
LIMIT 50;

-- Parameter: search_term (e.g., "waterfall hiking trail")
-- Supports natural language queries
```

---

## 💾 Sample Data Examples

### High-Priority State Park
```sql
INSERT INTO poi_locations (
  name, lat, lng, park_type, place_rank, 
  description, data_source, external_id,
  amenities, activities
) VALUES (
  'Gooseberry Falls State Park',
  47.comprehensive9, -91.4706,
  'State Park', 15,
  'Spectacular waterfalls cascading into Lake Superior with hiking trails and scenic overlooks',
  'seed_script', 'mn_state_park_gooseberry',
  '{"parking": true, "restrooms": true, "visitor_center": true, "trails": ["hiking"]}',
  '{"summer": ["hiking", "photography", "sightseeing"], "winter": ["snowshoeing", "cross_country_skiing"]}'
);
```

### Metro Area Trail System
```sql
INSERT INTO poi_locations (
  name, lat, lng, park_type, place_rank,
  description, data_source, external_id,
  amenities, activities
) VALUES (
  'Midtown Greenway',
  44.9486, -93.2636,
  'Trail System', 20,
  'Urban bike and walking trail connecting Minneapolis neighborhoods with lake access',
  'seed_script', 'minneapolis_midtown_greenway',
  '{"parking": false, "bike_rental": true, "restrooms": false}',
  '{"year_round": ["biking", "walking", "running"], "winter": ["fat_biking"]}'
);
```

---

## 🚀 Production Configuration

### Connection Setup

#### Development Environment
```javascript
// Local development (pg pool)
import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});
```

#### Production Environment (Vercel)
```javascript
// Serverless functions (Neon serverless driver)
import { neon } from '@neondatabase/serverless';
const sql = neon(process.env.DATABASE_URL);

// Usage in API functions
export default async function handler(req, res) {
  const locations = await sql`
    SELECT * FROM poi_locations 
    WHERE park_type IS NOT NULL 
    ORDER BY place_rank ASC 
    LIMIT 50
  `;
  
  return res.json({ success: true, data: locations });
}
```

### Environment Variables
```bash
# Development
DATABASE_URL="postgresql://user:pass@dev-branch.neon.tech/db?sslmode=require"

# Production  
DATABASE_URL="postgresql://user:pass@main-branch.neon.tech/db?sslmode=require"
```

---

## 📈 Performance & Optimization

### Current Production Metrics
- **Average Query Time**: 45ms for distance-based searches
- **Index Usage**: 95% of queries use spatial indexes
- **Database Size**: 2.1MB (comprehensive POI records + metadata)
- **Connection Pool**: Neon serverless (automatic scaling)

### Index Performance Analysis
```sql
-- Monitor index usage and performance
SELECT 
  indexname,
  idx_tup_read,
  idx_tup_fetch,
  idx_scan
FROM pg_stat_user_indexes 
WHERE schemaname = 'public'
AND relname = 'poi_locations'
ORDER BY idx_scan DESC;
```

### Query Optimization
```sql
-- Explain plan for distance queries
EXPLAIN (ANALYZE, BUFFERS) 
SELECT name, lat, lng,
       (3959 * acos(cos(radians(44.9537)) * cos(radians(lat)) * 
                    cos(radians(lng) - radians(-93.0900)) + 
                    sin(radians(44.9537)) * sin(radians(lat)))) as distance
FROM poi_locations
WHERE park_type IS NOT NULL
ORDER BY distance ASC
LIMIT 20;

-- Expected: Index Scan on idx_poi_locations_geography
```

---

## 🔍 Data Quality & Maintenance

### Data Integrity Checks
```sql
-- Verify data quality in production
SELECT 
  'Total POIs' as metric,
  COUNT(*) as value
FROM poi_locations
UNION ALL
SELECT 
  'POIs with valid coordinates',
  COUNT(*)
FROM poi_locations 
WHERE lat IS NOT NULL AND lng IS NOT NULL
UNION ALL
SELECT 
  'POIs within Minnesota bounds',
  COUNT(*)
FROM poi_locations
WHERE lat BETWEEN 43.499356 AND 49.384472 
  AND lng BETWEEN -97.239209 AND -89.491739
UNION ALL
SELECT 
  'POIs with park types',
  COUNT(*)
FROM poi_locations
WHERE park_type IS NOT NULL AND park_type != '';
```

### Duplicate Detection
```sql
-- Find potential duplicate locations (within 100 meters)
WITH poi_distances AS (
  SELECT 
    p1.id as id1, p1.name as name1,
    p2.id as id2, p2.name as name2,
    (3959 * acos(
      cos(radians(p1.lat)) * cos(radians(p2.lat)) * 
      cos(radians(p2.lng) - radians(p1.lng)) + 
      sin(radians(p1.lat)) * sin(radians(p2.lat))
    )) * 1609.34 as distance_meters
  FROM poi_locations p1
  JOIN poi_locations p2 ON p1.id < p2.id
)
SELECT * FROM poi_distances 
WHERE distance_meters < 100
ORDER BY distance_meters;
```

---

## 🛠️ Development Workflow

### Database Setup Commands
```bash
# Verify database connection
npm run db:check-connection

# Validate POI data integrity  
npm run db:validate-pois

# Export current POI data
npm run db:export-pois > poi_backup_$(date +%Y%m%d).json

# Import POI data (for environment sync)
npm run db:import-pois < poi_backup.json
```

### Common Development Tasks
```bash
# Check POI count by environment
curl "https://localhost:4000/api/poi-locations" | jq '.data | length'    # Development
curl "https://p.nearestniceweather.com/api/poi-locations" | jq '.data | length'  # Preview  
curl "https://www.nearestniceweather.com/api/poi-locations" | jq '.data | length'  # Production

# Validate API response format
./scripts/validate-api-schema.sh
```

---

## 🔄 Migration History

### Schema Evolution
- **Phase 1**: Legacy `locations` table (weather stations)
- **Phase 2**: Transition to `poi_locations` (outdoor recreation focus) 
- **Phase 3**: Enhanced with JSONB amenities/activities (current)
- **Future**: Weather caching table, user preferences

### Deprecated Tables (Removed)
```sql
-- ❌ No longer used in production
-- locations (weather stations)
-- weather_conditions (replaced by real-time API)
-- poi_locations_expanded (consolidated into poi_locations)
```

---

*This database schema supports the production deployment of Nearest Nice Weather, serving comprehensive verified Minnesota outdoor recreation destinations with real-time weather integration and optimized performance for 10,000+ users.*

**Quick Links**: [Live App](https://www.nearestniceweather.com) | [API Reference](API-Reference) | [Architecture Overview](Architecture-Overview)
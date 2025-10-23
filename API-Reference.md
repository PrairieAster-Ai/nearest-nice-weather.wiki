# API Reference - Nearest Nice Weather

*Complete API documentation for the production-deployed weather intelligence platform*

**Current Status**: Production operational with Minnesota outdoor recreation POI locations  
**Live API**: https://www.nearestniceweather.com/api/  
**Last Updated**: January 2025

---

## 🏗️ Architecture Overview

**Production Architecture**: Vercel serverless functions with Neon PostgreSQL backend

- **Production**: Vercel Edge Functions (`apps/web/api/*.js`) - Serverless
- **Development**: Express.js server (`dev-api-server.js`) - Port 4000 for local testing
- **Database**: Neon PostgreSQL with PostGIS for geographic queries

## 🔌 Core API Endpoints

### 1. Primary POI Discovery API ⭐

**Endpoint**: `GET /api/poi-locations-with-weather`  
**Purpose**: Main frontend API - outdoor recreation discovery with real-time weather integration

#### Request Parameters
```javascript
{
  lat?: number,      // User latitude (optional, enables distance sorting)
  lng?: number,      // User longitude (optional, enables distance sorting) 
  limit?: number,    // Max results (default: 200)
  filters?: {        // Weather-based filtering (optional)
    temperature: 'cold' | 'mild' | 'hot' | '',
    precipitation: 'none' | 'light' | 'any' | '',
    wind: 'calm' | 'light' | 'breezy' | 'windy' | ''
  }
}
```

#### Response Format
```javascript
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Gooseberry Falls State Park",
      "lat": 47.1389,
      "lng": -91.4706,
      "park_type": "State Park",
      "description": "Spectacular waterfalls and Lake Superior hiking",
      "place_rank": 15,
      "distance_miles": 45.2,
      
      // Real Weather Integration (OpenWeather API)
      "temperature": 72,
      "condition": "sunny",
      "precipitation": 0,
      "wind_speed": "5",
      "humidity": 65,
      "last_weather_update": "2025-01-27T19:30:00Z"
    }
  ],
  "metadata": {
    "total_found": 200,
    "filtered_count": 25,
    "user_location": [44.9537, -93.0900],
    "filter_stats": {
      "temperature_range": "65-78°F",
      "locations_excluded_by_weather": 113
    }
  }
}
```

### 2. Health Check API

**Endpoint**: `GET /api/health`  
**Purpose**: System health monitoring and deployment verification

#### Response Format
```javascript
{
  "status": "healthy",
  "timestamp": "2025-01-27T19:30:00Z",
  "environment": "production",
  "database": "connected",
  "services": {
    "database": "✅ Connected to Neon PostgreSQL",
    "weather_api": "✅ OpenWeather API active",
    "cache": "✅ Redis caching operational"
  },
  "performance": {
    "avg_response_time": "638ms",
    "cache_hit_rate": "85%"
  }
}
```

### 3. User Feedback API

**Endpoint**: `POST /api/feedback`  
**Purpose**: Collect user feedback and ratings for product improvement

#### Request Body
```javascript
{
  "comment": "Great app! Found amazing trails near me.",
  "rating": 5,                    // 1-5 scale
  "email": "user@example.com",    // Optional
  "category": "general"           // "general" | "bug" | "feature"
}
```

#### Response Format
```javascript
{
  "success": true,
  "message": "Feedback submitted successfully",
  "id": 12345
}
```

---

## 🌤️ Weather Integration

### Real Weather Service (Production)
- **Provider**: OpenWeather API
- **Update Frequency**: Every 5 minutes (cached)
- **Coverage**: All production POI locations
- **Fallback**: Intelligent degradation if API unavailable

### Caching Strategy
- **Redis Integration**: Upstash Redis for 60-100% cost reduction
- **Cache Duration**: 5 minutes for weather data
- **Performance**: Sub-1 second average response times

---

## 🗄️ Database Schema

### POI Locations Table
```sql
CREATE TABLE poi_locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    lat DECIMAL(10,8) NOT NULL,
    lng DECIMAL(11,8) NOT NULL,
    park_type VARCHAR(100),
    description TEXT,
    place_rank INTEGER,
    amenities JSONB,
    activities JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Spatial index for geographic queries
CREATE INDEX idx_poi_locations_coords ON poi_locations USING GIST (
    ll_to_earth(lat, lng)
);
```

### Current Data
- **Minnesota POI Database**: State parks, trails, recreation areas, nature centers
- **Geographic Coverage**: Statewide Minnesota outdoor destinations
- **Data Quality**: Verified coordinates and descriptions

---

## 🔧 Development Setup

### Environment Variables
```bash
# .env file for development
DATABASE_URL=postgresql://username:password@hostname/database
OPENWEATHER_API_KEY=your_api_key_here
REDIS_URL=redis://localhost:6379
NODE_ENV=development
```

### Starting Development Environment
```bash
# Start complete development stack
npm start

# Individual components
node dev-api-server.js  # API server only
cd apps/web && npm run dev  # Frontend only

# Health check
curl http://localhost:4000/api/health
```

### Testing API Endpoints
```bash
# Basic POI data (closest to Minneapolis)
curl "http://localhost:4000/api/poi-locations-with-weather?lat=44.9537&lng=-93.0900&limit=10"

# Weather filtering
curl "http://localhost:4000/api/poi-locations-with-weather?filters[temperature]=mild&limit=5"

# Submit feedback
curl -X POST "http://localhost:4000/api/feedback" \
  -H "Content-Type: application/json" \
  -d '{"comment":"Test feedback","rating":5,"category":"general"}'
```

---

## 🚀 Production Configuration

### Vercel Serverless Functions
```javascript
// Production functions located in apps/web/api/
export default async function handler(req, res) {
  // Neon serverless database connection
  const sql = neon(process.env.DATABASE_URL);
  
  // Standard response format
  return res.json({
    success: true,
    data: results
  });
}
```

### Required Environment Variables (Vercel)
- `DATABASE_URL` - Neon PostgreSQL connection string with SSL
- `OPENWEATHER_API_KEY` - Weather API access key
- `REDIS_URL` - Upstash Redis connection string

---

## ⚡ Performance & Monitoring

### Current Metrics (Production)
- **Average Response Time**: 638ms
- **Cache Hit Rate**: 85%
- **Uptime**: 99.9%
- **Cost Optimization**: 60-100% reduction via Redis caching

### Performance Optimizations
- **Database Indexes**: Spatial indexes for geographic queries
- **Caching Layer**: Redis for weather and POI data
- **Connection Pooling**: Neon serverless driver optimization
- **Response Compression**: Gzip enabled

---

## 🔍 Error Handling & Troubleshooting

### Common Issues

#### Database Connection
```javascript
// Error: "database connection failed"
// Solution: Verify Neon PostgreSQL URL with SSL
const sql = neon(process.env.DATABASE_URL + '?sslmode=require');
```

#### Weather API Failures
```javascript
// Graceful degradation when weather unavailable
const weatherData = await getWeatherWithFallback(poi);
```

### Validation & Testing
```bash
# Environment validation
./scripts/environment-validation.sh localhost
./scripts/environment-validation.sh production

# API parity testing
./scripts/compare-api-responses.sh
```

---

## 🔄 Development Workflow

### Dual API Synchronization
**Important**: When modifying API logic, update both:
1. Development server: `dev-api-server.js`
2. Production functions: `apps/web/api/*.js`

### Deployment Process
1. Test locally with `npm start`
2. Validate with environment scripts
3. Deploy to preview: `npm run deploy:preview`
4. Validate preview environment
5. Deploy to production: `npm run deploy:production`

---

*This API documentation reflects the current production deployment of Nearest Nice Weather with real weather integration and comprehensive Minnesota outdoor recreation destinations.*

**Quick Links**: [Live App](https://www.nearestniceweather.com) | [GitHub Repository](https://github.com/PrairieAster-Ai/nearest-nice-weather) | [Architecture Overview](Architecture-Overview)
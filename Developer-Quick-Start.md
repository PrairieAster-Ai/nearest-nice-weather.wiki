# Developer Quick Start Guide - Nearest Nice Weather

*Complete onboarding guide for new developers joining the outdoor recreation platform*

**Project**: Production-deployed B2C outdoor recreation discovery platform  
**Current Status**: Minnesota POI locations live with weather integration  
**Last Updated**: September 5, 2025  
**Development Focus**: POI expansion via Overpass API integration locations (Issue #197)

---

## 🎯 Welcome to Nearest Nice Weather!

> **GitHub Resources**: [Repository](https://github.com/PrairieAster-Ai/nearest-nice-weather) | [Project Board](https://github.com/orgs/PrairieAster-Ai/projects/2) | [POI Expansion (Issue #197)](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues/197)

**What You're Building**: B2C outdoor recreation discovery platform helping Minnesota residents find parks, trails, and nature centers with perfect weather conditions.

**Tech Stack**: React + TypeScript + Material-UI frontend, Node.js/Vercel serverless backend, Neon PostgreSQL database

**Business Context**: Minnesota outdoor POIs expanding to 1,000+ via Overpass API integration, targeting 10,000+ casual outdoor enthusiasts, ad-supported free platform

---

## ⚡ 5-Minute Setup

### Prerequisites
```bash
# Required versions
node --version    # v20.18.0+ (LTS)
npm --version     # v10.8.0+
git --version     # v2.0+
```

### 1. Clone and Install
```bash
git clone https://github.com/PrairieAster-Ai/nearest-nice-weather.git
cd nearest-nice-weather
npm install
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your credentials
# DATABASE_URL=postgresql://username:password@hostname/database
# OPENWEATHER_API_KEY=your_api_key_here (optional for development)
```

### 3. Start Development Environment
```bash
# One command starts everything:
npm start

# This automatically:
# ✅ Starts API server (port 4000)
# ✅ Starts frontend (port 3001) 
# ✅ Runs health checks
# ✅ Provides real-time monitoring
```

### 4. Verify Setup
```bash
# Validate environment health
./scripts/environment-validation.sh localhost

# Check API endpoints
curl http://localhost:4000/api/health
curl "http://localhost:4000/api/poi-locations-with-weather?limit=5"

# Open frontend
open http://localhost:3001
```

**Expected Result**: Interactive map showing comprehensive Minnesota outdoor recreation locations with real-time weather data.

---

## 🤖 Accelerate with Claude AI

**New to the project?** Use Claude Code to speed up common tasks:

```
💬 "Help me set up my development environment for the Nearest Nice Weather project"
💬 "Explain the architecture of this codebase"
💬 "Walk me through making my first contribution"
💬 "What should I work on as a new developer?"
💬 "Debug why my local environment isn't starting"
```

**Pro Tips**:
- Claude Code has access to the entire codebase and documentation
- Ask for explanations of any code you don't understand
- Request help debugging errors with full error messages
- Get code review feedback before submitting PRs

---

## 🎯 Day 1 Checklist

Complete these tasks on your first day to get fully onboarded:

### Environment Setup
- [ ] Clone repository and run `npm install`
- [ ] Configure `.env` file with database credentials
- [ ] Start development environment with `npm start`
- [ ] Verify app loads at `http://localhost:3001`
- [ ] Confirm API responds at `http://localhost:4000/api/health`

### Understanding the Project
- [ ] Read [Architecture Overview](Architecture-Overview) (10 minutes)
- [ ] Review [Database Schema](Database-Schema) to understand POI data model
- [ ] Browse [API Reference](API-Reference) for endpoint documentation
- [ ] Check [Project Status Dashboard](Project-Status-Dashboard) for current priorities

### Team Integration
- [ ] Review current [GitHub Issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues)
- [ ] Look at [GitHub Project Board](https://github.com/orgs/PrairieAster-Ai/projects/2) for sprint work
- [ ] Read [Project Management Charter](Project-Management-Charter) for team processes
- [ ] Familiarize yourself with [PR Management workflow](PR-Management-Quick-Reference)

### First Code Interaction
- [ ] Run the test suite: `npm run test`
- [ ] Make a small test change (add a console.log somewhere)
- [ ] Verify your change appears in the running app
- [ ] Revert your test change

### Optional (If Time Permits)
- [ ] Read [Pure B2C Strategy](Docs/strategies/PURE-B2C-STRATEGY-2025) for product context
- [ ] Review [Rapid Development Workflow](Docs/runbooks/RAPID-DEVELOPMENT) for velocity practices
- [ ] Browse [Code Style Guide](Code-Style-Guide) for coding standards

**Estimated Time**: 2-3 hours for complete Day 1 onboarding

---

## 🗺️ Codebase Navigation

### Key Files for New Developers
```
📁 Project Root
├── 🔧 dev-api-server.js           # Main API (localhost development)
├── 📋 CLAUDE.md                   # Project context and rules
├── 📖 README.md                   # Business overview
└── 🚀 package.json               # Dependencies and scripts

📁 apps/web/                       # Frontend React application
├── 📁 api/                        # Production API (Vercel functions)
│   ├── poi-locations-with-weather.js  # Primary POI+weather endpoint
│   ├── feedback.js                     # User feedback collection
│   └── health.js                       # System health monitoring
├── 📁 src/
│   ├── 🎯 App.tsx                 # Main application component
│   ├── 📁 components/             # Reusable UI components
│   │   ├── EnhancedLocationManager.tsx  # User location detection
│   │   ├── MapContainer.tsx             # Interactive Leaflet map
│   │   ├── FabFilterSystem.tsx          # Weather filtering UI
│   │   └── UnifiedStickyFooter.tsx      # App footer with feedback
│   ├── 📁 hooks/                  # Custom React hooks
│   │   ├── usePOILocations.ts           # Primary data fetching
│   │   ├── useLocalStorageState.ts      # Persistent state management
│   │   └── useFeedbackSubmission.ts     # User feedback submission
│   ├── 📁 services/               # Business logic
│   │   ├── UserLocationEstimator.ts     # Location detection algorithms
│   │   ├── WeatherFilteringService.ts   # Weather-based POI filtering
│   │   └── weatherApi.ts                # Weather API integration
│   └── 📁 utils/                  # Pure utility functions
│       ├── poiNavigationUtils.ts        # Distance/navigation calculations
│       ├── locationEstimationUtils.ts   # Location scoring algorithms
│       └── weatherFilteringUtils.ts     # Weather filtering logic
```

### Essential Directories
- **`apps/web/src/components/`** - React UI components (Material-UI based)
- **`apps/web/src/hooks/`** - Custom hooks for data and state management
- **`apps/web/api/`** - Production serverless functions (Vercel)
- **`apps/web/src/services/`** - Business logic and external integrations

---

## 🔧 Development Workflow

### Daily Development
```bash
# Start your day
npm start                          # Starts frontend + API
./scripts/environment-validation.sh localhost  # Health check

# Make changes to components, hooks, or API
# Hot reload works for frontend, restart needed for API changes

# Test your changes
npm test                          # Run test suite
npm run type-check               # TypeScript validation
curl http://localhost:4000/api/health  # API health check
```

### Common Development Tasks

#### Adding a New React Component
```typescript
// 1. Create component file: apps/web/src/components/NewComponent/index.tsx
import React from 'react';
import { Box, Typography } from '@mui/material';

interface NewComponentProps {
  title: string;
}

export default function NewComponent({ title }: NewComponentProps) {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6">{title}</Typography>
    </Box>
  );
}
```

#### Adding a New API Endpoint
```javascript
// 1. Add to development server (dev-api-server.js)
app.get('/api/new-endpoint', async (req, res) => {
  try {
    const result = await pool.query('SELECT $1 as message', ['Hello World']);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Create production function: apps/web/api/new-endpoint.js
import { neon } from '@neondatabase/serverless';
const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  try {
    const result = await sql`SELECT 'Hello World' as message`;
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
```

---

## 🗄️ Database Interaction

### Querying POI Data
```javascript
// Development (pg pool in dev-api-server.js)
const result = await pool.query(`
  SELECT id, name, lat, lng, park_type, description,
         (3959 * acos(cos(radians($1)) * cos(radians(lat)) * 
          cos(radians(lng) - radians($2)) + sin(radians($1)) * 
          sin(radians(lat)))) as distance_miles
  FROM poi_locations 
  WHERE park_type IS NOT NULL
  ORDER BY distance_miles ASC
  LIMIT $3
`, [userLat, userLng, limit]);

// Production (Neon serverless in apps/web/api/*.js)
const locations = await sql`
  SELECT id, name, lat, lng, park_type, description,
         (3959 * acos(cos(radians(${userLat})) * cos(radians(lat)) * 
          cos(radians(lng) - radians(${userLng})) + sin(radians(${userLat})) * 
          sin(radians(lat)))) as distance_miles
  FROM poi_locations 
  WHERE park_type IS NOT NULL
  ORDER BY distance_miles ASC
  LIMIT ${limit}
`;
```

### Sample POI Data Structure
```javascript
{
  id: 1,
  name: "Gooseberry Falls State Park",
  lat: 47.1389,
  lng: -91.4706,
  park_type: "State Park",
  description: "Spectacular waterfalls and Lake Superior hiking",
  place_rank: 15,
  distance_miles: 45.2,
  // Weather data (real-time)
  temperature: 72,
  condition: "sunny",
  precipitation: 0,
  wind_speed: "5"
}
```

---

## 🧪 Testing

### Running Tests
```bash
# All tests
npm test

# Specific test file
npm test src/hooks/__tests__/usePOILocations.test.ts

# Test with coverage
npm test -- --coverage

# Watch mode for development
npm test -- --watch
```

### Writing Tests
```typescript
// Component test example
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from '../MyComponent';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('MyComponent', () => {
  it('should handle user interaction', async () => {
    render(<MyComponent />, { wrapper: createWrapper() });
    
    fireEvent.click(screen.getByText('Click Me'));
    
    expect(await screen.findByText('Clicked!')).toBeInTheDocument();
  });
});
```

---

## 🚀 Deployment

### Preview Deployment
```bash
# Deploy to preview environment for testing
npm run deploy:preview

# Verify deployment
./scripts/environment-validation.sh preview
open https://p.nearestniceweather.com
```

### Production Deployment
```bash
# Deploy to production (requires confirmation)
npm run deploy:production

# Monitor deployment
./scripts/environment-validation.sh production
open https://nearestniceweather.com
```

---

## 🐛 Common Issues & Debugging

### 1. "Database connection failed"
```bash
# Check environment variables
echo $DATABASE_URL

# Test database connectivity
node -e "const {Pool} = require('pg'); new Pool({connectionString: process.env.DATABASE_URL}).query('SELECT COUNT(*) FROM poi_locations').then(console.log)"
```

### 2. "API endpoint not found"
```bash
# Check if API server is running
curl http://localhost:4000/api/health

# Restart API server
npm run api:restart
```

### 3. "Frontend won't load"
```bash
# Check if frontend server is running
curl http://localhost:3001

# Clear cache and restart
rm -rf node_modules/.cache
npm start
```

### Debug Mode
```bash
# Run with debug logging
DEBUG=* npm start

# API debug mode
NODE_ENV=development DEBUG=api:* node dev-api-server.js
```

---

## 📚 Key Concepts

### Business Model Understanding
- **Target Users**: Casual outdoor enthusiasts in Minnesota
- **Primary Use Case**: "Find parks with nice weather for weekend activities"
- **Data Model**: outdoor recreation POIs (NOT cities or weather stations)
- **Revenue**: Ad-supported free platform with Google AdSense integration

### Technical Architecture
- **Dual API**: Express.js (development) + Vercel Functions (production)
- **Database**: Neon PostgreSQL with poi_locations table (verified locations)
- **Frontend**: React SPA with Material-UI and Leaflet maps
- **State Management**: React Query + localStorage for persistence
- **Caching**: Redis for weather data (60-100% cost reduction)

### Weather Integration
- **Production**: Real OpenWeather API integration with 5-minute caching
- **Development**: Real weather API with local API key
- **Filtering**: Percentile-based weather preference filtering

---

## 🆘 Getting Help

### Documentation Resources
- **[API Reference](API-Reference)** - Complete API documentation
- **[Database Schema](Database-Schema)** - POI data model and queries
- **[Architecture Overview](Architecture-Overview)** - System architecture
- **[Home](Home)** - Project overview and business context

### Development Commands
```bash
# Health check everything
./scripts/environment-validation.sh localhost

# View application logs
npm run logs

# Performance analysis
npm run analyze

# Type checking
npm run type-check
```

### Emergency Procedures
```bash
# Rollback to last known good state
git checkout main

# Emergency database backup
pg_dump $DATABASE_URL > emergency_backup.sql

# Quick environment reset
npm run clean && npm install
```

---

## 🎯 Next Steps

1. **Explore the codebase**: Start with `App.tsx` and follow the data flow through hooks and services
2. **Run the test suite**: `npm test` to understand test patterns and coverage
3. **Make a small change**: Update a component and see it hot reload in the browser
4. **Deploy to preview**: `npm run deploy:preview` to test full deployment pipeline
5. **Read business context**: Review `CLAUDE.md` for project goals and development constraints

**Welcome to the team! 🎉** You're now ready to contribute to Minnesota's premier outdoor recreation discovery platform with real production data and weather integration.

---

**Quick Links**: [Live App](https://www.nearestniceweather.com) | [GitHub Repository](https://github.com/PrairieAster-Ai/nearest-nice-weather) | [API Reference](API-Reference) | [Database Schema](Database-Schema)
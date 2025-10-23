# 💻 Technical Documentation Hub

**Last Updated**: October 22, 2025
**Last Reviewed**: October 22, 2025
**Purpose**: Central access point for all technical architecture, development guides, and operational procedures

---

## 🚀 Quick Start (Choose Your Path)

### **For New Developers (15-30 minutes)**
Get productive quickly:
1. **[Developer Quick Start (15 min)](Developer-Quick-Start)** - Setup and onboarding guide
2. **[Architecture Overview (10 min)](Architecture-Overview)** - System design and tech stack
3. **[API Reference (5 min)](API-Reference)** - Key endpoints and examples

### **For Architecture Review (30+ minutes)**
Deep technical understanding:
1. **[Architecture Overview](Architecture-Overview)** - Complete system architecture
2. **[Database Schema](Database-Schema)** - POI data model and queries
3. **[Frontend Architecture](Frontend-Architecture)** - React component structure
4. **[Deployment Guide](Docs/guides/DEPLOYMENT-GUIDE)** - Production deployment procedures

---

## 🏗️ Core Architecture Documents

### **System Architecture**
- **[Architecture Overview](Architecture-Overview)** - Complete system design
  - Technology stack (React + Vite + Vercel + Neon PostgreSQL)
  - Serverless architecture with Edge Functions
  - Database schema and API endpoints
  - Performance characteristics and scalability
  - **Updated October 22, 2025** - Merged with ACTUAL-ARCHITECTURE-2025

- **[Technical Documentation](Technical-Documentation)** - Development setup
  - Environment configuration
  - Key technologies overview
  - Development workflow basics

### **API Documentation**
- **[API Reference](API-Reference)** - Complete endpoint documentation
  - `/api/poi-locations-with-weather` - Primary POI discovery
  - `/api/poi-locations` - Basic POI data
  - `/api/feedback` - User feedback submission
  - Authentication, rate limiting, error handling

### **Database Design**
- **[Database Schema](Database-Schema)** - POI data model
  - `poi_locations` table (comprehensive Minnesota outdoor POIs)
  - `user_feedback` table
  - Geographic queries and optimization
  - Data seeding and migration procedures

### **Frontend Architecture**
- **[Frontend Architecture](Frontend-Architecture)** - React PWA structure
  - Component hierarchy and organization
  - State management patterns
  - Material-UI integration
  - Leaflet maps implementation
  - Progressive Web App features

---

## 👨‍💻 Development Guides

### **Getting Started**
- **[Developer Quick Start](Developer-Quick-Start)** - 15-minute onboarding
  - Environment setup (automated script available)
  - Localhost development workflow
  - First API call walkthrough
  - Common troubleshooting tips

- **[Development Workflow](Docs/guides/DEV-WORKFLOW)** - Day-to-day practices
  - Git workflow and branching strategy
  - Code review process
  - Testing requirements
  - Documentation standards

### **Deployment & Operations**
- **[Deployment Guide](Docs/guides/DEPLOYMENT-GUIDE)** - Production deployment
  - Preview environment testing
  - Production deployment procedures
  - Environment variable management
  - Post-deployment validation

- **[Deployment Safety](Docs/guides/DEPLOYMENT-SAFETY)** - Safety protocols
  - Pre-deployment checklist
  - Rollback procedures
  - Common deployment issues

### **Specialized Guides**
- **[Database Development Workflow](Docs/guides/OPTIMIZED-DATABASE-DEVELOPMENT-WORKFLOW)** - Database best practices
- **[Playwright Integration](Docs/guides/PLAYWRIGHT-INTEGRATION-GUIDE)** - Automated testing setup
- **[Vercel Preview Auth](Docs/guides/VERCEL-PREVIEW-AUTH-SETUP)** - Preview environment security

---

## 🔧 Operational Runbooks

### **Emergency Procedures**
- **[Emergency Deployment](Docs/runbooks/emergency-deployment-procedures)** - Incident response
  - Critical bug fixes
  - Hotfix procedures
  - Rollback protocols

- **[Blank Screen Troubleshooting](Docs/runbooks/blank-screen-troubleshooting)** - Common production issue

### **Environment Management**
- **[Environment Setup Automation](Docs/runbooks/environment-setup-automation)** - Team onboarding
- **[Database Environment Management](Docs/runbooks/database-environment-management)** - Neon branching
- **[Vercel Deployment Troubleshooting](Docs/runbooks/vercel-deployment-troubleshooting)** - Common deployment issues

### **Performance & Optimization**
- **[Production Optimization](Docs/runbooks/production-optimization)** - Performance tuning
- **[Cache Busting](Docs/runbooks/cache-busting-implementation-guide)** - Asset invalidation
- **[Node.js Migration](Docs/runbooks/nodejs-migration-checklist)** - LTS upgrades

---

## 🔬 Technical Analysis & Reports

### **Architecture & Patterns**
- **[Development Patterns Analysis](Docs/reports/DEVELOPMENT-PATTERNS-ANALYSIS)** - Code quality review
- **[Database Stability Analysis](Docs/reports/DATABASE-STABILITY-ANALYSIS)** - Schema stability assessment
- **[Dual API Mitigation](Docs/architecture/DUAL-API-MITIGATION-STRATEGIES)** - localhost vs production API sync

### **Testing & Quality**
- **[Testing CI/CD Stack Analysis](Docs/reports/TESTING-CI-CD-STACK-ANALYSIS)** - QA infrastructure
- **[Code Quality Summary](Docs/reports/CODE-QUALITY-SUMMARY)** - Linting and standards
- **[Technical Debt Report](Docs/reports/TECHNICAL-DEBT-REPORT)** - Maintenance priorities

---

## 📊 Technical Specifications

### **Current Production Stack**
- **Frontend**: React 18.3.1 + Vite + Material-UI 6.0.1
- **Backend**: Vercel Edge Functions (Node.js 20.x)
- **Database**: Neon PostgreSQL (serverless)
- **Maps**: Leaflet 1.9.4
- **Weather**: OpenWeather API v2.5
- **Caching**: Redis/Upstash
- **Deployment**: Vercel platform

### **Performance Metrics**
- **API Response**: ~300ms average (comprehensive POIs)
- **Page Load**: Sub-1s with CDN delivery
- **Cache Hit Rate**: Redis operational
- **Database**: PostGIS-optimized geographic queries

---

## 🔗 Related Documentation

### **Business Context**
- **[Business Documentation Hub](Business-Documentation-Hub)** - Strategy and market research
- **[Executive Summary](Executive-Summary-Quick)** - Investment opportunity overview

### **Project Management**
- **[Project Management Hub](Project-Management-Hub)** - Governance and processes
- **[GitHub Project Board](https://github.com/orgs/PrairieAster-Ai/projects/2)** - Active development tracking

### **External Resources**
- **[GitHub Repository](https://github.com/PrairieAster-Ai/nearest-nice-weather)** - Source code
- **[Live Application](https://www.nearestniceweather.com)** - Production deployment
- **[Preview Environment](https://p.nearestniceweather.com)** - Testing environment

---

## 🗺️ Navigation

**[← Home](Home)** | **[← Business Hub](Business-Documentation-Hub)** | **[Project Hub →](Project-Management-Hub)**

---

*Last updated October 2025. Technical documentation reflects production-deployed architecture with comprehensive POI locations operational.*

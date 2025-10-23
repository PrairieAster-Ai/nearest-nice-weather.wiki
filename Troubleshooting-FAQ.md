# Troubleshooting FAQ - Nearest Nice Weather

**Last Updated**: October 23, 2025
**Purpose**: Quick solutions to common development environment issues

---

## 🤖 Get Instant Help with Claude AI

Before diving into manual troubleshooting, try asking Claude Code:

```
💬 "My npm install is failing with permission errors, how do I fix it?"
💬 "Port 3001 is already in use, help me resolve this"
💬 "I'm getting database connection errors, diagnose the issue"
💬 "The tests are failing, help me understand why"
💬 "My build is failing with TypeScript errors, fix them"
```

**How to Get Better Help from Claude**:
1. **Include the full error message** - Copy/paste the entire error output
2. **Share what you've tried** - "I already tried X and Y"
3. **Provide context** - "This happened after I did X"
4. **Ask for explanation** - "Why did this error occur?"

**Example Effective Prompt**:
```
💬 "I'm getting this error when running npm start:
[paste full error]

I've already tried:
- Running npm install
- Checking my Node version (it's 20.18.0)
- Restarting my computer

What should I try next?"
```

---

## 🚨 Quick Diagnostic Checklist

Before diving into specific issues, run through this checklist:

```bash
# 1. Check Node.js version
node --version  # Should be v20.18.0+

# 2. Check npm version
npm --version   # Should be v10.8.0+

# 3. Check if dependencies are installed
ls node_modules  # Should show many directories

# 4. Check if .env file exists
cat .env  # Should show DATABASE_URL and other variables

# 5. Check if ports are available
lsof -i :3001  # Should be empty (or show your dev server)
lsof -i :4000  # Should be empty (or show your API server)

# 6. Run comprehensive health check
./scripts/environment-validation.sh localhost
```

---

## 🔧 Environment Setup Issues

### Issue: `npm install` fails with permission errors

**Symptoms**:
```
EACCES: permission denied, access '/usr/local/lib/node_modules'
```

**Solution**:
```bash
# Use Node Version Manager (recommended)
# Install nvm if not already installed
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install and use Node 20 LTS
nvm install 20
nvm use 20

# Retry installation
npm install
```

---

### Issue: `.env` file not found or missing variables

**Symptoms**:
- Database connection errors
- `DATABASE_URL is not defined`
- API returns 500 errors

**Solution**:
```bash
# 1. Copy the template
cp .env.example .env

# 2. Edit .env with your credentials
nano .env

# Required variables:
# DATABASE_URL=postgresql://username:password@hostname/database
# OPENWEATHER_API_KEY=your_api_key_here (optional for development)

# 3. Verify the file exists
cat .env
```

---

### Issue: Wrong Node.js version

**Symptoms**:
- Build errors mentioning ES modules
- `ERR_REQUIRE_ESM` errors
- Package compatibility issues

**Solution**:
```bash
# Check current version
node --version

# If not 20.x, install correct version
nvm install 20
nvm use 20
nvm alias default 20

# Verify
node --version  # Should show v20.18.0 or higher

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 🌐 Port Conflicts

### Issue: Port 3001 or 4000 already in use

**Symptoms**:
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Solution Option 1 - Kill the conflicting process**:
```bash
# Find what's using the port
lsof -i :3001
lsof -i :4000

# Kill the process (replace PID with actual process ID)
kill -9 <PID>

# Or use fuser (Linux)
fuser -k 3001/tcp
fuser -k 4000/tcp
```

**Solution Option 2 - Use different ports**:
```bash
# Set custom port
export DEV_PORT=3002
npm run dev
```

---

## 🗄️ Database Connection Errors

### Issue: Cannot connect to database

**Symptoms**:
- `Connection refused`
- `ENOTFOUND` errors
- `password authentication failed`

**Solution**:
```bash
# 1. Verify DATABASE_URL format
# Correct: postgresql://username:password@hostname/database?sslmode=require
# Check your .env file

# 2. Test connection with psql
psql "$DATABASE_URL" -c "SELECT 1;"

# 3. Common issues:
# - Missing ?sslmode=require at end (required for Neon)
# - Wrong password (check Neon dashboard)
# - Wrong database name (should be neondb or your branch name)
# - Network issues (check VPN/firewall)

# 4. Get fresh connection string from Neon dashboard:
# https://console.neon.tech/ → Your Project → Connection Details
```

---

### Issue: Database schema not found

**Symptoms**:
- `relation "poi_locations" does not exist`
- Empty results from API

**Solution**:
```bash
# Check if tables exist
psql "$DATABASE_URL" -c "\dt"

# If tables are missing, you need to run migrations or seed data
# Contact team lead for access to production data export

# Verify correct environment (localhost should use dev branch)
echo $DATABASE_URL  # Should point to Neon dev branch
```

---

## 🧪 Test Failures

### Issue: Playwright tests fail to start

**Symptoms**:
```
browserType.launch: Executable doesn't exist
```

**Solution**:
```bash
# Install Playwright browsers
npx playwright install

# Install system dependencies (Linux)
npx playwright install-deps

# Run tests
npm run test:smoke
```

---

### Issue: Tests fail due to localhost not running

**Symptoms**:
- `net::ERR_CONNECTION_REFUSED`
- Tests timeout waiting for localhost

**Solution**:
```bash
# 1. Start development environment first
npm start

# 2. Wait for health checks to pass
# Look for: "✅ Frontend ready" and "✅ API ready"

# 3. In another terminal, run tests
npm run test:smoke

# Or specify base URL
PLAYWRIGHT_BASE_URL=http://localhost:3001 npm run test
```

---

## 🏗️ Build Issues

### Issue: Vite build fails with TypeScript errors

**Symptoms**:
- Type errors during `npm run build`
- `Cannot find module` errors

**Solution**:
```bash
# 1. Verify TypeScript version
npm list typescript

# 2. Clear TypeScript cache
rm -rf apps/web/node_modules/.vite
rm -rf apps/web/dist

# 3. Rebuild
cd apps/web
npm run build

# 4. If still failing, check tsconfig.json
cat tsconfig.json
```

---

## 🚀 Deployment Issues

### Issue: Preview deployment shows blank screen

**Symptoms**:
- Production URL loads but shows nothing
- Console shows 404 for assets

**Solution**:
```bash
# 1. Check if POI data exists in preview environment
curl -s "https://p.nearestniceweather.com/api/poi-locations?limit=1" | jq .

# 2. Run blank screen diagnostic
./scripts/blank-screen-diagnostic.sh preview

# 3. Check Vercel logs
vercel logs

# 4. See detailed troubleshooting:
# https://github.com/PrairieAster-Ai/nearest-nice-weather/wiki/Docs/runbooks/blank-screen-troubleshooting
```

---

### Issue: API endpoints return 404 on Vercel

**Symptoms**:
- `/api/health` works on localhost but 404 on preview
- Vercel deployment succeeds but API broken

**Solution**:
```bash
# Verify API files are in correct location
ls apps/web/api/*.js

# Should see:
# - poi-locations-with-weather.js
# - poi-locations.js  
# - feedback.js
# - health.js

# Check Vercel project settings:
# - Root Directory: apps/web
# - Build Command: npm run build
# - Output Directory: dist
```

---

## 🐛 Common Errors

### Error: `MODULE_NOT_FOUND`

**Solution**:
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install

# If in monorepo workspace:
npm install --workspaces
```

---

### Error: `CORS policy` errors in browser

**Solution**:
This usually means the API server isn't running or is on wrong port.

```bash
# 1. Check if API is running
curl http://localhost:4000/api/health

# 2. If not running, start it
npm run dev:api

# 3. Verify frontend proxy config in vite.config.ts
# Should proxy /api to localhost:4000
```

---

### Error: `Cannot read property of undefined`

**Typical Cause**: API returned unexpected data structure

**Solution**:
```bash
# 1. Check API response structure
curl http://localhost:4000/api/poi-locations-with-weather?limit=1 | jq .

# 2. Verify expected structure matches code
# See apps/web/api/poi-locations-with-weather.js for schema

# 3. Check browser console for actual error details
```

---

## 🆘 Still Stuck?

### Comprehensive Health Check

Run the full diagnostic suite:
```bash
./scripts/comprehensive-health-check.sh localhost
```

This checks:
- Node/npm versions
- Port availability
- Database connectivity
- API responsiveness
- Frontend loading
- Common misconfigurations

### Get Help

1. **Check existing issues**: [GitHub Issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues)
2. **Review runbooks**: [Docs/runbooks/](Docs/runbooks/)
3. **Emergency procedures**: [Emergency Deployment Runbook](Docs/runbooks/emergency-deployment-procedures)

### Report a New Issue

If your problem isn't listed here:

1. Collect diagnostic information:
```bash
# System info
node --version
npm --version
git --version
cat .env | grep -v PASSWORD  # Don't include passwords!

# Error logs
npm run dev 2>&1 | tee error.log
```

2. Create a GitHub issue with:
   - Description of the problem
   - Steps to reproduce
   - Error messages
   - System information
   - What you've already tried

---

**Quick Links**:
- [Developer Quick Start](Developer-Quick-Start) - Complete setup guide
- [Architecture Overview](Architecture-Overview) - System design
- [Runbooks](Docs/runbooks/) - Detailed operational procedures
- [GitHub Issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues) - Report problems

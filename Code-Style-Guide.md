# Code Style Guide - Nearest Nice Weather

**Last Updated**: October 23, 2025
**Purpose**: Coding standards and best practices enforced by automated tools

---

## 🤖 Accelerate Code Quality with Claude AI

Claude Code can help you write clean, consistent code that passes all quality checks:

### Code Review & Style Compliance
```
💬 "Review my code changes for style guide compliance"
💬 "Help me fix these ESLint errors: [paste errors]"
💬 "Make sure my TypeScript types are correct"
💬 "Check if my code follows the project's naming conventions"
```

### Writing Quality Code
```
💬 "Write a new React component that follows our style guide"
💬 "Add TypeScript types to this existing code"
💬 "Refactor this code to follow best practices"
💬 "Help me organize these imports according to the style guide"
```

### Testing & Quality Gates
```
💬 "Write tests for this component following our patterns"
💬 "Fix TypeScript compilation errors"
💬 "Why is ESLint complaining about this code?"
💬 "Run the quality checks and fix any issues"
```

### Learning & Understanding
```
💬 "Explain why this ESLint rule exists"
💬 "Show me examples of good vs bad code for [pattern]"
💬 "What's the correct way to handle unused parameters?"
💬 "Walk me through the commit message format"
```

**Pro Tip**: Claude Code understands the entire codebase and can show you existing examples of correct patterns. Ask for examples from the codebase before writing new code.

---

## 🎯 Overview

This project uses automated tools to enforce code quality:
- **ESLint**: JavaScript/TypeScript linting
- **TypeScript**: Static type checking  
- **Prettier** (via editor): Code formatting

**Philosophy**: Code quality is enforced by tests, not opinions. If it passes CI/CD, it's acceptable.

---

## ⚙️ Automated Enforcement

### Running Quality Checks

```bash
# Check everything before committing
npm run test        # Run all tests
npm run build       # TypeScript type check
cd apps/web && npm run lint  # ESLint

# Auto-fix issues
cd apps/web && npm run lint --fix
```

### CI/CD Quality Gates

All PRs must pass:
1. ✅ TypeScript compilation (`npm run build`)
2. ✅ ESLint rules (`npm run lint`)
3. ✅ Test suite (`npm run test`)
4. ✅ Playwright browser tests (smoke tests)

---

## 📁 Project Structure

### Directory Organization

```
nearest-nice-weather/
├── apps/
│   └── web/              # Frontend React application
│       ├── api/          # Vercel serverless functions (PRODUCTION)
│       ├── src/
│       │   ├── components/   # Reusable React components
│       │   ├── hooks/        # Custom React hooks
│       │   ├── utils/        # Utility functions
│       │   └── App.tsx       # Main application
│       ├── public/       # Static assets
│       └── tests/        # Playwright tests
├── dev-api-server.js     # Express API (LOCALHOST only)
├── scripts/              # Build and deployment scripts
└── tests/                # Backend tests
```

### File Naming Conventions

```
React Components:     PascalCase.tsx       (e.g., MapContainer.tsx)
React Hooks:          camelCase.ts/tsx     (e.g., useWeatherData.ts)
Utilities:            camelCase.ts         (e.g., formatDate.ts)
API Endpoints:        kebab-case.js        (e.g., poi-locations.js)
Test Files:           *.spec.ts            (e.g., map.spec.ts)
Configuration:        kebab-case.js/json   (e.g., eslint.config.js)
```

---

## 📝 TypeScript Configuration

### Current Settings (`apps/web/tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "jsx": "react-jsx"
  }
}
```

### TypeScript Rules

**Enforced by Compiler**:
- ✅ Strict mode enabled (strict type checking)
- ✅ No unused locals or parameters
- ✅ No fallthrough cases in switch statements

**What This Means**:
```typescript
// ❌ Bad - unused variable
const unusedVar = 123;

// ✅ Good - prefix with underscore if intentionally unused
const _unusedVar = 123;

// ❌ Bad - implicit any
function process(data) {
  return data.map(x => x.value);
}

// ✅ Good - explicit types
function process(data: DataItem[]): number[] {
  return data.map(x => x.value);
}
```

---

## 🔧 ESLint Configuration

### Current Rules (`apps/web/eslint.config.js`)

```javascript
{
  plugins: ['react-hooks', 'react-refresh', '@typescript-eslint'],
  rules: {
    // React Hooks rules (from plugin)
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    
    // React Fast Refresh
    'react-refresh/only-export-components': 'warn',
    
    // TypeScript
    '@typescript-eslint/no-unused-vars': ['warn', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      ignoreRestSiblings: true
    }]
  }
}
```

### Key ESLint Rules

**React Hooks**:
```typescript
// ❌ Bad - hooks called conditionally
if (condition) {
  const [state, setState] = useState(0);
}

// ✅ Good - hooks at top level
const [state, setState] = useState(0);
if (condition) {
  // use state here
}

// ⚠️ Warning - missing dependency
useEffect(() => {
  fetchData(userId);
}, []); // Should include userId

// ✅ Good - all dependencies listed
useEffect(() => {
  fetchData(userId);
}, [userId]);
```

**Unused Variables**:
```typescript
// ⚠️ Warning - unused variable
const unusedValue = getData();

// ✅ Good - prefix with underscore
const _unusedValue = getData();

// ✅ Good - actually use it
const value = getData();
console.log(value);
```

---

## 🎨 Code Style Patterns

### React Components

**Functional Components (Preferred)**:
```typescript
// ✅ Good - functional component with TypeScript
interface MapContainerProps {
  center: [number, number];
  zoom: number;
  markers: MarkerData[];
}

export function MapContainer({ center, zoom, markers }: MapContainerProps) {
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);
  
  useEffect(() => {
    // Setup map
  }, [center, zoom]);
  
  return (
    <div className="map-container">
      {/* Map content */}
    </div>
  );
}
```

**Component Organization**:
```typescript
// 1. Imports
import { useState, useEffect } from 'react';
import { ComponentProps } from './types';

// 2. Types/Interfaces
interface Props {
  // ...
}

// 3. Component
export function Component({ prop1, prop2 }: Props) {
  // 4. State hooks
  const [state, setState] = useState();
  
  // 5. Effect hooks
  useEffect(() => {
    // ...
  }, []);
  
  // 6. Event handlers
  const handleClick = () => {
    // ...
  };
  
  // 7. Render
  return (
    // ...
  );
}
```

### Custom Hooks

```typescript
// ✅ Good - custom hook pattern
export function useWeatherData(locationId: string) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  useEffect(() => {
    let cancelled = false;
    
    async function fetchData() {
      try {
        const response = await fetch(`/api/weather/${locationId}`);
        const json = await response.json();
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error);
          setLoading(false);
        }
      }
    }
    
    fetchData();
    return () => { cancelled = true; };
  }, [locationId]);
  
  return { data, loading, error };
}
```

### API Endpoints (Vercel Functions)

```javascript
// ✅ Good - Vercel serverless function pattern
export default async function handler(req, res) {
  // 1. Validate method
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  // 2. Extract and validate parameters
  const { limit = 10, offset = 0 } = req.query;
  
  // 3. Database query
  try {
    const results = await db.query('SELECT * FROM poi_locations LIMIT $1 OFFSET $2', [limit, offset]);
    
    // 4. Return response
    return res.status(200).json({
      data: results.rows,
      count: results.rows.length
    });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
```

---

## 🧪 Testing Standards

### Test File Structure

```typescript
// poi-locations.spec.ts
import { test, expect } from '@playwright/test';

test.describe('POI Locations', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
  
  test('displays POI markers on map', async ({ page }) => {
    // Arrange - setup is in beforeEach
    
    // Act - perform action
    await page.waitForSelector('.leaflet-marker');
    
    // Assert - verify result
    const markers = await page.locator('.leaflet-marker').count();
    expect(markers).toBeGreaterThan(0);
  });
});
```

### Test Naming

```typescript
// ✅ Good - descriptive test names
test('displays error message when API fails');
test('filters POIs by distance when user changes slider');
test('updates weather data every 5 minutes');

// ❌ Bad - vague test names
test('it works');
test('test1');
test('checks stuff');
```

---

## 💡 Best Practices

### Error Handling

```typescript
// ✅ Good - comprehensive error handling
async function fetchPOIData() {
  try {
    const response = await fetch('/api/poi-locations');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch POI data:', error);
    // Show user-friendly error
    return { error: 'Failed to load locations. Please try again.' };
  }
}
```

### Async/Await

```typescript
// ✅ Good - async/await (preferred)
async function loadData() {
  const result = await fetchData();
  return processResult(result);
}

// ⚠️ Acceptable - promises (if needed)
function loadData() {
  return fetchData()
    .then(result => processResult(result));
}
```

### State Management

```typescript
// ✅ Good - useState for component state
const [count, setCount] = useState(0);

// ✅ Good - useReducer for complex state
const [state, dispatch] = useReducer(reducer, initialState);

// Note: No global state management (Redux, etc.) in this project
// Component state + props is sufficient
```

---

## 🚫 Anti-Patterns to Avoid

### Don't: Mutate State Directly

```typescript
// ❌ Bad
state.items.push(newItem);
setState(state);

// ✅ Good
setState({
  ...state,
  items: [...state.items, newItem]
});
```

### Don't: Use `any` Type

```typescript
// ❌ Bad
function process(data: any) {
  return data.map(x => x.value);
}

// ✅ Good
interface DataItem {
  value: number;
}

function process(data: DataItem[]): number[] {
  return data.map(x => x.value);
}
```

### Don't: Ignore ESLint Warnings

```typescript
// ❌ Bad - disabling rules
/* eslint-disable */
const unused = 123;

// ✅ Good - fix the issue
// Remove unused variables or prefix with _
```

---

## 🔍 Code Review Checklist

Before submitting a PR, verify:

**Automated Checks**:
- [ ] `npm run build` succeeds (no TypeScript errors)
- [ ] `npm run test` passes (all tests green)
- [ ] `cd apps/web && npm run lint` passes (no ESLint errors)

**Manual Checks**:
- [ ] Code follows patterns shown in this guide
- [ ] New code has tests
- [ ] Console shows no errors when running locally
- [ ] Changes work in Chrome and Firefox
- [ ] Mobile responsive (if UI change)

**Documentation**:
- [ ] Updated relevant docs (if needed)
- [ ] Added JSDoc comments for complex functions
- [ ] PR description explains what/why

---

## 📚 Additional Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [ESLint Rules](https://eslint.org/docs/latest/rules/)
- [React Hooks Best Practices](https://react.dev/reference/react)

---

**Quick Links**:
- [Developer Quick Start](Developer-Quick-Start) - Setup guide
- [First Contribution Guide](First-Contribution-Guide) - Make your first PR
- [Troubleshooting FAQ](Troubleshooting-FAQ) - Common issues
- [Architecture Overview](Architecture-Overview) - System design

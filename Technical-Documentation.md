# Technical Documentation

## Quick Links
- [Architecture Overview](Architecture-Overview)
- [API Reference](https://github.com/PrairieAster-Ai/nearest-nice-weather/tree/main/apps/web/api)
- [Database Schema](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/application/database)

## Development Setup
See the main [README](https://github.com/PrairieAster-Ai/nearest-nice-weather#readme) for setup instructions.

## Key Technologies
- **Frontend**: React + Vite + Material-UI
- **Backend**: Vercel Serverless Functions
- **Database**: Neon PostgreSQL (PostGIS)
- **Deployment**: Vercel

## Environment Configuration
- `DATABASE_URL`: Neon PostgreSQL connection
- `GITHUB_PERSONAL_ACCESS_TOKEN`: GitHub API access

## Testing
- Playwright for E2E testing
- Vitest for unit tests
- GitHub Actions for CI/CD
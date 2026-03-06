# AI-Powered Parental Monitoring Platform

## Phase 1 — System Architecture Diagram

```mermaid
flowchart LR
  A[Android Child App] -->|/device/location /device/app-usage| B[Backend API - Express TS]
  C[Parent Dashboard - Next.js] -->|/auth /parent/*| B
  B <--> D[(PostgreSQL via Prisma)]
  B <--> E[(Redis)]
  B <--> F[Socket.io Realtime Gateway]
  B -->|/risk_score| G[AI Service - FastAPI]
  H[Nginx] --> B
  H --> C
```

## Phase 2 — Folder Structure

```text
.
├── backend/               # TypeScript Express API + Prisma + Socket.io
├── dashboard/             # Next.js parent dashboard
├── android-child/         # Kotlin child monitoring app
├── ai-service/            # Python FastAPI AI risk engine
├── infra/nginx/           # Reverse proxy config
├── docs/                  # Deployment/ops docs
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## Run Locally

```bash
docker compose up --build
```

Endpoints:
- Dashboard: `http://localhost:3000`
- Backend API: `http://localhost:4000`
- AI service: `http://localhost:8000`
- Gateway: `http://localhost:8080`

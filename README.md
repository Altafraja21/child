# AI-Powered Parental Monitoring Platform

Production-ready monorepo scaffold for a parental monitoring ecosystem:

1. **Backend API** (Node.js/Express/PostgreSQL/Redis/Socket.io)
2. **AI Risk Detection Engine** (Node.js worker-style service)
3. **Parent Dashboard** (Next.js + Tailwind)
4. **Child Android App** (Kotlin foreground monitoring service)
5. **Infrastructure** (Docker, Nginx, CI)

## Folder Structure

```text
.
├── backend
├── ai-engine
├── dashboard
├── android-child
├── infra
├── docs
└── .github/workflows
```

## Quick Start

1. Copy env files:
   - `cp backend/.env.example backend/.env`
   - `cp ai-engine/.env.example ai-engine/.env`
   - `cp dashboard/.env.example dashboard/.env.local`
2. Start with Docker:

```bash
docker compose up --build
```

3. Access:
   - Backend: `http://localhost:4000`
   - Dashboard: `http://localhost:3000`
   - Nginx Gateway: `http://localhost:8080`

See `docs/deployment.md` for deployment details.

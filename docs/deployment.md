# Deployment Guide (Docker + Kubernetes Ready)

## Local
```bash
docker compose up --build
```

## Security Controls
- JWT authentication + RBAC on protected APIs.
- Input validation (Zod/FastAPI Pydantic).
- Rate limiting at API layer.
- Helmet security headers.
- Env-based secret loading (replace `.env.example` in production).

## Production Recommendations
1. Put Nginx behind TLS ingress (e.g., AWS ALB / Cloudflare / cert-manager).
2. Use managed Postgres and Redis.
3. Store secrets in vault/secret manager.
4. Run Prisma migrations in CD prior to rolling backend.
5. Deploy backend/dashboard/ai-service as separate Kubernetes deployments.
6. Add HPA and readiness/liveness probes.

## Component Runs
- Backend: `cd backend && npm install && npm run dev`
- Dashboard: `cd dashboard && npm install && npm run dev`
- AI Service: `cd ai-service && pip install -r requirements.txt && uvicorn app.main:app --reload`
- Android: Open `android-child` in Android Studio and run on physical device.

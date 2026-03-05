# Deployment Guide

## Local Deployment

```bash
docker compose up --build
```

## Production Recommendations

1. Place services behind managed TLS ingress.
2. Use secret manager for JWT and DB credentials.
3. Enable DB migrations in release pipeline.
4. Configure autoscaling for backend and dashboard.
5. Add observability stack (Prometheus/Grafana + centralized logs).

## Running Individual Components

### Backend
```bash
cd backend
npm install
npm run dev
```

### AI Engine
```bash
cd ai-engine
npm install
npm start
```

### Dashboard
```bash
cd dashboard
npm install
npm run dev
```

### Android App
Open `android-child` in Android Studio and run on a device with usage access + location permissions granted.

# SafeWatch - Personal Security Platform

SafeWatch is a full-stack personal security platform that connects civilians in distress to security officers in real time.

## Architecture

- **Mobile App** (`packages/mobile/`) - React Native + Expo
- **Backend API** (`packages/backend/apps/api/`) - NestJS REST API
- **WebSocket Gateway** (`packages/backend/apps/ws-gateway/`) - Real-time event streaming
- **Officer Dashboard** (`packages/dashboard/`) - Next.js web app
- **Shared Types** (`packages/shared/`) - Cross-platform TypeScript types
- **Infrastructure** (`infra/`) - Terraform, K8s, Helm charts

## Quick Start

```bash
# Install dependencies
pnpm install

# Start infrastructure (Postgres + Redis)
pnpm docker:up

# Run database migrations
pnpm prisma:migrate

# Seed billing plans
pnpm prisma:seed

# Start backend API
pnpm dev:api

# Start WebSocket Gateway
pnpm dev:ws

# Start Officer Dashboard
pnpm dev:dashboard

# Start Mobile App
pnpm dev:mobile
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile | React Native 0.74 + Expo SDK 51 |
| Backend | NestJS 10 + TypeScript |
| Database | PostgreSQL 16 + PostGIS |
| Cache | Redis 7 (Redis Stack) |
| Dashboard | Next.js 14 (App Router) |
| Maps | MapLibre GL + deck.gl |
| VoIP | WebRTC + Twilio fallback |
| Billing | Stripe + RevenueCat |
| CI/CD | GitHub Actions + EAS Build |
| Infrastructure | AWS EKS + Terraform |

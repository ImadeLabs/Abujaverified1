# AbujaVerified

A production-ready multi-tenant SaaS for verified Abuja property listings.

## Project Structure

- `apps/api`: NestJS Backend (Port 3000)
- `apps/web`: Next.js Frontend (Port 3001)

## Prerequisites

- Node.js >= 18
- Docker (for PostgreSQL)
- npm or pnpm

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Database**
   ```bash
   docker-compose up -d
   ```
   *Note: If you don't have Docker, you need a local Postgres instance running on port 5432.*

3. **Database Migration & Seeding**
   ```bash
   cd apps/api
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

4. **Run Development Server**
   ```bash
   turbo dev
   # OR
   npm run dev
   ```

## Key Features

- **Public Site**: Video-first property feed.
- **Admin Dashboard**: Manage listings, leads, and internal agents.
- **WhatsApp Integration**: Ingests media from WhatsApp (simulated via `POST /webhooks/whatsapp`).

## Simulation Steps

To simulate a WhatsApp media upload:
1. Start the backend (`npm run dev` in `apps/api`).
2. Login as Admin (`admin@abujaverified.com` / `admin123`).
3. Use Postman or curl to simulate a webhook:
   ```bash
   curl -X POST http://localhost:3000/webhooks/whatsapp \
     -H "Content-Type: application/json" \
     -d '{ "entry": [ { "changes": [ { "value": { "messages": [ { "type": "image", "image": { "id": "123", "caption": "Luxury Flat" } } ] } } ] } ] }'
   ```
4. Check the Admin "Inbox" to see the new draft listing.

## Environment Variables

See `apps/api/.env` for backend configuration.

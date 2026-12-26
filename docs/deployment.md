# Deployment Guide (Vercel + Railway)

1. **Frontend (Vercel):**
   - Framework Preset: Next.js
   - Environment Variable (Non-secret only): `NEXT_PUBLIC_API_URL=https://<railway-api-domain>`
2. **Backend API (Railway):**
   - Start Command: `tsx apps/api/src/server.ts`
   - Health Check: `/health`
   - Environment Variables: `DATABASE_URL`, `FRONTEND_URL`, `SESSION_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, `GOOGLE_TOKEN_ENCRYPTION_KEY`, `MAX_UPLOAD_BYTES`
3. **Database (Railway PostgreSQL):**
   - Schema: `prisma/schema.prisma`
   - ห้าม Commit `.env` หรือ Secrets ลง Git

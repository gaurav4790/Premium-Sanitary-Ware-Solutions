# Deploy Sagulware to Vercel

SQLite does not work on Vercel (serverless, no persistent disk). This project uses **PostgreSQL** in production.

## Step 1: Create a PostgreSQL database

Choose one free option:

### Option A — Neon (recommended)

1. Go to [https://neon.tech](https://neon.tech) and create a free account.
2. Create a new project (e.g. `sagulware`).
3. Copy the **connection string** (pooled or direct). It looks like:
   ```
   postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
   ```

### Option B — Vercel Postgres

1. In the [Vercel Dashboard](https://vercel.com/dashboard), open **Storage**.
2. Create **Postgres** and connect it to your project.
3. Vercel will inject `POSTGRES_URL` — map it to `DATABASE_URL` in environment variables.

## Step 2: Push code to GitHub

```bash
git init
git add .
git commit -m "Prepare Sagulware for Vercel deployment"
```

Create a repo on GitHub, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/sagulware-website.git
git branch -M main
git push -u origin main
```

## Step 3: Import project on Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new).
2. Import your GitHub repository.
3. Framework should auto-detect **Next.js**.
4. Add these **Environment Variables**:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Your PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Random string (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | `https://your-project.vercel.app` (update after first deploy) |
| `ADMIN_EMAIL` | `admin@sagulware.com` |
| `ADMIN_PASSWORD` | A strong password |

5. Click **Deploy**.

The build runs `prisma migrate deploy` automatically to create database tables.

## Step 4: Seed production data (one time)

After the first successful deploy, seed categories, products, and admin user from your machine:

```bash
DATABASE_URL="your-production-postgres-url" \
ADMIN_EMAIL="admin@sagulware.com" \
ADMIN_PASSWORD="your-admin-password" \
npx prisma db seed
```

Or use Neon SQL editor / Prisma Studio with the production `DATABASE_URL`.

## Step 5: Update NEXTAUTH_URL

After Vercel assigns your domain:

1. Vercel Dashboard → Project → **Settings** → **Environment Variables**
2. Set `NEXTAUTH_URL` to `https://your-actual-domain.vercel.app`
3. **Redeploy** the project

## Local development with PostgreSQL

Update your local `.env` to use the same Neon database (or a separate Neon branch):

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="local-dev-secret"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_EMAIL="admin@sagulware.com"
ADMIN_PASSWORD="admin123"
```

Then run:

```bash
npx prisma migrate deploy
npm run db:seed
npm run dev
```

## Deploy via Vercel CLI (alternative)

```bash
npm i -g vercel
vercel login
vercel link
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL
vercel env add ADMIN_EMAIL
vercel env add ADMIN_PASSWORD
vercel --prod
```

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails at `prisma migrate deploy` | Check `DATABASE_URL` is set and reachable from Vercel |
| Admin login fails | Re-run seed with correct `ADMIN_EMAIL` / `ADMIN_PASSWORD` |
| Auth redirect errors | Ensure `NEXTAUTH_URL` matches your live Vercel URL exactly |
| Empty product pages | Run `npx prisma db seed` against production database |
| Images not loading | Unsplash URLs are allowed in `next.config.ts` |

## Custom domain

1. Vercel → Project → **Settings** → **Domains**
2. Add your domain and follow DNS instructions
3. Update `NEXTAUTH_URL` to `https://yourdomain.com` and redeploy

# Production Deployment Guide for DeeJaySpace

This guide outlines the steps to deploy DeeJaySpace to a production environment.

## 1. Prerequisites

- **Git Repository**: Ensure your code is pushed to a remote repository (GitHub, GitLab, etc.).
- **Hosting Platform**: A Node.js compatible hosting platform (Vercel, Railway, DigitalOcean, or "DeeJaySpace" internal platform).
- **Database**: A production-ready database.
  - **IMPORTANT**: The current configuration uses SQLite (`file:./dev.db`). For serverless deployments (like Vercel), you **MUST** switch to a persistent database provider like PostgreSQL (Neon, Supabase) or MySQL (PlanetScale).
  - If deploying to a VPS with persistent storage, SQLite is acceptable but not recommended for high concurrency.

## 2. Environment Variables

Configure the following environment variables in your production environment settings.

### Core
- `DATABASE_URL`: Connection string for your database (e.g., `postgresql://user:pass@host:5432/db`).
- `NEXTAUTH_URL`: The canonical URL of your production site (e.g., `https://deejayspace.com`).
- `NEXTAUTH_SECRET`: A random string used to hash tokens. Generate one with `openssl rand -base64 32`.
- `APP_BASE_URL`: Same as `NEXTAUTH_URL`.

### Authentication (Google OAuth)
- `GOOGLE_CLIENT_ID`: From Google Cloud Console.
- `GOOGLE_CLIENT_SECRET`: From Google Cloud Console.

### AI Services
- `GEMINI_API_KEY`: Google Gemini API Key.

### Email Service (SMTP)
- `SMTP_HOST`: e.g., `smtp.gmail.com` or `smtp.sendgrid.net`.
- `SMTP_PORT`: Usually `587` (TLS) or `465` (SSL).
- `SMTP_SECURE`: `true` or `false`.
- `SMTP_USER`: SMTP username.
- `SMTP_PASS`: SMTP password.
- `SMTP_FROM`: e.g., `"DeeJaySpace" <noreply@deejayspace.com>`.

### Payments (Razorpay)
- `RAZORPAY_KEY_ID`: Production Key ID.
- `RAZORPAY_KEY_SECRET`: Production Key Secret.

## 3. Deployment Steps

### Option A: Deploying to Vercel (Recommended)

1.  **Connect Git**: Log in to Vercel and "Add New Project". Import your Git repository.
2.  **Configure Project**:
    - Framework Preset: Next.js
    - Root Directory: `./`
3.  **Environment Variables**: Copy-paste the variables from Section 2 into the Vercel dashboard.
4.  **Database Migration**:
    - If using Postgres/MySQL, update `prisma/schema.prisma`:
      ```prisma
      datasource db {
        provider = "postgresql" // or "mysql"
        url      = env("DATABASE_URL")
      }
      ```
    - Run `npx prisma generate` locally and commit.
    - In Vercel Build Command, use: `npx prisma db push && next build` (or run migrations manually).
5.  **Deploy**: Click "Deploy".

### Option B: Deploying to Generic Node.js Host (VPS / "DeeJaySpace")

1.  **Clone Repository**: `git clone <repo-url>`
2.  **Install Dependencies**: `npm install --production`
3.  **Setup Env**: Create a `.env` file with the variables.
4.  **Build**: `npm run build`
5.  **Start**: `npm start`
    - Use a process manager like PM2: `pm2 start npm --name "deejayspace" -- start`

## 4. Verification

After deployment, perform the following checks:

1.  **Homepage**: Load the site. It should render without errors.
2.  **Authentication**: Try logging in with Google and Email/Password.
3.  **AI Builder**: Try generating a site. This verifies `GEMINI_API_KEY`.
4.  **Email**: Register a new user. Verify the welcome email is received (verifies SMTP).
5.  **Payments**: Initiate a dummy payment (if in test mode) or check the UI (verifies Razorpay).

## 5. Troubleshooting

- **Build Fails**: Check the build logs. Ensure all dependencies are installed.
- **Database Errors**: Verify `DATABASE_URL` and that the database is accessible from the deployment region.
- **Auth Errors**: Check `NEXTAUTH_URL` matches the deployed domain exactly. Verify OAuth callback URLs in Google Console include `https://<your-domain>/api/auth/callback/google`.

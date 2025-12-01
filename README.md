# DeeJaySpace

A full-stack SaaS platform for student hosting and AI website building.

## Features

- **Student Orbit**: Free hosting via MOFH.
- **AI Launchpad**: Generate websites with Gemini 3.0.
- **Payments**: Razorpay integration for upgrades.

## Getting Started

1.  Clone the repo.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables in `.env`:
    ```env
    DATABASE_URL="file:./dev.db"
    
    # Authentication (NextAuth.js)
    NEXTAUTH_URL="http://localhost:3000"
    NEXTAUTH_SECRET="your-super-secret-key-change-this"
    
    # Google OAuth
    GOOGLE_CLIENT_ID="your-google-client-id"
    GOOGLE_CLIENT_SECRET="your-google-client-secret"
    
    # Email Service (SMTP)
    SMTP_HOST="smtp.example.com"
    SMTP_PORT="587"
    SMTP_SECURE="false"
    SMTP_USER="your-email@example.com"
    SMTP_PASS="your-email-password"
    SMTP_FROM='"DeeJaySpace" <noreply@deejayspace.com>'

    # AI Generation
    GEMINI_API_KEY="your-gemini-key"
    
    # Razorpay (Test Mode)
    RAZORPAY_KEY_ID="rzp_test_..."
    RAZORPAY_KEY_SECRET="your_secret"
    APP_BASE_URL="http://localhost:3000"
    ```
4.  Initialize the database:
    ```bash
    npx prisma db push
    ```
5.  Run the dev server:
    ```bash
    npm run dev
    ```

## Payments (Razorpay) Setup

1.  Create a [Razorpay](https://razorpay.com/) account.
2.  Go to Settings > API Keys and generate a Test Key.
3.  Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to your `.env` file.
4.  For local development, use a tool like `ngrok` to expose your localhost.
5.  Add the webhook URL in Razorpay Dashboard: `https://your-domain.com/api/pay/webhook`.
    - Select events: `payment.captured`, `order.paid`.
    - Secret: Same as `RAZORPAY_KEY_SECRET` (or configure a separate one if you implement that).

## Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS, Lucide Icons.
- **Backend**: Next.js API Routes.
- **Database**: SQLite (Prisma ORM).
- **AI**: Google Gemini.
- **Payments**: Razorpay.

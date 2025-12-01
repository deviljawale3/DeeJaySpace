import nodemailer from 'nodemailer';

/**
 * Email Service
 * 
 * This service handles sending emails for the application.
 * It uses Nodemailer to send actual emails if SMTP credentials are provided.
 * Otherwise, it falls back to console logging for development.
 */

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const emailService = {
    async sendEmail({ to, subject, html, text }: EmailOptions) {
        // Check if SMTP credentials are configured
        if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
            try {
                const info = await transporter.sendMail({
                    from: process.env.SMTP_FROM || '"DeeJaySpace" <noreply@deejayspace.com>',
                    to,
                    subject,
                    html,
                    text,
                });
                console.log(`[EMAIL SERVICE] Email sent: ${info.messageId}`);
                return { success: true, messageId: info.messageId };
            } catch (error) {
                console.error("[EMAIL SERVICE] Failed to send email:", error);
                // Fallback to console log if sending fails
            }
        }

        // Fallback / Development Mode
        console.log("=================================================================");
        console.log(`[EMAIL SERVICE] Sending email to: ${to}`);
        console.log(`[Subject]: ${subject}`);
        console.log(`[Content]: ${text || html.replace(/<[^>]*>?/gm, '')}`); // Strip tags for log
        console.log("=================================================================");

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return { success: true };
    },

    async sendPasswordResetEmail(email: string, token: string) {
        const resetLink = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/reset-password?token=${token}`;

        const html = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #00f0ff;">Reset Your Password</h1>
                <p>You requested a password reset for your DeeJaySpace account.</p>
                <p>Click the button below to set a new password:</p>
                <a href="${resetLink}" style="display: inline-block; background: #7000ff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
                <p style="margin-top: 20px; font-size: 12px; color: #666;">If you didn't ask for this, you can safely ignore this email.</p>
            </div>
        `;

        return this.sendEmail({
            to: email,
            subject: "Reset your DeeJaySpace password",
            html,
            text: `Reset your password here: ${resetLink}`
        });
    },

    async sendWelcomeEmail(email: string, name: string) {
        const dashboardLink = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/dashboard`;

        const html = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #00f0ff;">Welcome to DeeJaySpace, ${name}!</h1>
                <p>We're thrilled to have you on board. Your journey to the stars begins now.</p>
                <a href="${dashboardLink}" style="display: inline-block; background: #00f0ff; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Go to Dashboard</a>
            </div>
        `;

        return this.sendEmail({
            to: email,
            subject: "Welcome to DeeJaySpace!",
            html,
            text: `Welcome to DeeJaySpace, ${name}! Go to your dashboard: ${dashboardLink}`
        });
    }
};

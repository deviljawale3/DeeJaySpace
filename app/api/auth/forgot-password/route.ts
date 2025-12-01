
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { emailService } from "@/services/email";

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return new NextResponse("Email is required", { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Don't reveal if user exists
            return new NextResponse("If an account exists, a reset link has been sent.", { status: 200 });
        }

        // Generate token
        const token = crypto.randomBytes(32).toString("hex");
        const expiresAt = new Date(Date.now() + 3600 * 1000); // 1 hour

        // Save token
        await prisma.passwordResetToken.create({
            data: {
                email,
                token,
                expiresAt,
            },
        });

        // Send email
        await emailService.sendPasswordResetEmail(email, token);

        return new NextResponse("If an account exists, a reset link has been sent.", { status: 200 });
    } catch (error) {
        console.error("[FORGOT_PASSWORD]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

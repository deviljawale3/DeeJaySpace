
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { token, password } = await req.json();

        if (!token || !password) {
            return new NextResponse("Token and password are required", { status: 400 });
        }

        // Verify token
        const resetToken = await prisma.passwordResetToken.findUnique({
            where: { token },
        });

        if (!resetToken) {
            return new NextResponse("Invalid token", { status: 400 });
        }

        if (resetToken.expiresAt < new Date()) {
            return new NextResponse("Token expired", { status: 400 });
        }

        // Hash new password
        const passwordHash = await bcrypt.hash(password, 10);

        // Update user
        await prisma.user.update({
            where: { email: resetToken.email },
            data: { passwordHash },
        });

        // Delete token
        await prisma.passwordResetToken.delete({
            where: { id: resetToken.id },
        });

        return new NextResponse("Password updated", { status: 200 });
    } catch (error) {
        console.error("[RESET_PASSWORD]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

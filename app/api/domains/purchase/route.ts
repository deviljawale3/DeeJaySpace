
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { domainService } from "@/services/domain";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { domain } = body;

        if (!domain) {
            return new NextResponse("Domain is required", { status: 400 });
        }

        // Check availability again
        const isAvailable = await domainService.checkAvailability(domain);
        if (!isAvailable) {
            return new NextResponse("Domain is no longer available", { status: 400 });
        }

        // Process purchase (Mock)
        const purchaseSuccess = await domainService.purchaseDomain(session.user.id, domain);

        if (!purchaseSuccess) {
            return new NextResponse("Failed to purchase domain", { status: 500 });
        }

        // Save to database
        const newDomain = await prisma.domain.create({
            data: {
                userId: session.user.id,
                domainName: domain,
                status: "ACTIVE",
                expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
            },
        });

        return NextResponse.json(newDomain);
    } catch (error) {
        console.error("[DOMAIN_PURCHASE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

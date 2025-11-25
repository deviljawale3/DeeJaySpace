import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createHostingAccount } from '@/services/mofh';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { userId, desiredSubdomain } = body;

        if (!userId || !desiredSubdomain) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const result = await createHostingAccount(userId, desiredSubdomain);

        const account = await prisma.hostingAccount.create({
            data: {
                userId,
                mofhUsername: result.mofhUsername,
                subdomain: result.subdomain,
                status: result.status
            }
        });

        return NextResponse.json({ success: true, account });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

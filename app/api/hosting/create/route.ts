import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createHostingAccount } from '@/services/mofh';

import { auth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session || !session.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const userId = session.user.id;

        const body = await request.json();
        const { desiredSubdomain, domainSuffix } = body;

        if (!desiredSubdomain || !domainSuffix) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        // Fetch user to check plan
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const allowedSuffixes = ['.deejay.in'];
        if (user.plan !== 'STUDENT_ORBIT') {
            allowedSuffixes.push('.djspace.app', '.djsites.io');
        }

        if (!allowedSuffixes.includes(domainSuffix)) {
            return NextResponse.json({
                error: `Invalid domain suffix for your plan. Allowed: ${allowedSuffixes.join(', ')}`
            }, { status: 403 });
        }

        const result = await createHostingAccount(userId, desiredSubdomain, domainSuffix);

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

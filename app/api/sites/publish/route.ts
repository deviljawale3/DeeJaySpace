import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { publishSiteToHosting } from '@/services/ftpPublisher';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { aiSiteId, hostingAccountId } = body;

        const site = await prisma.aiSite.findUnique({ where: { id: aiSiteId } });
        if (!site) return NextResponse.json({ error: 'Site not found' }, { status: 404 });

        // If hostingAccountId is provided, use it. Otherwise try to find one for the user.
        let account;
        if (hostingAccountId) {
            account = await prisma.hostingAccount.findUnique({ where: { id: hostingAccountId } });
        } else {
            // Find first active account for user
            account = await prisma.hostingAccount.findFirst({
                where: { userId: site.userId, status: 'ACTIVE' }
            });
        }

        if (!account) return NextResponse.json({ error: 'No active hosting account found' }, { status: 400 });

        await publishSiteToHosting({ hostingAccount: account, html: site.generatedHtml });

        // Update site record to link to hosting account if not already
        await prisma.aiSite.update({
            where: { id: aiSiteId },
            data: { hostingAccountId: account.id }
        });

        return NextResponse.json({ success: true, url: `http://${account.subdomain}` });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

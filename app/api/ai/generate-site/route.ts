import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateSiteHtml } from '@/services/gemini';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { userId, projectName, description, styleChoice, pages, primaryGoal, language } = body;

        if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { aiSites: true }
        });

        if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

        // Check usage (simple monthly check)
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const sitesThisMonth = user.aiSites.filter(s => s.createdAt >= startOfMonth).length;

        let limit = 1;
        if (user.plan === 'LAUNCH_PRO') limit = 5;
        if (user.plan === 'GALAXY_PRO_PLUS') limit = 9999;

        if (sitesThisMonth >= limit) {
            return NextResponse.json({ error: 'Plan limit reached. Upgrade to generate more.' }, { status: 403 });
        }

        // Generate
        const html = await generateSiteHtml({
            projectName,
            description: description || projectName,
            style: styleChoice,
            pages: pages || ['Home'],
            goal: primaryGoal,
            language
        });

        // Save
        const site = await prisma.aiSite.create({
            data: {
                userId,
                title: projectName,
                description,
                generatedHtml: html
            }
        });

        return NextResponse.json({ success: true, site });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

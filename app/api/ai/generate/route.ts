import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { generateSiteHtml } from '@/services/gemini';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    try {
        const session = await auth();
        const userId = session?.user?.id;

        const body = await request.json();
        const { prompt, siteType, fileContext } = body;

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        const html = await generateSiteHtml({
            projectName: "My Site",
            description: prompt,
            style: "modern",
            pages: ["Home"],
            goal: "Showcase",
            siteType: siteType,
            fileContext: fileContext
        });

        let siteId = null;
        if (userId) {
            try {
                const site = await prisma.aiSite.create({
                    data: {
                        userId,
                        generatedHtml: html,
                        title: prompt.substring(0, 50) + (prompt.length > 50 ? '...' : ''),
                        description: prompt
                    }
                });
                siteId = site.id;
            } catch (dbError) {
                console.error('Failed to save site to DB:', dbError);
                // Continue even if DB save fails, just return the HTML
            }
        }

        return NextResponse.json({ success: true, html, siteId });
    } catch (error) {
        console.error('AI Generation Error:', error);
        return NextResponse.json({ error: 'Failed to generate site' }, { status: 500 });
    }
}

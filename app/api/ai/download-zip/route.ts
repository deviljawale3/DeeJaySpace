import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import AdmZip from 'adm-zip';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { aiSiteId } = body;

        const site = await prisma.aiSite.findUnique({ where: { id: aiSiteId } });
        if (!site) return NextResponse.json({ error: 'Site not found' }, { status: 404 });

        const zip = new AdmZip();
        zip.addFile("index.html", Buffer.from(site.generatedHtml, "utf8"));

        const buffer = zip.toBuffer();

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': 'application/zip',
                'Content-Disposition': `attachment; filename="${site.title || 'site'}.zip"`
            }
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

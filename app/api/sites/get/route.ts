import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Site ID required' }, { status: 400 });
    }

    try {
        const site = await prisma.aiSite.findUnique({
            where: { id }
        });

        if (!site) {
            return NextResponse.json({ error: 'Site not found' }, { status: 404 });
        }

        return NextResponse.json({ site });
    } catch (error) {
        console.error('Error fetching site:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

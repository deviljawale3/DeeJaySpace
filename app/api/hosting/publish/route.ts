import { NextResponse } from 'next/server';
import { Client } from 'basic-ftp';
import { prisma } from '@/lib/prisma';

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
        const { html, siteId } = body;

        if (!html) {
            return NextResponse.json({ error: 'Missing data' }, { status: 400 });
        }

        // 1. Get user's hosting account
        const account = await prisma.hostingAccount.findFirst({ where: { userId } });
        const hostingAccountId = account ? account.id : null;

        // For this demo/MVP, we'll check if we have global FTP credentials (e.g. for a shared test account)
        // or just mock the success if no credentials are set.

        const ftpHost = process.env.FTP_HOST;
        const ftpUser = process.env.FTP_USER;
        const ftpPassword = process.env.FTP_PASSWORD;

        if (!ftpHost || !ftpUser || !ftpPassword) {
            console.log('FTP credentials not set. Mocking success.');
            // Simulate delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Still save/update DB even in mock mode
            if (siteId) {
                await prisma.aiSite.update({
                    where: { id: siteId },
                    data: {
                        generatedHtml: html,
                        hostingAccountId: hostingAccountId
                    }
                });
            } else {
                await prisma.aiSite.create({
                    data: {
                        userId: userId,
                        generatedHtml: html,
                        title: 'My AI Site',
                        hostingAccountId: hostingAccountId
                    }
                });
            }

            return NextResponse.json({ success: true, message: 'Published (Mock)' });
        }

        const client = new Client();
        // client.ftp.verbose = true;

        try {
            await client.access({
                host: ftpHost,
                user: ftpUser,
                password: ftpPassword,
                secure: false // MOFH often uses plain FTP or explicit TLS
            });

            // Create a readable stream from the HTML string
            const { Readable } = require('stream');
            const source = Readable.from([html]);

            await client.uploadFrom(source, 'htdocs/index.html');
        } catch (ftpError) {
            console.error('FTP Error:', ftpError);
            return NextResponse.json({ error: 'FTP Upload Failed' }, { status: 500 });
        } finally {
            client.close();
        }

        // Save the site to DB
        if (siteId) {
            await prisma.aiSite.update({
                where: { id: siteId },
                data: {
                    generatedHtml: html,
                    hostingAccountId: hostingAccountId
                }
            });
        } else {
            await prisma.aiSite.create({
                data: {
                    userId: userId,
                    generatedHtml: html,
                    title: 'My AI Site',
                    hostingAccountId: hostingAccountId
                }
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

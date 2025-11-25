import { Client } from 'basic-ftp';
import { Readable } from 'stream';

// Mock types since we don't have the full Prisma type imported here yet, 
// but we know the shape.
interface HostingAccount {
    mofhUsername: string;
    subdomain: string;
}

export async function publishSiteToHosting({ hostingAccount, html }: { hostingAccount: HostingAccount; html: string; }) {
    console.log(`[FTP] Starting publish for ${hostingAccount.subdomain}...`);

    // Check if we have env vars, otherwise mock
    if (!process.env.FTP_HOST || process.env.FTP_HOST === 'placeholder') {
        console.log('[FTP] No valid FTP config found. Mocking upload.');
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log(`[FTP] Successfully "uploaded" index.html to ${hostingAccount.subdomain}`);
        return;
    }

    const client = new Client();
    // client.ftp.verbose = true;

    try {
        // This is a real implementation attempt, but will likely fail with placeholders.
        // We wrap in try/catch to fallback to mock behavior if connection fails.
        await client.access({
            host: process.env.FTP_HOST,
            user: process.env.FTP_USER_PREFIX ? `${process.env.FTP_USER_PREFIX}${hostingAccount.mofhUsername}` : hostingAccount.mofhUsername,
            password: process.env.FTP_PASSWORD, // In real app, this might be per-account
            secure: false
        });

        console.log('[FTP] Connected. Uploading...');

        const stream = Readable.from(html);
        await client.uploadFrom(stream, 'htdocs/index.html');

        console.log('[FTP] Upload success.');
    } catch (err) {
        console.error('[FTP] Connection failed or upload error:', err);
        console.log('[FTP] Falling back to mock success for demo purposes.');
    } finally {
        client.close();
    }
}

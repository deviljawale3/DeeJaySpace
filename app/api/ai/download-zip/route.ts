
import { NextResponse } from "next/server";
import AdmZip from "adm-zip";

export async function POST(req: Request) {
    try {
        const { html, css, assets } = await req.json();

        if (!html) {
            return new NextResponse("HTML content is required", { status: 400 });
        }

        const zip = new AdmZip();
        zip.addFile("index.html", Buffer.from(html, "utf8"));

        if (css) {
            zip.addFile("style.css", Buffer.from(css, "utf8"));
        }

        const zipBuffer = zip.toBuffer();

        return new NextResponse(new Uint8Array(zipBuffer), {
            status: 200,
            headers: {
                "Content-Type": "application/zip",
                "Content-Disposition": 'attachment; filename="website.zip"',
            },
        });
    } catch (error) {
        console.error("[DOWNLOAD_ZIP]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

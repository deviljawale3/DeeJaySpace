
import { auth } from "@/lib/auth";
import { domainService } from "@/services/domain";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const query = searchParams.get("q");

        if (!query) {
            return new NextResponse("Query parameter is required", { status: 400 });
        }

        const results = await domainService.searchDomain(query);
        return NextResponse.json(results);
    } catch (error) {
        console.error("[DOMAIN_SEARCH]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

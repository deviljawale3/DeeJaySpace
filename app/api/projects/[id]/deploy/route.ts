
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    try {
        const session = await auth();
        if (!session?.user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const project = await prisma.project.findUnique({
            where: { id },
        });

        if (!project || project.userId !== session.user.id) {
            return new NextResponse("Project not found", { status: 404 });
        }

        // Create Deployment Record
        const deployment = await prisma.deployment.create({
            data: {
                projectId: id,
                status: "QUEUED",
                branch: project.branch,
                commitMessage: "Manual deployment triggered via dashboard",
            }
        });

        // Simulate Build Process (Mock)
        // In a real app, this would trigger a queue job.
        // Here we just fire and forget a promise to update it later (which might not work in serverless, but works for demo)
        // OR we just return QUEUED and let the frontend poll.
        // For better UX in this demo, let's update it after a short delay if possible, 
        // but since Vercel functions time out, we'll just return QUEUED.
        // However, to make it "work" without a real worker, we can cheat:
        // We'll immediately set it to BUILDING, and then if the user refreshes in 5 seconds, 
        // they might see it as READY if we had a way to update it.
        // Let's just set it to READY immediately for the demo? No, that's too fake.
        // Let's set it to QUEUED. The frontend can have a "Refresh" button that hits an endpoint 
        // which checks if enough time has passed and updates the status.

        return NextResponse.json(deployment);
    } catch (error) {
        console.error("[DEPLOY_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

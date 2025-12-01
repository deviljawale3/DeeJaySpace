
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    try {
        const session = await auth();
        if (!session?.user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        // Check ownership
        const project = await prisma.project.findUnique({
            where: { id },
        });

        if (!project || project.userId !== session.user.id) {
            return new NextResponse("Project not found", { status: 404 });
        }

        // MOCK: Check for any QUEUED deployments and update them to READY if > 10 seconds passed
        // This simulates a build worker.
        const queuedDeployments = await prisma.deployment.findMany({
            where: { projectId: id, status: "QUEUED" }
        });

        for (const dep of queuedDeployments) {
            const timeDiff = Date.now() - new Date(dep.createdAt).getTime();
            if (timeDiff > 5000) { // 5 seconds build time
                await prisma.deployment.update({
                    where: { id: dep.id },
                    data: {
                        status: "READY",
                        url: `https://${project.name.toLowerCase()}.deejayspace.app`,
                        logs: "Build started...\nCloning repository...\nInstalling dependencies...\nBuild successful!\nDeployed to Edge Network."
                    }
                });
            }
        }

        const deployments = await prisma.deployment.findMany({
            where: { projectId: id },
            orderBy: { createdAt: 'desc' }
        });

        return NextResponse.json(deployments);
    } catch (error) {
        console.error("[DEPLOYMENTS_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

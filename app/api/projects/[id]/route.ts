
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

        const project = await prisma.project.findUnique({
            where: { id },
            include: {
                deployments: {
                    orderBy: { createdAt: 'desc' },
                    take: 5
                },
                envVars: true
            }
        });

        if (!project || project.userId !== session.user.id) {
            return new NextResponse("Project not found", { status: 404 });
        }

        return NextResponse.json(project);
    } catch (error) {
        console.error("[PROJECT_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function DELETE(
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

        await prisma.project.delete({
            where: { id }
        });

        return new NextResponse("Project deleted", { status: 200 });
    } catch (error) {
        console.error("[PROJECT_DELETE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}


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
            include: { envVars: true }
        });

        if (!project || project.userId !== session.user.id) {
            return new NextResponse("Project not found", { status: 404 });
        }

        return NextResponse.json(project.envVars);
    } catch (error) {
        console.error("[ENV_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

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

        const { key, value } = await req.json();

        if (!key || !value) {
            return new NextResponse("Key and Value are required", { status: 400 });
        }

        const envVar = await prisma.envVar.create({
            data: {
                projectId: id,
                key,
                value,
            }
        });

        return NextResponse.json(envVar);
    } catch (error) {
        console.error("[ENV_POST]", error);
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

        const { searchParams } = new URL(req.url);
        const envId = searchParams.get("envId");

        if (!envId) {
            return new NextResponse("Env ID is required", { status: 400 });
        }

        // Verify ownership via project
        const envVar = await prisma.envVar.findUnique({
            where: { id: envId },
            include: { project: true }
        });

        if (!envVar || envVar.project.userId !== session.user.id || envVar.projectId !== id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        await prisma.envVar.delete({
            where: { id: envId }
        });

        return new NextResponse("Deleted", { status: 200 });
    } catch (error) {
        console.error("[ENV_DELETE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

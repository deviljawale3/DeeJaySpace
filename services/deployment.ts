
import { prisma } from "@/lib/prisma";

export const deploymentService = {
    async createProject(userId: string, data: { name: string; repoUrl: string; framework: string }) {
        return prisma.project.create({
            data: {
                userId,
                name: data.name,
                repoUrl: data.repoUrl,
                framework: data.framework,
            },
        });
    },

    async triggerDeployment(projectId: string, branch: string = "main") {
        // 1. Create a deployment record
        const deployment = await prisma.deployment.create({
            data: {
                projectId,
                status: "QUEUED",
                branch,
            },
        });

        // 2. Simulate build process (async)
        this.processDeployment(deployment.id);

        return deployment;
    },

    async processDeployment(deploymentId: string) {
        // Mock build process
        console.log(`Starting deployment ${deploymentId}`);

        await new Promise(resolve => setTimeout(resolve, 2000));
        await prisma.deployment.update({
            where: { id: deploymentId },
            data: { status: "BUILDING", logs: "Cloning repository...\nInstalling dependencies..." },
        });

        await new Promise(resolve => setTimeout(resolve, 3000));
        await prisma.deployment.update({
            where: { id: deploymentId },
            data: {
                status: "READY",
                url: `https://project-${deploymentId}.deejay.in`,
                logs: "Build complete.\nDeploying to edge...\nSuccess!"
            },
        });

        console.log(`Deployment ${deploymentId} complete`);
    },

    async getDeployments(projectId: string) {
        return prisma.deployment.findMany({
            where: { projectId },
            orderBy: { createdAt: "desc" },
        });
    },

    async getProject(projectId: string) {
        return prisma.project.findUnique({
            where: { id: projectId },
            include: { deployments: true }
        });
    }
};

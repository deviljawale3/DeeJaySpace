
export const githubService = {
    async createRepo(token: string, name: string, description?: string, privateRepo = false) {
        const res = await fetch("https://api.github.com/user/repos", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                Accept: "application/vnd.github.v3+json",
            },
            body: JSON.stringify({
                name,
                description,
                private: privateRepo,
                auto_init: true,
            }),
        });

        if (!res.ok) {
            throw new Error(`Failed to create repo: ${res.statusText}`);
        }

        return res.json();
    },

    async pushFile(token: string, owner: string, repo: string, path: string, content: string, message: string) {
        // 1. Get current file SHA (if it exists)
        let sha: string | undefined;
        try {
            const getRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/vnd.github.v3+json",
                },
            });
            if (getRes.ok) {
                const data = await getRes.json();
                sha = data.sha;
            }
        } catch (e) {
            // File doesn't exist, which is fine
        }

        // 2. Create/Update file
        const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                Accept: "application/vnd.github.v3+json",
            },
            body: JSON.stringify({
                message,
                content: Buffer.from(content).toString("base64"),
                sha,
            }),
        });

        if (!res.ok) {
            throw new Error(`Failed to push file: ${res.statusText}`);
        }

        return res.json();
    },

    async getUser(token: string) {
        const res = await fetch("https://api.github.com/user", {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/vnd.github.v3+json",
            },
        });

        if (!res.ok) {
            throw new Error(`Failed to get user: ${res.statusText}`);
        }

        return res.json();
    }
};

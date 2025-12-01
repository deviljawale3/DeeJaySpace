# Feature Design: Deploy to DeeJay Space & Environment Variables

This document outlines the design and implementation plan for two new features:
1.  **Deploy to DeeJay Space**: Users can connect GitHub repositories and trigger production deployments.
2.  **Environment Variables**: Users can securely manage environment variables for their projects.

## 1. Deploy to DeeJay Space

### User Experience (UX)
1.  **Project Creation**:
    *   User navigates to "Projects" -> "New Project".
    *   User enters a project name and provides a GitHub Repository URL (e.g., `https://github.com/username/repo`).
    *   User specifies the branch (default: `main`) and framework (default: `nextjs`).
    *   User clicks "Create Project".
2.  **Project Dashboard**:
    *   User sees a list of their projects.
    *   Clicking a project takes them to the Project Details page.
    *   **Overview Tab**: Shows latest deployment status, repo info, and a "Deploy Now" button.
    *   **Deployments Tab**: Shows a history of deployments with status (Queued, Building, Ready, Failed) and logs.
3.  **Deployment Flow**:
    *   User clicks "Deploy Now".
    *   Status changes to "Queued", then "Building".
    *   After a simulated delay (since we don't have a real build server), status changes to "Ready" and a mock URL is generated.

### Technical Flow
1.  **Database**: Uses `Project` and `Deployment` models.
2.  **API Routes**:
    *   `POST /api/projects`: Create a new project.
    *   `GET /api/projects`: List user's projects.
    *   `GET /api/projects/[id]`: Get project details.
    *   `POST /api/projects/[id]/deploy`: Trigger a deployment.
    *   `GET /api/projects/[id]/deployments`: Get deployment history.
3.  **Mock Build System**:
    *   The `deploy` API will create a `Deployment` record with status `QUEUED`.
    *   It will then asynchronously (or via a separate check) update the status to `BUILDING` -> `READY`.
    *   For this implementation, we will simulate the build process using `setTimeout` or a simple state transition on the next read if we can't run background workers easily. *Better approach*: The `POST` endpoint starts the process, and we use a simple "BuildService" that updates the DB record after a delay.

## 2. Environment Variables Management

### User Experience (UX)
1.  **Settings Tab**:
    *   Inside Project Details, there is a "Settings" tab.
    *   **Environment Variables Section**:
        *   List of existing variables (Key, Value - masked).
        *   Form to add a new variable (Key, Value).
        *   Delete button for each variable.
2.  **Usage**:
    *   These variables are stored in the database.
    *   During the "Build" phase (simulated), these variables would be injected into the build environment.

### Technical Flow
1.  **Database**: Uses `EnvVar` model linked to `Project`.
2.  **API Routes**:
    *   `GET /api/projects/[id]/env`: List variables (values masked or encrypted if possible, but for now plain text/masked in UI).
    *   `POST /api/projects/[id]/env`: Add a variable.
    *   `DELETE /api/projects/[id]/env`: Delete a variable.

## Implementation Steps

1.  **Backend Implementation**:
    *   Create API routes for Projects (`app/api/projects/...`).
    *   Create API routes for Deployments (`app/api/projects/[id]/deploy/...`).
    *   Create API routes for Env Vars (`app/api/projects/[id]/env/...`).
2.  **Frontend Implementation**:
    *   Update `app/dashboard/projects/page.tsx` to list projects.
    *   Create `app/dashboard/projects/new/page.tsx` for creating projects.
    *   Create `app/dashboard/projects/[id]/page.tsx` for project details (tabs for Overview, Deployments, Settings).
    *   Create components: `ProjectCard`, `DeploymentList`, `EnvVarManager`.
3.  **Verification**:
    *   Create a project linked to a GitHub repo.
    *   Add an environment variable (e.g., `API_KEY`).
    *   Trigger a deployment and verify status changes to "Ready".

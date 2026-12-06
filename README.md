# stromx.ai

AI-powered app builder for creating web and mobile app projects from natural-language prompts.

## Initial architecture

- **Web app:** Next.js App Router + TypeScript.
- **Authentication, database and file storage:** Supabase (with Row Level Security on user-owned data).
- **Build/deployment workers:** Render.
- **Source control and project export:** GitHub.
- **AI providers:** Provider adapters; connect only providers for which the user supplies their own authorized API key. Keep secrets server-side.
- **Languages:** Unicode-first UI and project metadata; generated-code language selected per project.

## Planned MVP

1. Project dashboard and prompt-based project creation.
2. Multi-language UI foundation.
3. AI provider configuration and code-generation workflow.
4. File explorer and code editor.
5. Preview/build job status.
6. Export project as ZIP and push to GitHub.
7. Plugin/integration registry with free/open-source options clearly identified.
8. Supabase-backed accounts and project ownership.

## Local development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure the Supabase public URL and anon key when the backend integration is added. Never commit real credentials.

## Status

Repository initialized. This is the starter foundation; cloud builds, AI generation, APK packaging, and integrations are not yet implemented.

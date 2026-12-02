# Working on this academic application

The owner and purpose remain Carlos Fernando López Rengifo's academic website.
Preserve his name, profile and existing academic records. Do not convert this
application into a recruiting demo or replace real content with synthetic claims.

## Before changing code

- Read the relevant component, provider, API route and RLS policy together.
- Distinguish local demonstration data from the connected Supabase database.
- Inspect Git changes and preserve unrelated work.
- Never print credentials, access tokens, passwords or imported user lists.

## Verification of AI-assisted changes

1. State the concrete user flow and the failure being fixed.
2. Implement the smallest complete change, including error and empty states.
3. Add behavioral tests for validation, authorization or state changes.
4. Run npm run verify. Record actual results; do not claim a test was run without its output.
5. Check desktop and mobile, keyboard focus, search, filters, dialogs and downloads.
6. Check unauthenticated and denied states. Client checks never replace database RLS.
7. Review the diff for secrets and unintended changes before committing.
8. Deploy a preview and verify it before promoting to production.

## Data and release boundaries

- Production smoke tests must be read-only unless explicitly authorized to create
  disposable test records in a named test environment.
- Do not run the entire schema.sql against production: it contains initial data.
  Use reviewed incremental migrations.
- No live database migrations, user imports or destructive resets as part of builds.
- Keep service-role credentials on the server. Never prefix them NEXT_PUBLIC_.
- Do not introduce model APIs or send academic/user data to AI providers without
  an explicit product requirement and a defined data boundary.

## Commands

- npm run dev: local development
- npm run verify: lint, TypeScript, unit tests and production build
- npm run smoke:public: read-only HTTP checks; APP_URL selects the target
- npm run smoke:supabase / smoke:users: legacy MUTATING integration tests;
  test environment only, explicitly opted into with ALLOW_MUTATING_SMOKE=true

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

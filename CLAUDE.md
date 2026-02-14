# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Clockify MCP Server — a TypeScript STDIO-based MCP server providing 83 tools for full CRUD operations against the Clockify API. Uses `@modelcontextprotocol/sdk` ^1.26.0, runs on Node.js 20+.

## Commands

```bash
npm run build          # Compile TypeScript and chmod build/index.js
npm run watch          # Watch mode (auto-rebuild on changes)
npm run lint           # ESLint check
npm run lint:fix       # ESLint auto-fix
npm test               # Run Vitest tests
npm run test:create    # Create test resources in Clockify (needs CLOCKIFY_API_KEY)
npm run test:cleanup   # Delete test resources created above
npm run inspector      # Launch MCP Inspector UI for interactive tool testing
```

Build is required after any source change — the server runs from `build/`.

## Architecture

**Entry point:** `src/index.ts` — MCP server setup with STDIO transport. Only handles server initialization and API key validation from `CLOCKIFY_API_KEY` env var. No business logic belongs here.

**Tool routing:** `src/handlers.ts` — Two exported functions:
- `listToolsHandler()` — returns schemas for all 83 tools
- `callToolHandler()` — routes tool name to the appropriate API module function

**API layer:** `src/api/` — One file per Clockify resource (18 modules): workspaces, clients, projects, tasks, tags, timeEntries, timer, users, userGroups, reports, sharedReports, invoices, expenses, timeOff, approvals, scheduling, customFields, webhooks. All go through `clockifyFetch()` in `api/client.ts` which handles auth headers, base URL prefix, and JSON parsing.

**Types:** `src/types/clockify.ts` — All TypeScript interfaces for Clockify API models. Type naming follows `Create*Request` / `Update*Request` pattern (e.g., `CreateTimeEntryRequest`, not `TimeEntryCreateRequest`).

## Adding a New Tool

1. Add API function in the appropriate `src/api/*.ts` file using `clockifyFetch<T>()`
2. Register tool schema in `handlers.ts` → `listToolsHandler()` array
3. Add case in `handlers.ts` → `callToolHandler()` switch
4. Add types to `types/clockify.ts` if needed

Tool naming: `list*`, `get*`, `create*`, `update*`, `delete*`, `start*/stop*`, `bulk*`.

Response format — all tools return: `{ content: [{ type: "text", text: JSON.stringify(result, null, 2) }] }`. Errors add `isError: true`.

## Pagination Pattern

All list endpoints support pagination via optional `page` and `pageSize` parameters. Follow the established pattern:

```typescript
export async function listThings(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<Thing[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<Thing[]>(
    `/workspaces/${workspaceId}/things${query ? `?${query}` : ""}`,
  );
}
```

Some endpoints also accept a `status` filter (e.g., invoices, approvals, time-off requests). The Clockify API uses `page` (1-indexed, default 1) and `page-size` (default 50) query params.

## Critical Gotchas

- **Import extensions:** Always use `.js` in imports even for `.ts` files (ESM requirement): `import { clockifyFetch } from "./client.js"`
- **Workspace ID:** Nearly all API operations require `workspaceId` as the first parameter
- **ISO 8601 dates:** Clockify expects `new Date().toISOString()` format
- **Timer vs Time Entry:** A running timer is a time entry without an end date
- **Rate limit:** Clockify enforces 50 req/sec — prefer bulk endpoints over loops
- **No logic in index.ts:** Keep `index.ts` as server setup only; API operations go in `api/*.ts`, routing in `handlers.ts`
- **No `any` type:** Use `unknown` or specific types
- **Build after changes:** The server runs compiled JS from `build/`, not source TS

# Clockify MCP Server

A comprehensive MCP (Model Context Protocol) server for Clockify API integration, providing **83 tools** for full CRUD operations across all major Clockify features. This server enables LLMs like Claude to manage your entire Clockify workspace — from time tracking and projects to invoices, scheduling, and reports.

## Features

### Workspace Management
- **listWorkspaces** - List all accessible workspaces
- **getWorkspace** - Get workspace details
- **updateWorkspace** - Update workspace settings

### Client Management
- **listClients** - List clients with filtering (archived, name, pagination)
- **createClient** - Create new client
- **updateClient** - Update client details, archive/unarchive
- **deleteClient** - Delete client

### Project Management
- **listProjects** - List projects with filtering (archived, name, client, pagination)
- **getProject** - Get single project details
- **createProject** - Create new project with client, color, billable settings
- **updateProject** - Update project details, budget, time estimate
- **deleteProject** - Delete/archive project

### Task Management
- **listTasks** - List tasks for a project (with pagination)
- **getTask** - Get specific task details
- **createTask** - Create task with name, estimate, assignments
- **updateTask** - Update task status, estimate, assignments
- **deleteTask** - Delete task

### Tag Management
- **listTags** - List tags in workspace (with pagination)
- **createTag** - Create new tag
- **updateTag** - Update tag name, archive/unarchive
- **deleteTag** - Delete tag

### Time Entry Management
- **listTimeEntries** - List time entries with filtering (date range, project, task, tags, pagination)
- **getTimeEntry** - Get specific time entry details
- **createTimeEntry** - Create completed time entry
- **updateTimeEntry** - Update existing time entry
- **deleteTimeEntry** - Delete time entry
- **bulkUpdateTimeEntries** - Update multiple time entries at once
- **bulkDeleteTimeEntries** - Delete multiple time entries at once

### Timer Operations
- **startTimer** - Start a new running timer
- **stopTimer** - Stop the currently running timer
- **getActiveTimer** - Get current running timer (if any)

### User Management
- **getCurrentUser** - Get current authenticated user info
- **listWorkspaceUsers** - List all users in a workspace (with pagination)

### User Group Management
- **listUserGroups** - List user groups (with pagination)
- **getUserGroup** - Get specific user group
- **createUserGroup** - Create new user group
- **updateUserGroup** - Update user group
- **deleteUserGroup** - Delete user group
- **addUserToGroup** - Add a user to a group
- **removeUserFromGroup** - Remove a user from a group

### Reports
- **getSummaryReport** - Generate summary report
- **getDetailedReport** - Generate detailed report
- **getWeeklyReport** - Generate weekly report

### Shared Reports
- **listSharedReports** - List shared reports (with pagination)
- **getSharedReport** - Get specific shared report
- **createSharedReport** - Create new shared report
- **updateSharedReport** - Update shared report
- **deleteSharedReport** - Delete shared report

### Invoice Management (Paid Feature)
- **listInvoices** - List invoices with status filter (with pagination)
- **getInvoice** - Get specific invoice
- **createInvoice** - Create new invoice
- **updateInvoice** - Update invoice
- **deleteInvoice** - Delete invoice

### Expense Management (Paid Feature)
- **listExpenses** - List expenses (with pagination)
- **listExpenseCategories** - List expense categories (with pagination)
- **getExpense** - Get specific expense
- **createExpense** - Create new expense
- **updateExpense** - Update expense
- **deleteExpense** - Delete expense

### Time Off Management (Paid Feature)
- **listTimeOffRequests** - List time-off requests with status filter (with pagination)
- **listTimeOffPolicies** - List time-off policies (with pagination)
- **getTimeOffRequest** - Get specific time-off request
- **createTimeOffRequest** - Create new time-off request
- **updateTimeOffRequest** - Update time-off request
- **deleteTimeOffRequest** - Delete time-off request

### Approval Management (Paid Feature)
- **listApprovalRequests** - List approval requests with status filter (with pagination)
- **submitForApproval** - Submit time entries for approval
- **updateApprovalRequest** - Approve/reject approval request

### Scheduling (Paid Feature)
- **listAssignments** - List scheduling assignments (with pagination)
- **getAssignment** - Get specific assignment
- **createAssignment** - Create new assignment
- **updateAssignment** - Update assignment
- **deleteAssignment** - Delete assignment

### Custom Fields
- **listCustomFields** - List custom fields (with pagination)
- **getCustomField** - Get specific custom field
- **createCustomField** - Create new custom field
- **updateCustomField** - Update custom field
- **deleteCustomField** - Delete custom field

### Webhooks
- **listWebhooks** - List webhooks (with pagination)
- **getWebhook** - Get specific webhook
- **createWebhook** - Create new webhook
- **updateWebhook** - Update webhook
- **deleteWebhook** - Delete webhook

**Total: 83 tools** across 18 API modules with full pagination support.

## Quick Start

### Prerequisites
- Node.js 20+ installed
- Clockify API key ([how to obtain](#how-to-obtain-a-clockify-api-key))

### Installation

1. Clone this repository:
```bash
git clone https://github.com/JorgeDiazz/clockify-mcp.git
cd clockify-mcp
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

### Configuration

#### For Claude Desktop

Add to your Claude Desktop config file:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "clockify": {
      "command": "node",
      "args": ["/absolute/path/to/clockify-mcp/build/index.js"],
      "env": {
        "CLOCKIFY_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

#### For VSCode with MCP Extension

Add to your VSCode MCP settings:

```json
{
  "mcpServers": {
    "clockify": {
      "command": "node",
      "args": ["/absolute/path/to/clockify-mcp/build/index.js"],
      "env": {
        "CLOCKIFY_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

#### Via NPX (no clone needed)

```json
{
  "mcpServers": {
    "clockify": {
      "command": "npx",
      "args": ["@jeremyvyska/clockify-mcp"],
      "env": {
        "CLOCKIFY_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

### Testing with MCP Inspector

Test the server before integrating with Claude:

```bash
npm run inspector
```

This launches the MCP Inspector UI where you can test all tools interactively.

## How to Obtain a Clockify API Key

1. Log in to your [Clockify account](https://clockify.me/login)
2. Click on your profile icon (top right) → **Profile settings**
3. Scroll to the **API** section
4. Click **Generate** to create a new API key, or copy your existing key

## Usage Examples

Once configured, you can ask Claude things like:

**Workspace Setup:**
- "List all my Clockify workspaces"
- "Create a new client called 'Acme Corp' with address '123 Main St'"
- "Create a project 'Website Redesign' for client Acme Corp"

**Task Management:**
- "Add a task 'Design homepage mockup' to the Website Redesign project"
- "List all active tasks for the Website Redesign project"
- "Mark the homepage mockup task as done"

**Time Tracking:**
- "Start a timer for the Website Redesign project"
- "What's my active timer?"
- "Stop my timer"
- "Show my time entries for today"
- "Create a 2-hour time entry for yesterday on the Website Redesign project"

**Bulk Operations:**
- "Change all my time entries from last week to the Website Redesign project"
- "Delete all my time entries from December 1st"

**Reports:**
- "Generate a summary report for last week"
- "Show me a detailed report for the Website Redesign project"

**Pagination:**
- "List the second page of clients with 10 per page"
- "Show me invoices with status PAID, page 3"

## Development

### Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run watch` - Watch mode for development
- `npm test` - Run Vitest test suite
- `npm run lint` - Lint the codebase
- `npm run lint:fix` - Auto-fix linting issues
- `npm run inspector` - Test with MCP Inspector
- `npm run test:create` - Create test resources in Clockify (needs `CLOCKIFY_API_KEY`)
- `npm run test:cleanup` - Delete test resources created above

### Project Structure

```
clockify-mcp/
├── src/
│   ├── index.ts              # MCP server setup (STDIO transport)
│   ├── handlers.ts           # Tool schemas + handler routing (83 tools)
│   ├── handlers.test.ts      # Handler tests
│   ├── api/
│   │   ├── client.ts         # Clockify API client wrapper (clockifyFetch)
│   │   ├── workspaces.ts     # Workspace operations
│   │   ├── clients.ts        # Client CRUD
│   │   ├── projects.ts       # Project CRUD
│   │   ├── tasks.ts          # Task CRUD
│   │   ├── tags.ts           # Tag CRUD
│   │   ├── timeEntries.ts    # Time entry operations
│   │   ├── timer.ts          # Timer start/stop
│   │   ├── users.ts          # User operations
│   │   ├── userGroups.ts     # User group CRUD
│   │   ├── reports.ts        # Summary/detailed/weekly reports
│   │   ├── sharedReports.ts  # Shared report CRUD
│   │   ├── invoices.ts       # Invoice CRUD
│   │   ├── expenses.ts       # Expense + category CRUD
│   │   ├── timeOff.ts        # Time-off requests + policies
│   │   ├── approvals.ts      # Approval request operations
│   │   ├── scheduling.ts     # Assignment CRUD
│   │   ├── customFields.ts   # Custom field CRUD
│   │   └── webhooks.ts       # Webhook CRUD
│   └── types/
│       └── clockify.ts       # TypeScript interfaces for API models
├── build/                    # Compiled JavaScript (generated)
├── vitest.config.ts          # Test configuration
├── eslint.config.js          # ESLint + Prettier configuration
├── tsconfig.json
├── CLAUDE.md                 # AI assistant instructions
└── README.md
```

### Architecture

- **Transport:** STDIO (for Claude Desktop & VSCode integration)
- **Runtime:** Node.js 20+ with TypeScript
- **MCP SDK:** `@modelcontextprotocol/sdk` ^1.26.0
- **Authentication:** API key via `CLOCKIFY_API_KEY` environment variable
- **API:** Clockify REST API v1 (`https://api.clockify.me/api/v1`)
- **Pagination:** All list endpoints support `page` (1-indexed) and `pageSize` (default 50) parameters

## API Rate Limits

Clockify API has a rate limit of **50 requests per second**. The bulk operations in this server help you stay under this limit when performing mass updates.

## Troubleshooting

**Server not appearing in Claude Desktop:**
1. Check that the path in your config is absolute, not relative
2. Verify the `CLOCKIFY_API_KEY` environment variable is set
3. Restart Claude Desktop completely
4. Check Claude Desktop logs for errors

**"Unknown tool" errors:**
- Run `npm run build` to ensure latest code is compiled
- Verify you're using the correct workspace ID (use `listWorkspaces` first)

**Authentication errors:**
- Verify your API key is valid (test at https://api.clockify.me/api/v1/user with `X-Api-Key` header)
- Check that the API key has necessary permissions in your workspace

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) file for details

## Acknowledgments

**Thank you** to [@inakianduaga](https://github.com/inakianduaga) for the original [clockify-mcp](https://github.com/inakianduaga/clockify-mcp) implementation and to [@JeremyVyska](https://github.com/JeremyVyska) for the [feature-rich edition](https://github.com/JeremyVyska/clockify-mcp) that expanded it to full CRUD operations. This fork builds upon both, adding pagination support across all list endpoints, additional API modules, and a comprehensive test suite.

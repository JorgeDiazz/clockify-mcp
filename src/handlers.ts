/**
 * MCP Tool Handlers
 * Routes tool requests to appropriate API implementations
 */

import type {
  ListToolsRequest,
  CallToolRequest,
} from "@modelcontextprotocol/sdk/types.js";
import * as workspaces from "./api/workspaces.js";
import * as clients from "./api/clients.js";
import * as projects from "./api/projects.js";
import * as tasks from "./api/tasks.js";
import * as tags from "./api/tags.js";
import * as timeEntries from "./api/timeEntries.js";
import * as timer from "./api/timer.js";
import * as users from "./api/users.js";
import * as userGroups from "./api/userGroups.js";
import * as reports from "./api/reports.js";
import * as sharedReports from "./api/sharedReports.js";
import * as invoices from "./api/invoices.js";
import * as expenses from "./api/expenses.js";
import * as timeOff from "./api/timeOff.js";
import * as approvals from "./api/approvals.js";
import * as scheduling from "./api/scheduling.js";
import * as customFields from "./api/customFields.js";
import * as webhooks from "./api/webhooks.js";

/**
 * Lists all available Clockify tools
 */
export async function listToolsHandler(_request: ListToolsRequest) {
  return {
    tools: [
      // Workspace Management
      {
        name: "listWorkspaces",
        description: "List all workspaces the user has access to",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "getWorkspace",
        description: "Get details for a specific workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "updateWorkspace",
        description:
          "Update workspace settings (name, time tracking preferences)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "New workspace name (optional)",
            },
            settings: {
              type: "object",
              description: "Workspace settings to update (optional)",
              properties: {
                timeRoundingInReports: { type: "boolean" },
                onlyAdminsSeeBillableRates: { type: "boolean" },
                onlyAdminsCreateProject: { type: "boolean" },
                trackTimeDownToSecond: { type: "boolean" },
                isProjectPublicByDefault: { type: "boolean" },
              },
            },
          },
          required: ["workspaceId"],
        },
      },
      // Client Management
      {
        name: "listClients",
        description: "List all clients in a workspace with optional filtering",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            archived: {
              type: "boolean",
              description: "Filter by archived status (optional)",
            },
            name: {
              type: "string",
              description: "Filter by client name (optional)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createClient",
        description: "Create a new client in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "Client name",
            },
            address: {
              type: "string",
              description: "Client address (optional)",
            },
            note: {
              type: "string",
              description: "Client note (optional)",
            },
          },
          required: ["workspaceId", "name"],
        },
      },
      {
        name: "updateClient",
        description: "Update an existing client",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            clientId: {
              type: "string",
              description: "The client ID",
            },
            name: {
              type: "string",
              description: "New client name (optional)",
            },
            address: {
              type: "string",
              description: "New client address (optional)",
            },
            note: {
              type: "string",
              description: "New client note (optional)",
            },
            archived: {
              type: "boolean",
              description: "Archive/unarchive the client (optional)",
            },
          },
          required: ["workspaceId", "clientId"],
        },
      },
      {
        name: "deleteClient",
        description: "Delete a client from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            clientId: {
              type: "string",
              description: "The client ID",
            },
          },
          required: ["workspaceId", "clientId"],
        },
      },
      // Project Management
      {
        name: "listProjects",
        description: "List all projects in a workspace with optional filtering",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            archived: {
              type: "boolean",
              description: "Filter by archived status (optional)",
            },
            name: {
              type: "string",
              description: "Filter by project name (optional)",
            },
            clientId: {
              type: "string",
              description: "Filter by client ID (optional)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "getProject",
        description: "Get details for a specific project",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
          },
          required: ["workspaceId", "projectId"],
        },
      },
      {
        name: "createProject",
        description: "Create a new project in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "Project name",
            },
            clientId: {
              type: "string",
              description: "Client ID (optional)",
            },
            isPublic: {
              type: "boolean",
              description: "Is project public (optional)",
            },
            color: {
              type: "string",
              description: "Project color hex code (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is project billable (optional)",
            },
            note: {
              type: "string",
              description: "Project note (optional)",
            },
          },
          required: ["workspaceId", "name"],
        },
      },
      {
        name: "updateProject",
        description: "Update an existing project",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
            name: {
              type: "string",
              description: "New project name (optional)",
            },
            clientId: {
              type: "string",
              description: "New client ID (optional)",
            },
            isPublic: {
              type: "boolean",
              description: "Is project public (optional)",
            },
            color: {
              type: "string",
              description: "New project color hex code (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is project billable (optional)",
            },
            archived: {
              type: "boolean",
              description: "Archive/unarchive the project (optional)",
            },
            note: {
              type: "string",
              description: "New project note (optional)",
            },
          },
          required: ["workspaceId", "projectId"],
        },
      },
      {
        name: "deleteProject",
        description: "Delete a project from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
          },
          required: ["workspaceId", "projectId"],
        },
      },
      // Task Management
      {
        name: "listTasks",
        description: "List all tasks for a project with optional filtering",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
            isActive: {
              type: "boolean",
              description: "Filter by active status (optional)",
            },
            name: {
              type: "string",
              description: "Filter by task name (optional)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional)",
            },
          },
          required: ["workspaceId", "projectId"],
        },
      },
      {
        name: "createTask",
        description: "Create a new task in a project",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
            name: {
              type: "string",
              description: "Task name",
            },
            assigneeIds: {
              type: "array",
              items: { type: "string" },
              description: "Array of user IDs to assign (optional)",
            },
            estimate: {
              type: "string",
              description:
                "Time estimate in ISO 8601 duration format (optional)",
            },
            status: {
              type: "string",
              enum: ["ACTIVE", "DONE"],
              description: "Task status (optional, default: ACTIVE)",
            },
            billable: {
              type: "boolean",
              description: "Is task billable (optional)",
            },
          },
          required: ["workspaceId", "projectId", "name"],
        },
      },
      {
        name: "updateTask",
        description: "Update an existing task",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
            taskId: {
              type: "string",
              description: "The task ID",
            },
            name: {
              type: "string",
              description: "New task name (optional)",
            },
            assigneeIds: {
              type: "array",
              items: { type: "string" },
              description: "New array of user IDs to assign (optional)",
            },
            estimate: {
              type: "string",
              description:
                "New time estimate in ISO 8601 duration format (optional)",
            },
            status: {
              type: "string",
              enum: ["ACTIVE", "DONE"],
              description: "New task status (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is task billable (optional)",
            },
          },
          required: ["workspaceId", "projectId", "taskId"],
        },
      },
      {
        name: "deleteTask",
        description: "Delete a task from a project",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
            taskId: {
              type: "string",
              description: "The task ID",
            },
          },
          required: ["workspaceId", "projectId", "taskId"],
        },
      },
      {
        name: "getTask",
        description: "Get details for a specific task by ID",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            projectId: {
              type: "string",
              description: "The project ID",
            },
            taskId: {
              type: "string",
              description: "The task ID",
            },
          },
          required: ["workspaceId", "projectId", "taskId"],
        },
      },
      // Tag Management
      {
        name: "listTags",
        description: "List all tags in a workspace with optional filtering",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            archived: {
              type: "boolean",
              description: "Filter by archived status (optional)",
            },
            name: {
              type: "string",
              description: "Filter by tag name (optional)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createTag",
        description: "Create a new tag in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "Tag name",
            },
          },
          required: ["workspaceId", "name"],
        },
      },
      {
        name: "updateTag",
        description: "Update an existing tag",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            tagId: {
              type: "string",
              description: "The tag ID",
            },
            name: {
              type: "string",
              description: "New tag name (optional)",
            },
            archived: {
              type: "boolean",
              description: "Archive/unarchive the tag (optional)",
            },
          },
          required: ["workspaceId", "tagId"],
        },
      },
      {
        name: "deleteTag",
        description: "Delete a tag from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            tagId: {
              type: "string",
              description: "The tag ID",
            },
          },
          required: ["workspaceId", "tagId"],
        },
      },
      // Time Entry Management
      {
        name: "listTimeEntries",
        description:
          "List time entries for a user with optional filtering by date range, project, task, tags",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userId: {
              type: "string",
              description: "The user ID",
            },
            start: {
              type: "string",
              description: "Start date in ISO 8601 format (optional)",
            },
            end: {
              type: "string",
              description: "End date in ISO 8601 format (optional)",
            },
            description: {
              type: "string",
              description: "Filter by description (optional)",
            },
            projectId: {
              type: "string",
              description: "Filter by project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "Filter by task ID (optional)",
            },
            tagIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by tag IDs (optional)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional)",
            },
          },
          required: ["workspaceId", "userId"],
        },
      },
      {
        name: "getTimeEntry",
        description: "Get details for a specific time entry",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            timeEntryId: {
              type: "string",
              description: "The time entry ID",
            },
          },
          required: ["workspaceId", "timeEntryId"],
        },
      },
      {
        name: "createTimeEntry",
        description:
          "Create a new time entry (finished time entry, not a timer)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            start: {
              type: "string",
              description: "Start time in ISO 8601 format",
            },
            end: {
              type: "string",
              description:
                "End time in ISO 8601 format (optional, omit for running timer)",
            },
            description: {
              type: "string",
              description: "Time entry description (optional)",
            },
            projectId: {
              type: "string",
              description: "Project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "Task ID (optional)",
            },
            tagIds: {
              type: "array",
              items: { type: "string" },
              description: "Tag IDs (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is billable (optional)",
            },
          },
          required: ["workspaceId", "start"],
        },
      },
      {
        name: "updateTimeEntry",
        description: "Update an existing time entry",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            timeEntryId: {
              type: "string",
              description: "The time entry ID",
            },
            start: {
              type: "string",
              description: "New start time in ISO 8601 format (optional)",
            },
            end: {
              type: "string",
              description: "New end time in ISO 8601 format (optional)",
            },
            description: {
              type: "string",
              description: "New description (optional)",
            },
            projectId: {
              type: "string",
              description: "New project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "New task ID (optional)",
            },
            tagIds: {
              type: "array",
              items: { type: "string" },
              description: "New tag IDs (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is billable (optional)",
            },
          },
          required: ["workspaceId", "timeEntryId"],
        },
      },
      {
        name: "deleteTimeEntry",
        description: "Delete a time entry",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            timeEntryId: {
              type: "string",
              description: "The time entry ID",
            },
          },
          required: ["workspaceId", "timeEntryId"],
        },
      },
      {
        name: "bulkUpdateTimeEntries",
        description: "Update multiple time entries at once",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            timeEntryIds: {
              type: "array",
              items: { type: "string" },
              description: "Array of time entry IDs to update",
            },
            start: {
              type: "string",
              description: "New start time in ISO 8601 format (optional)",
            },
            end: {
              type: "string",
              description: "New end time in ISO 8601 format (optional)",
            },
            description: {
              type: "string",
              description: "New description (optional)",
            },
            projectId: {
              type: "string",
              description: "New project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "New task ID (optional)",
            },
            tagIds: {
              type: "array",
              items: { type: "string" },
              description: "New tag IDs (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is billable (optional)",
            },
          },
          required: ["workspaceId", "timeEntryIds"],
        },
      },
      {
        name: "bulkDeleteTimeEntries",
        description: "Delete multiple time entries at once",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            timeEntryIds: {
              type: "array",
              items: { type: "string" },
              description: "Array of time entry IDs to delete",
            },
          },
          required: ["workspaceId", "timeEntryIds"],
        },
      },
      // Timer Operations
      {
        name: "startTimer",
        description: "Start a new timer (running time entry)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            description: {
              type: "string",
              description: "Timer description (optional)",
            },
            projectId: {
              type: "string",
              description: "Project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "Task ID (optional)",
            },
            tagIds: {
              type: "array",
              items: { type: "string" },
              description: "Tag IDs (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is billable (optional)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "stopTimer",
        description: "Stop the currently running timer",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userId: {
              type: "string",
              description: "The user ID",
            },
          },
          required: ["workspaceId", "userId"],
        },
      },
      {
        name: "getActiveTimer",
        description: "Get the currently running timer (if any)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userId: {
              type: "string",
              description: "The user ID",
            },
          },
          required: ["workspaceId", "userId"],
        },
      },
      // User Management
      {
        name: "getCurrentUser",
        description: "Get the currently authenticated user's information",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "listWorkspaceUsers",
        description: "List all users in a workspace with optional filtering",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            email: {
              type: "string",
              description: "Filter by email (optional)",
            },
            projectId: {
              type: "string",
              description: "Filter by project ID (optional)",
            },
            status: {
              type: "string",
              description: "Filter by status (optional)",
            },
            name: {
              type: "string",
              description: "Filter by name (optional)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional)",
            },
          },
          required: ["workspaceId"],
        },
      },
      // User Group Management
      {
        name: "listUserGroups",
        description: "List all user groups in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createUserGroup",
        description: "Create a new user group in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "User group name",
            },
          },
          required: ["workspaceId", "name"],
        },
      },
      {
        name: "getUserGroup",
        description: "Get details for a specific user group",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userGroupId: {
              type: "string",
              description: "The user group ID",
            },
          },
          required: ["workspaceId", "userGroupId"],
        },
      },
      {
        name: "updateUserGroup",
        description: "Update a user group",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userGroupId: {
              type: "string",
              description: "The user group ID",
            },
            name: {
              type: "string",
              description: "New user group name (optional)",
            },
          },
          required: ["workspaceId", "userGroupId"],
        },
      },
      {
        name: "deleteUserGroup",
        description: "Delete a user group from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userGroupId: {
              type: "string",
              description: "The user group ID",
            },
          },
          required: ["workspaceId", "userGroupId"],
        },
      },
      {
        name: "addUserToGroup",
        description: "Add a user to a user group",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userGroupId: {
              type: "string",
              description: "The user group ID",
            },
            userId: {
              type: "string",
              description: "The user ID to add",
            },
          },
          required: ["workspaceId", "userGroupId", "userId"],
        },
      },
      {
        name: "removeUserFromGroup",
        description: "Remove a user from a user group",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userGroupId: {
              type: "string",
              description: "The user group ID",
            },
            userId: {
              type: "string",
              description: "The user ID to remove",
            },
          },
          required: ["workspaceId", "userGroupId", "userId"],
        },
      },
      // Reports
      {
        name: "getSummaryReport",
        description:
          "Get a summary report for a workspace with time grouped by projects, users, etc.",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            dateRangeStart: {
              type: "string",
              description: "Start date in ISO 8601 format",
            },
            dateRangeEnd: {
              type: "string",
              description: "End date in ISO 8601 format",
            },
            summaryFilter: {
              type: "object",
              description: "Summary filter options (optional)",
              properties: {
                groups: {
                  type: "array",
                  items: { type: "string" },
                  description:
                    "Grouping criteria (e.g., PROJECT, USER, TIMEENTRY)",
                },
              },
            },
            userIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by user IDs (optional)",
            },
            projectIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by project IDs (optional)",
            },
          },
          required: ["workspaceId", "dateRangeStart", "dateRangeEnd"],
        },
      },
      {
        name: "getDetailedReport",
        description:
          "Get a detailed report with individual time entries for a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            dateRangeStart: {
              type: "string",
              description: "Start date in ISO 8601 format",
            },
            dateRangeEnd: {
              type: "string",
              description: "End date in ISO 8601 format",
            },
            detailedFilter: {
              type: "object",
              description: "Detailed filter options (optional)",
              properties: {
                page: { type: "number" },
                pageSize: { type: "number" },
                sortColumn: { type: "string" },
                sortOrder: {
                  type: "string",
                  enum: ["ASCENDING", "DESCENDING"],
                },
              },
            },
            userIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by user IDs (optional)",
            },
            projectIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by project IDs (optional)",
            },
          },
          required: ["workspaceId", "dateRangeStart", "dateRangeEnd"],
        },
      },
      {
        name: "getWeeklyReport",
        description: "Get a weekly report for a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            dateRangeStart: {
              type: "string",
              description: "Start date in ISO 8601 format",
            },
            dateRangeEnd: {
              type: "string",
              description: "End date in ISO 8601 format",
            },
            weeklyFilter: {
              type: "object",
              description: "Weekly filter options (optional)",
              properties: {
                group: { type: "string" },
                subgroup: { type: "string" },
              },
            },
            userIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by user IDs (optional)",
            },
            projectIds: {
              type: "array",
              items: { type: "string" },
              description: "Filter by project IDs (optional)",
            },
          },
          required: ["workspaceId", "dateRangeStart", "dateRangeEnd"],
        },
      },
      // Shared Reports
      {
        name: "listSharedReports",
        description: "List all shared reports in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createSharedReport",
        description: "Create a new shared report in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "Report name",
            },
            reportType: {
              type: "string",
              description: "Report type (e.g., SUMMARY, DETAILED, WEEKLY)",
            },
            filter: {
              type: "object",
              description: "Report filter configuration",
            },
            isPublic: {
              type: "boolean",
              description:
                "Whether the report is publicly accessible (optional)",
            },
          },
          required: ["workspaceId", "name", "reportType", "filter"],
        },
      },
      {
        name: "getSharedReport",
        description: "Get details for a specific shared report",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            sharedReportId: {
              type: "string",
              description: "The shared report ID",
            },
          },
          required: ["workspaceId", "sharedReportId"],
        },
      },
      {
        name: "updateSharedReport",
        description: "Update a shared report",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            sharedReportId: {
              type: "string",
              description: "The shared report ID",
            },
            name: {
              type: "string",
              description: "New report name (optional)",
            },
            filter: {
              type: "object",
              description: "New report filter configuration (optional)",
            },
            isPublic: {
              type: "boolean",
              description:
                "Whether the report is publicly accessible (optional)",
            },
          },
          required: ["workspaceId", "sharedReportId"],
        },
      },
      {
        name: "deleteSharedReport",
        description: "Delete a shared report from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            sharedReportId: {
              type: "string",
              description: "The shared report ID",
            },
          },
          required: ["workspaceId", "sharedReportId"],
        },
      },
      // Invoice Management (paid feature)
      {
        name: "listInvoices",
        description: "List all invoices in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            status: {
              type: "string",
              description:
                "Filter by invoice status (optional, e.g. DRAFT, SENT, PAID)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createInvoice",
        description: "Create a new invoice in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            clientId: {
              type: "string",
              description: "The client ID for the invoice",
            },
            invoiceNumber: {
              type: "string",
              description: "Invoice number (optional)",
            },
            invoiceDate: {
              type: "string",
              description: "Invoice date in ISO 8601 format (optional)",
            },
            dueDate: {
              type: "string",
              description: "Due date in ISO 8601 format (optional)",
            },
            currency: {
              type: "string",
              description: "Currency code (optional)",
            },
            note: {
              type: "string",
              description: "Invoice note (optional)",
            },
            items: {
              type: "array",
              description: "Invoice line items (optional)",
              items: {
                type: "object",
                properties: {
                  description: { type: "string" },
                  quantity: { type: "number" },
                  unitPrice: { type: "number" },
                  projectId: { type: "string" },
                },
                required: ["description", "quantity", "unitPrice"],
              },
            },
          },
          required: ["workspaceId", "clientId"],
        },
      },
      {
        name: "getInvoice",
        description: "Get details for a specific invoice (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            invoiceId: {
              type: "string",
              description: "The invoice ID",
            },
          },
          required: ["workspaceId", "invoiceId"],
        },
      },
      {
        name: "updateInvoice",
        description: "Update an existing invoice (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            invoiceId: {
              type: "string",
              description: "The invoice ID",
            },
            clientId: {
              type: "string",
              description: "New client ID (optional)",
            },
            invoiceNumber: {
              type: "string",
              description: "New invoice number (optional)",
            },
            invoiceDate: {
              type: "string",
              description: "New invoice date in ISO 8601 format (optional)",
            },
            dueDate: {
              type: "string",
              description: "New due date in ISO 8601 format (optional)",
            },
            currency: {
              type: "string",
              description: "New currency code (optional)",
            },
            note: {
              type: "string",
              description: "New invoice note (optional)",
            },
            status: {
              type: "string",
              description: "New invoice status (optional)",
            },
            items: {
              type: "array",
              description: "New invoice line items (optional)",
              items: {
                type: "object",
                properties: {
                  description: { type: "string" },
                  quantity: { type: "number" },
                  unitPrice: { type: "number" },
                  projectId: { type: "string" },
                },
                required: ["description", "quantity", "unitPrice"],
              },
            },
          },
          required: ["workspaceId", "invoiceId"],
        },
      },
      {
        name: "deleteInvoice",
        description: "Delete an invoice from a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            invoiceId: {
              type: "string",
              description: "The invoice ID",
            },
          },
          required: ["workspaceId", "invoiceId"],
        },
      },
      // Expense Management (paid feature)
      {
        name: "listExpenses",
        description: "List all expenses in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "listExpenseCategories",
        description:
          "List all expense categories in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createExpense",
        description: "Create a new expense in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            date: {
              type: "string",
              description: "Expense date in ISO 8601 format",
            },
            amount: {
              type: "number",
              description: "Expense amount",
            },
            projectId: {
              type: "string",
              description: "Project ID (optional)",
            },
            categoryId: {
              type: "string",
              description: "Expense category ID (optional)",
            },
            notes: {
              type: "string",
              description: "Expense notes (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is expense billable (optional)",
            },
          },
          required: ["workspaceId", "date", "amount"],
        },
      },
      {
        name: "getExpense",
        description: "Get details for a specific expense (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            expenseId: {
              type: "string",
              description: "The expense ID",
            },
          },
          required: ["workspaceId", "expenseId"],
        },
      },
      {
        name: "updateExpense",
        description: "Update an existing expense (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            expenseId: {
              type: "string",
              description: "The expense ID",
            },
            date: {
              type: "string",
              description: "New expense date in ISO 8601 format (optional)",
            },
            amount: {
              type: "number",
              description: "New expense amount (optional)",
            },
            projectId: {
              type: "string",
              description: "New project ID (optional)",
            },
            categoryId: {
              type: "string",
              description: "New expense category ID (optional)",
            },
            notes: {
              type: "string",
              description: "New expense notes (optional)",
            },
            billable: {
              type: "boolean",
              description: "Is expense billable (optional)",
            },
          },
          required: ["workspaceId", "expenseId"],
        },
      },
      {
        name: "deleteExpense",
        description: "Delete an expense from a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            expenseId: {
              type: "string",
              description: "The expense ID",
            },
          },
          required: ["workspaceId", "expenseId"],
        },
      },
      // Time Off Management (paid feature)
      {
        name: "listTimeOffRequests",
        description: "List all time-off requests in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            status: {
              type: "string",
              description:
                "Filter by request status (optional, e.g. PENDING, APPROVED, REJECTED)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "listTimeOffPolicies",
        description: "List all time-off policies in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createTimeOffRequest",
        description: "Create a new time-off request (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            policyId: {
              type: "string",
              description: "The time-off policy ID",
            },
            startDate: {
              type: "string",
              description: "Start date in ISO 8601 format",
            },
            endDate: {
              type: "string",
              description: "End date in ISO 8601 format",
            },
            note: {
              type: "string",
              description: "Request note (optional)",
            },
          },
          required: ["workspaceId", "policyId", "startDate", "endDate"],
        },
      },
      {
        name: "getTimeOffRequest",
        description:
          "Get details for a specific time-off request (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            requestId: {
              type: "string",
              description: "The time-off request ID",
            },
          },
          required: ["workspaceId", "requestId"],
        },
      },
      {
        name: "updateTimeOffRequest",
        description: "Update a time-off request (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            requestId: {
              type: "string",
              description: "The time-off request ID",
            },
            startDate: {
              type: "string",
              description: "New start date in ISO 8601 format (optional)",
            },
            endDate: {
              type: "string",
              description: "New end date in ISO 8601 format (optional)",
            },
            note: {
              type: "string",
              description: "New note (optional)",
            },
            status: {
              type: "string",
              description: "New status (optional)",
            },
          },
          required: ["workspaceId", "requestId"],
        },
      },
      {
        name: "deleteTimeOffRequest",
        description: "Delete a time-off request (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            requestId: {
              type: "string",
              description: "The time-off request ID",
            },
          },
          required: ["workspaceId", "requestId"],
        },
      },
      // Approval Management (paid feature)
      {
        name: "listApprovalRequests",
        description: "List all approval requests in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            status: {
              type: "string",
              description:
                "Filter by approval status (optional, e.g. PENDING, APPROVED, REJECTED)",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "submitForApproval",
        description: "Submit time entries for approval (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            dateRangeStart: {
              type: "string",
              description: "Start date of the range in ISO 8601 format",
            },
            dateRangeEnd: {
              type: "string",
              description: "End date of the range in ISO 8601 format",
            },
          },
          required: ["workspaceId", "dateRangeStart", "dateRangeEnd"],
        },
      },
      {
        name: "updateApprovalRequest",
        description:
          "Update an approval request status (approve/reject) (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            approvalRequestId: {
              type: "string",
              description: "The approval request ID",
            },
            status: {
              type: "string",
              description: "New status (e.g., APPROVED, REJECTED)",
            },
          },
          required: ["workspaceId", "approvalRequestId", "status"],
        },
      },
      // Scheduling (Assignments) Management (paid feature)
      {
        name: "listAssignments",
        description:
          "List all scheduling assignments in a workspace (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createAssignment",
        description: "Create a new scheduling assignment (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            userId: {
              type: "string",
              description: "The user ID to assign",
            },
            startDate: {
              type: "string",
              description: "Start date in ISO 8601 format",
            },
            endDate: {
              type: "string",
              description: "End date in ISO 8601 format",
            },
            projectId: {
              type: "string",
              description: "Project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "Task ID (optional)",
            },
            hoursPerDay: {
              type: "number",
              description: "Hours per day for the assignment (optional)",
            },
            note: {
              type: "string",
              description: "Assignment note (optional)",
            },
          },
          required: ["workspaceId", "userId", "startDate", "endDate"],
        },
      },
      {
        name: "getAssignment",
        description:
          "Get details for a specific scheduling assignment (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            assignmentId: {
              type: "string",
              description: "The assignment ID",
            },
          },
          required: ["workspaceId", "assignmentId"],
        },
      },
      {
        name: "updateAssignment",
        description: "Update a scheduling assignment (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            assignmentId: {
              type: "string",
              description: "The assignment ID",
            },
            projectId: {
              type: "string",
              description: "New project ID (optional)",
            },
            taskId: {
              type: "string",
              description: "New task ID (optional)",
            },
            startDate: {
              type: "string",
              description: "New start date in ISO 8601 format (optional)",
            },
            endDate: {
              type: "string",
              description: "New end date in ISO 8601 format (optional)",
            },
            hoursPerDay: {
              type: "number",
              description: "New hours per day (optional)",
            },
            note: {
              type: "string",
              description: "New assignment note (optional)",
            },
          },
          required: ["workspaceId", "assignmentId"],
        },
      },
      {
        name: "deleteAssignment",
        description: "Delete a scheduling assignment (paid feature)",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            assignmentId: {
              type: "string",
              description: "The assignment ID",
            },
          },
          required: ["workspaceId", "assignmentId"],
        },
      },
      // Custom Field Management
      {
        name: "listCustomFields",
        description: "List all custom fields in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "getCustomField",
        description: "Get details for a specific custom field",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            customFieldId: {
              type: "string",
              description: "The custom field ID",
            },
          },
          required: ["workspaceId", "customFieldId"],
        },
      },
      {
        name: "createCustomField",
        description: "Create a new custom field in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "Custom field name",
            },
            type: {
              type: "string",
              description:
                "Custom field type (e.g., TXT, NUMBER, DROPDOWN, CHECKBOX, LINK)",
            },
            description: {
              type: "string",
              description: "Custom field description (optional)",
            },
            allowedValues: {
              type: "array",
              items: { type: "string" },
              description: "Allowed values for dropdown fields (optional)",
            },
            placeholder: {
              type: "string",
              description: "Placeholder text (optional)",
            },
            required: {
              type: "boolean",
              description: "Is the field required (optional)",
            },
            onlyAdminCanEdit: {
              type: "boolean",
              description: "Only admins can edit this field (optional)",
            },
          },
          required: ["workspaceId", "name", "type"],
        },
      },
      {
        name: "updateCustomField",
        description: "Update a custom field",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            customFieldId: {
              type: "string",
              description: "The custom field ID",
            },
            name: {
              type: "string",
              description: "New custom field name (optional)",
            },
            description: {
              type: "string",
              description: "New custom field description (optional)",
            },
            allowedValues: {
              type: "array",
              items: { type: "string" },
              description: "New allowed values (optional)",
            },
            placeholder: {
              type: "string",
              description: "New placeholder text (optional)",
            },
            required: {
              type: "boolean",
              description: "Is the field required (optional)",
            },
            onlyAdminCanEdit: {
              type: "boolean",
              description: "Only admins can edit this field (optional)",
            },
            status: {
              type: "string",
              description: "New status (optional)",
            },
          },
          required: ["workspaceId", "customFieldId"],
        },
      },
      {
        name: "deleteCustomField",
        description: "Delete a custom field from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            customFieldId: {
              type: "string",
              description: "The custom field ID",
            },
          },
          required: ["workspaceId", "customFieldId"],
        },
      },
      // Webhook Management
      {
        name: "listWebhooks",
        description: "List all webhooks in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            page: {
              type: "number",
              description: "Page number for pagination (optional, default 1)",
            },
            pageSize: {
              type: "number",
              description: "Number of results per page (optional, default 50)",
            },
          },
          required: ["workspaceId"],
        },
      },
      {
        name: "createWebhook",
        description: "Create a new webhook in a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            name: {
              type: "string",
              description: "Webhook name",
            },
            url: {
              type: "string",
              description: "Webhook URL to receive events",
            },
            triggerSource: {
              type: "array",
              items: { type: "string" },
              description:
                "Array of trigger source events (e.g., PROJECT, TASK, TIME_ENTRY, TAG)",
            },
            enabled: {
              type: "boolean",
              description: "Whether the webhook is enabled (optional)",
            },
            authToken: {
              type: "string",
              description: "Auth token for webhook verification (optional)",
            },
          },
          required: ["workspaceId", "name", "url", "triggerSource"],
        },
      },
      {
        name: "getWebhook",
        description: "Get details for a specific webhook",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            webhookId: {
              type: "string",
              description: "The webhook ID",
            },
          },
          required: ["workspaceId", "webhookId"],
        },
      },
      {
        name: "updateWebhook",
        description: "Update a webhook",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            webhookId: {
              type: "string",
              description: "The webhook ID",
            },
            name: {
              type: "string",
              description: "New webhook name (optional)",
            },
            url: {
              type: "string",
              description: "New webhook URL (optional)",
            },
            triggerSource: {
              type: "array",
              items: { type: "string" },
              description: "New trigger source events (optional)",
            },
            enabled: {
              type: "boolean",
              description: "Whether the webhook is enabled (optional)",
            },
            authToken: {
              type: "string",
              description: "New auth token (optional)",
            },
          },
          required: ["workspaceId", "webhookId"],
        },
      },
      {
        name: "deleteWebhook",
        description: "Delete a webhook from a workspace",
        inputSchema: {
          type: "object",
          properties: {
            workspaceId: {
              type: "string",
              description: "The workspace ID",
            },
            webhookId: {
              type: "string",
              description: "The webhook ID",
            },
          },
          required: ["workspaceId", "webhookId"],
        },
      },
    ],
  };
}

/**
 * Routes tool calls to the appropriate handler
 */
export async function callToolHandler(request: CallToolRequest) {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      // Workspace tools
      case "listWorkspaces": {
        const result = await workspaces.listWorkspaces();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getWorkspace": {
        const { workspaceId } = args as { workspaceId: string };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await workspaces.getWorkspace(workspaceId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateWorkspace": {
        const { workspaceId, name, settings } = args as {
          workspaceId: string;
          name?: string;
          settings?: Record<string, boolean>;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const updates: { name?: string; settings?: Record<string, boolean> } =
          {};
        if (name !== undefined) updates.name = name;
        if (settings !== undefined) updates.settings = settings;

        const result = await workspaces.updateWorkspace(workspaceId, updates);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      // Client tools
      case "listClients": {
        const { workspaceId, archived, name, page, pageSize } = args as {
          workspaceId: string;
          archived?: boolean;
          name?: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await clients.listClients(workspaceId, {
          archived,
          name,
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createClient": {
        const { workspaceId, name, address, note } = args as {
          workspaceId: string;
          name: string;
          address?: string;
          note?: string;
        };
        if (!workspaceId || !name) {
          throw new Error("workspaceId and name are required");
        }
        const result = await clients.createClient(workspaceId, {
          name,
          address,
          note,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateClient": {
        const { workspaceId, clientId, name, address, note, archived } =
          args as {
            workspaceId: string;
            clientId: string;
            name?: string;
            address?: string;
            note?: string;
            archived?: boolean;
          };
        if (!workspaceId || !clientId) {
          throw new Error("workspaceId and clientId are required");
        }
        const updates: {
          name?: string;
          address?: string;
          note?: string;
          archived?: boolean;
        } = {};
        if (name !== undefined) updates.name = name;
        if (address !== undefined) updates.address = address;
        if (note !== undefined) updates.note = note;
        if (archived !== undefined) updates.archived = archived;

        const result = await clients.updateClient(
          workspaceId,
          clientId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteClient": {
        const { workspaceId, clientId } = args as {
          workspaceId: string;
          clientId: string;
        };
        if (!workspaceId || !clientId) {
          throw new Error("workspaceId and clientId are required");
        }
        await clients.deleteClient(workspaceId, clientId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Client deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Project tools
      case "listProjects": {
        const { workspaceId, archived, name, clientId, page, pageSize } =
          args as {
            workspaceId: string;
            archived?: boolean;
            name?: string;
            clientId?: string;
            page?: number;
            pageSize?: number;
          };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await projects.listProjects(workspaceId, {
          archived,
          name,
          clientId,
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getProject": {
        const { workspaceId, projectId } = args as {
          workspaceId: string;
          projectId: string;
        };
        if (!workspaceId || !projectId) {
          throw new Error("workspaceId and projectId are required");
        }
        const result = await projects.getProject(workspaceId, projectId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createProject": {
        const { workspaceId, name, clientId, isPublic, color, billable, note } =
          args as {
            workspaceId: string;
            name: string;
            clientId?: string;
            isPublic?: boolean;
            color?: string;
            billable?: boolean;
            note?: string;
          };
        if (!workspaceId || !name) {
          throw new Error("workspaceId and name are required");
        }
        const projectData: {
          name: string;
          clientId?: string;
          isPublic?: boolean;
          color?: string;
          billable?: boolean;
          note?: string;
        } = { name };
        if (clientId !== undefined) projectData.clientId = clientId;
        if (isPublic !== undefined) projectData.isPublic = isPublic;
        if (color !== undefined) projectData.color = color;
        if (billable !== undefined) projectData.billable = billable;
        if (note !== undefined) projectData.note = note;

        const result = await projects.createProject(workspaceId, projectData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateProject": {
        const {
          workspaceId,
          projectId,
          name,
          clientId,
          isPublic,
          color,
          billable,
          archived,
          note,
        } = args as {
          workspaceId: string;
          projectId: string;
          name?: string;
          clientId?: string;
          isPublic?: boolean;
          color?: string;
          billable?: boolean;
          archived?: boolean;
          note?: string;
        };
        if (!workspaceId || !projectId) {
          throw new Error("workspaceId and projectId are required");
        }
        const updates: {
          name?: string;
          clientId?: string;
          isPublic?: boolean;
          color?: string;
          billable?: boolean;
          archived?: boolean;
          note?: string;
        } = {};
        if (name !== undefined) updates.name = name;
        if (clientId !== undefined) updates.clientId = clientId;
        if (isPublic !== undefined) updates.isPublic = isPublic;
        if (color !== undefined) updates.color = color;
        if (billable !== undefined) updates.billable = billable;
        if (archived !== undefined) updates.archived = archived;
        if (note !== undefined) updates.note = note;

        const result = await projects.updateProject(
          workspaceId,
          projectId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteProject": {
        const { workspaceId, projectId } = args as {
          workspaceId: string;
          projectId: string;
        };
        if (!workspaceId || !projectId) {
          throw new Error("workspaceId and projectId are required");
        }
        await projects.deleteProject(workspaceId, projectId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Project deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Task tools
      case "listTasks": {
        const { workspaceId, projectId, isActive, name, page, pageSize } =
          args as {
            workspaceId: string;
            projectId: string;
            isActive?: boolean;
            name?: string;
            page?: number;
            pageSize?: number;
          };
        if (!workspaceId || !projectId) {
          throw new Error("workspaceId and projectId are required");
        }
        const result = await tasks.listTasks(workspaceId, projectId, {
          isActive,
          name,
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createTask": {
        const {
          workspaceId,
          projectId,
          name,
          assigneeIds,
          estimate,
          status,
          billable,
        } = args as {
          workspaceId: string;
          projectId: string;
          name: string;
          assigneeIds?: string[];
          estimate?: string;
          status?: "ACTIVE" | "DONE";
          billable?: boolean;
        };
        if (!workspaceId || !projectId || !name) {
          throw new Error("workspaceId, projectId, and name are required");
        }
        const taskData: {
          name: string;
          projectId: string;
          assigneeIds?: string[];
          estimate?: string;
          status?: "ACTIVE" | "DONE";
          billable?: boolean;
        } = { name, projectId };
        if (assigneeIds !== undefined) taskData.assigneeIds = assigneeIds;
        if (estimate !== undefined) taskData.estimate = estimate;
        if (status !== undefined) taskData.status = status;
        if (billable !== undefined) taskData.billable = billable;

        const result = await tasks.createTask(workspaceId, projectId, taskData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateTask": {
        const {
          workspaceId,
          projectId,
          taskId,
          name,
          assigneeIds,
          estimate,
          status,
          billable,
        } = args as {
          workspaceId: string;
          projectId: string;
          taskId: string;
          name?: string;
          assigneeIds?: string[];
          estimate?: string;
          status?: "ACTIVE" | "DONE";
          billable?: boolean;
        };
        if (!workspaceId || !projectId || !taskId) {
          throw new Error("workspaceId, projectId, and taskId are required");
        }
        const updates: {
          name?: string;
          assigneeIds?: string[];
          estimate?: string;
          status?: "ACTIVE" | "DONE";
          billable?: boolean;
        } = {};
        if (name !== undefined) updates.name = name;
        if (assigneeIds !== undefined) updates.assigneeIds = assigneeIds;
        if (estimate !== undefined) updates.estimate = estimate;
        if (status !== undefined) updates.status = status;
        if (billable !== undefined) updates.billable = billable;

        const result = await tasks.updateTask(
          workspaceId,
          projectId,
          taskId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteTask": {
        const { workspaceId, projectId, taskId } = args as {
          workspaceId: string;
          projectId: string;
          taskId: string;
        };
        if (!workspaceId || !projectId || !taskId) {
          throw new Error("workspaceId, projectId, and taskId are required");
        }
        await tasks.deleteTask(workspaceId, projectId, taskId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Task deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      case "getTask": {
        const { workspaceId, projectId, taskId } = args as {
          workspaceId: string;
          projectId: string;
          taskId: string;
        };
        if (!workspaceId || !projectId || !taskId) {
          throw new Error("workspaceId, projectId, and taskId are required");
        }
        const result = await tasks.getTask(workspaceId, projectId, taskId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      // Tag tools
      case "listTags": {
        const { workspaceId, archived, name, page, pageSize } = args as {
          workspaceId: string;
          archived?: boolean;
          name?: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await tags.listTags(workspaceId, {
          archived,
          name,
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createTag": {
        const { workspaceId, name } = args as {
          workspaceId: string;
          name: string;
        };
        if (!workspaceId || !name) {
          throw new Error("workspaceId and name are required");
        }
        const result = await tags.createTag(workspaceId, { name });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateTag": {
        const { workspaceId, tagId, name, archived } = args as {
          workspaceId: string;
          tagId: string;
          name?: string;
          archived?: boolean;
        };
        if (!workspaceId || !tagId) {
          throw new Error("workspaceId and tagId are required");
        }
        const updates: { name?: string; archived?: boolean } = {};
        if (name !== undefined) updates.name = name;
        if (archived !== undefined) updates.archived = archived;

        const result = await tags.updateTag(workspaceId, tagId, updates);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteTag": {
        const { workspaceId, tagId } = args as {
          workspaceId: string;
          tagId: string;
        };
        if (!workspaceId || !tagId) {
          throw new Error("workspaceId and tagId are required");
        }
        await tags.deleteTag(workspaceId, tagId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Tag deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Time Entry tools
      case "listTimeEntries": {
        const {
          workspaceId,
          userId,
          start,
          end,
          description,
          projectId,
          taskId,
          tagIds,
          page,
          pageSize,
        } = args as {
          workspaceId: string;
          userId: string;
          start?: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId || !userId) {
          throw new Error("workspaceId and userId are required");
        }
        const result = await timeEntries.listTimeEntries(workspaceId, userId, {
          start,
          end,
          description,
          projectId,
          taskId,
          tagIds,
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getTimeEntry": {
        const { workspaceId, timeEntryId } = args as {
          workspaceId: string;
          timeEntryId: string;
        };
        if (!workspaceId || !timeEntryId) {
          throw new Error("workspaceId and timeEntryId are required");
        }
        const result = await timeEntries.getTimeEntry(workspaceId, timeEntryId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createTimeEntry": {
        const {
          workspaceId,
          start,
          end,
          description,
          projectId,
          taskId,
          tagIds,
          billable,
        } = args as {
          workspaceId: string;
          start: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        };
        if (!workspaceId || !start) {
          throw new Error("workspaceId and start are required");
        }
        const entryData: {
          start: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        } = { start };
        if (end !== undefined) entryData.end = end;
        if (description !== undefined) entryData.description = description;
        if (projectId !== undefined) entryData.projectId = projectId;
        if (taskId !== undefined) entryData.taskId = taskId;
        if (tagIds !== undefined) entryData.tagIds = tagIds;
        if (billable !== undefined) entryData.billable = billable;

        const result = await timeEntries.createTimeEntry(
          workspaceId,
          entryData,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateTimeEntry": {
        const {
          workspaceId,
          timeEntryId,
          start,
          end,
          description,
          projectId,
          taskId,
          tagIds,
          billable,
        } = args as {
          workspaceId: string;
          timeEntryId: string;
          start?: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        };
        if (!workspaceId || !timeEntryId) {
          throw new Error("workspaceId and timeEntryId are required");
        }
        const updates: {
          start?: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        } = {};
        if (start !== undefined) updates.start = start;
        if (end !== undefined) updates.end = end;
        if (description !== undefined) updates.description = description;
        if (projectId !== undefined) updates.projectId = projectId;
        if (taskId !== undefined) updates.taskId = taskId;
        if (tagIds !== undefined) updates.tagIds = tagIds;
        if (billable !== undefined) updates.billable = billable;

        const result = await timeEntries.updateTimeEntry(
          workspaceId,
          timeEntryId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteTimeEntry": {
        const { workspaceId, timeEntryId } = args as {
          workspaceId: string;
          timeEntryId: string;
        };
        if (!workspaceId || !timeEntryId) {
          throw new Error("workspaceId and timeEntryId are required");
        }
        await timeEntries.deleteTimeEntry(workspaceId, timeEntryId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Time entry deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      case "bulkUpdateTimeEntries": {
        const {
          workspaceId,
          timeEntryIds,
          start,
          end,
          description,
          projectId,
          taskId,
          tagIds,
          billable,
        } = args as {
          workspaceId: string;
          timeEntryIds: string[];
          start?: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        };
        if (!workspaceId || !timeEntryIds || timeEntryIds.length === 0) {
          throw new Error("workspaceId and timeEntryIds are required");
        }
        const updates: {
          start?: string;
          end?: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        } = {};
        if (start !== undefined) updates.start = start;
        if (end !== undefined) updates.end = end;
        if (description !== undefined) updates.description = description;
        if (projectId !== undefined) updates.projectId = projectId;
        if (taskId !== undefined) updates.taskId = taskId;
        if (tagIds !== undefined) updates.tagIds = tagIds;
        if (billable !== undefined) updates.billable = billable;

        const result = await timeEntries.bulkUpdateTimeEntries(
          workspaceId,
          timeEntryIds,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "bulkDeleteTimeEntries": {
        const { workspaceId, timeEntryIds } = args as {
          workspaceId: string;
          timeEntryIds: string[];
        };
        if (!workspaceId || !timeEntryIds || timeEntryIds.length === 0) {
          throw new Error("workspaceId and timeEntryIds are required");
        }
        await timeEntries.bulkDeleteTimeEntries(workspaceId, timeEntryIds);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  success: true,
                  message: `${timeEntryIds.length} time entries deleted`,
                },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Timer tools
      case "startTimer": {
        const {
          workspaceId,
          description,
          projectId,
          taskId,
          tagIds,
          billable,
        } = args as {
          workspaceId: string;
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const timerData: {
          description?: string;
          projectId?: string;
          taskId?: string;
          tagIds?: string[];
          billable?: boolean;
        } = {};
        if (description !== undefined) timerData.description = description;
        if (projectId !== undefined) timerData.projectId = projectId;
        if (taskId !== undefined) timerData.taskId = taskId;
        if (tagIds !== undefined) timerData.tagIds = tagIds;
        if (billable !== undefined) timerData.billable = billable;

        const result = await timer.startTimer(workspaceId, timerData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "stopTimer": {
        const { workspaceId, userId } = args as {
          workspaceId: string;
          userId: string;
        };
        if (!workspaceId || !userId) {
          throw new Error("workspaceId and userId are required");
        }
        const result = await timer.stopTimer(workspaceId, userId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getActiveTimer": {
        const { workspaceId, userId } = args as {
          workspaceId: string;
          userId: string;
        };
        if (!workspaceId || !userId) {
          throw new Error("workspaceId and userId are required");
        }
        const result = await timer.getActiveTimer(workspaceId, userId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                result || { message: "No active timer" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // User tools
      case "getCurrentUser": {
        const result = await users.getCurrentUser();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "listWorkspaceUsers": {
        const { workspaceId, email, projectId, status, name, page, pageSize } =
          args as {
            workspaceId: string;
            email?: string;
            projectId?: string;
            status?: string;
            name?: string;
            page?: number;
            pageSize?: number;
          };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await users.listWorkspaceUsers(workspaceId, {
          email,
          projectId,
          status,
          name,
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      // User Group tools
      case "listUserGroups": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await userGroups.listUserGroups(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createUserGroup": {
        const { workspaceId, name } = args as {
          workspaceId: string;
          name: string;
        };
        if (!workspaceId || !name) {
          throw new Error("workspaceId and name are required");
        }
        const result = await userGroups.createUserGroup(workspaceId, { name });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getUserGroup": {
        const { workspaceId, userGroupId } = args as {
          workspaceId: string;
          userGroupId: string;
        };
        if (!workspaceId || !userGroupId) {
          throw new Error("workspaceId and userGroupId are required");
        }
        const result = await userGroups.getUserGroup(workspaceId, userGroupId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateUserGroup": {
        const { workspaceId, userGroupId, name } = args as {
          workspaceId: string;
          userGroupId: string;
          name?: string;
        };
        if (!workspaceId || !userGroupId) {
          throw new Error("workspaceId and userGroupId are required");
        }
        const updates: { name?: string } = {};
        if (name !== undefined) updates.name = name;

        const result = await userGroups.updateUserGroup(
          workspaceId,
          userGroupId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteUserGroup": {
        const { workspaceId, userGroupId } = args as {
          workspaceId: string;
          userGroupId: string;
        };
        if (!workspaceId || !userGroupId) {
          throw new Error("workspaceId and userGroupId are required");
        }
        await userGroups.deleteUserGroup(workspaceId, userGroupId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "User group deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      case "addUserToGroup": {
        const { workspaceId, userGroupId, userId } = args as {
          workspaceId: string;
          userGroupId: string;
          userId: string;
        };
        if (!workspaceId || !userGroupId || !userId) {
          throw new Error("workspaceId, userGroupId, and userId are required");
        }
        const result = await userGroups.addUserToGroup(
          workspaceId,
          userGroupId,
          userId,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "removeUserFromGroup": {
        const { workspaceId, userGroupId, userId } = args as {
          workspaceId: string;
          userGroupId: string;
          userId: string;
        };
        if (!workspaceId || !userGroupId || !userId) {
          throw new Error("workspaceId, userGroupId, and userId are required");
        }
        await userGroups.removeUserFromGroup(workspaceId, userGroupId, userId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "User removed from group" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Report tools
      case "getSummaryReport": {
        const {
          workspaceId,
          dateRangeStart,
          dateRangeEnd,
          summaryFilter,
          userIds,
          projectIds,
        } = args as {
          workspaceId: string;
          dateRangeStart: string;
          dateRangeEnd: string;
          summaryFilter?: { groups?: string[] };
          userIds?: string[];
          projectIds?: string[];
        };
        if (!workspaceId || !dateRangeStart || !dateRangeEnd) {
          throw new Error(
            "workspaceId, dateRangeStart, and dateRangeEnd are required",
          );
        }
        const reportData: Record<string, unknown> = {
          dateRangeStart,
          dateRangeEnd,
        };
        if (summaryFilter !== undefined)
          reportData.summaryFilter = summaryFilter;
        if (userIds !== undefined)
          reportData.users = { ids: userIds, contains: "CONTAINS" };
        if (projectIds !== undefined)
          reportData.projects = { ids: projectIds, contains: "CONTAINS" };

        const result = await reports.getSummaryReport(
          workspaceId,
          reportData as unknown as Parameters<
            typeof reports.getSummaryReport
          >[1],
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getDetailedReport": {
        const {
          workspaceId,
          dateRangeStart,
          dateRangeEnd,
          detailedFilter,
          userIds,
          projectIds,
        } = args as {
          workspaceId: string;
          dateRangeStart: string;
          dateRangeEnd: string;
          detailedFilter?: {
            page?: number;
            pageSize?: number;
            sortColumn?: string;
            sortOrder?: "ASCENDING" | "DESCENDING";
          };
          userIds?: string[];
          projectIds?: string[];
        };
        if (!workspaceId || !dateRangeStart || !dateRangeEnd) {
          throw new Error(
            "workspaceId, dateRangeStart, and dateRangeEnd are required",
          );
        }
        const reportData: Record<string, unknown> = {
          dateRangeStart,
          dateRangeEnd,
        };
        if (detailedFilter !== undefined)
          reportData.detailedFilter = detailedFilter;
        if (userIds !== undefined)
          reportData.users = { ids: userIds, contains: "CONTAINS" };
        if (projectIds !== undefined)
          reportData.projects = { ids: projectIds, contains: "CONTAINS" };

        const result = await reports.getDetailedReport(
          workspaceId,
          reportData as unknown as Parameters<
            typeof reports.getDetailedReport
          >[1],
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getWeeklyReport": {
        const {
          workspaceId,
          dateRangeStart,
          dateRangeEnd,
          weeklyFilter,
          userIds,
          projectIds,
        } = args as {
          workspaceId: string;
          dateRangeStart: string;
          dateRangeEnd: string;
          weeklyFilter?: { group: string; subgroup: string };
          userIds?: string[];
          projectIds?: string[];
        };
        if (!workspaceId || !dateRangeStart || !dateRangeEnd) {
          throw new Error(
            "workspaceId, dateRangeStart, and dateRangeEnd are required",
          );
        }
        const reportData: Record<string, unknown> = {
          dateRangeStart,
          dateRangeEnd,
        };
        if (weeklyFilter !== undefined) reportData.weeklyFilter = weeklyFilter;
        if (userIds !== undefined)
          reportData.users = { ids: userIds, contains: "CONTAINS" };
        if (projectIds !== undefined)
          reportData.projects = { ids: projectIds, contains: "CONTAINS" };

        const result = await reports.getWeeklyReport(
          workspaceId,
          reportData as unknown as Parameters<
            typeof reports.getWeeklyReport
          >[1],
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      // Shared Report tools
      case "listSharedReports": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await sharedReports.listSharedReports(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createSharedReport": {
        const { workspaceId, name, reportType, filter, isPublic } = args as {
          workspaceId: string;
          name: string;
          reportType: string;
          filter: Record<string, unknown>;
          isPublic?: boolean;
        };
        if (!workspaceId || !name || !reportType || !filter) {
          throw new Error(
            "workspaceId, name, reportType, and filter are required",
          );
        }
        const reportData: {
          name: string;
          reportType: string;
          filter: Record<string, unknown>;
          isPublic?: boolean;
        } = { name, reportType, filter };
        if (isPublic !== undefined) reportData.isPublic = isPublic;

        const result = await sharedReports.createSharedReport(
          workspaceId,
          reportData,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getSharedReport": {
        const { workspaceId, sharedReportId } = args as {
          workspaceId: string;
          sharedReportId: string;
        };
        if (!workspaceId || !sharedReportId) {
          throw new Error("workspaceId and sharedReportId are required");
        }
        const result = await sharedReports.getSharedReport(
          workspaceId,
          sharedReportId,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateSharedReport": {
        const { workspaceId, sharedReportId, name, filter, isPublic } =
          args as {
            workspaceId: string;
            sharedReportId: string;
            name?: string;
            filter?: Record<string, unknown>;
            isPublic?: boolean;
          };
        if (!workspaceId || !sharedReportId) {
          throw new Error("workspaceId and sharedReportId are required");
        }
        const updates: {
          name?: string;
          filter?: Record<string, unknown>;
          isPublic?: boolean;
        } = {};
        if (name !== undefined) updates.name = name;
        if (filter !== undefined) updates.filter = filter;
        if (isPublic !== undefined) updates.isPublic = isPublic;

        const result = await sharedReports.updateSharedReport(
          workspaceId,
          sharedReportId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteSharedReport": {
        const { workspaceId, sharedReportId } = args as {
          workspaceId: string;
          sharedReportId: string;
        };
        if (!workspaceId || !sharedReportId) {
          throw new Error("workspaceId and sharedReportId are required");
        }
        await sharedReports.deleteSharedReport(workspaceId, sharedReportId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Shared report deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Invoice tools
      case "listInvoices": {
        const { workspaceId, status, page, pageSize } = args as {
          workspaceId: string;
          status?: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await invoices.listInvoices(workspaceId, {
          page,
          pageSize,
          status,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createInvoice": {
        const {
          workspaceId,
          clientId,
          invoiceNumber,
          invoiceDate,
          dueDate,
          currency,
          note,
          items,
        } = args as {
          workspaceId: string;
          clientId: string;
          invoiceNumber?: string;
          invoiceDate?: string;
          dueDate?: string;
          currency?: string;
          note?: string;
          items?: {
            description: string;
            quantity: number;
            unitPrice: number;
            projectId?: string;
          }[];
        };
        if (!workspaceId || !clientId) {
          throw new Error("workspaceId and clientId are required");
        }
        const invoiceData: {
          clientId: string;
          invoiceNumber?: string;
          invoiceDate?: string;
          dueDate?: string;
          currency?: string;
          note?: string;
          items?: {
            description: string;
            quantity: number;
            unitPrice: number;
            projectId?: string;
          }[];
        } = { clientId };
        if (invoiceNumber !== undefined)
          invoiceData.invoiceNumber = invoiceNumber;
        if (invoiceDate !== undefined) invoiceData.invoiceDate = invoiceDate;
        if (dueDate !== undefined) invoiceData.dueDate = dueDate;
        if (currency !== undefined) invoiceData.currency = currency;
        if (note !== undefined) invoiceData.note = note;
        if (items !== undefined) invoiceData.items = items;

        const result = await invoices.createInvoice(workspaceId, invoiceData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getInvoice": {
        const { workspaceId, invoiceId } = args as {
          workspaceId: string;
          invoiceId: string;
        };
        if (!workspaceId || !invoiceId) {
          throw new Error("workspaceId and invoiceId are required");
        }
        const result = await invoices.getInvoice(workspaceId, invoiceId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateInvoice": {
        const {
          workspaceId,
          invoiceId,
          clientId,
          invoiceNumber,
          invoiceDate,
          dueDate,
          currency,
          note,
          status,
          items,
        } = args as {
          workspaceId: string;
          invoiceId: string;
          clientId?: string;
          invoiceNumber?: string;
          invoiceDate?: string;
          dueDate?: string;
          currency?: string;
          note?: string;
          status?: string;
          items?: {
            description: string;
            quantity: number;
            unitPrice: number;
            projectId?: string;
          }[];
        };
        if (!workspaceId || !invoiceId) {
          throw new Error("workspaceId and invoiceId are required");
        }
        const updates: {
          clientId?: string;
          invoiceNumber?: string;
          invoiceDate?: string;
          dueDate?: string;
          currency?: string;
          note?: string;
          status?: string;
          items?: {
            description: string;
            quantity: number;
            unitPrice: number;
            projectId?: string;
          }[];
        } = {};
        if (clientId !== undefined) updates.clientId = clientId;
        if (invoiceNumber !== undefined) updates.invoiceNumber = invoiceNumber;
        if (invoiceDate !== undefined) updates.invoiceDate = invoiceDate;
        if (dueDate !== undefined) updates.dueDate = dueDate;
        if (currency !== undefined) updates.currency = currency;
        if (note !== undefined) updates.note = note;
        if (status !== undefined) updates.status = status;
        if (items !== undefined) updates.items = items;

        const result = await invoices.updateInvoice(
          workspaceId,
          invoiceId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteInvoice": {
        const { workspaceId, invoiceId } = args as {
          workspaceId: string;
          invoiceId: string;
        };
        if (!workspaceId || !invoiceId) {
          throw new Error("workspaceId and invoiceId are required");
        }
        await invoices.deleteInvoice(workspaceId, invoiceId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Invoice deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Expense tools
      case "listExpenses": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await expenses.listExpenses(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "listExpenseCategories": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await expenses.listExpenseCategories(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createExpense": {
        const {
          workspaceId,
          date,
          amount,
          projectId,
          categoryId,
          notes,
          billable,
        } = args as {
          workspaceId: string;
          date: string;
          amount: number;
          projectId?: string;
          categoryId?: string;
          notes?: string;
          billable?: boolean;
        };
        if (!workspaceId || !date || amount === undefined) {
          throw new Error("workspaceId, date, and amount are required");
        }
        const expenseData: {
          date: string;
          amount: number;
          projectId?: string;
          categoryId?: string;
          notes?: string;
          billable?: boolean;
        } = { date, amount };
        if (projectId !== undefined) expenseData.projectId = projectId;
        if (categoryId !== undefined) expenseData.categoryId = categoryId;
        if (notes !== undefined) expenseData.notes = notes;
        if (billable !== undefined) expenseData.billable = billable;

        const result = await expenses.createExpense(workspaceId, expenseData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getExpense": {
        const { workspaceId, expenseId } = args as {
          workspaceId: string;
          expenseId: string;
        };
        if (!workspaceId || !expenseId) {
          throw new Error("workspaceId and expenseId are required");
        }
        const result = await expenses.getExpense(workspaceId, expenseId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateExpense": {
        const {
          workspaceId,
          expenseId,
          date,
          amount,
          projectId,
          categoryId,
          notes,
          billable,
        } = args as {
          workspaceId: string;
          expenseId: string;
          date?: string;
          amount?: number;
          projectId?: string;
          categoryId?: string;
          notes?: string;
          billable?: boolean;
        };
        if (!workspaceId || !expenseId) {
          throw new Error("workspaceId and expenseId are required");
        }
        const updates: {
          date?: string;
          amount?: number;
          projectId?: string;
          categoryId?: string;
          notes?: string;
          billable?: boolean;
        } = {};
        if (date !== undefined) updates.date = date;
        if (amount !== undefined) updates.amount = amount;
        if (projectId !== undefined) updates.projectId = projectId;
        if (categoryId !== undefined) updates.categoryId = categoryId;
        if (notes !== undefined) updates.notes = notes;
        if (billable !== undefined) updates.billable = billable;

        const result = await expenses.updateExpense(
          workspaceId,
          expenseId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteExpense": {
        const { workspaceId, expenseId } = args as {
          workspaceId: string;
          expenseId: string;
        };
        if (!workspaceId || !expenseId) {
          throw new Error("workspaceId and expenseId are required");
        }
        await expenses.deleteExpense(workspaceId, expenseId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Expense deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Time Off tools
      case "listTimeOffRequests": {
        const { workspaceId, status, page, pageSize } = args as {
          workspaceId: string;
          status?: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await timeOff.listTimeOffRequests(workspaceId, {
          page,
          pageSize,
          status,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "listTimeOffPolicies": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await timeOff.listTimeOffPolicies(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createTimeOffRequest": {
        const { workspaceId, policyId, startDate, endDate, note } = args as {
          workspaceId: string;
          policyId: string;
          startDate: string;
          endDate: string;
          note?: string;
        };
        if (!workspaceId || !policyId || !startDate || !endDate) {
          throw new Error(
            "workspaceId, policyId, startDate, and endDate are required",
          );
        }
        const requestData: {
          policyId: string;
          startDate: string;
          endDate: string;
          note?: string;
        } = { policyId, startDate, endDate };
        if (note !== undefined) requestData.note = note;

        const result = await timeOff.createTimeOffRequest(
          workspaceId,
          requestData,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getTimeOffRequest": {
        const { workspaceId, requestId } = args as {
          workspaceId: string;
          requestId: string;
        };
        if (!workspaceId || !requestId) {
          throw new Error("workspaceId and requestId are required");
        }
        const result = await timeOff.getTimeOffRequest(workspaceId, requestId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateTimeOffRequest": {
        const { workspaceId, requestId, startDate, endDate, note, status } =
          args as {
            workspaceId: string;
            requestId: string;
            startDate?: string;
            endDate?: string;
            note?: string;
            status?: string;
          };
        if (!workspaceId || !requestId) {
          throw new Error("workspaceId and requestId are required");
        }
        const updates: {
          startDate?: string;
          endDate?: string;
          note?: string;
          status?: string;
        } = {};
        if (startDate !== undefined) updates.startDate = startDate;
        if (endDate !== undefined) updates.endDate = endDate;
        if (note !== undefined) updates.note = note;
        if (status !== undefined) updates.status = status;

        const result = await timeOff.updateTimeOffRequest(
          workspaceId,
          requestId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteTimeOffRequest": {
        const { workspaceId, requestId } = args as {
          workspaceId: string;
          requestId: string;
        };
        if (!workspaceId || !requestId) {
          throw new Error("workspaceId and requestId are required");
        }
        await timeOff.deleteTimeOffRequest(workspaceId, requestId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Time-off request deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Approval tools
      case "listApprovalRequests": {
        const { workspaceId, status, page, pageSize } = args as {
          workspaceId: string;
          status?: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await approvals.listApprovalRequests(workspaceId, {
          page,
          pageSize,
          status,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "submitForApproval": {
        const { workspaceId, dateRangeStart, dateRangeEnd } = args as {
          workspaceId: string;
          dateRangeStart: string;
          dateRangeEnd: string;
        };
        if (!workspaceId || !dateRangeStart || !dateRangeEnd) {
          throw new Error(
            "workspaceId, dateRangeStart, and dateRangeEnd are required",
          );
        }
        const result = await approvals.submitForApproval(workspaceId, {
          dateRangeStart,
          dateRangeEnd,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateApprovalRequest": {
        const { workspaceId, approvalRequestId, status } = args as {
          workspaceId: string;
          approvalRequestId: string;
          status: string;
        };
        if (!workspaceId || !approvalRequestId || !status) {
          throw new Error(
            "workspaceId, approvalRequestId, and status are required",
          );
        }
        const result = await approvals.updateApprovalRequest(
          workspaceId,
          approvalRequestId,
          { status },
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      // Scheduling (Assignment) tools
      case "listAssignments": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await scheduling.listAssignments(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createAssignment": {
        const {
          workspaceId,
          userId,
          startDate,
          endDate,
          projectId,
          taskId,
          hoursPerDay,
          note,
        } = args as {
          workspaceId: string;
          userId: string;
          startDate: string;
          endDate: string;
          projectId?: string;
          taskId?: string;
          hoursPerDay?: number;
          note?: string;
        };
        if (!workspaceId || !userId || !startDate || !endDate) {
          throw new Error(
            "workspaceId, userId, startDate, and endDate are required",
          );
        }
        const assignmentData: {
          userId: string;
          startDate: string;
          endDate: string;
          projectId?: string;
          taskId?: string;
          hoursPerDay?: number;
          note?: string;
        } = { userId, startDate, endDate };
        if (projectId !== undefined) assignmentData.projectId = projectId;
        if (taskId !== undefined) assignmentData.taskId = taskId;
        if (hoursPerDay !== undefined) assignmentData.hoursPerDay = hoursPerDay;
        if (note !== undefined) assignmentData.note = note;

        const result = await scheduling.createAssignment(
          workspaceId,
          assignmentData,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getAssignment": {
        const { workspaceId, assignmentId } = args as {
          workspaceId: string;
          assignmentId: string;
        };
        if (!workspaceId || !assignmentId) {
          throw new Error("workspaceId and assignmentId are required");
        }
        const result = await scheduling.getAssignment(
          workspaceId,
          assignmentId,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateAssignment": {
        const {
          workspaceId,
          assignmentId,
          projectId,
          taskId,
          startDate,
          endDate,
          hoursPerDay,
          note,
        } = args as {
          workspaceId: string;
          assignmentId: string;
          projectId?: string;
          taskId?: string;
          startDate?: string;
          endDate?: string;
          hoursPerDay?: number;
          note?: string;
        };
        if (!workspaceId || !assignmentId) {
          throw new Error("workspaceId and assignmentId are required");
        }
        const updates: {
          projectId?: string;
          taskId?: string;
          startDate?: string;
          endDate?: string;
          hoursPerDay?: number;
          note?: string;
        } = {};
        if (projectId !== undefined) updates.projectId = projectId;
        if (taskId !== undefined) updates.taskId = taskId;
        if (startDate !== undefined) updates.startDate = startDate;
        if (endDate !== undefined) updates.endDate = endDate;
        if (hoursPerDay !== undefined) updates.hoursPerDay = hoursPerDay;
        if (note !== undefined) updates.note = note;

        const result = await scheduling.updateAssignment(
          workspaceId,
          assignmentId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteAssignment": {
        const { workspaceId, assignmentId } = args as {
          workspaceId: string;
          assignmentId: string;
        };
        if (!workspaceId || !assignmentId) {
          throw new Error("workspaceId and assignmentId are required");
        }
        await scheduling.deleteAssignment(workspaceId, assignmentId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Assignment deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Custom Field tools
      case "listCustomFields": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await customFields.listCustomFields(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getCustomField": {
        const { workspaceId, customFieldId } = args as {
          workspaceId: string;
          customFieldId: string;
        };
        if (!workspaceId || !customFieldId) {
          throw new Error("workspaceId and customFieldId are required");
        }
        const result = await customFields.getCustomField(
          workspaceId,
          customFieldId,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createCustomField": {
        const {
          workspaceId,
          name,
          type,
          description,
          allowedValues,
          placeholder,
          required,
          onlyAdminCanEdit,
        } = args as {
          workspaceId: string;
          name: string;
          type: string;
          description?: string;
          allowedValues?: string[];
          placeholder?: string;
          required?: boolean;
          onlyAdminCanEdit?: boolean;
        };
        if (!workspaceId || !name || !type) {
          throw new Error("workspaceId, name, and type are required");
        }
        const fieldData: {
          name: string;
          type: string;
          description?: string;
          allowedValues?: string[];
          placeholder?: string;
          required?: boolean;
          onlyAdminCanEdit?: boolean;
        } = { name, type };
        if (description !== undefined) fieldData.description = description;
        if (allowedValues !== undefined)
          fieldData.allowedValues = allowedValues;
        if (placeholder !== undefined) fieldData.placeholder = placeholder;
        if (required !== undefined) fieldData.required = required;
        if (onlyAdminCanEdit !== undefined)
          fieldData.onlyAdminCanEdit = onlyAdminCanEdit;

        const result = await customFields.createCustomField(
          workspaceId,
          fieldData,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateCustomField": {
        const {
          workspaceId,
          customFieldId,
          name,
          description,
          allowedValues,
          placeholder,
          required,
          onlyAdminCanEdit,
          status,
        } = args as {
          workspaceId: string;
          customFieldId: string;
          name?: string;
          description?: string;
          allowedValues?: string[];
          placeholder?: string;
          required?: boolean;
          onlyAdminCanEdit?: boolean;
          status?: string;
        };
        if (!workspaceId || !customFieldId) {
          throw new Error("workspaceId and customFieldId are required");
        }
        const updates: {
          name?: string;
          description?: string;
          allowedValues?: string[];
          placeholder?: string;
          required?: boolean;
          onlyAdminCanEdit?: boolean;
          status?: string;
        } = {};
        if (name !== undefined) updates.name = name;
        if (description !== undefined) updates.description = description;
        if (allowedValues !== undefined) updates.allowedValues = allowedValues;
        if (placeholder !== undefined) updates.placeholder = placeholder;
        if (required !== undefined) updates.required = required;
        if (onlyAdminCanEdit !== undefined)
          updates.onlyAdminCanEdit = onlyAdminCanEdit;
        if (status !== undefined) updates.status = status;

        const result = await customFields.updateCustomField(
          workspaceId,
          customFieldId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteCustomField": {
        const { workspaceId, customFieldId } = args as {
          workspaceId: string;
          customFieldId: string;
        };
        if (!workspaceId || !customFieldId) {
          throw new Error("workspaceId and customFieldId are required");
        }
        await customFields.deleteCustomField(workspaceId, customFieldId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Custom field deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      // Webhook tools
      case "listWebhooks": {
        const { workspaceId, page, pageSize } = args as {
          workspaceId: string;
          page?: number;
          pageSize?: number;
        };
        if (!workspaceId) {
          throw new Error("workspaceId is required");
        }
        const result = await webhooks.listWebhooks(workspaceId, {
          page,
          pageSize,
        });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "createWebhook": {
        const { workspaceId, name, url, triggerSource, enabled, authToken } =
          args as {
            workspaceId: string;
            name: string;
            url: string;
            triggerSource: string[];
            enabled?: boolean;
            authToken?: string;
          };
        if (!workspaceId || !name || !url || !triggerSource) {
          throw new Error(
            "workspaceId, name, url, and triggerSource are required",
          );
        }
        const webhookData: {
          name: string;
          url: string;
          triggerSource: string[];
          enabled?: boolean;
          authToken?: string;
        } = { name, url, triggerSource };
        if (enabled !== undefined) webhookData.enabled = enabled;
        if (authToken !== undefined) webhookData.authToken = authToken;

        const result = await webhooks.createWebhook(workspaceId, webhookData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "getWebhook": {
        const { workspaceId, webhookId } = args as {
          workspaceId: string;
          webhookId: string;
        };
        if (!workspaceId || !webhookId) {
          throw new Error("workspaceId and webhookId are required");
        }
        const result = await webhooks.getWebhook(workspaceId, webhookId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "updateWebhook": {
        const {
          workspaceId,
          webhookId,
          name,
          url,
          triggerSource,
          enabled,
          authToken,
        } = args as {
          workspaceId: string;
          webhookId: string;
          name?: string;
          url?: string;
          triggerSource?: string[];
          enabled?: boolean;
          authToken?: string;
        };
        if (!workspaceId || !webhookId) {
          throw new Error("workspaceId and webhookId are required");
        }
        const updates: {
          name?: string;
          url?: string;
          triggerSource?: string[];
          enabled?: boolean;
          authToken?: string;
        } = {};
        if (name !== undefined) updates.name = name;
        if (url !== undefined) updates.url = url;
        if (triggerSource !== undefined) updates.triggerSource = triggerSource;
        if (enabled !== undefined) updates.enabled = enabled;
        if (authToken !== undefined) updates.authToken = authToken;

        const result = await webhooks.updateWebhook(
          workspaceId,
          webhookId,
          updates,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "deleteWebhook": {
        const { workspaceId, webhookId } = args as {
          workspaceId: string;
          webhookId: string;
        };
        if (!workspaceId || !webhookId) {
          throw new Error("workspaceId and webhookId are required");
        }
        await webhooks.deleteWebhook(workspaceId, webhookId);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { success: true, message: "Webhook deleted" },
                null,
                2,
              ),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ error: errorMessage }, null, 2),
        },
      ],
      isError: true,
    };
  }
}

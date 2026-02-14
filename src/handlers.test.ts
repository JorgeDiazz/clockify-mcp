import { describe, it, expect, vi, beforeEach } from "vitest";
import type { CallToolRequest } from "@modelcontextprotocol/sdk/types.js";

// Mock all 18 API modules
vi.mock("./api/workspaces.js", () => ({
  listWorkspaces: vi.fn(),
  getWorkspace: vi.fn(),
  updateWorkspace: vi.fn(),
}));
vi.mock("./api/clients.js", () => ({
  listClients: vi.fn(),
  createClient: vi.fn(),
  updateClient: vi.fn(),
  deleteClient: vi.fn(),
}));
vi.mock("./api/projects.js", () => ({
  listProjects: vi.fn(),
  getProject: vi.fn(),
  createProject: vi.fn(),
  updateProject: vi.fn(),
  deleteProject: vi.fn(),
}));
vi.mock("./api/tasks.js", () => ({
  listTasks: vi.fn(),
  getTask: vi.fn(),
  createTask: vi.fn(),
  updateTask: vi.fn(),
  deleteTask: vi.fn(),
}));
vi.mock("./api/tags.js", () => ({
  listTags: vi.fn(),
  createTag: vi.fn(),
  updateTag: vi.fn(),
  deleteTag: vi.fn(),
}));
vi.mock("./api/timeEntries.js", () => ({
  listTimeEntries: vi.fn(),
  getTimeEntry: vi.fn(),
  createTimeEntry: vi.fn(),
  updateTimeEntry: vi.fn(),
  deleteTimeEntry: vi.fn(),
  bulkUpdateTimeEntries: vi.fn(),
  bulkDeleteTimeEntries: vi.fn(),
}));
vi.mock("./api/timer.js", () => ({
  startTimer: vi.fn(),
  stopTimer: vi.fn(),
  getActiveTimer: vi.fn(),
}));
vi.mock("./api/users.js", () => ({
  getCurrentUser: vi.fn(),
  listWorkspaceUsers: vi.fn(),
}));
vi.mock("./api/userGroups.js", () => ({
  listUserGroups: vi.fn(),
  createUserGroup: vi.fn(),
  getUserGroup: vi.fn(),
  updateUserGroup: vi.fn(),
  deleteUserGroup: vi.fn(),
  addUserToGroup: vi.fn(),
  removeUserFromGroup: vi.fn(),
}));
vi.mock("./api/reports.js", () => ({
  getSummaryReport: vi.fn(),
  getDetailedReport: vi.fn(),
  getWeeklyReport: vi.fn(),
}));
vi.mock("./api/sharedReports.js", () => ({
  listSharedReports: vi.fn(),
  createSharedReport: vi.fn(),
  getSharedReport: vi.fn(),
  updateSharedReport: vi.fn(),
  deleteSharedReport: vi.fn(),
}));
vi.mock("./api/invoices.js", () => ({
  listInvoices: vi.fn(),
  createInvoice: vi.fn(),
  getInvoice: vi.fn(),
  updateInvoice: vi.fn(),
  deleteInvoice: vi.fn(),
}));
vi.mock("./api/expenses.js", () => ({
  listExpenses: vi.fn(),
  listExpenseCategories: vi.fn(),
  createExpense: vi.fn(),
  getExpense: vi.fn(),
  updateExpense: vi.fn(),
  deleteExpense: vi.fn(),
}));
vi.mock("./api/timeOff.js", () => ({
  listTimeOffRequests: vi.fn(),
  listTimeOffPolicies: vi.fn(),
  createTimeOffRequest: vi.fn(),
  getTimeOffRequest: vi.fn(),
  updateTimeOffRequest: vi.fn(),
  deleteTimeOffRequest: vi.fn(),
}));
vi.mock("./api/approvals.js", () => ({
  listApprovalRequests: vi.fn(),
  submitForApproval: vi.fn(),
  updateApprovalRequest: vi.fn(),
}));
vi.mock("./api/scheduling.js", () => ({
  listAssignments: vi.fn(),
  createAssignment: vi.fn(),
  getAssignment: vi.fn(),
  updateAssignment: vi.fn(),
  deleteAssignment: vi.fn(),
}));
vi.mock("./api/customFields.js", () => ({
  listCustomFields: vi.fn(),
  getCustomField: vi.fn(),
  createCustomField: vi.fn(),
  updateCustomField: vi.fn(),
  deleteCustomField: vi.fn(),
}));
vi.mock("./api/webhooks.js", () => ({
  listWebhooks: vi.fn(),
  createWebhook: vi.fn(),
  getWebhook: vi.fn(),
  updateWebhook: vi.fn(),
  deleteWebhook: vi.fn(),
}));

import { listToolsHandler, callToolHandler } from "./handlers.js";
import * as workspaces from "./api/workspaces.js";
import * as clients from "./api/clients.js";
import * as timeEntries from "./api/timeEntries.js";
import * as timer from "./api/timer.js";
import * as reports from "./api/reports.js";

function makeRequest(
  name: string,
  args: Record<string, unknown> = {},
): CallToolRequest {
  return {
    method: "tools/call",
    params: { name, arguments: args },
  } as CallToolRequest;
}

describe("handlers.ts", () => {
  beforeEach(() => {
    vi.mocked(workspaces.listWorkspaces).mockReset();
    vi.mocked(workspaces.getWorkspace).mockReset();
    vi.mocked(clients.listClients).mockReset();
    vi.mocked(clients.createClient).mockReset();
    vi.mocked(clients.deleteClient).mockReset();
    vi.mocked(timeEntries.bulkDeleteTimeEntries).mockReset();
    vi.mocked(timer.startTimer).mockReset();
    vi.mocked(timer.getActiveTimer).mockReset();
    vi.mocked(reports.getSummaryReport).mockReset();
  });

  describe("listToolsHandler", () => {
    it("returns an array of tools", async () => {
      const result = await listToolsHandler({} as never);
      expect(Array.isArray(result.tools)).toBe(true);
      expect(result.tools.length).toBeGreaterThan(0);
    });

    it("every tool has name, description, and inputSchema", async () => {
      const result = await listToolsHandler({} as never);
      for (const tool of result.tools) {
        expect(tool).toHaveProperty("name");
        expect(tool).toHaveProperty("description");
        expect(tool).toHaveProperty("inputSchema");
        expect(typeof tool.name).toBe("string");
        expect(typeof tool.description).toBe("string");
        expect(tool.inputSchema).toHaveProperty("type", "object");
      }
    });

    it("every registered tool name is handled by callToolHandler (no Unknown tool)", async () => {
      const result = await listToolsHandler({} as never);
      for (const tool of result.tools) {
        // Give each tool minimal args to avoid "required" errors
        // but the important thing is it shouldn't throw "Unknown tool"
        const response = await callToolHandler(
          makeRequest(tool.name, { workspaceId: "ws1" }),
        );
        if (response.isError) {
          const text = JSON.parse(response.content[0].text);
          expect(text.error).not.toContain("Unknown tool");
        }
      }
    });
  });

  describe("response format", () => {
    it("wraps successful result in correct MCP format", async () => {
      const mockData = [{ id: "ws1", name: "My Workspace" }];
      vi.mocked(workspaces.listWorkspaces).mockResolvedValue(mockData as never);

      const result = await callToolHandler(makeRequest("listWorkspaces"));

      expect(result).toEqual({
        content: [
          {
            type: "text",
            text: JSON.stringify(mockData, null, 2),
          },
        ],
      });
      expect(result.isError).toBeUndefined();
    });

    it("does not include isError on success", async () => {
      vi.mocked(workspaces.listWorkspaces).mockResolvedValue([] as never);

      const result = await callToolHandler(makeRequest("listWorkspaces"));

      expect(result.isError).toBeUndefined();
    });
  });

  describe("error handling", () => {
    it("returns isError: true with message for missing required param", async () => {
      const result = await callToolHandler(makeRequest("getWorkspace", {}));

      expect(result.isError).toBe(true);
      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.error).toContain("workspaceId is required");
    });

    it("returns isError: true for unknown tool name", async () => {
      const result = await callToolHandler(makeRequest("nonExistentTool", {}));

      expect(result.isError).toBe(true);
      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.error).toContain("Unknown tool: nonExistentTool");
    });

    it("returns isError: true with error message when API function throws Error", async () => {
      vi.mocked(workspaces.listWorkspaces).mockRejectedValue(
        new Error("Clockify API error (401): Unauthorized"),
      );

      const result = await callToolHandler(makeRequest("listWorkspaces"));

      expect(result.isError).toBe(true);
      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.error).toBe("Clockify API error (401): Unauthorized");
    });

    it("returns 'Unknown error occurred' for non-Error throw", async () => {
      vi.mocked(workspaces.listWorkspaces).mockRejectedValue("string error");

      const result = await callToolHandler(makeRequest("listWorkspaces"));

      expect(result.isError).toBe(true);
      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.error).toBe("Unknown error occurred");
    });
  });

  describe("routing - workspaces", () => {
    it("listWorkspaces calls workspaces.listWorkspaces()", async () => {
      vi.mocked(workspaces.listWorkspaces).mockResolvedValue([] as never);

      await callToolHandler(makeRequest("listWorkspaces"));

      expect(workspaces.listWorkspaces).toHaveBeenCalledOnce();
    });

    it("getWorkspace calls with correct workspaceId", async () => {
      vi.mocked(workspaces.getWorkspace).mockResolvedValue({
        id: "ws1",
      } as never);

      await callToolHandler(
        makeRequest("getWorkspace", { workspaceId: "ws1" }),
      );

      expect(workspaces.getWorkspace).toHaveBeenCalledWith("ws1");
    });
  });

  describe("routing - clients", () => {
    it("createClient passes structured data to clients.createClient()", async () => {
      vi.mocked(clients.createClient).mockResolvedValue({ id: "c1" } as never);

      await callToolHandler(
        makeRequest("createClient", {
          workspaceId: "ws1",
          name: "Acme Corp",
          address: "123 Main St",
          note: "Important client",
        }),
      );

      expect(clients.createClient).toHaveBeenCalledWith("ws1", {
        name: "Acme Corp",
        address: "123 Main St",
        note: "Important client",
      });
    });

    it("deleteClient returns success message 'Client deleted'", async () => {
      vi.mocked(clients.deleteClient).mockResolvedValue(undefined as never);

      const result = await callToolHandler(
        makeRequest("deleteClient", { workspaceId: "ws1", clientId: "c1" }),
      );

      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.message).toBe("Client deleted");
      expect(parsed.success).toBe(true);
    });
  });

  describe("routing - timer", () => {
    it("startTimer builds timerData object correctly", async () => {
      vi.mocked(timer.startTimer).mockResolvedValue({ id: "te1" } as never);

      await callToolHandler(
        makeRequest("startTimer", {
          workspaceId: "ws1",
          description: "Working on feature",
          projectId: "p1",
          tagIds: ["t1", "t2"],
          billable: true,
        }),
      );

      expect(timer.startTimer).toHaveBeenCalledWith("ws1", {
        description: "Working on feature",
        projectId: "p1",
        tagIds: ["t1", "t2"],
        billable: true,
      });
    });

    it("getActiveTimer returning null produces 'No active timer' message", async () => {
      vi.mocked(timer.getActiveTimer).mockResolvedValue(null as never);

      const result = await callToolHandler(
        makeRequest("getActiveTimer", { workspaceId: "ws1", userId: "u1" }),
      );

      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.message).toBe("No active timer");
      expect(result.isError).toBeUndefined();
    });
  });

  describe("routing - reports", () => {
    it("getSummaryReport transforms userIds/projectIds into nested {ids, contains} structure", async () => {
      vi.mocked(reports.getSummaryReport).mockResolvedValue({
        groupOne: [],
        totals: [],
      } as never);

      await callToolHandler(
        makeRequest("getSummaryReport", {
          workspaceId: "ws1",
          dateRangeStart: "2024-01-01T00:00:00Z",
          dateRangeEnd: "2024-01-31T23:59:59Z",
          userIds: ["u1", "u2"],
          projectIds: ["p1"],
        }),
      );

      expect(reports.getSummaryReport).toHaveBeenCalledWith("ws1", {
        dateRangeStart: "2024-01-01T00:00:00Z",
        dateRangeEnd: "2024-01-31T23:59:59Z",
        users: { ids: ["u1", "u2"], contains: "CONTAINS" },
        projects: { ids: ["p1"], contains: "CONTAINS" },
      });
    });
  });

  describe("routing - bulk operations", () => {
    it("bulkDeleteTimeEntries returns count message", async () => {
      vi.mocked(timeEntries.bulkDeleteTimeEntries).mockResolvedValue(
        undefined as never,
      );

      const result = await callToolHandler(
        makeRequest("bulkDeleteTimeEntries", {
          workspaceId: "ws1",
          timeEntryIds: ["te1", "te2", "te3"],
        }),
      );

      const parsed = JSON.parse(result.content[0].text);
      expect(parsed.message).toBe("3 time entries deleted");
    });
  });
});

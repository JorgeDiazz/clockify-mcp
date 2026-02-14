/**
 * Scheduling (Assignments) API Operations (paid tier)
 */

import { clockifyFetch } from "./client.js";
import type { Assignment } from "../types/clockify.js";

/**
 * List all assignments in a workspace
 */
export async function listAssignments(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<Assignment[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<Assignment[]>(
    `/workspaces/${workspaceId}/scheduling/assignments${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new assignment
 */
export async function createAssignment(
  workspaceId: string,
  data: {
    userId: string;
    projectId?: string;
    taskId?: string;
    startDate: string;
    endDate: string;
    hoursPerDay?: number;
    note?: string;
  },
): Promise<Assignment> {
  return clockifyFetch<Assignment>(
    `/workspaces/${workspaceId}/scheduling/assignments`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Get a specific assignment
 */
export async function getAssignment(
  workspaceId: string,
  assignmentId: string,
): Promise<Assignment> {
  return clockifyFetch<Assignment>(
    `/workspaces/${workspaceId}/scheduling/assignments/${assignmentId}`,
  );
}

/**
 * Update an assignment
 */
export async function updateAssignment(
  workspaceId: string,
  assignmentId: string,
  data: {
    projectId?: string;
    taskId?: string;
    startDate?: string;
    endDate?: string;
    hoursPerDay?: number;
    note?: string;
  },
): Promise<Assignment> {
  return clockifyFetch<Assignment>(
    `/workspaces/${workspaceId}/scheduling/assignments/${assignmentId}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete an assignment
 */
export async function deleteAssignment(
  workspaceId: string,
  assignmentId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/scheduling/assignments/${assignmentId}`,
    { method: "DELETE" },
  );
}

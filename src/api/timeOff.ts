/**
 * Time Off API Operations (paid tier)
 */

import { clockifyFetch } from "./client.js";
import type { TimeOffRequest, TimeOffPolicy } from "../types/clockify.js";

/**
 * List all time-off requests in a workspace
 */
export async function listTimeOffRequests(
  workspaceId: string,
  options?: { page?: number; pageSize?: number; status?: string },
): Promise<TimeOffRequest[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  if (options?.status) params.append("status", options.status);
  const query = params.toString();
  return clockifyFetch<TimeOffRequest[]>(
    `/workspaces/${workspaceId}/time-off/requests${query ? `?${query}` : ""}`,
  );
}

/**
 * List all time-off policies in a workspace
 */
export async function listTimeOffPolicies(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<TimeOffPolicy[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<TimeOffPolicy[]>(
    `/workspaces/${workspaceId}/time-off/policies${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new time-off request
 */
export async function createTimeOffRequest(
  workspaceId: string,
  data: {
    policyId: string;
    startDate: string;
    endDate: string;
    note?: string;
  },
): Promise<TimeOffRequest> {
  return clockifyFetch<TimeOffRequest>(
    `/workspaces/${workspaceId}/time-off/requests`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Get a specific time-off request
 */
export async function getTimeOffRequest(
  workspaceId: string,
  requestId: string,
): Promise<TimeOffRequest> {
  return clockifyFetch<TimeOffRequest>(
    `/workspaces/${workspaceId}/time-off/requests/${requestId}`,
  );
}

/**
 * Update a time-off request
 */
export async function updateTimeOffRequest(
  workspaceId: string,
  requestId: string,
  data: {
    startDate?: string;
    endDate?: string;
    note?: string;
    status?: string;
  },
): Promise<TimeOffRequest> {
  return clockifyFetch<TimeOffRequest>(
    `/workspaces/${workspaceId}/time-off/requests/${requestId}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete a time-off request
 */
export async function deleteTimeOffRequest(
  workspaceId: string,
  requestId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/time-off/requests/${requestId}`,
    { method: "DELETE" },
  );
}

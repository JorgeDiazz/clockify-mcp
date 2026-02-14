/**
 * Shared Report API Operations
 */

import { clockifyFetch } from "./client.js";
import type { SharedReport } from "../types/clockify.js";

/**
 * List all shared reports in a workspace
 */
export async function listSharedReports(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<SharedReport[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<SharedReport[]>(
    `/workspaces/${workspaceId}/shared-reports${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new shared report
 */
export async function createSharedReport(
  workspaceId: string,
  data: {
    name: string;
    reportType: string;
    filter: Record<string, unknown>;
    isPublic?: boolean;
  },
): Promise<SharedReport> {
  return clockifyFetch<SharedReport>(
    `/workspaces/${workspaceId}/shared-reports`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Get a specific shared report
 */
export async function getSharedReport(
  workspaceId: string,
  sharedReportId: string,
): Promise<SharedReport> {
  return clockifyFetch<SharedReport>(
    `/workspaces/${workspaceId}/shared-reports/${sharedReportId}`,
  );
}

/**
 * Update a shared report
 */
export async function updateSharedReport(
  workspaceId: string,
  sharedReportId: string,
  data: {
    name?: string;
    filter?: Record<string, unknown>;
    isPublic?: boolean;
  },
): Promise<SharedReport> {
  return clockifyFetch<SharedReport>(
    `/workspaces/${workspaceId}/shared-reports/${sharedReportId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete a shared report
 */
export async function deleteSharedReport(
  workspaceId: string,
  sharedReportId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/shared-reports/${sharedReportId}`,
    { method: "DELETE" },
  );
}

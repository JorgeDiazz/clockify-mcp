/**
 * Approval API Operations (paid tier)
 */

import { clockifyFetch } from "./client.js";
import type { ApprovalRequest } from "../types/clockify.js";

/**
 * List all approval requests in a workspace
 */
export async function listApprovalRequests(
  workspaceId: string,
  options?: { page?: number; pageSize?: number; status?: string },
): Promise<ApprovalRequest[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  if (options?.status) params.append("status", options.status);
  const query = params.toString();
  return clockifyFetch<ApprovalRequest[]>(
    `/workspaces/${workspaceId}/approval-requests${query ? `?${query}` : ""}`,
  );
}

/**
 * Submit time entries for approval
 */
export async function submitForApproval(
  workspaceId: string,
  data: {
    dateRangeStart: string;
    dateRangeEnd: string;
  },
): Promise<ApprovalRequest> {
  return clockifyFetch<ApprovalRequest>(
    `/workspaces/${workspaceId}/approval-requests`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Update an approval request (approve/reject)
 */
export async function updateApprovalRequest(
  workspaceId: string,
  approvalRequestId: string,
  data: {
    status: string;
  },
): Promise<ApprovalRequest> {
  return clockifyFetch<ApprovalRequest>(
    `/workspaces/${workspaceId}/approval-requests/${approvalRequestId}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    },
  );
}

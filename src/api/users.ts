/**
 * User API Operations
 */

import { clockifyFetch } from "./client.js";
import type { User } from "../types/clockify.js";

/**
 * Get the currently authenticated user
 */
export async function getCurrentUser(): Promise<User> {
  return clockifyFetch<User>("/user");
}

/**
 * List all users in a workspace
 */
export async function listWorkspaceUsers(
  workspaceId: string,
  filters?: {
    email?: string;
    projectId?: string;
    status?: string;
    name?: string;
    page?: number;
    pageSize?: number;
  },
): Promise<User[]> {
  const params = new URLSearchParams();
  if (filters?.email) params.append("email", filters.email);
  if (filters?.projectId) params.append("projectId", filters.projectId);
  if (filters?.status) params.append("status", filters.status);
  if (filters?.name) params.append("name", filters.name);
  if (filters?.page !== undefined) params.append("page", String(filters.page));
  if (filters?.pageSize !== undefined)
    params.append("page-size", String(filters.pageSize));

  const query = params.toString();
  return clockifyFetch<User[]>(
    `/workspaces/${workspaceId}/users${query ? `?${query}` : ""}`,
  );
}

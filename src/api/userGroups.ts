/**
 * User Group API Operations
 */

import { clockifyFetch } from "./client.js";
import type { UserGroup } from "../types/clockify.js";

/**
 * List all user groups in a workspace
 */
export async function listUserGroups(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<UserGroup[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<UserGroup[]>(
    `/workspaces/${workspaceId}/user-groups${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new user group
 */
export async function createUserGroup(
  workspaceId: string,
  data: { name: string },
): Promise<UserGroup> {
  return clockifyFetch<UserGroup>(`/workspaces/${workspaceId}/user-groups`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Get a specific user group
 */
export async function getUserGroup(
  workspaceId: string,
  userGroupId: string,
): Promise<UserGroup> {
  return clockifyFetch<UserGroup>(
    `/workspaces/${workspaceId}/user-groups/${userGroupId}`,
  );
}

/**
 * Update a user group
 */
export async function updateUserGroup(
  workspaceId: string,
  userGroupId: string,
  data: { name?: string },
): Promise<UserGroup> {
  return clockifyFetch<UserGroup>(
    `/workspaces/${workspaceId}/user-groups/${userGroupId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete a user group
 */
export async function deleteUserGroup(
  workspaceId: string,
  userGroupId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/user-groups/${userGroupId}`,
    { method: "DELETE" },
  );
}

/**
 * Add a user to a group
 */
export async function addUserToGroup(
  workspaceId: string,
  userGroupId: string,
  userId: string,
): Promise<UserGroup> {
  return clockifyFetch<UserGroup>(
    `/workspaces/${workspaceId}/user-groups/${userGroupId}/users/${userId}`,
    { method: "POST" },
  );
}

/**
 * Remove a user from a group
 */
export async function removeUserFromGroup(
  workspaceId: string,
  userGroupId: string,
  userId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/user-groups/${userGroupId}/users/${userId}`,
    { method: "DELETE" },
  );
}

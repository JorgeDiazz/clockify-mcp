/**
 * Custom Field API Operations
 */

import { clockifyFetch } from "./client.js";
import type { CustomField } from "../types/clockify.js";

/**
 * List all custom fields in a workspace
 */
export async function listCustomFields(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<CustomField[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<CustomField[]>(
    `/workspaces/${workspaceId}/custom-fields${query ? `?${query}` : ""}`,
  );
}

/**
 * Get a specific custom field by ID
 */
export async function getCustomField(
  workspaceId: string,
  customFieldId: string,
): Promise<CustomField> {
  return clockifyFetch<CustomField>(
    `/workspaces/${workspaceId}/custom-fields/${customFieldId}`,
  );
}

/**
 * Create a new custom field
 */
export async function createCustomField(
  workspaceId: string,
  data: {
    name: string;
    type: string;
    description?: string;
    allowedValues?: string[];
    placeholder?: string;
    required?: boolean;
    onlyAdminCanEdit?: boolean;
  },
): Promise<CustomField> {
  return clockifyFetch<CustomField>(
    `/workspaces/${workspaceId}/custom-fields`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Update a custom field
 */
export async function updateCustomField(
  workspaceId: string,
  customFieldId: string,
  data: {
    name?: string;
    description?: string;
    allowedValues?: string[];
    placeholder?: string;
    required?: boolean;
    onlyAdminCanEdit?: boolean;
    status?: string;
  },
): Promise<CustomField> {
  return clockifyFetch<CustomField>(
    `/workspaces/${workspaceId}/custom-fields/${customFieldId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete a custom field
 */
export async function deleteCustomField(
  workspaceId: string,
  customFieldId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/custom-fields/${customFieldId}`,
    { method: "DELETE" },
  );
}

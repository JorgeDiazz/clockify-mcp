/**
 * Webhook API Operations
 */

import { clockifyFetch } from "./client.js";
import type { Webhook } from "../types/clockify.js";

/**
 * List all webhooks in a workspace
 */
export async function listWebhooks(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<Webhook[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<Webhook[]>(
    `/workspaces/${workspaceId}/webhooks${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new webhook
 */
export async function createWebhook(
  workspaceId: string,
  data: {
    name: string;
    url: string;
    triggerSource: string[];
    enabled?: boolean;
    authToken?: string;
  },
): Promise<Webhook> {
  return clockifyFetch<Webhook>(`/workspaces/${workspaceId}/webhooks`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Get a specific webhook
 */
export async function getWebhook(
  workspaceId: string,
  webhookId: string,
): Promise<Webhook> {
  return clockifyFetch<Webhook>(
    `/workspaces/${workspaceId}/webhooks/${webhookId}`,
  );
}

/**
 * Update a webhook
 */
export async function updateWebhook(
  workspaceId: string,
  webhookId: string,
  data: {
    name?: string;
    url?: string;
    triggerSource?: string[];
    enabled?: boolean;
    authToken?: string;
  },
): Promise<Webhook> {
  return clockifyFetch<Webhook>(
    `/workspaces/${workspaceId}/webhooks/${webhookId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete a webhook
 */
export async function deleteWebhook(
  workspaceId: string,
  webhookId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/webhooks/${webhookId}`,
    { method: "DELETE" },
  );
}

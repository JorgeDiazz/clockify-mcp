/**
 * Invoice API Operations (paid tier)
 */

import { clockifyFetch } from "./client.js";
import type { Invoice } from "../types/clockify.js";

/**
 * List all invoices in a workspace
 */
export async function listInvoices(
  workspaceId: string,
  options?: { page?: number; pageSize?: number; status?: string },
): Promise<Invoice[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  if (options?.status) params.append("status", options.status);
  const query = params.toString();
  return clockifyFetch<Invoice[]>(
    `/workspaces/${workspaceId}/invoices${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new invoice
 */
export async function createInvoice(
  workspaceId: string,
  data: {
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
  },
): Promise<Invoice> {
  return clockifyFetch<Invoice>(`/workspaces/${workspaceId}/invoices`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Get a specific invoice
 */
export async function getInvoice(
  workspaceId: string,
  invoiceId: string,
): Promise<Invoice> {
  return clockifyFetch<Invoice>(
    `/workspaces/${workspaceId}/invoices/${invoiceId}`,
  );
}

/**
 * Update an invoice
 */
export async function updateInvoice(
  workspaceId: string,
  invoiceId: string,
  data: {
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
  },
): Promise<Invoice> {
  return clockifyFetch<Invoice>(
    `/workspaces/${workspaceId}/invoices/${invoiceId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete an invoice
 */
export async function deleteInvoice(
  workspaceId: string,
  invoiceId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/invoices/${invoiceId}`,
    { method: "DELETE" },
  );
}

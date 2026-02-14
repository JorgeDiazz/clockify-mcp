/**
 * Expense API Operations (paid tier)
 */

import { clockifyFetch } from "./client.js";
import type { Expense, ExpenseCategory } from "../types/clockify.js";

/**
 * List all expenses in a workspace
 */
export async function listExpenses(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<Expense[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<Expense[]>(
    `/workspaces/${workspaceId}/expenses${query ? `?${query}` : ""}`,
  );
}

/**
 * List all expense categories in a workspace
 */
export async function listExpenseCategories(
  workspaceId: string,
  options?: { page?: number; pageSize?: number },
): Promise<ExpenseCategory[]> {
  const params = new URLSearchParams();
  if (options?.page) params.append("page", String(options.page));
  if (options?.pageSize) params.append("page-size", String(options.pageSize));
  const query = params.toString();
  return clockifyFetch<ExpenseCategory[]>(
    `/workspaces/${workspaceId}/expenses/categories${query ? `?${query}` : ""}`,
  );
}

/**
 * Create a new expense
 */
export async function createExpense(
  workspaceId: string,
  data: {
    date: string;
    projectId?: string;
    categoryId?: string;
    amount: number;
    notes?: string;
    billable?: boolean;
  },
): Promise<Expense> {
  return clockifyFetch<Expense>(`/workspaces/${workspaceId}/expenses`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Get a specific expense
 */
export async function getExpense(
  workspaceId: string,
  expenseId: string,
): Promise<Expense> {
  return clockifyFetch<Expense>(
    `/workspaces/${workspaceId}/expenses/${expenseId}`,
  );
}

/**
 * Update an expense
 */
export async function updateExpense(
  workspaceId: string,
  expenseId: string,
  data: {
    date?: string;
    projectId?: string;
    categoryId?: string;
    amount?: number;
    notes?: string;
    billable?: boolean;
  },
): Promise<Expense> {
  return clockifyFetch<Expense>(
    `/workspaces/${workspaceId}/expenses/${expenseId}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

/**
 * Delete an expense
 */
export async function deleteExpense(
  workspaceId: string,
  expenseId: string,
): Promise<void> {
  await clockifyFetch<Record<string, never>>(
    `/workspaces/${workspaceId}/expenses/${expenseId}`,
    { method: "DELETE" },
  );
}

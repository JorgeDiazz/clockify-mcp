/**
 * Reports API Operations
 * Uses the separate reports base URL: https://reports.api.clockify.me/v1
 */

import { clockifyFetch, CLOCKIFY_REPORTS_BASE } from "./client.js";
import type {
  SummaryReportRequest,
  SummaryReportResponse,
  DetailedReportRequest,
  DetailedReportResponse,
  WeeklyReportRequest,
  WeeklyReportResponse,
} from "../types/clockify.js";

/**
 * Get a summary report for a workspace
 */
export async function getSummaryReport(
  workspaceId: string,
  data: SummaryReportRequest,
): Promise<SummaryReportResponse> {
  return clockifyFetch<SummaryReportResponse>(
    `/workspaces/${workspaceId}/reports/summary`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    CLOCKIFY_REPORTS_BASE,
  );
}

/**
 * Get a detailed report for a workspace
 */
export async function getDetailedReport(
  workspaceId: string,
  data: DetailedReportRequest,
): Promise<DetailedReportResponse> {
  return clockifyFetch<DetailedReportResponse>(
    `/workspaces/${workspaceId}/reports/detailed`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    CLOCKIFY_REPORTS_BASE,
  );
}

/**
 * Get a weekly report for a workspace
 */
export async function getWeeklyReport(
  workspaceId: string,
  data: WeeklyReportRequest,
): Promise<WeeklyReportResponse> {
  return clockifyFetch<WeeklyReportResponse>(
    `/workspaces/${workspaceId}/reports/weekly`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    CLOCKIFY_REPORTS_BASE,
  );
}

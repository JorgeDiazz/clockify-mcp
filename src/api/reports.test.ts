import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getSummaryReport,
  getDetailedReport,
  getWeeklyReport,
} from "./reports.js";

vi.mock("./client.js", () => ({
  clockifyFetch: vi.fn(),
  CLOCKIFY_REPORTS_BASE: "https://reports.api.clockify.me/v1",
}));

import { clockifyFetch, CLOCKIFY_REPORTS_BASE } from "./client.js";

const mockClockifyFetch = vi.mocked(clockifyFetch);

describe("reports.ts", () => {
  beforeEach(() => {
    mockClockifyFetch.mockReset();
  });

  describe("getSummaryReport", () => {
    it("sends POST with CLOCKIFY_REPORTS_BASE as 3rd arg", async () => {
      const data = {
        dateRangeStart: "2024-01-01T00:00:00Z",
        dateRangeEnd: "2024-01-31T23:59:59Z",
      };
      mockClockifyFetch.mockResolvedValue({ groupOne: [], totals: [] });

      await getSummaryReport("ws1", data);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/reports/summary",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
        CLOCKIFY_REPORTS_BASE,
      );
    });
  });

  describe("getDetailedReport", () => {
    it("sends POST to /reports/detailed with reports base URL", async () => {
      const data = {
        dateRangeStart: "2024-01-01T00:00:00Z",
        dateRangeEnd: "2024-01-31T23:59:59Z",
      };
      mockClockifyFetch.mockResolvedValue({ timeentries: [], totals: [] });

      await getDetailedReport("ws1", data);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/reports/detailed",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
        CLOCKIFY_REPORTS_BASE,
      );
    });
  });

  describe("getWeeklyReport", () => {
    it("sends POST to /reports/weekly with reports base URL", async () => {
      const data = {
        dateRangeStart: "2024-01-01T00:00:00Z",
        dateRangeEnd: "2024-01-07T23:59:59Z",
      };
      mockClockifyFetch.mockResolvedValue({ groupOne: [], totals: [] });

      await getWeeklyReport("ws1", data);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/reports/weekly",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
        CLOCKIFY_REPORTS_BASE,
      );
    });
  });
});

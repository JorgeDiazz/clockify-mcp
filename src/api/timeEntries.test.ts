import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  listTimeEntries,
  createTimeEntry,
  bulkUpdateTimeEntries,
  bulkDeleteTimeEntries,
} from "./timeEntries.js";

vi.mock("./client.js", () => ({
  clockifyFetch: vi.fn(),
}));

import { clockifyFetch } from "./client.js";

const mockClockifyFetch = vi.mocked(clockifyFetch);

describe("timeEntries.ts", () => {
  beforeEach(() => {
    mockClockifyFetch.mockReset();
  });

  describe("listTimeEntries", () => {
    it("uses endpoint with userId including /user/{userId}/time-entries", async () => {
      mockClockifyFetch.mockResolvedValue([]);

      await listTimeEntries("ws1", "user1");

      const endpoint = mockClockifyFetch.mock.calls[0][0] as string;
      expect(endpoint).toContain("/workspaces/ws1/user/user1/time-entries");
    });

    it("appends multiple tags= params for tagIds (not comma-separated)", async () => {
      mockClockifyFetch.mockResolvedValue([]);

      await listTimeEntries("ws1", "user1", {
        tagIds: ["tag1", "tag2", "tag3"],
      });

      const endpoint = mockClockifyFetch.mock.calls[0][0] as string;
      // Each tag should get its own tags= param
      expect(endpoint).toContain("tags=tag1");
      expect(endpoint).toContain("tags=tag2");
      expect(endpoint).toContain("tags=tag3");
      // Should NOT be comma-separated
      expect(endpoint).not.toContain("tag1%2Ctag2");
      expect(endpoint).not.toContain("tag1,tag2");
    });
  });

  describe("createTimeEntry", () => {
    it("sends POST with body to correct endpoint", async () => {
      const entryData = {
        start: "2024-01-01T09:00:00Z",
        description: "Working on feature",
      };
      const mockResult = { id: "te1", ...entryData };
      mockClockifyFetch.mockResolvedValue(mockResult);

      const result = await createTimeEntry("ws1", entryData);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/time-entries",
        {
          method: "POST",
          body: JSON.stringify(entryData),
        },
      );
      expect(result).toBe(mockResult);
    });
  });

  describe("bulkUpdateTimeEntries", () => {
    it("sends PATCH to /time-entries/bulk with timeEntryIds and updates", async () => {
      const ids = ["te1", "te2"];
      const updates = { description: "Updated" };
      mockClockifyFetch.mockResolvedValue([]);

      await bulkUpdateTimeEntries("ws1", ids, updates);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/time-entries/bulk",
        {
          method: "PATCH",
          body: JSON.stringify({
            timeEntryIds: ids,
            ...updates,
          }),
        },
      );
    });
  });

  describe("bulkDeleteTimeEntries", () => {
    it("sends DELETE to /time-entries/bulk with body containing timeEntryIds", async () => {
      const ids = ["te1", "te2", "te3"];
      mockClockifyFetch.mockResolvedValue(undefined);

      await bulkDeleteTimeEntries("ws1", ids);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/time-entries/bulk",
        {
          method: "DELETE",
          body: JSON.stringify({ timeEntryIds: ids }),
        },
      );
    });
  });
});

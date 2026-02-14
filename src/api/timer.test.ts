import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { startTimer, stopTimer, getActiveTimer } from "./timer.js";

vi.mock("./client.js", () => ({
  clockifyFetch: vi.fn(),
}));

import { clockifyFetch } from "./client.js";

const mockClockifyFetch = vi.mocked(clockifyFetch);

describe("timer.ts", () => {
  beforeEach(() => {
    mockClockifyFetch.mockReset();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-06-15T10:30:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("startTimer", () => {
    it("injects current ISO date as start", async () => {
      mockClockifyFetch.mockResolvedValue({ id: "te1" });

      await startTimer("ws1", { description: "Working" });

      const body = JSON.parse(
        (mockClockifyFetch.mock.calls[0][1] as RequestInit).body as string,
      );
      expect(body.start).toBe("2024-06-15T10:30:00.000Z");
    });

    it("defaults description to empty string", async () => {
      mockClockifyFetch.mockResolvedValue({ id: "te1" });

      await startTimer("ws1", {});

      const body = JSON.parse(
        (mockClockifyFetch.mock.calls[0][1] as RequestInit).body as string,
      );
      expect(body.description).toBe("");
    });

    it("defaults tagIds to empty array", async () => {
      mockClockifyFetch.mockResolvedValue({ id: "te1" });

      await startTimer("ws1", {});

      const body = JSON.parse(
        (mockClockifyFetch.mock.calls[0][1] as RequestInit).body as string,
      );
      expect(body.tagIds).toEqual([]);
    });

    it("sends POST to /time-entries endpoint", async () => {
      mockClockifyFetch.mockResolvedValue({ id: "te1" });

      await startTimer("ws1", { description: "test" });

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/time-entries",
        expect.objectContaining({ method: "POST" }),
      );
    });
  });

  describe("stopTimer", () => {
    it("injects current ISO date as end", async () => {
      mockClockifyFetch.mockResolvedValue({ id: "te1" });

      await stopTimer("ws1", "user1");

      const body = JSON.parse(
        (mockClockifyFetch.mock.calls[0][1] as RequestInit).body as string,
      );
      expect(body.end).toBe("2024-06-15T10:30:00.000Z");
    });

    it("uses PATCH method", async () => {
      mockClockifyFetch.mockResolvedValue({ id: "te1" });

      await stopTimer("ws1", "user1");

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/user/user1/time-entries",
        expect.objectContaining({ method: "PATCH" }),
      );
    });
  });

  describe("getActiveTimer", () => {
    it("returns first entry from non-empty array", async () => {
      const entries = [{ id: "te1" }, { id: "te2" }];
      mockClockifyFetch.mockResolvedValue(entries);

      const result = await getActiveTimer("ws1", "user1");
      expect(result).toEqual({ id: "te1" });
    });

    it("returns null for empty array", async () => {
      mockClockifyFetch.mockResolvedValue([]);

      const result = await getActiveTimer("ws1", "user1");
      expect(result).toBeNull();
    });

    it("returns null when clockifyFetch throws a 404 error", async () => {
      mockClockifyFetch.mockRejectedValue(
        new Error("Clockify API error (404): Not Found"),
      );

      const result = await getActiveTimer("ws1", "user1");
      expect(result).toBeNull();
    });

    it("propagates non-404 errors instead of swallowing them", async () => {
      mockClockifyFetch.mockRejectedValue(new Error("API error"));

      await expect(getActiveTimer("ws1", "user1")).rejects.toThrow("API error");
    });

    it("passes ?in-progress=true query param", async () => {
      mockClockifyFetch.mockResolvedValue([]);

      await getActiveTimer("ws1", "user1");

      const endpoint = mockClockifyFetch.mock.calls[0][0] as string;
      expect(endpoint).toContain("in-progress=true");
    });
  });
});

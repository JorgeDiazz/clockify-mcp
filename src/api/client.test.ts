import { describe, it, expect, vi, beforeEach } from "vitest";

describe("client.ts", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useRealTimers();
  });

  describe("getConfig", () => {
    it("throws before initializeClient is called", async () => {
      const { getConfig } = await import("./client.js");
      expect(() => getConfig()).toThrow(
        "Clockify API client not initialized. CLOCKIFY_API_KEY is required.",
      );
    });

    it("returns config after initializeClient", async () => {
      const { initializeClient, getConfig } = await import("./client.js");
      initializeClient("test-api-key");
      expect(getConfig()).toEqual({ apiKey: "test-api-key" });
    });
  });

  describe("validateId", () => {
    it("accepts valid Clockify IDs", async () => {
      const { validateId } = await import("./client.js");
      expect(() =>
        validateId("507f1f77bcf86cd799439011", "workspaceId"),
      ).not.toThrow();
      expect(() => validateId("abc123", "projectId")).not.toThrow();
    });

    it("rejects IDs with path traversal characters", async () => {
      const { validateId } = await import("./client.js");
      expect(() => validateId("../admin", "workspaceId")).toThrow(
        "forbidden characters",
      );
      expect(() => validateId("id/../../secret", "workspaceId")).toThrow(
        "forbidden characters",
      );
      expect(() => validateId("id\\path", "workspaceId")).toThrow(
        "forbidden characters",
      );
      expect(() => validateId("id?query=1", "workspaceId")).toThrow(
        "forbidden characters",
      );
      expect(() => validateId("id#fragment", "workspaceId")).toThrow(
        "forbidden characters",
      );
      expect(() => validateId("id&other=2", "workspaceId")).toThrow(
        "forbidden characters",
      );
    });

    it("rejects empty string", async () => {
      const { validateId } = await import("./client.js");
      expect(() => validateId("", "workspaceId")).toThrow(
        "forbidden characters",
      );
    });
  });

  describe("clockifyFetch", () => {
    beforeEach(async () => {
      const { initializeClient } = await import("./client.js");
      initializeClient("test-api-key");
    });

    it("constructs URL from default base URL + endpoint", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ id: "1" }),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/workspaces/ws1/clients");

      expect(mockFetch).toHaveBeenCalledWith(
        "https://api.clockify.me/api/v1/workspaces/ws1/clients",
        expect.any(Object),
      );
    });

    it("constructs URL from custom base URL + endpoint", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch(
        "/workspaces/ws1/reports/summary",
        {},
        "https://reports.api.clockify.me/v1",
      );

      expect(mockFetch).toHaveBeenCalledWith(
        "https://reports.api.clockify.me/v1/workspaces/ws1/reports/summary",
        expect.any(Object),
      );
    });

    it("injects X-Api-Key header from config", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/test");

      const callArgs = mockFetch.mock.calls[0][1];
      expect(callArgs.headers["X-Api-Key"]).toBe("test-api-key");
    });

    it("sets Content-Type: application/json by default", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/test");

      const callArgs = mockFetch.mock.calls[0][1];
      expect(callArgs.headers["Content-Type"]).toBe("application/json");
    });

    it("passes through RequestInit options (method, body, custom headers)", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/test", {
        method: "POST",
        body: JSON.stringify({ name: "test" }),
        headers: { "X-Custom": "value" },
      });

      const callArgs = mockFetch.mock.calls[0][1];
      expect(callArgs.method).toBe("POST");
      expect(callArgs.body).toBe(JSON.stringify({ name: "test" }));
      expect(callArgs.headers["X-Custom"]).toBe("value");
      // Auth header cannot be overridden (set after spread)
      expect(callArgs.headers["X-Api-Key"]).toBe("test-api-key");
      expect(callArgs.headers["Content-Type"]).toBe("application/json");
    });

    it("prevents caller headers from overriding X-Api-Key", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/test", {
        headers: { "X-Api-Key": "malicious-key" },
      });

      const callArgs = mockFetch.mock.calls[0][1];
      expect(callArgs.headers["X-Api-Key"]).toBe("test-api-key");
    });

    it("parses and returns JSON for successful response", async () => {
      const { clockifyFetch } = await import("./client.js");
      const data = { id: "123", name: "Test Client" };
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve(data),
      });
      vi.stubGlobal("fetch", mockFetch);

      const result = await clockifyFetch("/test");
      expect(result).toEqual(data);
    });

    it("returns empty object for 204 No Content", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 204,
      });
      vi.stubGlobal("fetch", mockFetch);

      const result = await clockifyFetch("/test");
      expect(result).toEqual({});
    });

    it("throws with status code and error text for non-OK response", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        statusText: "Not Found",
        text: () => Promise.resolve("Resource not found"),
        headers: new Headers(),
      });
      vi.stubGlobal("fetch", mockFetch);

      await expect(clockifyFetch("/test")).rejects.toThrow(
        "Clockify API error (404): Resource not found",
      );
    });

    it("falls back to statusText when error body is empty", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
        text: () => Promise.resolve(""),
        headers: new Headers(),
      });
      vi.stubGlobal("fetch", mockFetch);

      await expect(clockifyFetch("/test")).rejects.toThrow(
        "Clockify API error (500): Internal Server Error",
      );
    });

    it("includes AbortController signal in fetch calls", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/test");

      const callArgs = mockFetch.mock.calls[0][1];
      expect(callArgs.signal).toBeInstanceOf(AbortSignal);
    });

    it("retries on 429 status with exponential backoff", async () => {
      vi.useFakeTimers();
      const { clockifyFetch } = await import("./client.js");

      let callCount = 0;
      const mockFetch = vi.fn().mockImplementation(() => {
        callCount++;
        if (callCount < 3) {
          return Promise.resolve({
            ok: false,
            status: 429,
            statusText: "Too Many Requests",
            text: () => Promise.resolve("Rate limited"),
            headers: new Headers(),
          });
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true }),
        });
      });
      vi.stubGlobal("fetch", mockFetch);

      const resultPromise = clockifyFetch("/test");

      // Advance through retry delays
      await vi.advanceTimersByTimeAsync(1_000); // first retry delay
      await vi.advanceTimersByTimeAsync(2_000); // second retry delay

      const result = await resultPromise;
      expect(result).toEqual({ success: true });
      expect(mockFetch).toHaveBeenCalledTimes(3);
    });

    it("retries on 502/503/504 status codes", async () => {
      vi.useFakeTimers();
      const { clockifyFetch } = await import("./client.js");

      let callCount = 0;
      const mockFetch = vi.fn().mockImplementation(() => {
        callCount++;
        if (callCount === 1) {
          return Promise.resolve({
            ok: false,
            status: 503,
            statusText: "Service Unavailable",
            text: () => Promise.resolve(""),
            headers: new Headers(),
          });
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ recovered: true }),
        });
      });
      vi.stubGlobal("fetch", mockFetch);

      const resultPromise = clockifyFetch("/test");
      await vi.advanceTimersByTimeAsync(1_000);

      const result = await resultPromise;
      expect(result).toEqual({ recovered: true });
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });

    it("respects Retry-After header on 429", async () => {
      vi.useFakeTimers();
      const { clockifyFetch } = await import("./client.js");

      let callCount = 0;
      const mockFetch = vi.fn().mockImplementation(() => {
        callCount++;
        if (callCount === 1) {
          return Promise.resolve({
            ok: false,
            status: 429,
            statusText: "Too Many Requests",
            text: () => Promise.resolve(""),
            headers: new Headers({ "Retry-After": "5" }),
          });
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ ok: true }),
        });
      });
      vi.stubGlobal("fetch", mockFetch);

      const resultPromise = clockifyFetch("/test");

      // Retry-After: 5 means 5000ms
      await vi.advanceTimersByTimeAsync(5_000);

      const result = await resultPromise;
      expect(result).toEqual({ ok: true });
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });

    it("throws after exhausting all retries on retryable status", async () => {
      vi.useFakeTimers();
      const { clockifyFetch } = await import("./client.js");

      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 429,
        statusText: "Too Many Requests",
        text: () => Promise.resolve("Rate limited"),
        headers: new Headers(),
      });
      vi.stubGlobal("fetch", mockFetch);

      const resultPromise = clockifyFetch("/test");
      // Attach catch early to prevent unhandled rejection during timer advancement
      resultPromise.catch(() => {});

      await vi.advanceTimersByTimeAsync(1_000); // retry 1
      await vi.advanceTimersByTimeAsync(2_000); // retry 2

      await expect(resultPromise).rejects.toThrow(
        "Clockify API error (429): Rate limited",
      );
      expect(mockFetch).toHaveBeenCalledTimes(3);
    });

    it("rejects path traversal in endpoint (..)", async () => {
      const { clockifyFetch } = await import("./client.js");

      await expect(
        clockifyFetch("/workspaces/../admin/secrets"),
      ).rejects.toThrow("path traversal detected");
    });

    it("rejects backslash in endpoint path", async () => {
      const { clockifyFetch } = await import("./client.js");

      await expect(clockifyFetch("/workspaces/ws1\\..\\admin")).rejects.toThrow(
        "forbidden character",
      );
    });

    it("allows query parameters in endpoint without rejecting", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve([]),
      });
      vi.stubGlobal("fetch", mockFetch);

      await clockifyFetch("/workspaces/ws1/time-entries?in-progress=true");

      expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    it("does not retry on non-retryable error status (e.g. 400, 401, 404)", async () => {
      const { clockifyFetch } = await import("./client.js");
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        statusText: "Unauthorized",
        text: () => Promise.resolve("Invalid API key"),
        headers: new Headers(),
      });
      vi.stubGlobal("fetch", mockFetch);

      await expect(clockifyFetch("/test")).rejects.toThrow(
        "Clockify API error (401): Invalid API key",
      );
      expect(mockFetch).toHaveBeenCalledTimes(1);
    });
  });
});

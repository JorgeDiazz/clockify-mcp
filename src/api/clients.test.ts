import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  listClients,
  createClient,
  updateClient,
  deleteClient,
} from "./clients.js";

vi.mock("./client.js", () => ({
  clockifyFetch: vi.fn(),
}));

import { clockifyFetch } from "./client.js";

const mockClockifyFetch = vi.mocked(clockifyFetch);

describe("clients.ts", () => {
  beforeEach(() => {
    mockClockifyFetch.mockReset();
  });

  describe("listClients", () => {
    it("calls correct endpoint with no options", async () => {
      const mockResult = [{ id: "c1", name: "Client A" }];
      mockClockifyFetch.mockResolvedValue(mockResult);

      const result = await listClients("ws1");

      expect(mockClockifyFetch).toHaveBeenCalledWith("/workspaces/ws1/clients");
      expect(result).toBe(mockResult);
    });

    it("builds query string with all options", async () => {
      mockClockifyFetch.mockResolvedValue([]);

      await listClients("ws1", {
        archived: true,
        name: "Acme",
        page: 2,
        pageSize: 50,
      });

      const endpoint = mockClockifyFetch.mock.calls[0][0] as string;
      expect(endpoint).toContain("/workspaces/ws1/clients?");
      expect(endpoint).toContain("archived=true");
      expect(endpoint).toContain("name=Acme");
      expect(endpoint).toContain("page=2");
      expect(endpoint).toContain("page-size=50");
    });

    it("includes only provided options in query string", async () => {
      mockClockifyFetch.mockResolvedValue([]);

      await listClients("ws1", { name: "Test" });

      const endpoint = mockClockifyFetch.mock.calls[0][0] as string;
      expect(endpoint).toContain("name=Test");
      expect(endpoint).not.toContain("archived");
      expect(endpoint).not.toContain("page");
      expect(endpoint).not.toContain("page-size");
    });
  });

  describe("createClient", () => {
    it("sends POST with correct endpoint and body", async () => {
      const newClient = { name: "New Client", address: "123 Main St" };
      const mockResult = { id: "c2", ...newClient };
      mockClockifyFetch.mockResolvedValue(mockResult);

      const result = await createClient("ws1", newClient);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/clients",
        {
          method: "POST",
          body: JSON.stringify(newClient),
        },
      );
      expect(result).toBe(mockResult);
    });
  });

  describe("updateClient", () => {
    it("sends PUT with correct endpoint including clientId", async () => {
      const updates = { name: "Updated Name" };
      const mockResult = { id: "c1", name: "Updated Name" };
      mockClockifyFetch.mockResolvedValue(mockResult);

      const result = await updateClient("ws1", "c1", updates);

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/clients/c1",
        {
          method: "PUT",
          body: JSON.stringify(updates),
        },
      );
      expect(result).toBe(mockResult);
    });
  });

  describe("deleteClient", () => {
    it("sends DELETE with correct endpoint", async () => {
      mockClockifyFetch.mockResolvedValue(undefined);

      await deleteClient("ws1", "c1");

      expect(mockClockifyFetch).toHaveBeenCalledWith(
        "/workspaces/ws1/clients/c1",
        {
          method: "DELETE",
        },
      );
    });
  });
});

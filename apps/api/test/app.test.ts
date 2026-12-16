import { createServer } from "node:http";
import { afterEach, describe, expect, it } from "vitest";

import { app } from "../src/app.js";

const server = createServer(app);

afterEach(async () => {
  if (server.listening) {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

async function startServer(): Promise<string> {
  if (!server.listening) {
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => {
        server.off("error", reject);
        resolve();
      });
    });
  }

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Expected an HTTP server address");
  }

  return `http://127.0.0.1:${address.port}`;
}

describe("API routes", () => {
  it("returns a healthy status over HTTP", async () => {
    const response = await fetch(
      await startServer().then((url) => `${url}/health`),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("returns a JSON not-found response for unknown routes", async () => {
    const response = await fetch(
      await startServer().then((url) => `${url}/missing`),
    );

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "NOT_FOUND", message: "Route not found" },
    });
  });
});

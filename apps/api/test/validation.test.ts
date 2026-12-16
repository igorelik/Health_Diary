import express from "express";
import { createServer } from "node:http";
import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import {
  exerciseEntrySchema,
  sleepEntrySchema,
} from "../src/validation-schemas.js";
import {
  createValidatedBodyHandler,
  createValidatedQueryHandler,
  errorHandler,
} from "../src/validation.js";

const app = express();
app.use(express.json());

const sleepService = vi.fn((input: unknown) => input);
const exerciseService = vi.fn((input: unknown) => input);
const queryService = vi.fn((input: unknown) => input);

app.post(
  "/sleeps",
  createValidatedBodyHandler(sleepEntrySchema, (input, _request, response) => {
    sleepService(input);
    response.status(201).json(input);
  }),
);
app.post(
  "/exercises",
  createValidatedBodyHandler(
    exerciseEntrySchema,
    (input, _request, response) => {
      exerciseService(input);
      response.status(201).json(input);
    },
  ),
);
app.get(
  "/sleeps",
  createValidatedQueryHandler(
    z.object({
      limit: z.string().transform(Number).pipe(z.number().int().min(1)),
    }),
    (input, _request, response) => {
      queryService(input);
      response.status(200).json(input);
    },
  ),
);
app.use(errorHandler);

const server = createServer(app);

afterEach(async () => {
  sleepService.mockClear();
  exerciseService.mockClear();
  queryService.mockClear();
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

describe("write request validation", () => {
  it("passes typed parsed query values to the handler", async () => {
    const response = await fetch(`${await startServer()}/sleeps?limit=7`);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ limit: 7 });
    expect(queryService).toHaveBeenCalledExactlyOnceWith({ limit: 7 });
  });

  it("passes typed parsed sleep values to the handler", async () => {
    const input = {
      userId: "8e6c6223-8f1c-46e8-bf05-cf4b1ce9be44",
      duration: 480,
      date: "2026-12-14T22:00:00.000Z",
    };

    const response = await fetch(`${await startServer()}/sleeps`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
    });

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual(input);
    expect(sleepService).toHaveBeenCalledExactlyOnceWith(input);
  });

  it("passes typed parsed exercise values to the handler", async () => {
    const input = {
      userId: "8e6c6223-8f1c-46e8-bf05-cf4b1ce9be44",
      activityTypeId: 2,
      duration: 35,
      energyBurntCalories: 210,
      intensity: "medium",
      startDateTime: "2026-12-15T07:30:00.000Z",
    };

    const response = await fetch(`${await startServer()}/exercises`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
    });

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual(input);
    expect(exerciseService).toHaveBeenCalledExactlyOnceWith(input);
  });

  it.each([
    ["missing fields", { userId: "8e6c6223-8f1c-46e8-bf05-cf4b1ce9be44" }],
    [
      "impossible duration",
      {
        userId: "8e6c6223-8f1c-46e8-bf05-cf4b1ce9be44",
        duration: 1441,
        date: "2026-12-14T22:00:00.000Z",
      },
    ],
    [
      "invalid date",
      {
        userId: "8e6c6223-8f1c-46e8-bf05-cf4b1ce9be44",
        duration: 480,
        date: "not-a-date",
      },
    ],
  ])(
    "rejects sleep input with %s before calling the handler",
    async (_case, input) => {
      const response = await fetch(`${await startServer()}/sleeps`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      });

      expect(response.status).toBe(400);
      expect(await response.json()).toMatchObject({
        error: {
          code: "VALIDATION_ERROR",
          message: "Request validation failed",
        },
      });
      expect(sleepService).not.toHaveBeenCalled();
    },
  );

  it("rejects invalid intensity and unknown activity types before the handler", async () => {
    const response = await fetch(`${await startServer()}/exercises`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        userId: "8e6c6223-8f1c-46e8-bf05-cf4b1ce9be44",
        activityTypeId: 99,
        duration: 35,
        intensity: "extreme",
        startDateTime: "2026-12-15T07:30:00.000Z",
      }),
    });

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      error: { code: "VALIDATION_ERROR", message: "Request validation failed" },
    });
    expect(exerciseService).not.toHaveBeenCalled();
  });

  it("returns a consistent error for malformed JSON without calling a handler", async () => {
    const response = await fetch(`${await startServer()}/sleeps`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{bad json",
    });

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: {
        code: "INVALID_JSON",
        message: "Request body must be valid JSON",
      },
    });
    expect(sleepService).not.toHaveBeenCalled();
  });
});

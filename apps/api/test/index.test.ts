import { describe, expect, it } from "vitest";

import { apiWorkspaceName } from "../src/index.js";

describe("API workspace", () => {
  it("exposes its workspace name", () => {
    expect(apiWorkspaceName).toBe("@health-diary/api");
  });
});

import { describe, expect, it } from "vitest";

import { mobileWorkspaceName } from "../src/index.js";

describe("mobile workspace", () => {
  it("exposes its workspace name", () => {
    expect(mobileWorkspaceName).toBe("@health-diary/mobile");
  });
});

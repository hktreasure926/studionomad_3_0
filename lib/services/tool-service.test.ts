import { describe, expect, it } from "vitest";

import { createDemoWorkspaceModel } from "../demo";
import { createToolService } from "./tool-service";

describe("tool service", () => {
  it("includes the desk tool in the available tool list", () => {
    const service = createToolService(createDemoWorkspaceModel());

    expect(service.listTools()).toContain("desk");
  });

  it("returns contextual job summaries for the desk tool", () => {
    const service = createToolService(createDemoWorkspaceModel());
    const result = service.runTool("desk", {
      boardId: "directions",
      prompt: "Compare option A and option B.",
      selectedDirectionTitle: "Option B / Dune Lattice",
      isPresentationMode: true
    });

    expect(result.summary).toContain("directions board");
    expect(result.summary).toContain("Option B / Dune Lattice");
    expect(result.summary).toContain("presentation-ready");
  });
});

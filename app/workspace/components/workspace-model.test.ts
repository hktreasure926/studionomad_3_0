import { describe, expect, it } from "vitest";

import { createDemoWorkspaceModel } from "../../../lib/demo";
import { createCustomBoard, mapBriefToAnalysis } from "./workspace-model";

describe("workspace model", () => {
  it("maps brief interpretation into an explicit analysis payload", () => {
    const workspace = createDemoWorkspaceModel();
    const analysis = mapBriefToAnalysis(workspace.brief);

    expect(analysis.summary).toContain("climate-first pavilion");
    expect(analysis.tensions.length).toBeGreaterThan(0);
    expect(analysis.safeObservations.length).toBeGreaterThan(0);
  });

  it("creates only the supported custom board kinds with stable content", () => {
    const customNote = createCustomBoard("custom-note", 1, "directions", "Option B / Dune Lattice");
    const sketch = createCustomBoard("sketch", 2, "directions");

    expect(customNote.kind).toBe("custom-note");
    expect(customNote.summary).toContain("Option B / Dune Lattice");
    expect(sketch.kind).toBe("sketch");
    expect(sketch.bullets).toContain("Sketch placeholder");
  });
});

import { describe, expect, it } from "vitest";

import { createDemoWorkspaceModel } from "../demo";
import { createDiscussionService } from "./discussion-service";

describe("discussion service", () => {
  it("returns board-specific quick actions", () => {
    const service = createDiscussionService(createDemoWorkspaceModel());

    expect(service.getQuickActions("references")).toContain("Cluster References");
    expect(service.getQuickActions("brief")).toContain("Summarize Brief");
  });

  it("builds a directions reply that carries the selected direction into presentation mode", () => {
    const service = createDiscussionService(createDemoWorkspaceModel());
    const result = service.buildAssistantReply({
      boardId: "directions",
      activeTopic: "Directions Board",
      userMessage: "Which option travels best into client review?",
      selectedDirectionTitle: "Option B / Dune Lattice",
      toolSummary: "desk updated the directions board for Desert Pavilion.",
      isPresentationMode: true
    });

    expect(result.text).toContain("Option B / Dune Lattice");
    expect(result.text).toContain("client-facing");
    expect(result.followUpActions[0]).toContain("Pressure-test");
  });

  it("creates attachment uploads linked to the active board", () => {
    const service = createDiscussionService(createDemoWorkspaceModel());
    const upload = service.createAttachmentUpload({
      boardId: "references",
      fileName: "massing-study.pdf",
      existingCount: 1
    });

    expect(upload.attachment.linkedBoardIds).toEqual(["references"]);
    expect(upload.attachment.name).toBe("massing-study.pdf");
    expect(upload.message).toContain("linked");
  });
});

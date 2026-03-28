import { describe, expect, it } from "vitest";

import { createDemoWorkspaceModel } from "../demo";
import type { DiscussionMessage } from "../types";
import { createRetrievalService } from "./retrieval-service";

describe("retrieval service", () => {
  it("builds a board-aware retrieval context from profile, brief, board state, and recent discussion", () => {
    const service = createRetrievalService(createDemoWorkspaceModel());
    const messages: DiscussionMessage[] = [
      {
        id: "m-1",
        role: "assistant",
        text: "Cluster the references around filtered light.",
        topicId: "topic-references",
        boardId: "references",
        createdAt: "2026-03-27T00:00:00.000Z"
      }
    ];

    const context = service.buildContext({
      activeBoard: "references",
      selectedDirectionId: "option-b-dune-lattice",
      recentMessages: messages
    });

    expect(context.activeBoard).toBe("references");
    expect(context.profileSummary).toContain("Prefer tactile stone");
    expect(context.selectedDirectionTitle).toBe("Option B / Dune Lattice");
    expect(context.recentDiscussion[0]).toContain("Cluster the references");
  });
});

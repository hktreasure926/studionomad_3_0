import type { DiscussionMessage } from "../../../lib/types";
import { describe, expect, it } from "vitest";

import {
  canEnterPresentation,
  formatBoardTopic,
  getScopedDiscussionMessages,
  mapToolToBoard,
  resolveQuickActionBoard
} from "./workspace-logic";

describe("workspace logic", () => {
  it("maps annotate tool to references board", () => {
    expect(mapToolToBoard("annotate")).toBe("references");
  });

  it("prevents presentation without a selected direction", () => {
    expect(canEnterPresentation(null)).toBe(false);
    expect(canEnterPresentation("option-b")).toBe(true);
  });

  it("formats board topic labels consistently", () => {
    expect(formatBoardTopic("directions")).toBe("Directions Board");
  });

  it("routes quick actions to the intended boards", () => {
    expect(resolveQuickActionBoard("Cluster references")).toBe("references");
    expect(resolveQuickActionBoard("Interpret brief")).toBe("brief");
  });

  it("scopes discussion messages to the active board", () => {
    const messages: DiscussionMessage[] = [
      {
        id: "m-1",
        role: "assistant",
        text: "References are grouped.",
        topicId: "topic-references",
        boardId: "references",
        createdAt: "2026-03-27T00:00:00.000Z"
      },
      {
        id: "m-2",
        role: "note",
        text: "Option B is selected.",
        topicId: "topic-directions",
        boardId: "directions",
        createdAt: "2026-03-27T00:00:01.000Z"
      }
    ];

    expect(getScopedDiscussionMessages(messages, "references")).toEqual([messages[0]]);
  });
});

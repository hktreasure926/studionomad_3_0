import type { DiscussionMessage } from "../../../lib/types";
import { describe, expect, it } from "vitest";

import {
  canEnterPresentation,
  clampViewport,
  formatBoardTopic,
  getScopedDiscussionMessages,
  mapToolToBoard,
  panViewport,
  resetViewport,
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
    expect(resolveQuickActionBoard("Cluster References")).toBe("references");
    expect(resolveQuickActionBoard("Summarize Brief")).toBe("analysis");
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

  it("clamps and resets viewport values", () => {
    expect(
      clampViewport({
        zoom: 3,
        panX: 900,
        panY: -900
      })
    ).toEqual({
      zoom: 1.24,
      panX: 220,
      panY: -160
    });

    expect(
      panViewport(
        {
          zoom: 1,
          panX: 0,
          panY: 0
        },
        60,
        -20
      )
    ).toEqual({
      zoom: 1,
      panX: 60,
      panY: -20
    });

    expect(resetViewport()).toEqual({
      zoom: 1,
      panX: 0,
      panY: 0
    });
  });
});

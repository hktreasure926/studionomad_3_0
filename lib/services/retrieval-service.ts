import type { DemoWorkspaceModel } from "../demo";
import type { DiscussionMessage, WorkspaceBoardKey } from "../types";

export type RetrievalContext = {
  activeBoard: WorkspaceBoardKey;
  boardSummary: string;
  profileSummary: string;
  briefSummary: string;
  referenceSignals: string[];
  selectedDirectionTitle: string | null;
  recentDiscussion: string[];
};

export type RetrievalService = {
  buildContext: (input: {
    activeBoard: WorkspaceBoardKey;
    selectedDirectionId?: string | null;
    recentMessages?: DiscussionMessage[];
  }) => RetrievalContext;
};

export function createRetrievalService(workspace: DemoWorkspaceModel): RetrievalService {
  return {
    buildContext: ({ activeBoard, selectedDirectionId, recentMessages = [] }) => {
      const selectedDirection =
        workspace.directions.find((direction) => direction.id === selectedDirectionId) ??
        workspace.directions.find((direction) => direction.featured) ??
        null;

      return {
        activeBoard,
        boardSummary:
          activeBoard === "analysis"
            ? workspace.brief.interpretation.summary
            : activeBoard === "references"
              ? workspace.referenceClusters.map((cluster) => cluster.signal).join(" / ")
              : activeBoard === "directions"
                ? selectedDirection?.statement ?? workspace.directions[0]?.statement ?? ""
                : workspace.brief.summary,
        profileSummary: workspace.profile.seed.summary,
        briefSummary: workspace.brief.summary,
        referenceSignals: workspace.referenceClusters.map((cluster) => cluster.signal),
        selectedDirectionTitle: selectedDirection?.title ?? null,
        recentDiscussion: recentMessages.slice(-3).map((message) => message.text)
      };
    }
  };
}

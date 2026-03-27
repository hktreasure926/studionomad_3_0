import type { DemoAttachment, DemoDiscussionMessage, DemoWorkspaceModel } from "../demo";
import type { DiscussionAttachment, WorkspaceBoardKey } from "../types";

export type DiscussionView = {
  activeTopic: string;
  quickActions: string[];
  messages: DemoDiscussionMessage[];
  attachment: DemoAttachment;
};

export type DiscussionService = {
  loadDiscussion: () => DiscussionView;
  appendMessage: (message: DemoDiscussionMessage) => DiscussionView;
  mapMessageToTopic: () => string;
  getQuickActions: (boardId: WorkspaceBoardKey) => string[];
  buildFollowUpActions: (boardId: WorkspaceBoardKey, selectedDirectionTitle?: string) => string[];
  buildAssistantReply: (input: {
    boardId: WorkspaceBoardKey;
    activeTopic: string;
    userMessage: string;
    selectedDirectionTitle?: string;
    toolSummary?: string;
    isPresentationMode: boolean;
  }) => {
    text: string;
    followUpActions: string[];
  };
  createAttachmentUpload: (input: {
    boardId: WorkspaceBoardKey;
    fileName?: string;
    existingCount: number;
  }) => {
    attachment: DiscussionAttachment;
    message: string;
  };
};

const quickActionsByBoard: Record<WorkspaceBoardKey, string[]> = {
  profile: ["Interpret brief", "Compare options"],
  brief: ["Interpret brief", "Prepare presentation"],
  references: ["Cluster references", "Compare options"],
  directions: ["Compare options", "Prepare presentation"],
  discussion: ["Compare options", "Prepare presentation"]
};

const followUpActionsByBoard: Record<WorkspaceBoardKey, string[]> = {
  profile: ["Tighten profile guardrails", "Highlight material cues", "Summarize studio tone"],
  brief: ["Clarify the brief tension", "List approval risks", "Reframe the brief for the client"],
  references: ["Group by atmosphere", "Flag weak references", "Translate references into direction cues"],
  directions: ["Compare tradeoffs", "Stress test the lead option", "Prepare decision summary"],
  discussion: ["Summarize thread", "Extract next steps", "Prepare presentation summary"]
};

const boardReplyLead: Record<WorkspaceBoardKey, string> = {
  profile: "The profile should stay calm, tactile, and buildable.",
  brief: "The brief still points to climate response, restraint, and easy stakeholder alignment.",
  references: "The strongest references are the ones that reinforce climate logic instead of visual noise.",
  directions: "The direction board should keep decision-making legible without flattening the studio voice.",
  discussion: "The desk can turn this thread into a cleaner next step for the workspace."
};

export function createDiscussionService(workspace: DemoWorkspaceModel): DiscussionService {
  const buildFollowUpActions = (
    boardId: WorkspaceBoardKey,
    selectedDirectionTitle?: string
  ) => {
    const defaults = followUpActionsByBoard[boardId] ?? followUpActionsByBoard.discussion;

    if (boardId === "directions" && selectedDirectionTitle) {
      return [
        `Pressure-test ${selectedDirectionTitle}`,
        "Prepare decision summary",
        "Draft presentation narrative"
      ];
    }

    return [...defaults];
  };

  return {
    loadDiscussion: () => ({
      activeTopic: workspace.discussion.activeTopic,
      quickActions: [...workspace.discussion.quickActions],
      messages: workspace.discussion.messages,
      attachment: workspace.discussion.attachment
    }),
    appendMessage: (message) => ({
      activeTopic: workspace.discussion.activeTopic,
      quickActions: [...workspace.discussion.quickActions],
      messages: [...workspace.discussion.messages, message],
      attachment: workspace.discussion.attachment
    }),
    mapMessageToTopic: () => workspace.discussion.activeTopic,
    getQuickActions: (boardId) => [...(quickActionsByBoard[boardId] ?? workspace.discussion.quickActions)],
    buildFollowUpActions,
    buildAssistantReply: ({
      boardId,
      activeTopic,
      userMessage,
      selectedDirectionTitle,
      toolSummary,
      isPresentationMode
    }) => {
      const modeLine = isPresentationMode
        ? "Keep the response client-facing and low-noise."
        : "Keep the response oriented to internal review and working clarity.";
      const directionLine =
        boardId === "directions" && selectedDirectionTitle
          ? `Anchor it to ${selectedDirectionTitle} as the current lead direction.`
          : "Keep the options open until the board selects a lead.";

      return {
        text: [
          `${boardReplyLead[boardId]} ${modeLine}`,
          `For ${activeTopic}, I would respond to "${userMessage}" by tightening the board-specific logic rather than widening the concept space.`,
          directionLine,
          toolSummary ? `Tool context: ${toolSummary}` : null
        ]
          .filter(Boolean)
          .join(" "),
        followUpActions: buildFollowUpActions(boardId, selectedDirectionTitle)
      };
    },
    createAttachmentUpload: ({ boardId, fileName, existingCount }) => {
      const normalizedFileName = fileName?.trim() || `desk_attachment_${existingCount + 1}.pdf`;

      return {
        attachment: {
          id: `attachment-${boardId}-${existingCount + 1}`,
          name: normalizedFileName,
          type: normalizedFileName.split(".").pop()?.toUpperCase() ?? "FILE",
          linkedBoardIds: [boardId],
          note: `Uploaded into ${boardId} board context for follow-up discussion.`
        },
        message: `Attached ${normalizedFileName} to ${boardId} board and linked it into the current desk thread.`
      };
    }
  };
}

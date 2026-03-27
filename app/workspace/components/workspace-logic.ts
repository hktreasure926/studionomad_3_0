import type { DiscussionMessage, ToolRailSelection, WorkspaceBoardKey } from "../../../lib/types";

const quickActionBoardMap: Record<string, WorkspaceBoardKey> = {
  "Interpret brief": "brief",
  "Cluster references": "references",
  "Compare options": "directions",
  "Prepare presentation": "directions"
};

export function mapToolToBoard(selection: ToolRailSelection): WorkspaceBoardKey {
  if (selection === "layers") return "profile";
  if (selection === "annotate") return "references";
  return "directions";
}

export function formatBoardTopic(board: WorkspaceBoardKey) {
  return `${board.charAt(0).toUpperCase()}${board.slice(1)} Board`;
}

export function canEnterPresentation(selectedDirectionId: string | null) {
  return Boolean(selectedDirectionId);
}

export function resolveQuickActionBoard(action: string): WorkspaceBoardKey {
  return quickActionBoardMap[action] ?? "directions";
}

export function getScopedDiscussionMessages(
  messages: DiscussionMessage[],
  board: WorkspaceBoardKey
) {
  return messages.filter((message) => message.boardId === board);
}

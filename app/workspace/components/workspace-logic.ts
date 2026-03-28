import type {
  BoardViewport,
  DiscussionMessage,
  ToolRailSelection,
  WorkspaceBoardKey
} from "../../../lib/types";

const quickActionBoardMap: Record<string, WorkspaceBoardKey> = {
  "Summarize Brief": "analysis",
  "Cluster References": "references",
  "Frame 3 Directions": "directions",
  "Compare Options": "directions",
  "Make Client-Ready": "directions",
  "Pull from Studio Profile": "analysis",
  "Turn into Mood Direction": "directions"
};

export const MIN_ZOOM = 0.78;
export const MAX_ZOOM = 1.24;

export function mapToolToBoard(selection: ToolRailSelection): WorkspaceBoardKey {
  if (selection === "layers") return "analysis";
  if (selection === "annotate") return "references";
  return "brief";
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

export function clampViewport(viewport: BoardViewport): BoardViewport {
  return {
    zoom: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, viewport.zoom)),
    panX: Math.min(220, Math.max(-220, viewport.panX)),
    panY: Math.min(180, Math.max(-160, viewport.panY))
  };
}

export function zoomViewport(viewport: BoardViewport, delta: number) {
  return clampViewport({
    ...viewport,
    zoom: viewport.zoom + delta
  });
}

export function panViewport(viewport: BoardViewport, deltaX: number, deltaY: number) {
  return clampViewport({
    ...viewport,
    panX: viewport.panX + deltaX,
    panY: viewport.panY + deltaY
  });
}

export function resetViewport(): BoardViewport {
  return {
    zoom: 1,
    panX: 0,
    panY: 0
  };
}

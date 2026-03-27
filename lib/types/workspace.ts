export type WorkspaceMode = "profile" | "project" | "working" | "presentation";

export type WorkspaceBoardKey = "profile" | "brief" | "references" | "directions" | "discussion";

export type ToolRailSelection = "layout" | "annotate" | "layers" | "present";

export type WorkspaceViewMode = "working" | "presentation";

export type WorkspaceUiState = {
  activeMode: WorkspaceMode;
  viewMode: WorkspaceViewMode;
  activeBoard: WorkspaceBoardKey;
  focusedBoardId: string | null;
  drawerOpen: boolean;
  toolRailSelection: ToolRailSelection;
};


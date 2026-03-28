export type WorkspaceMode = "working" | "presentation";

export type WorkspaceBoardKey = "brief" | "analysis" | "references" | "directions";

export type CustomBoardKind =
  | "custom-note"
  | "extra-reference"
  | "client-comment"
  | "sketch";

export type WorkspaceBoardKind = WorkspaceBoardKey | CustomBoardKind;

export type BoardLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type BoardViewport = {
  zoom: number;
  panX: number;
  panY: number;
};

export type BoardInstance = {
  id: string;
  kind: WorkspaceBoardKind;
  title: string;
  isDefault: boolean;
  linkedBoardId: WorkspaceBoardKey;
  layout: BoardLayout;
};

export type ToolRailSelection = "layout" | "annotate" | "layers" | "present";

export type WorkspaceViewMode = "working" | "presentation";

export type WorkspaceUiState = {
  activeMode: WorkspaceMode;
  viewMode: WorkspaceViewMode;
  activeBoard: WorkspaceBoardKey;
  focusedBoardId: string | null;
  drawerOpen: boolean;
  toolRailSelection: ToolRailSelection;
  viewport: BoardViewport;
  boardLayout: Record<string, BoardLayout>;
  showAddBoardMenu: boolean;
};

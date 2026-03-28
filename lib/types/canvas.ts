export type CanvasNodeType =
  | "brief"
  | "analysis"
  | "reference"
  | "direction"
  | "presentation"
  | "text"
  | "note"
  | "frame"
  | "image";

export type CanvasNodeRecord = {
  id: string;
  sessionId: string;
  type: CanvasNodeType;
  title: string;
  content: Record<string, unknown>;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  rotation: number;
  parentId: string | null;
  sourceArtifactId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CanvasDocument = {
  sessionId: string;
  nodes: CanvasNodeRecord[];
};

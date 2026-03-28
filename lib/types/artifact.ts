export type ArtifactType =
  | "brief"
  | "analysis"
  | "reference-cluster"
  | "direction"
  | "presentation"
  | "export";

export type ArtifactStatus = "pending" | "ready" | "failed";

export type ArtifactRecord = {
  id: string;
  sessionId: string;
  type: ArtifactType;
  status: ArtifactStatus;
  title: string;
  payload: Record<string, unknown>;
  sourceRunId: string | null;
  createdAt: string;
  updatedAt: string;
};

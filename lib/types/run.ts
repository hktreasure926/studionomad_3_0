import type { ExecutionMode } from "./session";

export type RunStatus = "queued" | "running" | "completed" | "failed";

export type RunRecord = {
  id: string;
  sessionId: string;
  triggerMessageId: string | null;
  mode: ExecutionMode;
  plannerSummary: string | null;
  status: RunStatus;
  resultSummary: string | null;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
};

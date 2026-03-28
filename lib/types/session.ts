export type ExecutionMode = "fast" | "thinking";

export type SessionStatus =
  | "draft"
  | "active"
  | "presentation-ready"
  | "archived";

export type SessionSummary = {
  id: string;
  title: string;
  status: SessionStatus;
  leadDirectionId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SessionPreferences = {
  modelId: string | null;
  executionMode: ExecutionMode;
};

export type SessionRecord = SessionSummary & {
  projectType: string | null;
  summary: string | null;
  preferences: SessionPreferences;
};

export type SessionMessageRole = "assistant" | "user";

export type SessionMessageRecord = {
  id: string;
  sessionId: string;
  role: SessionMessageRole;
  text: string;
  createdAt: string;
};

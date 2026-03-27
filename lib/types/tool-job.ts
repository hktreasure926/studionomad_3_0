export type ToolJobStatus = "idle" | "running" | "success" | "error";

export type ToolJobState = {
  activeJobId: string | null;
  activeTool: string | null;
  status: ToolJobStatus;
  error: string | null;
  fallbackMessage: string | null;
};

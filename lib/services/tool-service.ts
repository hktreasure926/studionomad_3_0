import type { DemoWorkspaceModel } from "../demo";
import type { WorkspaceBoardKey } from "../types";

export type ToolService = {
  listTools: () => string[];
  runTool: (toolName: string, options?: {
    boardId?: WorkspaceBoardKey;
    prompt?: string;
    selectedDirectionTitle?: string;
    isPresentationMode?: boolean;
  }) => {
    tool: string;
    status: "success";
    summary: string;
  };
};

export function createToolService(workspace: DemoWorkspaceModel): ToolService {
  const availableTools = [
    "layout",
    "annotate",
    "present",
    "reference-cluster",
    "direction-compare",
    "desk"
  ];

  return {
    listTools: () => availableTools,
    runTool: (toolName, options) => {
      const board = options?.boardId ? `${options.boardId} board` : "workspace";
      const promptTail = options?.prompt ? ` Prompt received: "${options.prompt}".` : "";
      const directionTail = options?.selectedDirectionTitle
        ? ` Current lead: ${options.selectedDirectionTitle}.`
        : "";
      const modeTail = options?.isPresentationMode
        ? " Output stayed presentation-ready."
        : " Output stayed in working mode.";

      return {
        tool: toolName,
        status: "success",
        summary: `${toolName} updated the ${board} for ${workspace.projectName}.${directionTail}${modeTail}${promptTail}`
      };
    }
  };
}

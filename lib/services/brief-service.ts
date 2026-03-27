import type { DemoBrief, DemoWorkspaceModel } from "../demo";

export type BriefService = {
  loadBrief: () => DemoBrief;
  normalizeProjectInput: () => {
    projectName: string;
    projectType: string;
    location: string;
    styleKeywords: string[];
    designPriorities: string[];
  };
  interpretBrief: () => DemoBrief["interpretation"];
};

export function createBriefService(workspace: DemoWorkspaceModel): BriefService {
  return {
    loadBrief: () => workspace.brief,
    normalizeProjectInput: () => ({
      projectName: workspace.brief.projectName,
      projectType: workspace.brief.projectType,
      location: workspace.brief.location,
      styleKeywords: [...workspace.brief.styleKeywords],
      designPriorities: [...workspace.brief.designPriorities]
    }),
    interpretBrief: () => workspace.brief.interpretation
  };
}


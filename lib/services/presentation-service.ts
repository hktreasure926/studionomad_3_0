import type { DemoDirection, DemoWorkspaceModel } from "../demo";

export type PresentationView = {
  mode: "internal-review" | "client";
  selectedDirection: DemoDirection;
  summary: string;
  notes: string[];
};

export type PresentationService = {
  buildInternalReview: (directionId?: string) => PresentationView;
  buildClientPresentation: (directionId?: string) => PresentationView;
  loadPresentationSeed: () => DemoWorkspaceModel["presentation"];
};

function resolveDirection(workspace: DemoWorkspaceModel, directionId?: string): DemoDirection {
  const selectedId = directionId ?? workspace.presentation.selectedDirectionId;
  return (
    workspace.directions.find((candidate) => candidate.id === selectedId) ??
    workspace.directions.find((candidate) => candidate.featured) ??
    workspace.directions[0]
  );
}

function buildView(
  workspace: DemoWorkspaceModel,
  mode: PresentationView["mode"],
  directionId?: string
): PresentationView {
  const selectedDirection = resolveDirection(workspace, directionId);
  const summary =
    mode === "internal-review"
      ? workspace.presentation.internalReviewSummary
      : workspace.presentation.clientSummary;

  return {
    mode,
    selectedDirection,
    summary,
    notes: [...selectedDirection.presentationNotes]
  };
}

export function createPresentationService(workspace: DemoWorkspaceModel): PresentationService {
  return {
    buildInternalReview: (directionId) => buildView(workspace, "internal-review", directionId),
    buildClientPresentation: (directionId) => buildView(workspace, "client", directionId),
    loadPresentationSeed: () => workspace.presentation
  };
}


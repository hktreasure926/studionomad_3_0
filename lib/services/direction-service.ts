import type { DemoDirection, DemoWorkspaceModel } from "../demo";

export type DirectionComparison = {
  ids: string[];
  featuredId: string | null;
  summary: string;
};

export type DirectionService = {
  loadDirections: () => DemoDirection[];
  compareDirections: () => DirectionComparison;
  selectDirection: (directionId?: string) => DemoDirection;
  refineDirection: (directionId?: string) => DemoDirection;
};

function resolveDirection(workspace: DemoWorkspaceModel, directionId?: string): DemoDirection {
  const selectedId = directionId ?? workspace.presentation.selectedDirectionId;
  const direction =
    workspace.directions.find((candidate) => candidate.id === selectedId) ??
    workspace.directions.find((candidate) => candidate.featured) ??
    workspace.directions[0];

  return direction;
}

export function createDirectionService(workspace: DemoWorkspaceModel): DirectionService {
  return {
    loadDirections: () => workspace.directions,
    compareDirections: () => ({
      ids: workspace.directions.map((direction) => direction.id),
      featuredId: workspace.directions.find((direction) => direction.featured)?.id ?? null,
      summary:
        "Option A is commercially safe, Option B balances climate and identity, and Option C is the boldest point of view."
    }),
    selectDirection: (directionId) => resolveDirection(workspace, directionId),
    refineDirection: (directionId) => {
      const direction = resolveDirection(workspace, directionId);

      return {
        ...direction,
        presentationNotes: [
          ...direction.presentationNotes,
          "Refined for board clarity and presentation readiness"
        ]
      };
    }
  };
}


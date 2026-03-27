import type { DemoReference, DemoReferenceCluster, DemoWorkspaceModel } from "../demo";

export type ReferenceService = {
  loadReferences: () => DemoReference[];
  clusterReferences: () => DemoReferenceCluster[];
  labelClusterLogic: () => string[];
  linkClustersToOptions: () => Record<string, string[]>;
};

export function createReferenceService(workspace: DemoWorkspaceModel): ReferenceService {
  return {
    loadReferences: () => workspace.references,
    clusterReferences: () => workspace.referenceClusters,
    labelClusterLogic: () => workspace.referenceClusters.map((cluster) => cluster.signal),
    linkClustersToOptions: () =>
      workspace.directions.reduce<Record<string, string[]>>((accumulator, direction) => {
        accumulator[direction.id] = direction.clusterIds;
        return accumulator;
      }, {})
  };
}


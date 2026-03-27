export * from "./demo-workspace";

import { createDemoWorkspaceModel, type DemoWorkspaceModel } from "./demo-workspace";
import { createMockServices, type MockServices } from "../services";

export type DemoBootstrap = {
  workspace: DemoWorkspaceModel;
  services: MockServices;
};

export function createDemoBootstrap(): DemoBootstrap {
  const workspace = createDemoWorkspaceModel();

  return {
    workspace,
    services: createMockServices(workspace)
  };
}


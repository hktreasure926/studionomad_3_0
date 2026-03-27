import { createBriefService, type BriefService } from "./brief-service";
import { createDirectionService, type DirectionService } from "./direction-service";
import { createDiscussionService, type DiscussionService } from "./discussion-service";
import { createPresentationService, type PresentationService } from "./presentation-service";
import { createProfileService, type ProfileService } from "./profile-service";
import { createReferenceService, type ReferenceService } from "./reference-service";
import { createToolService, type ToolService } from "./tool-service";
import type { DemoWorkspaceModel } from "../demo";

export type MockServices = {
  profile: ProfileService;
  brief: BriefService;
  reference: ReferenceService;
  direction: DirectionService;
  discussion: DiscussionService;
  presentation: PresentationService;
  tool: ToolService;
};

export function createMockServices(workspace: DemoWorkspaceModel): MockServices {
  return {
    profile: createProfileService(workspace),
    brief: createBriefService(workspace),
    reference: createReferenceService(workspace),
    direction: createDirectionService(workspace),
    discussion: createDiscussionService(workspace),
    presentation: createPresentationService(workspace),
    tool: createToolService(workspace)
  };
}

export type {
  BriefService,
  DirectionService,
  DiscussionService,
  PresentationService,
  ProfileService,
  ReferenceService,
  ToolService
};

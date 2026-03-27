import type { DirectionCard, DirectionComparison } from "./directions";

export type ProjectLifecycleState =
  | "empty"
  | "profile-loading"
  | "project-drafting"
  | "brief-interpreted"
  | "references-clustered"
  | "directions-ready"
  | "direction-selected"
  | "presentation-ready"
  | "fallback-active";

export type ProjectBriefInput = {
  projectName: string;
  projectType: string;
  summary: string;
  keywords: string[];
  notes: string[];
};

export type ReferenceAsset = {
  id: string;
  title: string;
  imageUrl?: string;
  source?: string;
};

export type ReferenceCluster = {
  id: string;
  title: string;
  logic: string;
  referenceIds: string[];
};

export type ProjectPresentationMode = "internal-review" | "client-ready";

export type ProjectState = {
  lifecycle: ProjectLifecycleState;
  brief: ProjectBriefInput | null;
  references: ReferenceAsset[];
  referenceClusters: ReferenceCluster[];
  directions: DirectionCard[];
  comparison: DirectionComparison | null;
  selectedDirectionId: string | null;
  presentationMode: ProjectPresentationMode;
};


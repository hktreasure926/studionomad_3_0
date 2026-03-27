export type ProfileVersionStatus = "seed" | "draft" | "saved";

export type ProfileReadiness = "empty" | "loading" | "ready" | "error";

export type StudioProfileVersion = {
  id: string;
  label: string;
  status: ProfileVersionStatus;
  createdAt: string;
};

export type StudioProfile = {
  id: string;
  name: string;
  summary: string;
  values: string[];
  keywords: string[];
  version: StudioProfileVersion;
};

export type ProfileState = {
  seedProfile: StudioProfile | null;
  draftProfile: StudioProfile | null;
  savedProfiles: StudioProfile[];
  activeProfileId: string | null;
  readiness: ProfileReadiness;
};

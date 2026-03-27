import type { DemoProfile, DemoProfileVersion, DemoWorkspaceModel } from "../demo";

export type ProfileComparison = {
  leftId: string;
  rightId: string;
  changedFields: string[];
  summary: string;
};

export type ProfileService = {
  loadSeedProfile: () => DemoProfile;
  loadDraftProfile: () => DemoProfile;
  loadSavedProfiles: () => DemoProfileVersion[];
  loadCurrentProfile: () => DemoProfile;
  compareProfileVersions: (leftId: string, rightId: string) => ProfileComparison;
};

function compareProfileFields(left: DemoProfile, right: DemoProfile): string[] {
  const changed: string[] = [];

  if (left.summary !== right.summary) changed.push("summary");
  if (left.presentationTone !== right.presentationTone) changed.push("presentationTone");
  if (left.strengths.join("|") !== right.strengths.join("|")) changed.push("strengths");
  if (left.guardrails.join("|") !== right.guardrails.join("|")) changed.push("guardrails");
  if (left.preferredMaterials.join("|") !== right.preferredMaterials.join("|")) {
    changed.push("preferredMaterials");
  }
  if (left.avoid.join("|") !== right.avoid.join("|")) changed.push("avoid");

  return changed;
}

export function createProfileService(workspace: DemoWorkspaceModel): ProfileService {
  return {
    loadSeedProfile: () => workspace.profile.seed,
    loadDraftProfile: () => workspace.profile.draft,
    loadSavedProfiles: () => workspace.profile.saved,
    loadCurrentProfile: () => {
      const current = workspace.profile.saved.find((version) => version.id === workspace.profile.currentVersionId);
      return current?.profile ?? workspace.profile.seed;
    },
    compareProfileVersions: (leftId, rightId) => {
      const left =
        workspace.profile.saved.find((version) => version.id === leftId)?.profile ??
        workspace.profile.seed;
      const right =
        workspace.profile.saved.find((version) => version.id === rightId)?.profile ??
        workspace.profile.draft;
      const changedFields = compareProfileFields(left, right);

      return {
        leftId,
        rightId,
        changedFields,
        summary:
          changedFields.length === 0
            ? "No profile differences."
            : `Profile differences focus on ${changedFields.join(", ")}.`
      };
    }
  };
}


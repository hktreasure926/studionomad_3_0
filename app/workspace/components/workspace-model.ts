import type {
  DemoAttachment,
  DemoBrief,
  DemoDirection,
  DemoDiscussionMessage,
  DemoProfile,
  DemoReference,
  DemoReferenceCluster
} from "../../../lib/demo";
import type {
  DirectionCard,
  DiscussionAttachment,
  DiscussionMessage,
  DiscussionRole,
  ProjectBriefInput,
  ReferenceAsset,
  ReferenceCluster,
  StudioProfile,
  WorkspaceBoardKey
} from "../../../lib/types";

function toDiscussionRole(role: string): DiscussionRole {
  const normalized = role.toLowerCase();

  if (normalized.includes("studio")) {
    return "user";
  }

  if (normalized.includes("note")) {
    return "note";
  }

  return "assistant";
}

export function mapBriefToProjectBriefInput(brief: DemoBrief): ProjectBriefInput {
  return {
    projectName: brief.projectName,
    projectType: brief.projectType,
    summary: brief.summary,
    keywords: [...brief.styleKeywords],
    notes: [...brief.designPriorities]
  };
}

export function mapReferencesToAssets(references: DemoReference[]): ReferenceAsset[] {
  return references.map((reference) => ({
    id: reference.id,
    title: reference.title,
    imageUrl: reference.image,
    source: reference.note
  }));
}

export function mapReferenceClustersToState(clusters: DemoReferenceCluster[]): ReferenceCluster[] {
  return clusters.map((cluster) => ({
    id: cluster.id,
    title: cluster.title,
    logic: cluster.signal,
    referenceIds: [...cluster.referenceIds]
  }));
}

export function mapDirectionsToCards(
  directions: DemoDirection[],
  referenceClusters: DemoReferenceCluster[]
): DirectionCard[] {
  return directions.map((direction) => {
    const linkedClusters = referenceClusters.filter((cluster) =>
      direction.clusterIds.includes(cluster.id)
    );

    return {
      id: direction.id,
      title: direction.title,
      statement: direction.statement,
      keywords: [...direction.keywords],
      groupedReferenceLogic: linkedClusters.map((cluster) => cluster.signal).join(" / "),
      aiSummary: linkedClusters.map((cluster) => cluster.summary).join(" "),
      pros: direction.pros,
      tradeoff: direction.tradeoff,
      recommendation: direction.recommendation,
      useCase: direction.featured ? "default" : "exploratory",
      featured: direction.featured
    };
  });
}

const seededBoardAssignments: WorkspaceBoardKey[] = [
  "directions",
  "profile",
  "references",
  "directions"
];

export function mapDiscussionMessages(messages: DemoDiscussionMessage[]): DiscussionMessage[] {
  return messages.map((message, index) => {
    const boardId = seededBoardAssignments[index] ?? "directions";

    return {
      id: message.id,
      role: toDiscussionRole(message.role),
      text: message.text,
      topicId: `topic-${boardId}`,
      boardId,
      createdAt: new Date().toISOString()
    };
  });
}

export function mapAttachment(attachment: DemoAttachment): DiscussionAttachment {
  return {
    id: attachment.id,
    name: attachment.name,
    type: "3D Mesh",
    linkedBoardIds: ["brief", "directions"]
  };
}

export function mapDemoProfile(profile: DemoProfile): StudioProfile {
  return {
    id: profile.id,
    name: profile.name,
    summary: profile.summary,
    values: [...profile.strengths, ...profile.guardrails],
    keywords: [...profile.preferredMaterials],
    version: {
      id: `${profile.id}-seed`,
      label: "Current studio profile",
      status: "seed",
      createdAt: new Date().toISOString()
    }
  };
}

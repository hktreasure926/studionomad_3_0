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
  BoardInstance,
  BoardLayout,
  CustomBoard,
  CustomBoardKind,
  DirectionCard,
  DiscussionAttachment,
  DiscussionMessage,
  DiscussionRole,
  ProjectAnalysis,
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

export function mapBriefToAnalysis(brief: DemoBrief): ProjectAnalysis {
  return {
    summary: brief.interpretation.summary,
    tensions: [...brief.interpretation.tensions],
    tradeoffs: [...brief.interpretation.tradeoffs],
    safeObservations: [...brief.interpretation.safeObservations],
    boldObservations: [...brief.interpretation.boldObservations]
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
  "analysis",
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

export function defaultBoardLayouts(): Record<WorkspaceBoardKey, BoardLayout> {
  return {
    brief: { x: 0, y: 0, width: 560, height: 320 },
    analysis: { x: 610, y: 0, width: 360, height: 340 },
    references: { x: 0, y: 380, width: 720, height: 430 },
    directions: { x: 780, y: 380, width: 760, height: 520 }
  };
}

export function createBoardInstances(
  boardLayout: Record<string, BoardLayout>,
  customBoards: CustomBoard[]
): BoardInstance[] {
  const defaultLayouts = defaultBoardLayouts();
  const defaultInstances: BoardInstance[] = (
    Object.entries(defaultLayouts) as Array<[WorkspaceBoardKey, BoardLayout]>
  ).map(([key, fallbackLayout]) => ({
    id: key,
    kind: key,
    title: `${key.charAt(0).toUpperCase()}${key.slice(1)} Board`,
    isDefault: true,
    linkedBoardId: key,
    layout: boardLayout[key] ?? fallbackLayout
  }));

  const customInstances: BoardInstance[] = customBoards.map((board) => ({
    id: board.id,
    kind: board.kind,
    title: board.title,
    isDefault: false,
    linkedBoardId: board.linkedBoardId,
    layout: boardLayout[board.id] ?? nextCustomBoardLayout(customBoards.indexOf(board))
  }));

  return [...defaultInstances, ...customInstances];
}

export function nextCustomBoardLayout(index: number): BoardLayout {
  const row = Math.floor(index / 2);
  const column = index % 2;

  return {
    x: column === 0 ? 0 : 780,
    y: 950 + row * 320,
    width: column === 0 ? 560 : 520,
    height: 260
  };
}

export function createCustomBoard(
  kind: CustomBoardKind,
  sequence: number,
  linkedBoardId: WorkspaceBoardKey,
  selectedDirectionTitle?: string
): CustomBoard {
  const titleByKind: Record<CustomBoardKind, string> = {
    "custom-note": `Mood direction ${sequence}`,
    "extra-reference": `Reference set ${sequence}`,
    "client-comment": `Client comments ${sequence}`,
    sketch: `Sketch board ${sequence}`
  };

  const summaryByKind: Record<CustomBoardKind, string> = {
    "custom-note":
      selectedDirectionTitle
        ? `${selectedDirectionTitle} translated into a tighter mood-led talking point.`
        : "A mood direction board that captures atmosphere cues and presentation language.",
    "extra-reference": "Additional references grouped outside the default reference board.",
    "client-comment": "A lightweight holding board for client remarks and decision feedback.",
    sketch: "A placeholder board for sketch directions and visual callouts."
  };

  const bulletByKind: Record<CustomBoardKind, string[]> = {
    "custom-note": ["Atmosphere cue", "Material cue", "Narrative cue"],
    "extra-reference": ["Reference cluster", "Mood signal", "Material note"],
    "client-comment": ["Must keep", "Client concern", "Open question"],
    sketch: ["Sketch placeholder", "Visual note", "Follow-up task"]
  };

  return {
    id: `${kind}-${sequence}`,
    kind,
    title: titleByKind[kind],
    summary: summaryByKind[kind],
    bullets: bulletByKind[kind],
    linkedBoardId
  };
}

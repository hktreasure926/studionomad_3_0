export type DemoTone = "assistant" | "user" | "note";

export type DemoMode = "layout" | "annotate" | "present";

export type DemoProfile = {
  id: string;
  name: string;
  summary: string;
  strengths: string[];
  guardrails: string[];
  preferredMaterials: string[];
  avoid: string[];
  presentationTone: string;
};

export type DemoProfileVersion = {
  id: string;
  label: string;
  createdAt: string;
  profile: DemoProfile;
};

export type DemoBrief = {
  projectName: string;
  projectType: string;
  location: string;
  summary: string;
  styleKeywords: string[];
  designPriorities: string[];
  interpretation: {
    summary: string;
    priorities: string[];
    tensions: string[];
    tradeoffs: string[];
    safeObservations: string[];
    boldObservations: string[];
  };
};

export type DemoReference = {
  id: string;
  title: string;
  image: string;
  clusterId: string;
  note: string;
};

export type DemoReferenceCluster = {
  id: string;
  title: string;
  summary: string;
  referenceIds: string[];
  signal: string;
};

export type DemoDirection = {
  id: string;
  title: string;
  statement: string;
  keywords: string[];
  pros: string;
  tradeoff: string;
  recommendation: string;
  featured: boolean;
  clusterIds: string[];
  presentationNotes: string[];
};

export type DemoDiscussionMessage = {
  id: string;
  role: string;
  tone: DemoTone;
  text: string;
};

export type DemoAttachment = {
  id: string;
  name: string;
  note: string;
};

export type DemoPresentation = {
  selectedDirectionId: string;
  internalReviewSummary: string;
  clientSummary: string;
};

export type DemoWorkspaceModel = {
  workspaceId: string;
  projectName: string;
  projectCode: string;
  activeMode: DemoMode;
  brief: DemoBrief;
  profile: {
    seed: DemoProfile;
    draft: DemoProfile;
    saved: DemoProfileVersion[];
    currentVersionId: string;
  };
  references: DemoReference[];
  referenceClusters: DemoReferenceCluster[];
  directions: DemoDirection[];
  discussion: {
    activeTopic: string;
    quickActions: string[];
    messages: DemoDiscussionMessage[];
    attachment: DemoAttachment;
  };
  presentation: DemoPresentation;
};

const seedProfile: DemoProfile = {
  id: "profile-seed-001",
  name: "Warm restraint",
  summary:
    "Prefer tactile stone, muted metal, and controlled shadow. Avoid resort luxury cues and glossy spectacle. Present decisions through atmosphere and buildable logic.",
  strengths: [
    "Grounded material palette",
    "Quiet climate response",
    "Atmosphere over ornament"
  ],
  guardrails: [
    "Keep the material palette grounded",
    "Do not drift into a resort aesthetic",
    "Use shadow and porosity instead of glossy finish"
  ],
  preferredMaterials: ["Sandstone", "Muted steel", "Textured concrete"],
  avoid: ["Glossy surfaces", "Resort luxury cues", "Overly decorative detailing"],
  presentationTone: "Calm, confident, buildable"
};

const draftProfile: DemoProfile = {
  ...seedProfile,
  id: "profile-draft-001",
  summary:
    "A quiet hospitality profile anchored in stone mass, shaded thresholds, and filtered light."
};

const savedProfileVersion: DemoProfileVersion = {
  id: "profile-version-001",
  label: "Current approved profile",
  createdAt: "2026-03-26T09:00:00.000Z",
  profile: seedProfile
};

const brief: DemoBrief = {
  projectName: "Desert Pavilion",
  projectType: "Hospitality pavilion",
  location: "Arid horizon site",
  summary:
    "Create a pavilion that breathes with desert winds, uses grounded material logic, and feels calm enough for hospitality review while still carrying the studio's voice.",
  styleKeywords: ["Passive cooling", "Sandstone", "Filtered light"],
  designPriorities: [
    "Thermal comfort through passive strategies",
    "Atmospheric but grounded material expression",
    "Low visual noise with clear buildable logic"
  ],
  interpretation: {
    summary:
      "The brief points to a climate-first pavilion with strong material restraint and a quiet identity.",
    priorities: [
      "Passive cooling",
      "Grounded stone and muted metal",
      "Filtered light and shade"
    ],
    tensions: [
      "Atmosphere without resort imagery",
      "Identity without spectacle",
      "Clarity without over-formality"
    ],
    tradeoffs: [
      "A calmer scheme is easier to approve but can lose some studio signature.",
      "A more expressive veil increases identity but raises detailing risk."
    ],
    safeObservations: [
      "Keep the material palette grounded in sandstone and muted steel.",
      "Lead with passive comfort before stylistic language."
    ],
    boldObservations: [
      "Porosity can become a distinct brand gesture if it stays climate-led.",
      "Filtered light can carry personality without tipping into resort aesthetics."
    ]
  }
};

const references: DemoReference[] = [
  {
    id: "reference-thermal-courtyard",
    title: "Thermal mass courtyard",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
    clusterId: "cluster-climate",
    note: "Holds the climate story through mass and a calm horizon."
  },
  {
    id: "reference-soft-stone",
    title: "Soft stone texture",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
    clusterId: "cluster-material",
    note: "Anchors the material palette in tactile, non-glossy surfaces."
  },
  {
    id: "reference-lattice-light",
    title: "Lattice light control",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
    clusterId: "cluster-light",
    note: "Translates shade and porosity into the visual identity."
  }
];

const referenceClusters: DemoReferenceCluster[] = [
  {
    id: "cluster-climate",
    title: "Climate response",
    summary: "Thermal mass, shade, and wind response frame the pavilion as a passive system.",
    referenceIds: ["reference-thermal-courtyard"],
    signal: "Passive cooling and a quiet horizon line"
  },
  {
    id: "cluster-material",
    title: "Material grounding",
    summary: "Stone texture and muted metal keep the project tactile, durable, and calm.",
    referenceIds: ["reference-soft-stone"],
    signal: "Grounded, buildable, and non-glossy"
  },
  {
    id: "cluster-light",
    title: "Filtered light",
    summary: "Lattice and shadow create atmosphere without turning the scheme decorative.",
    referenceIds: ["reference-lattice-light"],
    signal: "Porosity, shadow, and a measured visual rhythm"
  }
];

const directions: DemoDirection[] = [
  {
    id: "option-a-horizon-frame",
    title: "Option A / Horizon Frame",
    statement:
      "A quieter commercial scheme that uses stone mass and long openings to keep the pavilion calm, legible, and easy to approve.",
    keywords: ["commercially safe", "thermal mass", "long horizon view"],
    pros: "Fast to align with client expectations and easiest to explain in one review session.",
    tradeoff: "May feel more restrained than the studio's identity-driven work.",
    recommendation: "Best when stakeholder confidence matters more than novelty.",
    featured: false,
    clusterIds: ["cluster-climate", "cluster-material"],
    presentationNotes: [
      "Lead with approval clarity",
      "Emphasize thermal mass and horizon lines",
      "Keep atmosphere secondary to legibility"
    ]
  },
  {
    id: "option-b-dune-lattice",
    title: "Option B / Dune Lattice",
    statement:
      "A balanced path that uses a light steel veil over grounded masonry so the pavilion feels both atmospheric and buildable.",
    keywords: ["balanced", "porosity", "desert breeze"],
    pros: "Strongest overall story for climate response, material logic, and studio personality.",
    tradeoff: "Requires careful detailing to avoid looking decorative instead of environmental.",
    recommendation: "Recommended default direction for internal review and client presentation.",
    featured: true,
    clusterIds: ["cluster-climate", "cluster-material", "cluster-light"],
    presentationNotes: [
      "Default recommendation for the first demo",
      "Balance atmosphere with climate logic",
      "Use the strongest bridge between restraint and identity"
    ]
  },
  {
    id: "option-c-shadow-drift",
    title: "Option C / Shadow Drift",
    statement:
      "A bolder identity-led concept that treats shade, silhouette, and moving shadow as the main architectural experience.",
    keywords: ["bold", "identity-led", "cinematic light"],
    pros: "Creates the clearest brand signature and a memorable review narrative.",
    tradeoff: "Higher approval risk if the client prefers conservative forms.",
    recommendation: "Use when the studio wants a strong point of view early.",
    featured: false,
    clusterIds: ["cluster-light"],
    presentationNotes: [
      "Push the brand signature",
      "Make shade the lead architectural gesture",
      "Reserve for a more assertive client conversation"
    ]
  }
];

const discussionMessages: DemoDiscussionMessage[] = [
  {
    id: "discussion-001",
    role: "AI Partner",
    tone: "assistant",
    text:
      "The brief, references, and studio tone all point toward a climate-first concept. Option B is the strongest bridge between restraint and identity."
  },
  {
    id: "discussion-002",
    role: "Studio",
    tone: "user",
    text: "Keep the material palette grounded. We want atmosphere, but not a resort aesthetic."
  },
  {
    id: "discussion-003",
    role: "AI Partner",
    tone: "assistant",
    text:
      "Understood. I would keep sandstone and muted steel as the anchor, then use porosity and shadow to create difference instead of glossy finish."
  },
  {
    id: "discussion-004",
    role: "AI Partner",
    tone: "note",
    text:
      "Discussion linked to Direction Board: emphasize passive cooling, filtered light, and lower visual noise."
  }
];

const attachment: DemoAttachment = {
  id: "attachment-terrain-model",
  name: "terrain_model_v4.obj",
  note: "Attached to Brief Board and Direction Board"
};

const presentation: DemoPresentation = {
  selectedDirectionId: "option-b-dune-lattice",
  internalReviewSummary:
    "Internal review keeps the structure quiet, legible, and aligned with climate response while still carrying the studio voice.",
  clientSummary:
    "Client presentation emphasizes grounded material logic, filtered light, and a buildable atmosphere instead of decorative spectacle."
};

export function createDemoWorkspaceModel(): DemoWorkspaceModel {
  return {
    workspaceId: "workspace-desert-pavilion",
    projectName: brief.projectName,
    projectCode: "V-01",
    activeMode: "layout",
    brief,
    profile: {
      seed: seedProfile,
      draft: draftProfile,
      saved: [savedProfileVersion],
      currentVersionId: savedProfileVersion.id
    },
    references,
    referenceClusters,
    directions,
    discussion: {
      activeTopic: "Direction Board",
      quickActions: [
        "Summarize Brief",
        "Cluster References",
        "Frame 3 Directions",
        "Compare Options",
        "Make Client-Ready",
        "Pull from Studio Profile",
        "Turn into Mood Direction"
      ],
      messages: discussionMessages,
      attachment
    },
    presentation
  };
}

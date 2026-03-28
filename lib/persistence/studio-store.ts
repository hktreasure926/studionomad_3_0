import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";

import type { CanvasDocument, CanvasNodeRecord, SessionMessageRecord, SessionRecord } from "../types";

type StoreShape = {
  sessions: SessionRecord[];
  messages: Record<string, SessionMessageRecord[]>;
  canvases: Record<string, CanvasDocument>;
};

const STORE_PATH = join(process.cwd(), ".data", "studionomad-store.json");

const seedNodes = (sessionId: string, createdAt: string): CanvasNodeRecord[] => [
  {
    id: "brief",
    sessionId,
    type: "brief",
    title: "Brief",
    content: {
      summary:
        "Climate-first hospitality pavilion with grounded materials and low visual noise."
    },
    x: 36,
    y: 36,
    width: 320,
    height: 220,
    zIndex: 1,
    rotation: 0,
    parentId: null,
    sourceArtifactId: null,
    createdAt,
    updatedAt: createdAt
  },
  {
    id: "analysis",
    sessionId,
    type: "analysis",
    title: "Analysis",
    content: {
      summary:
        "Approval-safe restraint versus atmospheric identity is the key tension."
    },
    x: 420,
    y: 74,
    width: 340,
    height: 220,
    zIndex: 2,
    rotation: 0,
    parentId: null,
    sourceArtifactId: null,
    createdAt,
    updatedAt: createdAt
  },
  {
    id: "references",
    sessionId,
    type: "reference",
    title: "Reference Cluster",
    content: {
      summary: "Thermal mass, filtered light, muted steel, sandstone texture."
    },
    x: 110,
    y: 332,
    width: 360,
    height: 250,
    zIndex: 3,
    rotation: 0,
    parentId: null,
    sourceArtifactId: null,
    createdAt,
    updatedAt: createdAt
  },
  {
    id: "direction-b",
    sessionId,
    type: "direction",
    title: "Direction B",
    content: {
      summary:
        "Porous veil over grounded masonry. Best balance between climate logic and studio voice."
    },
    x: 560,
    y: 360,
    width: 380,
    height: 280,
    zIndex: 4,
    rotation: 0,
    parentId: null,
    sourceArtifactId: null,
    createdAt,
    updatedAt: createdAt
  },
  {
    id: "presentation",
    sessionId,
    type: "presentation",
    title: "Presentation Summary",
    content: {
      summary:
        "Lead with approval clarity, then explain the veil as environmental performance rather than decoration."
    },
    x: 980,
    y: 118,
    width: 320,
    height: 240,
    zIndex: 5,
    rotation: 0,
    parentId: null,
    sourceArtifactId: null,
    createdAt,
    updatedAt: createdAt
  }
];

const seedMessages = (sessionId: string, createdAt: string): SessionMessageRecord[] => [
  {
    id: randomUUID(),
    sessionId,
    role: "assistant",
    text: "Session ready. The lead direction is not locked yet.",
    createdAt
  },
  {
    id: randomUUID(),
    sessionId,
    role: "user",
    text: "Frame three directions and keep the material palette grounded.",
    createdAt
  },
  {
    id: randomUUID(),
    sessionId,
    role: "assistant",
    text: "Three directions framed. Direction B is strongest for internal review.",
    createdAt
  }
];

async function readStore(): Promise<StoreShape> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    return JSON.parse(raw) as StoreShape;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return {
        sessions: [],
        messages: {},
        canvases: {}
      };
    }

    throw error;
  }
}

async function writeStore(store: StoreShape) {
  await mkdir(dirname(STORE_PATH), { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

export async function createSession(title = "Untitled Studio Session") {
  const store = await readStore();
  const timestamp = new Date().toISOString();
  const id = randomUUID();

  const session: SessionRecord = {
    id,
    title,
    status: "active",
    leadDirectionId: "direction-b",
    projectType: "direction-study",
    summary: "StudioNomad Phase 4 persistent session",
    preferences: {
      modelId: "claude",
      executionMode: "thinking"
    },
    createdAt: timestamp,
    updatedAt: timestamp
  };

  const messages = seedMessages(id, timestamp);
  const canvas: CanvasDocument = {
    sessionId: id,
    nodes: seedNodes(id, timestamp)
  };

  store.sessions.push(session);
  store.messages[id] = messages;
  store.canvases[id] = canvas;
  await writeStore(store);

  return { session, messages, canvas };
}

export async function getSession(sessionId: string) {
  const store = await readStore();
  return store.sessions.find((session) => session.id === sessionId) ?? null;
}

export async function updateSession(
  sessionId: string,
  input: Partial<Pick<SessionRecord, "title" | "leadDirectionId">>
) {
  const store = await readStore();
  const sessionIndex = store.sessions.findIndex((session) => session.id === sessionId);

  if (sessionIndex === -1) {
    return null;
  }

  const nextSession: SessionRecord = {
    ...store.sessions[sessionIndex],
    ...input,
    updatedAt: new Date().toISOString()
  };

  store.sessions[sessionIndex] = nextSession;
  await writeStore(store);
  return nextSession;
}

export async function getMessages(sessionId: string) {
  const store = await readStore();
  return store.messages[sessionId] ?? null;
}

export async function appendMessage(sessionId: string, text: string) {
  const store = await readStore();
  const session = store.sessions.find((candidate) => candidate.id === sessionId);

  if (!session) {
    return null;
  }

  const now = new Date().toISOString();
  const currentMessages = store.messages[sessionId] ?? [];
  const nextMessages = [
    ...currentMessages,
    {
      id: randomUUID(),
      sessionId,
      role: "user" as const,
      text,
      createdAt: now
    }
  ];

  store.messages[sessionId] = nextMessages;
  session.updatedAt = now;
  await writeStore(store);
  return nextMessages;
}

export async function getCanvas(sessionId: string) {
  const store = await readStore();
  return store.canvases[sessionId] ?? null;
}

export async function updateCanvas(sessionId: string, nodes: CanvasNodeRecord[]) {
  const store = await readStore();
  const session = store.sessions.find((candidate) => candidate.id === sessionId);

  if (!session) {
    return null;
  }

  const updatedAt = new Date().toISOString();
  const nextNodes = nodes.map((node) => ({
    ...node,
    sessionId,
    updatedAt
  }));

  const canvas: CanvasDocument = {
    sessionId,
    nodes: nextNodes
  };

  store.canvases[sessionId] = canvas;
  session.updatedAt = updatedAt;
  await writeStore(store);
  return canvas;
}

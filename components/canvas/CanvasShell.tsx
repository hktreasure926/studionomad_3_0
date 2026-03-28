"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./CanvasShell.module.css";
import type { CanvasNodeRecord, SessionMessageRecord, SessionRecord } from "../../lib/types";

const quickActions = [
  "Summarize brief",
  "Group references",
  "Compare directions",
  "Prepare presentation"
];

export default function CanvasShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const createRequested = useRef(false);
  const [session, setSession] = useState<SessionRecord | null>(null);
  const [messages, setMessages] = useState<SessionMessageRecord[]>([]);
  const [nodes, setNodes] = useState<CanvasNodeRecord[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("");
  const [mode, setMode] = useState<"fast" | "thinking">("thinking");
  const [draft, setDraft] = useState("");
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sessionId = searchParams.get("session");

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? nodes[0] ?? null,
    [nodes, selectedNodeId]
  );

  useEffect(() => {
    let active = true;

    async function loadSession() {
      try {
        setError(null);
        setLoading(true);

        if (!sessionId) {
          if (createRequested.current) {
            return;
          }

          createRequested.current = true;
          const response = await fetch("/api/sessions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            }
          });

          if (!response.ok) {
            throw new Error(await response.text());
          }

          const payload = (await response.json()) as {
            session: SessionRecord;
            messages: SessionMessageRecord[];
            canvas: { nodes: CanvasNodeRecord[] };
          };

          if (!active) {
            return;
          }

          setSession(payload.session);
          setMessages(payload.messages);
          setNodes(payload.canvas.nodes);
          setSelectedNodeId(payload.session.leadDirectionId ?? payload.canvas.nodes[0]?.id ?? "");
          setMode(payload.session.preferences.executionMode);
          router.replace(`/canvas?session=${payload.session.id}`);
          return;
        }

        const [sessionResponse, messageResponse, canvasResponse] = await Promise.all([
          fetch(`/api/sessions/${sessionId}`),
          fetch(`/api/sessions/${sessionId}/messages`),
          fetch(`/api/sessions/${sessionId}/canvas`)
        ]);

        if (!sessionResponse.ok) {
          throw new Error(await sessionResponse.text());
        }

        if (!messageResponse.ok) {
          throw new Error(await messageResponse.text());
        }

        if (!canvasResponse.ok) {
          throw new Error(await canvasResponse.text());
        }

        const sessionPayload = (await sessionResponse.json()) as { session: SessionRecord };
        const messagePayload = (await messageResponse.json()) as {
          messages: SessionMessageRecord[];
        };
        const canvasPayload = (await canvasResponse.json()) as {
          canvas: { nodes: CanvasNodeRecord[] };
        };

        if (!active) {
          return;
        }

        setSession(sessionPayload.session);
        setMessages(messagePayload.messages);
        setNodes(canvasPayload.canvas.nodes);
        setSelectedNodeId(
          sessionPayload.session.leadDirectionId ?? canvasPayload.canvas.nodes[0]?.id ?? ""
        );
        setMode(sessionPayload.session.preferences.executionMode);
      } catch (loadError) {
        if (!active) {
          return;
        }

        setError(
          loadError instanceof Error ? loadError.message : "Failed to load canvas session."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadSession();

    return () => {
      active = false;
    };
  }, [router, sessionId]);

  const handleSend = async () => {
    if (!sessionId) {
      return;
    }

    const text = draft.trim();

    if (!text) {
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const response = await fetch(`/api/sessions/${sessionId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const payload = (await response.json()) as { messages: SessionMessageRecord[] };
      setMessages(payload.messages);
      setDraft("");
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSetLeadDirection = async () => {
    if (!sessionId || !selectedNode) {
      return;
    }

    try {
      setError(null);
      const response = await fetch(`/api/sessions/${sessionId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ leadDirectionId: selectedNode.id })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const payload = (await response.json()) as { session: SessionRecord };
      setSession(payload.session);
    } catch (updateError) {
      setError(
        updateError instanceof Error ? updateError.message : "Failed to update lead direction."
      );
    }
  };

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.loadingState}>Loading canvas session...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.page}>
        <div className={styles.errorState}>{error}</div>
      </main>
    );
  }

  return (
    <main className={styles.page} data-testid="canvas-shell">
      <header className={styles.topbar}>
        <div className={styles.projectBlock}>
          <div>
            <p className={styles.meta}>Studio Session</p>
            <h1>{session?.title ?? "Untitled Studio Session"}</h1>
          </div>
          <div className={styles.projectSwitch}>
            <span>Lead direction</span>
            <strong>{selectedNode?.title ?? "None"}</strong>
          </div>
        </div>
        <div className={styles.topbarActions}>
            <button className={styles.ghostButton} type="button">
              Claude
            </button>
          <div className={styles.modeSwitch} data-testid="canvas-mode-switch">
            <button
              type="button"
              className={mode === "fast" ? styles.modeActive : ""}
              onClick={() => setMode("fast")}
            >
              Fast
            </button>
            <button
              type="button"
              className={mode === "thinking" ? styles.modeActive : ""}
              onClick={() => setMode("thinking")}
            >
              Thinking
            </button>
          </div>
          <button className={styles.primaryButton} type="button">
            Export
          </button>
        </div>
      </header>

      <section className={styles.workspace}>
        <aside className={styles.rail} aria-label="Canvas tools">
          <button type="button" className={styles.railActive}>
            Sel
          </button>
          <button type="button">Hand</button>
          <button type="button">Mark</button>
          <button type="button">Text</button>
          <button type="button">Note</button>
          <button type="button">Up</button>
        </aside>

        <section className={styles.canvasPanel}>
          <div className={styles.canvasHeader}>
            <div>
              <p className={styles.meta}>Canvas</p>
              <h2>Working wall</h2>
            </div>
            <div className={styles.canvasControls}>
              <button type="button" onClick={() => setZoom((value) => Math.max(0.8, value - 0.1))}>
                -
              </button>
              <span>{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom((value) => Math.min(1.3, value + 0.1))}>
                +
              </button>
            </div>
          </div>

          <div className={styles.canvasViewport} data-testid="canvas-viewport">
            <div
              className={styles.canvasStage}
              style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
            >
              {nodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  data-testid={`canvas-node-${node.id}`}
                  className={`${styles.node} ${styles[node.type]} ${
                    selectedNodeId === node.id ? styles.nodeSelected : ""
                  }`}
                  style={{
                    left: node.x,
                    top: node.y,
                    width: node.width,
                    minHeight: node.height
                  }}
                  onClick={() => setSelectedNodeId(node.id)}
                >
                  <p className={styles.nodeMeta}>{node.type}</p>
                  <h3>{node.title}</h3>
                  <p>{String(node.content.summary ?? "")}</p>
                </button>
              ))}
            </div>

            <div className={styles.selectionBar} data-testid="canvas-selection-bar">
              <span>{selectedNode?.title ?? "No selection"}</span>
              <div className={styles.selectionActions}>
                <button type="button">Edit text</button>
                <button type="button">Edit element</button>
                <button type="button">Quick Edit</button>
                <button type="button" onClick={handleSetLeadDirection}>
                  Set lead
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside className={styles.threadPanel} data-testid="canvas-thread-panel">
          <div className={styles.threadHeader}>
            <div>
              <p className={styles.meta}>Agent Thread</p>
              <h2>Discussion</h2>
            </div>
              <p className={styles.threadStatus}>
                {mode === "thinking" ? "Planner mode active." : "Fast pass active."}
              </p>
            </div>

          <div className={styles.quickActionRow}>
            {quickActions.map((action) => (
              <button key={action} type="button">
                {action}
              </button>
            ))}
          </div>

          <div className={styles.messages}>
            {messages.map((message) => (
              <article
                key={message.id}
                className={`${styles.message} ${
                  message.role === "assistant" ? styles.assistant : styles.user
                }`}
              >
                <p className={styles.messageRole}>{message.role === "assistant" ? "Agent" : "Studio"}</p>
                <p>{message.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.contextCard}>
            <strong>Selected artifact</strong>
            <p>{selectedNode?.title ?? "No selection"}</p>
            <span>{selectedNode ? String(selectedNode.content.summary ?? "") : ""}</span>
          </div>

          <div className={styles.composer} data-testid="canvas-composer">
            <textarea
              aria-label="Message StudioNomad"
              placeholder="Ask for a refinement, comparison, or presentation output..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button type="button" onClick={handleSend} disabled={submitting}>
              Send
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}

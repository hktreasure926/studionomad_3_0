"use client";

import { useEffect, useMemo, useState } from "react";

import { createDemoBootstrap } from "../../lib/demo";

type CanvasNode = {
  id: string;
  title: string;
  kind: string;
  x: number;
  y: number;
  width: number;
  height: number;
  body: string;
};

export default function CanvasWorkspace() {
  const bootstrap = useMemo(() => createDemoBootstrap(), []);
  const { workspace } = bootstrap;
  const [selectedNodeId, setSelectedNodeId] = useState<string>("direction-option-b");
  const [quickEditOpen, setQuickEditOpen] = useState(false);

  const nodes = useMemo<CanvasNode[]>(
    () => [
      {
        id: "brief-card",
        title: "Brief",
        kind: "Project framing",
        x: 56,
        y: 52,
        width: 360,
        height: 224,
        body: workspace.brief.summary
      },
      {
        id: "analysis-card",
        title: "Analysis",
        kind: "AI interpretation",
        x: 468,
        y: 96,
        width: 352,
        height: 228,
        body: workspace.brief.interpretation.summary
      },
      {
        id: "references-card",
        title: "References",
        kind: "Clustered inputs",
        x: 120,
        y: 346,
        width: 420,
        height: 256,
        body: workspace.referenceClusters.map((cluster) => cluster.signal).join(" / ")
      },
      {
        id: "direction-option-a",
        title: workspace.directions[0].title,
        kind: "Direction option",
        x: 610,
        y: 382,
        width: 302,
        height: 214,
        body: workspace.directions[0].statement
      },
      {
        id: "direction-option-b",
        title: workspace.directions[1].title,
        kind: "Lead direction",
        x: 946,
        y: 318,
        width: 332,
        height: 246,
        body: workspace.directions[1].statement
      },
      {
        id: "presentation-card",
        title: "Presentation",
        kind: "Client-ready summary",
        x: 1338,
        y: 120,
        width: 312,
        height: 222,
        body: workspace.presentation.clientSummary
      }
    ],
    [workspace]
  );

  const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? nodes[0];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        event.preventDefault();
        setQuickEditOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="canvasWorkspace">
      <header className="canvasTopBar">
        <div className="canvasTopBarGroup">
          <div className="canvasProjectBadge">SN</div>
          <div>
            <p className="canvasMetaLabel">Session</p>
            <strong>{workspace.projectName}</strong>
          </div>
        </div>
        <div className="canvasTopBarGroup">
          <button type="button" className="canvasTopBarButton">
            Thinking
          </button>
          <button type="button" className="canvasTopBarButton">
            Claude
          </button>
          <button type="button" className="canvasTopBarButton strong">
            Export
          </button>
        </div>
      </header>

      <section className="canvasShell">
        <aside className="canvasToolRail" aria-label="Canvas tools">
          <button type="button" className="canvasToolButton active">
            S
          </button>
          <button type="button" className="canvasToolButton">
            H
          </button>
          <button type="button" className="canvasToolButton">
            M
          </button>
          <button type="button" className="canvasToolButton">
            T
          </button>
          <button type="button" className="canvasToolButton">
            +
          </button>
        </aside>

        <section className="canvasStage">
          <div className="canvasStageToolbar">
            <span>{selectedNode.kind}</span>
            <button type="button" className="canvasStageAction">
              Edit text
            </button>
            <button type="button" className="canvasStageAction">
              Edit element
            </button>
            <button type="button" className="canvasStageAction" onClick={() => setQuickEditOpen(true)}>
              Quick edit
            </button>
          </div>

          <div className="canvasViewport">
            <div className="canvasSurface">
              {nodes.map((node) => (
                <article
                  key={node.id}
                  className={`canvasNode ${node.id === selectedNodeId ? "selected" : ""}`}
                  style={{
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    width: `${node.width}px`,
                    minHeight: `${node.height}px`
                  }}
                  onClick={() => setSelectedNodeId(node.id)}
                >
                  <p className="canvasNodeMeta">{node.kind}</p>
                  <h2>{node.title}</h2>
                  <p>{node.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className="canvasAgentPanel">
          <div className="canvasAgentHeader">
            <div>
              <p className="canvasMetaLabel">Agent thread</p>
              <h2>Consultation</h2>
            </div>
            <button type="button" className="canvasTopBarButton">
              Running
            </button>
          </div>

          <div className="canvasActionRow">
            {workspace.discussion.quickActions.slice(0, 4).map((action) => (
              <button key={action} type="button" className="canvasChip">
                {action}
              </button>
            ))}
          </div>

          <div className="canvasMessages">
            {workspace.discussion.messages.map((message) => (
              <article key={message.id} className={`canvasMessage ${message.tone}`}>
                <p className="canvasMessageRole">{message.role}</p>
                <p>{message.text}</p>
              </article>
            ))}
          </div>

          <div className="canvasAttachmentCard">
            <strong>{workspace.discussion.attachment.name}</strong>
            <p>{workspace.discussion.attachment.note}</p>
          </div>

          <div className="canvasComposer">
            <textarea
              defaultValue={`Refine ${selectedNode.title} without losing the climate-led logic.`}
              aria-label="Agent prompt"
            />
            <button type="button">Send</button>
          </div>
        </aside>
      </section>

      {quickEditOpen ? (
        <section className="canvasQuickEdit" aria-label="Quick edit">
          <p className="canvasMetaLabel">Quick edit</p>
          <h3>{selectedNode.title}</h3>
          <p>Targeted edit against the current selection. Triggered with `Tab`.</p>
          <button type="button" className="canvasTopBarButton strong" onClick={() => setQuickEditOpen(false)}>
            Close
          </button>
        </section>
      ) : null}
    </main>
  );
}

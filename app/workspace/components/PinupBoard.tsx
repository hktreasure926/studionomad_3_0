"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import BriefBoard from "./boards/BriefBoard";
import AnalysisBoard from "./boards/AnalysisBoard";
import CustomBoard from "./boards/CustomBoard";
import DirectionBoard from "./boards/DirectionBoard";
import ReferenceBoard from "./boards/ReferenceBoard";
import type {
  BoardInstance,
  BoardViewport,
  CustomBoard as CustomBoardType,
  DirectionCard,
  ProjectAnalysis,
  ReferenceAsset,
  WorkspaceBoardKey
} from "../../../lib/types";

type PinupBoardProps = {
  projectCode: string;
  projectName: string;
  introLabel: string;
  introSubtitle: string;
  introCopy: string;
  briefTitle: string;
  briefSummary: string;
  briefKeywords: string[];
  analysis: ProjectAnalysis;
  references: ReferenceAsset[];
  directions: DirectionCard[];
  customBoards: CustomBoardType[];
  boardInstances: BoardInstance[];
  selectedDirectionId: string | null;
  activeBoard: WorkspaceBoardKey;
  isPresentationMode: boolean;
  presentationSummary: string;
  viewport: BoardViewport;
  onActivateBoard: (board: WorkspaceBoardKey) => void;
  onActivateCustomBoard: (boardId: string, linkedBoardId: WorkspaceBoardKey) => void;
  onSelectDirection: (directionId: string) => void;
  onFocusBoard: (boardId: string) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onPanViewport: (deltaX: number, deltaY: number) => void;
};

export default function PinupBoard({
  projectCode,
  projectName,
  introLabel,
  introSubtitle,
  introCopy,
  briefTitle,
  briefSummary,
  briefKeywords,
  analysis,
  references,
  directions,
  customBoards,
  boardInstances,
  selectedDirectionId,
  activeBoard,
  isPresentationMode,
  presentationSummary,
  viewport,
  onActivateBoard,
  onActivateCustomBoard,
  onSelectDirection,
  onFocusBoard,
  onZoomIn,
  onZoomOut,
  onResetView,
  onPanViewport
}: PinupBoardProps) {
  const dragOrigin = useRef<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragOrigin.current = { x: event.clientX, y: event.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) {
      return;
    }

    const deltaX = event.clientX - dragOrigin.current.x;
    const deltaY = event.clientY - dragOrigin.current.y;

    dragOrigin.current = { x: event.clientX, y: event.clientY };
    onPanViewport(deltaX, deltaY);
  };

  const handlePointerUp = () => {
    dragOrigin.current = null;
    setIsDragging(false);
  };

  return (
    <section className="boardColumn">
      <div className="boardIntro">
        <p className="eyebrow">
          {introLabel} / {projectCode}
        </p>
        <h1>
          {projectName}
          <span>{introSubtitle}</span>
        </h1>
        <p className="introCopy">{introCopy}</p>
      </div>

      <div className="boardCanvasShell">
        <div className="boardViewportControls">
          <button type="button" className="actionChip" onClick={onZoomOut}>
            Zoom out
          </button>
          <button type="button" className="actionChip" onClick={onZoomIn}>
            Zoom in
          </button>
          <button type="button" className="actionChip" onClick={onResetView}>
            Reset view
          </button>
        </div>

        <div
          className={`boardCanvas ${isDragging ? "dragging" : ""}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div
            className="boardCanvasSurface"
            style={{
              transform: `translate(${viewport.panX}px, ${viewport.panY}px) scale(${viewport.zoom})`
            }}
          >
            {boardInstances.map((instance) => {
              const style = {
                left: `${instance.layout.x}px`,
                top: `${instance.layout.y}px`,
                width: `${instance.layout.width}px`,
                minHeight: `${instance.layout.height}px`
              };

              if (instance.kind === "brief") {
                return (
                  <BriefBoard
                    key={instance.id}
                    title={briefTitle}
                    summary={briefSummary}
                    keywords={briefKeywords}
                    isActive={activeBoard === "brief"}
                    onActivate={() => onActivateBoard("brief")}
                    onFocus={() => onFocusBoard(instance.id)}
                    style={style}
                  />
                );
              }

              if (instance.kind === "analysis") {
                return (
                  <AnalysisBoard
                    key={instance.id}
                    analysis={analysis}
                    isActive={activeBoard === "analysis"}
                    onActivate={() => onActivateBoard("analysis")}
                    onFocus={() => onFocusBoard(instance.id)}
                    style={style}
                  />
                );
              }

              if (instance.kind === "references") {
                return (
                  <ReferenceBoard
                    key={instance.id}
                    references={references}
                    isActive={activeBoard === "references"}
                    onActivate={() => onActivateBoard("references")}
                    onFocus={() => onFocusBoard(instance.id)}
                    style={style}
                  />
                );
              }

              if (instance.kind === "directions") {
                return (
                  <DirectionBoard
                    key={instance.id}
                    directions={directions}
                    selectedDirectionId={selectedDirectionId}
                    presentationSummary={presentationSummary}
                    isPresentationMode={isPresentationMode}
                    isActive={activeBoard === "directions"}
                    onActivate={() => onActivateBoard("directions")}
                    onSelectDirection={onSelectDirection}
                    onFocus={() => onFocusBoard(instance.id)}
                    style={style}
                  />
                );
              }

              const customBoard = customBoards.find((board) => board.id === instance.id);

              if (!customBoard) {
                return null;
              }

              return (
                <CustomBoard
                  key={instance.id}
                  board={customBoard}
                  isActive={false}
                  onActivate={() => onActivateCustomBoard(customBoard.id, customBoard.linkedBoardId)}
                  onFocus={() => onFocusBoard(instance.id)}
                  style={style}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

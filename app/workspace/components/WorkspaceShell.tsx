"use client";

import BottomModeBar from "./BottomModeBar";
import BoardFocusView from "./BoardFocusView";
import DiscussionDesk from "./DiscussionDesk";
import Drawer from "./Drawer";
import PinupBoard from "./PinupBoard";
import ToolRail from "./ToolRail";
import TopNav from "./TopNav";
import { useWorkspaceController } from "./useWorkspaceController";

export default function WorkspaceShell() {
  const {
    workspace,
    brief,
    analysis,
    currentProfile,
    profileState,
    workspaceUi,
    projectState,
    selectedDirection,
    discussionState,
    toolJobState,
    linkedMessageCount,
    presentationView,
    boardInstances,
    focusedBoard,
    scopedMessages,
    scopedAttachments,
    quickActions,
    followUpActions,
    retrievalContext,
    draftMessage,
    activateBoard,
    activateCustomBoard,
    selectTool,
    changeMode,
    selectDirection,
    runQuickAction,
    setDraftMessage,
    sendMessage,
    uploadAttachment,
    addCustomBoard,
    selectProfile,
    toggleDrawer,
    closeDrawer,
    focusBoard,
    closeFocusView,
    toggleAddBoardMenu,
    zoomIn,
    zoomOut,
    resetView,
    panBoardField
  } = useWorkspaceController();

  return (
    <main className="workspace">
      <TopNav
        projectName={workspace.projectName}
        onToggleDrawer={toggleDrawer}
        isDrawerOpen={workspaceUi.drawerOpen}
      />
      <ToolRail
        selectedTool={workspaceUi.toolRailSelection}
        onSelectTool={selectTool}
        showAddBoardMenu={workspaceUi.showAddBoardMenu}
        onToggleAddBoardMenu={toggleAddBoardMenu}
        onAddBoard={addCustomBoard}
      />
      <PinupBoard
        projectCode={workspace.projectCode}
        projectName={workspace.projectName}
        introLabel="Project Workspace"
        introSubtitle="Structured into three clear climate-led directions"
        introCopy={brief.interpretation.summary}
        briefTitle={`${brief.projectType} / ${brief.location}`}
        briefSummary={projectState.brief?.summary ?? ""}
        briefKeywords={projectState.brief?.keywords ?? []}
        analysis={analysis}
        references={projectState.references}
        directions={projectState.directions}
        customBoards={projectState.customBoards}
        boardInstances={boardInstances}
        selectedDirectionId={selectedDirection?.id ?? null}
        activeBoard={workspaceUi.activeBoard}
        isPresentationMode={workspaceUi.toolRailSelection === "present"}
        presentationSummary={presentationView.summary}
        viewport={workspaceUi.viewport}
        onActivateBoard={activateBoard}
        onActivateCustomBoard={activateCustomBoard}
        onSelectDirection={selectDirection}
        onFocusBoard={focusBoard}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onResetView={resetView}
        onPanViewport={panBoardField}
      />
      <Drawer
        isOpen={workspaceUi.drawerOpen}
        activeProfile={currentProfile}
        activeProfileId={profileState.activeProfileId}
        profiles={profileState.savedProfiles}
        readiness={profileState.readiness}
        onSelectProfile={selectProfile}
        onClose={closeDrawer}
      />
      <DiscussionDesk
        activeTopic={discussionState.activeTopic?.title ?? "Direction Board"}
        quickActions={quickActions}
        followUpActions={followUpActions}
        discussion={scopedMessages}
        attachments={scopedAttachments}
        linkedMessageCount={linkedMessageCount}
        presentationSummary={presentationView.summary}
        activeBoard={discussionState.activeBoardId ?? workspaceUi.activeBoard}
        onQuickAction={runQuickAction}
        draftMessage={draftMessage}
        isToolRunning={toolJobState.status === "running"}
        toolStatusLabel={
          toolJobState.status === "error"
            ? toolJobState.error ?? "Tool failed."
            : toolJobState.fallbackMessage ?? `Desk ready for ${retrievalContext.activeBoard} board discussion.`
        }
        onDraftMessageChange={setDraftMessage}
        onSendMessage={sendMessage}
        onUploadAttachment={uploadAttachment}
        onSelectAttachmentBoard={activateBoard}
      />
      <BottomModeBar
        activeMode={workspaceUi.toolRailSelection === "present" ? "present" : workspaceUi.toolRailSelection === "annotate" ? "annotate" : "layout"}
        onChangeMode={changeMode}
      />
      <BoardFocusView
        focusedBoard={focusedBoard}
        activeBoard={workspaceUi.activeBoard}
        selectedDirection={selectedDirection}
        analysis={analysis}
        briefSummary={projectState.brief?.summary ?? ""}
        referenceCount={projectState.references.length}
        customBoards={projectState.customBoards}
        presentationSummary={presentationView.summary}
        onClose={closeFocusView}
      />
    </main>
  );
}

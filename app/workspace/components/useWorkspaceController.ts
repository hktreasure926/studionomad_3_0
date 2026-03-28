"use client";

import { useMemo, useState } from "react";

import { createDemoBootstrap } from "../../../lib/demo";
import {
  useDiscussionState,
  useProfileState,
  useProjectState,
  useToolJobState,
  useWorkspaceUiState
} from "../../../lib/state";
import type { CustomBoardKind, ToolRailSelection, WorkspaceBoardKey } from "../../../lib/types";
import {
  createBoardInstances,
  createCustomBoard,
  defaultBoardLayouts,
  mapAttachment,
  mapBriefToAnalysis,
  mapBriefToProjectBriefInput,
  mapDemoProfile,
  mapDirectionsToCards,
  mapDiscussionMessages,
  mapReferenceClustersToState,
  mapReferencesToAssets,
  nextCustomBoardLayout
} from "./workspace-model";
import {
  canEnterPresentation,
  formatBoardTopic,
  getScopedDiscussionMessages,
  mapToolToBoard,
  panViewport,
  resetViewport,
  resolveQuickActionBoard,
  zoomViewport
} from "./workspace-logic";

export function useWorkspaceController() {
  const bootstrap = useMemo(() => createDemoBootstrap(), []);
  const { workspace, services } = bootstrap;
  const [draftMessage, setDraftMessage] = useState("");

  const brief = useMemo(() => services.brief.loadBrief(), [services.brief]);
  const analysis = useMemo(() => mapBriefToAnalysis(brief), [brief]);
  const referenceClusters = useMemo(
    () => mapReferenceClustersToState(services.reference.clusterReferences()),
    [services.reference]
  );
  const directionCards = useMemo(
    () => mapDirectionsToCards(services.direction.loadDirections(), workspace.referenceClusters),
    [services.direction, workspace.referenceClusters]
  );
  const directionComparison = useMemo(() => {
    const comparison = services.direction.compareDirections();

    return {
      directionIds: comparison.ids,
      summary: comparison.summary,
      tensions: [] as string[]
    };
  }, [services.direction]);
  const discussionView = useMemo(() => services.discussion.loadDiscussion(), [services.discussion]);
  const attachment = useMemo(() => mapAttachment(discussionView.attachment), [discussionView.attachment]);
  const currentProfile = useMemo(
    () => mapDemoProfile(services.profile.loadCurrentProfile()),
    [services.profile]
  );
  const savedProfiles = useMemo(
    () => services.profile.loadSavedProfiles().map((version) => mapDemoProfile(version.profile)),
    [services.profile]
  );

  const [workspaceUi, workspaceUiActions] = useWorkspaceUiState({
    activeMode: "working",
    activeBoard: "brief",
    drawerOpen: true,
    toolRailSelection: workspace.activeMode === "present" ? "present" : "layout",
    viewport: resetViewport(),
    boardLayout: defaultBoardLayouts()
  });
  const [profileState, activeProfile, profileActions] = useProfileState({
    seedProfile: currentProfile,
    draftProfile: currentProfile,
    savedProfiles,
    activeProfileId: currentProfile.id,
    readiness: "ready"
  });
  const [toolJobState, toolJobActions] = useToolJobState();

  const [projectState, selectedDirection, projectActions] = useProjectState({
    brief: mapBriefToProjectBriefInput(brief),
    analysis,
    references: mapReferencesToAssets(services.reference.loadReferences()),
    referenceClusters,
    directions: directionCards,
    comparison: directionComparison,
    selectedDirectionId: workspace.presentation.selectedDirectionId,
    presentationMode: "internal-review",
    customBoards: []
  });

  const [discussionState, linkedMessageCount, discussionActions] = useDiscussionState({
    messages: mapDiscussionMessages(discussionView.messages),
    activeTopic: {
      id: "topic-brief",
      title: "Brief Board",
      boardId: "brief"
    },
    activeBoardId: "brief",
    quickActions: services.discussion.getQuickActions("brief"),
    attachments: [attachment]
  });

  const activeBoard = (discussionState.activeBoardId ?? workspaceUi.activeBoard) as WorkspaceBoardKey;
  const scopedMessages = getScopedDiscussionMessages(discussionState.messages, activeBoard);
  const scopedAttachments = discussionState.attachments.filter((item) =>
    item.linkedBoardIds.includes(activeBoard)
  );
  const quickActions = services.discussion.getQuickActions(activeBoard);
  const followUpActions = services.discussion.buildFollowUpActions(
    activeBoard,
    selectedDirection?.title
  );
  const boardInstances = createBoardInstances(workspaceUi.boardLayout, projectState.customBoards);
  const focusedBoard =
    boardInstances.find((board) => board.id === workspaceUi.focusedBoardId) ?? null;
  const retrievalContext = services.retrieval.buildContext({
    activeBoard,
    selectedDirectionId: projectState.selectedDirectionId,
    recentMessages: scopedMessages
  });

  const presentationView =
    workspaceUi.toolRailSelection === "present"
      ? services.presentation.buildClientPresentation(projectState.selectedDirectionId ?? undefined)
      : services.presentation.buildInternalReview(projectState.selectedDirectionId ?? undefined);

  const activateBoard = (board: WorkspaceBoardKey) => {
    workspaceUiActions.setActiveBoard(board);
    discussionActions.setActiveBoardId(board);
    discussionActions.setActiveTopic({
      id: `topic-${board}`,
      title: formatBoardTopic(board),
      boardId: board
    });
    discussionActions.setQuickActions(services.discussion.getQuickActions(board));
  };

  const activateCustomBoard = (boardId: string, linkedBoardId: WorkspaceBoardKey) => {
    activateBoard(linkedBoardId);
    workspaceUiActions.setFocusedBoardId(boardId);
  };

  const selectTool = (selection: ToolRailSelection) => {
    workspaceUiActions.setToolRailSelection(selection);

    if (selection === "present") {
      if (!canEnterPresentation(projectState.selectedDirectionId)) {
        discussionActions.addMessage(
          "note",
          "Select a direction before switching into presentation mode.",
          { boardId: "directions", topicId: "topic-directions" }
        );
        activateBoard("directions");
        return;
      }

      workspaceUiActions.setActiveMode("presentation");
      projectActions.setPresentationMode("client-ready");
      activateBoard("directions");
      return;
    }

    workspaceUiActions.setActiveMode("working");
    projectActions.setPresentationMode("internal-review");
    activateBoard(mapToolToBoard(selection));
  };

  const changeMode = (mode: "layout" | "annotate" | "present") => {
    if (mode === "present") {
      selectTool("present");
      return;
    }

    selectTool(mode);
  };

  const selectDirection = (directionId: string) => {
    const refined = services.direction.selectDirection(directionId);

    projectActions.setSelectedDirectionId(directionId);
    activateBoard("directions");
    discussionActions.addMessage(
      "note",
      `Selected ${refined.title} as the active direction for ${workspaceUi.toolRailSelection === "present" ? "presentation" : "working"} review.`,
      { boardId: "directions", topicId: "topic-directions" }
    );
  };

  const addCustomBoard = (kind: CustomBoardKind, linkedBoardId: WorkspaceBoardKey = "directions") => {
    const nextIndex = projectState.customBoards.length + 1;
    const customBoard = createCustomBoard(kind, nextIndex, linkedBoardId, selectedDirection?.title);

    projectActions.addCustomBoard(customBoard);
    workspaceUiActions.setBoardLayout(customBoard.id, nextCustomBoardLayout(projectState.customBoards.length));
    workspaceUiActions.setShowAddBoardMenu(false);
    activateCustomBoard(customBoard.id, linkedBoardId);
    discussionActions.addMessage(
      "note",
      `${customBoard.title} added and linked to the ${linkedBoardId} workflow.`,
      { boardId: linkedBoardId, topicId: `topic-${linkedBoardId}` }
    );
  };

  const runQuickAction = (action: string) => {
    const board = resolveQuickActionBoard(action);
    const freshRetrievalContext = services.retrieval.buildContext({
      activeBoard: board,
      selectedDirectionId: projectState.selectedDirectionId,
      recentMessages: scopedMessages
    });

    toolJobActions.startJob(action);
    activateBoard(board);

    if (action === "Summarize Brief") {
      projectActions.setAnalysis(analysis);
      discussionActions.addMessage(
        "assistant",
        `${analysis.summary} Key tensions: ${analysis.tensions.join(" / ")}.`,
        { boardId: "analysis", topicId: "topic-analysis" }
      );
      toolJobActions.completeJob("Analysis board refreshed from the brief.");
      return;
    }

    if (action === "Cluster References") {
      projectActions.setReferenceClusters(referenceClusters);
      discussionActions.addMessage(
        "assistant",
        services.reference.labelClusterLogic().join(" / "),
        { boardId: "references", topicId: "topic-references" }
      );
      toolJobActions.completeJob("Reference clusters refreshed.");
      return;
    }

    if (action === "Frame 3 Directions") {
      projectActions.setDirections(directionCards);
      projectActions.setComparison(directionComparison);
      discussionActions.addMessage(
        "assistant",
        services.direction.compareDirections().summary,
        { boardId: "directions", topicId: "topic-directions" }
      );
      toolJobActions.completeJob("Three directions framed.");
      return;
    }

    if (action === "Compare Options") {
      discussionActions.addMessage(
        "assistant",
        services.direction.compareDirections().summary,
        { boardId: "directions", topicId: "topic-directions" }
      );
      toolJobActions.completeJob("Direction comparison updated.");
      return;
    }

    if (action === "Make Client-Ready") {
      if (!canEnterPresentation(projectState.selectedDirectionId)) {
        discussionActions.addMessage(
          "note",
          "Choose a direction before preparing the client-ready board.",
          { boardId: "directions", topicId: "topic-directions" }
        );
        toolJobActions.failJob(
          "Client-ready mode requires a selected direction.",
          "Select one direction before preparing the board."
        );
        return;
      }

      workspaceUiActions.setToolRailSelection("present");
      workspaceUiActions.setActiveMode("presentation");
      projectActions.setPresentationMode("client-ready");
      discussionActions.addMessage(
        "assistant",
        services.presentation.buildClientPresentation(projectState.selectedDirectionId ?? undefined).summary,
        { boardId: "directions", topicId: "topic-directions" }
      );
      toolJobActions.completeJob("Client-ready direction view prepared.");
      return;
    }

    if (action === "Pull from Studio Profile") {
      discussionActions.addMessage(
        "assistant",
        `Studio profile anchor: ${freshRetrievalContext.profileSummary}`,
        { boardId: "analysis", topicId: "topic-analysis" }
      );
      toolJobActions.completeJob("Studio profile context pulled into the analysis.");
      return;
    }

    addCustomBoard("custom-note", "directions");
    discussionActions.addMessage(
      "assistant",
      "Created a mood direction board linked to the active direction thread.",
      { boardId: "directions", topicId: "topic-directions" }
    );
    toolJobActions.completeJob("Mood direction board created.");
  };

  const sendMessage = () => {
    const trimmed = draftMessage.trim();

    if (!trimmed) {
      return;
    }

    const toolRun = services.tool.runTool("desk", {
      boardId: activeBoard,
      prompt: trimmed,
      selectedDirectionTitle: selectedDirection?.title,
      isPresentationMode: workspaceUi.toolRailSelection === "present"
    });
    const assistantReply = services.discussion.buildAssistantReply({
      boardId: activeBoard,
      activeTopic: discussionState.activeTopic?.title ?? formatBoardTopic(activeBoard),
      userMessage: trimmed,
      selectedDirectionTitle: retrievalContext.selectedDirectionTitle ?? undefined,
      toolSummary: `${toolRun.summary} Retrieval: ${retrievalContext.boardSummary}`,
      isPresentationMode: workspaceUi.toolRailSelection === "present"
    });

    toolJobActions.startJob(`desk:${activeBoard}`);
    discussionActions.addMessage("user", trimmed, {
      boardId: activeBoard,
      topicId: discussionState.activeTopic?.id ?? `topic-${activeBoard}`
    });
    discussionActions.addMessage("assistant", assistantReply.text, {
      boardId: activeBoard,
      topicId: discussionState.activeTopic?.id ?? `topic-${activeBoard}`
    });
    toolJobActions.completeJob(toolRun.summary);
    setDraftMessage("");
  };

  const uploadAttachment = (fileName?: string) => {
    toolJobActions.startJob("upload-attachment");
    const upload = services.discussion.createAttachmentUpload({
      boardId: activeBoard,
      fileName,
      existingCount: discussionState.attachments.length
    });

    discussionActions.addAttachment(upload.attachment);
    discussionActions.addMessage("note", upload.message, {
      boardId: activeBoard,
      topicId: discussionState.activeTopic?.id ?? `topic-${activeBoard}`
    });
    toolJobActions.completeJob("Attachment linked into the active board thread.");
  };

  return {
    workspace,
    brief,
    analysis: projectState.analysis ?? analysis,
    currentProfile: activeProfile ?? currentProfile,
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
    retrievalContext,
    scopedMessages,
    scopedAttachments,
    quickActions,
    followUpActions,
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
    selectProfile: (profileId: string) => {
      profileActions.setActiveProfileId(profileId);
      workspaceUiActions.setDrawerOpen(false);
    },
    toggleDrawer: () => workspaceUiActions.setDrawerOpen(!workspaceUi.drawerOpen),
    closeDrawer: () => workspaceUiActions.setDrawerOpen(false),
    focusBoard: (boardId: string | null) => workspaceUiActions.setFocusedBoardId(boardId),
    closeFocusView: () => workspaceUiActions.setFocusedBoardId(null),
    toggleAddBoardMenu: () => workspaceUiActions.setShowAddBoardMenu(!workspaceUi.showAddBoardMenu),
    zoomIn: () => workspaceUiActions.setViewport(zoomViewport(workspaceUi.viewport, 0.08)),
    zoomOut: () => workspaceUiActions.setViewport(zoomViewport(workspaceUi.viewport, -0.08)),
    resetView: () => workspaceUiActions.setViewport(resetViewport()),
    panBoardField: (deltaX: number, deltaY: number) =>
      workspaceUiActions.setViewport(panViewport(workspaceUi.viewport, deltaX, deltaY))
  };
}

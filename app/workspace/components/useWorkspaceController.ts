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
import type { ToolRailSelection, WorkspaceBoardKey } from "../../../lib/types";
import {
  mapAttachment,
  mapBriefToProjectBriefInput,
  mapDemoProfile,
  mapDirectionsToCards,
  mapDiscussionMessages,
  mapReferenceClustersToState,
  mapReferencesToAssets
} from "./workspace-model";
import {
  canEnterPresentation,
  formatBoardTopic,
  getScopedDiscussionMessages,
  mapToolToBoard,
  resolveQuickActionBoard
} from "./workspace-logic";

export function useWorkspaceController() {
  const bootstrap = useMemo(() => createDemoBootstrap(), []);
  const { workspace, services } = bootstrap;
  const [draftMessage, setDraftMessage] = useState("");

  const brief = useMemo(() => services.brief.loadBrief(), [services.brief]);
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
    activeBoard: "directions",
    drawerOpen: false,
    toolRailSelection: workspace.activeMode === "present" ? "present" : workspace.activeMode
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
    references: mapReferencesToAssets(services.reference.loadReferences()),
    referenceClusters,
    directions: directionCards,
    comparison: directionComparison,
    selectedDirectionId: workspace.presentation.selectedDirectionId,
    presentationMode: "internal-review"
  });

  const [discussionState, linkedMessageCount, discussionActions] = useDiscussionState({
    messages: mapDiscussionMessages(discussionView.messages),
    activeTopic: {
      id: "topic-directions",
      title: discussionView.activeTopic,
      boardId: "directions"
    },
    activeBoardId: "directions",
    quickActions: discussionView.quickActions,
    attachments: [attachment]
  });

  const activeBoard = discussionState.activeBoardId ?? workspaceUi.activeBoard;
  const scopedMessages = getScopedDiscussionMessages(discussionState.messages, activeBoard);
  const scopedAttachments = discussionState.attachments.filter((item) =>
    item.linkedBoardIds.includes(activeBoard)
  );
  const quickActions = services.discussion.getQuickActions(activeBoard);
  const followUpActions = services.discussion.buildFollowUpActions(
    activeBoard,
    selectedDirection?.title
  );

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

  const runQuickAction = (action: string) => {
    const board = resolveQuickActionBoard(action);

    toolJobActions.startJob(action);
    activateBoard(board);

    if (action === "Interpret brief") {
      discussionActions.addMessage("assistant", services.brief.interpretBrief().summary, {
        boardId: "brief",
        topicId: "topic-brief"
      });
      toolJobActions.completeJob("Brief interpretation refreshed.");
      return;
    }

    if (action === "Cluster references") {
      discussionActions.addMessage("assistant", services.reference.labelClusterLogic().join(" / "), {
        boardId: "references",
        topicId: "topic-references"
      });
      toolJobActions.completeJob("Reference clusters re-labeled.");
      return;
    }

    if (action === "Compare options") {
      discussionActions.addMessage("assistant", services.direction.compareDirections().summary, {
        boardId: "directions",
        topicId: "topic-directions"
      });
      toolJobActions.completeJob("Direction comparison updated.");
      return;
    }

    if (!canEnterPresentation(projectState.selectedDirectionId)) {
      discussionActions.addMessage(
        "note",
        "Choose a direction before preparing the presentation board.",
        { boardId: "directions", topicId: "topic-directions" }
      );
      toolJobActions.failJob(
        "Presentation mode requires a selected direction.",
        "Select one direction before preparing the board."
      );
      return;
    }

    const clientPresentation = services.presentation.buildClientPresentation(
      projectState.selectedDirectionId ?? undefined
    );

    workspaceUiActions.setToolRailSelection("present");
    workspaceUiActions.setActiveMode("presentation");
    projectActions.setPresentationMode("client-ready");
    discussionActions.addMessage("assistant", clientPresentation.summary, {
      boardId: "directions",
      topicId: "topic-directions"
    });
    toolJobActions.completeJob("Presentation board prepared.");
  };

  const sendMessage = () => {
    const trimmed = draftMessage.trim();

    if (!trimmed) {
      return;
    }

    toolJobActions.startJob(`desk:${activeBoard}`);
    discussionActions.addMessage("user", trimmed, {
      boardId: activeBoard,
      topicId: discussionState.activeTopic?.id ?? `topic-${activeBoard}`
    });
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
      selectedDirectionTitle: selectedDirection?.title,
      toolSummary: toolRun.summary,
      isPresentationMode: workspaceUi.toolRailSelection === "present"
    });
    discussionActions.addMessage(
      "assistant",
      assistantReply.text,
      {
        boardId: activeBoard,
        topicId: discussionState.activeTopic?.id ?? `topic-${activeBoard}`
      }
    );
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
    toolJobActions.completeJob("Attachment linked into the desk thread.");
  };

  return {
    workspace,
    brief,
    currentProfile: activeProfile ?? currentProfile,
    profileState,
    workspaceUi,
    projectState,
    selectedDirection,
    discussionState,
    toolJobState,
    linkedMessageCount,
    attachment,
    presentationView,
    scopedMessages,
    scopedAttachments,
    quickActions,
    followUpActions,
    draftMessage,
    activateBoard,
    selectTool,
    changeMode,
    selectDirection,
    runQuickAction,
    setDraftMessage,
    sendMessage,
    uploadAttachment,
    selectProfile: (profileId: string) => {
      profileActions.setActiveProfileId(profileId);
      workspaceUiActions.setDrawerOpen(false);
    },
    toggleDrawer: () => workspaceUiActions.setDrawerOpen(!workspaceUi.drawerOpen),
    closeDrawer: () => workspaceUiActions.setDrawerOpen(false),
    focusBoard: (boardId: string | null) => workspaceUiActions.setFocusedBoardId(boardId),
    closeFocusView: () => workspaceUiActions.setFocusedBoardId(null)
  };
}

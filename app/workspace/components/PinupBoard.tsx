import BriefBoard from "./boards/BriefBoard";
import DirectionBoard from "./boards/DirectionBoard";
import ProfileBoard from "./boards/ProfileBoard";
import ReferenceBoard from "./boards/ReferenceBoard";
import type { DirectionCard, ReferenceAsset, StudioProfile, WorkspaceBoardKey } from "../../../lib/types";

type PinupBoardProps = {
  projectCode: string;
  projectName: string;
  introLabel: string;
  introSubtitle: string;
  introCopy: string;
  briefTitle: string;
  briefSummary: string;
  briefKeywords: string[];
  profile: StudioProfile;
  references: ReferenceAsset[];
  directions: DirectionCard[];
  selectedDirectionId: string | null;
  activeBoard: WorkspaceBoardKey;
  isPresentationMode: boolean;
  presentationSummary: string;
  onActivateBoard: (board: WorkspaceBoardKey) => void;
  onSelectDirection: (directionId: string) => void;
  onFocusBoard: (boardId: string) => void;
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
  profile,
  references,
  directions,
  selectedDirectionId,
  activeBoard,
  isPresentationMode,
  presentationSummary,
  onActivateBoard,
  onSelectDirection,
  onFocusBoard
}: PinupBoardProps) {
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

      <div className="boardCanvas">
        <BriefBoard
          title={briefTitle}
          summary={briefSummary}
          keywords={briefKeywords}
          isActive={activeBoard === "brief"}
          onActivate={() => onActivateBoard("brief")}
          onFocus={() => onFocusBoard("brief")}
        />
        <ProfileBoard
          title={profile.name}
          bullets={profile.values.slice(0, 3)}
          isActive={activeBoard === "profile"}
          onActivate={() => onActivateBoard("profile")}
          onFocus={() => onFocusBoard("profile")}
        />
        <ReferenceBoard
          references={references}
          isActive={activeBoard === "references"}
          onActivate={() => onActivateBoard("references")}
          onFocus={() => onFocusBoard("references")}
        />
        <DirectionBoard
          directions={directions}
          selectedDirectionId={selectedDirectionId}
          presentationSummary={presentationSummary}
          isPresentationMode={isPresentationMode}
          isActive={activeBoard === "directions"}
          onActivate={() => onActivateBoard("directions")}
          onSelectDirection={onSelectDirection}
          onFocus={() => onFocusBoard("directions")}
        />
      </div>
    </section>
  );
}

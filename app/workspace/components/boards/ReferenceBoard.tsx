import Image from "next/image";
import type { CSSProperties } from "react";

import type { ReferenceAsset } from "../../../../lib/types";

type ReferenceBoardProps = {
  references: ReferenceAsset[];
  isActive: boolean;
  onActivate: () => void;
  onFocus: () => void;
  style?: CSSProperties;
};

export default function ReferenceBoard({
  references,
  isActive,
  onActivate,
  onFocus,
  style
}: ReferenceBoardProps) {
  return (
    <article
      className={`boardCard referenceBoard ${isActive ? "boardCardActive" : ""}`}
      onClick={onActivate}
      style={style}
    >
      <div className="boardMeta">Reference Clusters</div>
      <button type="button" className="boardFocusButton" onClick={(event) => {
        event.stopPropagation();
        onFocus();
      }}>
        Focus
      </button>
      <div className="referenceGrid">
        {references.map((reference) => (
          <figure key={reference.id} className="referenceItem">
            <Image
              src={reference.imageUrl ?? ""}
              alt={reference.title}
              fill
              sizes="(max-width: 900px) 100vw, 33vw"
            />
            <figcaption>{reference.title}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

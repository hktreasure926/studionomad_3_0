import { Suspense } from "react";
import CanvasShell from "../../components/canvas/CanvasShell";

export default function CanvasPage() {
  return (
    <Suspense fallback={null}>
      <CanvasShell />
    </Suspense>
  );
}

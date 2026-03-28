import { NextRequest, NextResponse } from "next/server";

import { getCanvas, updateCanvas } from "../../../../../lib/persistence/studio-store";
import type { CanvasNodeRecord } from "../../../../../lib/types";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const canvas = await getCanvas(id);

  if (!canvas) {
    return NextResponse.json({ error: `Session not found: ${id}` }, { status: 404 });
  }

  return NextResponse.json({ canvas });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as { nodes?: CanvasNodeRecord[] };

  if (!body.nodes) {
    return NextResponse.json({ error: "Canvas nodes are required." }, { status: 400 });
  }

  const canvas = await updateCanvas(id, body.nodes);

  if (!canvas) {
    return NextResponse.json({ error: `Session not found: ${id}` }, { status: 404 });
  }

  return NextResponse.json({ canvas });
}

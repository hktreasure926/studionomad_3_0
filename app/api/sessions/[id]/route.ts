import { NextRequest, NextResponse } from "next/server";

import { getSession, updateSession } from "../../../../lib/persistence/studio-store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const session = await getSession(id);

  if (!session) {
    return NextResponse.json({ error: `Session not found: ${id}` }, { status: 404 });
  }

  return NextResponse.json({ session });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    title?: string;
    leadDirectionId?: string | null;
  };

  const session = await updateSession(id, {
    title: body.title,
    leadDirectionId: body.leadDirectionId
  });

  if (!session) {
    return NextResponse.json({ error: `Session not found: ${id}` }, { status: 404 });
  }

  return NextResponse.json({ session });
}

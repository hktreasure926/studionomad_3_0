import { NextRequest, NextResponse } from "next/server";

import { createSession } from "../../../lib/persistence/studio-store";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { title?: string } | null;
  const title = body?.title?.trim();
  const payload = await createSession(title || undefined);

  return NextResponse.json(payload, { status: 201 });
}

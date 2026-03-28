import { NextRequest, NextResponse } from "next/server";

import { appendMessage, getMessages } from "../../../../../lib/persistence/studio-store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const messages = await getMessages(id);

  if (!messages) {
    return NextResponse.json({ error: `Session not found: ${id}` }, { status: 404 });
  }

  return NextResponse.json({ messages });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as { text?: string };
  const text = body.text?.trim();

  if (!text) {
    return NextResponse.json({ error: "Message text is required." }, { status: 400 });
  }

  const messages = await appendMessage(id, text);

  if (!messages) {
    return NextResponse.json({ error: `Session not found: ${id}` }, { status: 404 });
  }

  return NextResponse.json({ messages }, { status: 201 });
}

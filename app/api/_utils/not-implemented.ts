import { NextResponse } from "next/server";

export function notImplemented(endpoint: string) {
  return NextResponse.json(
    {
      error: `Not implemented: ${endpoint}`
    },
    { status: 501 }
  );
}

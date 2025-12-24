import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Portal Request Received:", body);
    return NextResponse.json({ ok: true });
  } catch {
    return new NextResponse("Invalid request payload", { status: 400 });
  }
}

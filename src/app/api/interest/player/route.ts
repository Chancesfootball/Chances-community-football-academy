import { NextResponse } from "next/server";
import { insertPlayerSubmission } from "@/lib/db";
import { parsePlayerPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parsePlayerPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertPlayerSubmission(parsed.data);
  return NextResponse.json({
    ok: true,
    id,
    message:
      "Thank you. We have received your interest and will be in touch about upcoming 3-month blocks.",
  });
}

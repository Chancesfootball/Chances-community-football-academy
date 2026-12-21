import { NextResponse } from "next/server";
import { insertSponsorSubmission } from "@/lib/db";
import { parseSponsorPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parseSponsorPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertSponsorSubmission(parsed.data);
  return NextResponse.json({
    ok: true,
    id,
    message:
      "Thank you. We have received your support interest and will be in touch shortly.",
  });
}

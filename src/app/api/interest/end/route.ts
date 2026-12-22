import { NextResponse } from "next/server";
import { insertPlayerEndSubmission } from "@/lib/db";
import { notifyEnquiry } from "@/lib/notify";
import { siteUrl } from "@/lib/site";
import { parsePlayerEndPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parsePlayerEndPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertPlayerEndSubmission(parsed.data);
  await notifyEnquiry({
    subject: `[Chances Academy] Player end form received — ${parsed.data.playerFullName}`,
    text: [
      "A player end form was received.",
      `Player: ${parsed.data.playerFullName}`,
      `View the full details in the admin page: ${siteUrl()}/admin`,
    ].join("\n"),
  });

  return NextResponse.json({
    ok: true,
    id,
    message: "Thank you. We have received your end form.",
  });
}

import { NextResponse } from "next/server";
import { insertPlayerStartSubmission } from "@/lib/db";
import { notifyEnquiry } from "@/lib/notify";
import { siteUrl } from "@/lib/site";
import { parsePlayerStartPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parsePlayerStartPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertPlayerStartSubmission(parsed.data);
  await notifyEnquiry({
    subject: `[Chances Academy] Player start form received — ${parsed.data.playerFullName}`,
    text: [
      "A player start form was received.",
      `Player: ${parsed.data.playerFullName}`,
      `View the full details in the admin page: ${siteUrl()}/admin`,
    ].join("\n"),
  });

  return NextResponse.json({
    ok: true,
    id,
    message: "Thank you. We have received your start form.",
  });
}

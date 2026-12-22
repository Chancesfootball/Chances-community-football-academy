import { NextResponse } from "next/server";
import { insertCodeOfConductSubmission } from "@/lib/db";
import { notifyEnquiry } from "@/lib/notify";
import { siteUrl } from "@/lib/site";
import { parseCodeOfConductPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parseCodeOfConductPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertCodeOfConductSubmission(parsed.data);
  await notifyEnquiry({
    subject: `[Chances Academy] Code of conduct received — ${parsed.data.playerFullName}`,
    text: [
      "A code of conduct form was received.",
      `Player: ${parsed.data.playerFullName}`,
      `View the full details in the admin page: ${siteUrl()}/admin`,
    ].join("\n"),
  });

  return NextResponse.json({
    ok: true,
    id,
    message: "Thank you. We have received your code of conduct form.",
  });
}

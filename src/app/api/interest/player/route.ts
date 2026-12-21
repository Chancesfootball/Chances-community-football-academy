import { NextResponse } from "next/server";
import { insertPlayerSubmission } from "@/lib/db";
import { formatEnquiryEmail, notifyEnquiry } from "@/lib/notify";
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
  await notifyEnquiry({
    subject: `[Chances Academy] New Player/Parent Enquiry — ${parsed.data.parentName}`,
    text: formatEnquiryEmail([
      ["Form", "Player / Parent"],
      ["Submission ID", id],
      ["Parent/guardian", parsed.data.parentName],
      ["Email", parsed.data.email],
      ["Phone", parsed.data.phone],
      ["Player first name", parsed.data.playerFirstName],
      ["Player age", parsed.data.playerAge],
      ["Postcode area", parsed.data.postcodeArea],
      ["Preferred session times", parsed.data.preferredSessionTimes],
      ["Experience level", parsed.data.experienceLevel],
      ["Notes", parsed.data.notes],
      ["Consent to contact", true],
    ]),
  });

  return NextResponse.json({
    ok: true,
    id,
    message:
      "Thank you. We have received your interest and will be in touch about upcoming 3-month blocks.",
  });
}

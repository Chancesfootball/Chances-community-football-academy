import { NextResponse } from "next/server";
import { insertVolunteerSubmission } from "@/lib/db";
import { formatEnquiryEmail, notifyEnquiry } from "@/lib/notify";
import { parseVolunteerPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parseVolunteerPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertVolunteerSubmission(parsed.data);
  await notifyEnquiry({
    subject: `[Chances Academy] New Volunteer Enquiry — ${parsed.data.name}`,
    text: formatEnquiryEmail([
      ["Form", "Volunteer Coach / Support Staff"],
      ["Submission ID", id],
      ["Name", parsed.data.name],
      ["Email", parsed.data.email],
      ["Phone", parsed.data.phone],
      ["Role / interest", parsed.data.roleInterest],
      ["Background / notes", parsed.data.background],
      ["Availability", parsed.data.availability],
      ["Consent to contact", true],
    ]),
  });

  return NextResponse.json({
    ok: true,
    id,
    message:
      "Thank you. We have received your volunteer interest and will be in touch shortly.",
  });
}

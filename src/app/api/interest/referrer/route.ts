import { NextResponse } from "next/server";
import { insertReferrerSubmission } from "@/lib/db";
import { formatEnquiryEmail, notifyEnquiry } from "@/lib/notify";
import { parseReferrerPayload } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send the form as JSON." }, { status: 400 });
  }

  const parsed = parseReferrerPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: parsed.errors },
      { status: 400 }
    );
  }

  const id = insertReferrerSubmission(parsed.data);
  await notifyEnquiry({
    subject: `[Chances Academy] New Referrer Enquiry — ${parsed.data.name}`,
    text: formatEnquiryEmail([
      ["Form", "Referrer"],
      ["Submission ID", id],
      ["Name", parsed.data.name],
      ["Organisation / role", parsed.data.organisationRole],
      ["Email", parsed.data.email],
      ["Phone", parsed.data.phone],
      ["Enquiry type", parsed.data.enquiryType],
      ["Message", parsed.data.message],
    ]),
  });

  return NextResponse.json({
    ok: true,
    id,
    message:
      "Thank you. We have received your message and will get back to you as soon as we can.",
  });
}

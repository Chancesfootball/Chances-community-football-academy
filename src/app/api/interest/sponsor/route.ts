import { NextResponse } from "next/server";
import { insertSponsorSubmission } from "@/lib/db";
import { formatEnquiryEmail, notifyEnquiry } from "@/lib/notify";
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
  const packageLabel =
    parsed.data.packageType === "Sponsor a player's 3-month block — £240"
      ? " (£240 block)"
      : "";
  await notifyEnquiry({
    subject: `[Chances Academy] New Sponsor Enquiry${packageLabel} — ${parsed.data.name}`,
    text: formatEnquiryEmail([
      ["Form", "Supporter / Sponsor"],
      ["Submission ID", id],
      ["Name", parsed.data.name],
      ["Organisation", parsed.data.organisation],
      ["Email", parsed.data.email],
      ["Phone", parsed.data.phone],
      ["Package", parsed.data.packageType],
      ["Number of blocks", parsed.data.blockCount],
      ["Message", parsed.data.message],
      ["Consent to contact", true],
    ]),
  });

  return NextResponse.json({
    ok: true,
    id,
    message:
      "Thank you. We have received your support interest and will be in touch shortly.",
  });
}

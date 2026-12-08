import { NextResponse } from "next/server";

import type { DealerEnquiryResult } from "@/lib/dealer-enquiry";
import { dealersPath } from "@/lib/paths";
import { submitDealerEnquiry } from "@/server/dealer-enquiry";

function statusFor(result: DealerEnquiryResult): number {
  if (result.ok) return 200;
  if (result.fieldErrors) return 400;
  if (result.message.startsWith("Too many")) return 429;
  if (result.message.includes("not available")) return 503;
  return 502;
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ ok: false, message: "Check the form and try again." }, { status: 400 });
  }

  const result = await submitDealerEnquiry(formData, request.headers);
  const accept = request.headers.get("accept") || "";
  if (accept.includes("application/json")) {
    return Response.json(result, { status: statusFor(result) });
  }

  const url = new URL(dealersPath, request.url);
  url.searchParams.set("enquiry", result.ok ? "sent" : "error");
  url.hash = "dealer-pack-form";
  return NextResponse.redirect(url, 303);
}

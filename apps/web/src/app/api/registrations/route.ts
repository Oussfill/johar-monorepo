import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, callApi } from "@/lib/api-proxy";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = await callApi("/expo/registrations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!result.ok) {
    return apiErrorResponse(result, "Unable to process registration at this time.");
  }

  const registration = result.data as { id?: string } | null;
  return NextResponse.json(
    {
      success: true,
      referenceId: registration?.id,
      registration,
    },
    { status: 201 }
  );
}

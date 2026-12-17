import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, callApi } from "@/lib/api-proxy";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = await callApi("/expo/newsletter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!result.ok) {
    return apiErrorResponse(result, "Unable to complete newsletter subscription.");
  }

  const subscriber = result.data as { email?: string; role?: string } | null;
  return NextResponse.json(
    {
      success: true,
      message: `Subscribed ${subscriber?.email ?? ""} under the ${subscriber?.role ?? "BUYER"} dispatch list.`,
      subscriber,
    },
    { status: 201 }
  );
}

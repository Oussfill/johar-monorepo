import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, callApi } from "@/lib/api-proxy";

export async function GET(req: NextRequest) {
  const secret = req.headers.get("x-admin-secret");
  const limit = req.nextUrl.searchParams.get("limit");

  const headers: Record<string, string> = {};
  if (secret) headers["x-admin-secret"] = secret;

  const query = limit ? `?limit=${encodeURIComponent(limit)}` : "";
  const result = await callApi(`/expo/admin/stats${query}`, { headers });

  if (!result.ok) {
    return apiErrorResponse(result, "Failed to load admin statistics.");
  }

  return NextResponse.json(result.data, { status: 200 });
}

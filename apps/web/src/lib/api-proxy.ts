import { NextResponse } from "next/server";

export const API_BASE_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000/api/v1"
).replace(/\/+$/, "");

export interface ApiCallResult {
  ok: boolean;
  status: number;
  data: unknown;
  error: string | null;
}

function extractErrorMessage(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  const error = record.error;

  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const message = (error as Record<string, unknown>).message;
    if (typeof message === "string") return message;
    if (Array.isArray(message)) return message.join(", ");
  }

  const message = record.message;
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.join(", ");
  return null;
}

export async function callApi(path: string, init: RequestInit = {}): Promise<ApiCallResult> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      cache: "no-store",
    });

    const text = await response.text();
    let payload: unknown = null;
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = null;
      }
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        data: null,
        error:
          extractErrorMessage(payload) ?? `API request failed with status ${response.status}.`,
      };
    }

    const unwrapped =
      payload &&
      typeof payload === "object" &&
      "success" in payload &&
      "data" in payload
        ? (payload as Record<string, unknown>).data
        : payload;

    return { ok: true, status: response.status, data: unwrapped, error: null };
  } catch {
    return {
      ok: false,
      status: 502,
      data: null,
      error: "Unable to reach the API service.",
    };
  }
}

export function apiErrorResponse(result: ApiCallResult, fallbackMessage: string): NextResponse {
  return NextResponse.json(
    { error: result.error ?? fallbackMessage },
    { status: result.status || 500 }
  );
}

/**
 * JWT auth + API client for the JOHAR /platform console.
 * Replaces the legacy Supabase browser auth with the NestJS API.
 */

export const PLATFORM_API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"
).replace(/\/+$/, "");

const ACCESS_TOKEN_KEY = "johar_platform_access_token";
const REFRESH_TOKEN_KEY = "johar_platform_refresh_token";
const USER_KEY = "johar_platform_user";

export type AccessScope =
  | "super_admin"
  | "platform"
  | "tenant"
  | "consumer"
  | "guest";

export interface PlatformUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  organizationId?: string | null;
  roles: string[];
  permissions: string[];
}

interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  user?: Partial<PlatformUser>;
}

interface MeResponse {
  id: string;
  email: string;
  organizationId?: string | null;
  roles?: string[];
  permissions?: string[];
}

export class PlatformApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "PlatformApiError";
    this.status = status;
  }
}

const ROLE_PRIORITY: Array<{ match: RegExp; scope: AccessScope }> = [
  { match: /super_admin|system/i, scope: "super_admin" },
  { match: /platform_admin|platform/i, scope: "platform" },
  { match: /tenant|org_admin|organization/i, scope: "tenant" },
  { match: /consumer|customer|buyer|seller/i, scope: "consumer" },
];

export function inferScope(roles: string[] = []): AccessScope {
  for (const rule of ROLE_PRIORITY) {
    if (roles.some((role) => rule.match.test(role))) return rule.scope;
  }
  return roles.length ? "platform" : "guest";
}

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function getAccessToken(): string | null {
  if (!canUseStorage()) return null;
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getRefreshToken(): string | null {
  if (!canUseStorage()) return null;
  try {
    return window.localStorage.getItem(REFRESH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getStoredUser(): PlatformUser | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlatformUser;
  } catch {
    return null;
  }
}

function persistSession(tokens: TokenResponse, user: PlatformUser): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    window.localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // Storage can be unavailable in private browsing; keep in-memory session.
  }
}

export const PLATFORM_AUTH_CLEARED_EVENT = "johar-platform-auth-cleared";

export function clearSession(): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
  } catch {
    // Ignore storage failures.
  }
  try {
    window.dispatchEvent(new Event(PLATFORM_AUTH_CLEARED_EVENT));
  } catch {
    // Ignore event dispatch failures.
  }
}

interface ApiEnvelope {
  success?: boolean;
  data?: unknown;
  message?: unknown;
  error?: unknown;
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") return fallback;
  const record = payload as Record<string, unknown>;
  const candidates = [record.message, record.error];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) return candidate;
    if (Array.isArray(candidate) && candidate.length > 0) {
      return candidate.map((item) => String(item)).join(", ");
    }
    if (candidate && typeof candidate === "object") {
      const nested = (candidate as Record<string, unknown>).message;
      if (typeof nested === "string" && nested.trim()) return nested;
    }
  }
  return fallback;
}

function unwrapPayload<T>(payload: unknown): T {
  if (
    payload &&
    typeof payload === "object" &&
    "success" in payload &&
    "data" in payload
  ) {
    return (payload as ApiEnvelope).data as T;
  }
  return payload as T;
}

async function parseResponse(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

let refreshInFlight: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  refreshInFlight = (async () => {
    try {
      const response = await fetch(`${PLATFORM_API_BASE}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
        cache: "no-store",
      });
      const payload = await parseResponse(response);
      if (!response.ok) {
        clearSession();
        return null;
      }
      const tokens = unwrapPayload<TokenResponse>(payload);
      if (!tokens?.accessToken || !tokens?.refreshToken) {
        clearSession();
        return null;
      }
      if (!canUseStorage()) return tokens.accessToken;
      try {
        window.localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
        window.localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
      } catch {
        // Ignore storage failures.
      }
      return tokens.accessToken;
    } catch {
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

export interface PlatformFetchOptions extends RequestInit {
  /** Skip the Authorization header for public calls. */
  anonymous?: boolean;
}

export async function platformFetch<T>(
  path: string,
  options: PlatformFetchOptions = {}
): Promise<T> {
  const { anonymous, headers, ...init } = options;
  const url = `${PLATFORM_API_BASE}${path.startsWith("/") ? path : `/${path}`}`;

  const buildHeaders = (token: string | null): Headers => {
    const next = new Headers(headers);
    if (!next.has("Accept")) next.set("Accept", "application/json");
    if (init.body !== undefined && !next.has("Content-Type")) {
      next.set("Content-Type", "application/json");
    }
    if (!anonymous && token) next.set("Authorization", `Bearer ${token}`);
    return next;
  };

  let token = anonymous ? null : getAccessToken();
  let response = await fetch(url, {
    ...init,
    headers: buildHeaders(token),
    cache: "no-store",
  });

  if (response.status === 401 && !anonymous && getRefreshToken()) {
    token = await refreshAccessToken();
    if (token) {
      response = await fetch(url, {
        ...init,
        headers: buildHeaders(token),
        cache: "no-store",
      });
    }
  }

  const payload = await parseResponse(response);

  if (!response.ok) {
    if (response.status === 401) clearSession();
    throw new PlatformApiError(
      extractErrorMessage(payload, `Request failed with status ${response.status}`),
      response.status
    );
  }

  return unwrapPayload<T>(payload);
}

function toPlatformUser(
  loginUser: Partial<PlatformUser> | undefined,
  me: MeResponse
): PlatformUser {
  return {
    id: me.id || loginUser?.id || "",
    email: me.email || loginUser?.email || "",
    firstName: loginUser?.firstName,
    lastName: loginUser?.lastName,
    organizationId: me.organizationId ?? loginUser?.organizationId ?? null,
    roles: me.roles ?? loginUser?.roles ?? [],
    permissions: me.permissions ?? loginUser?.permissions ?? [],
  };
}

export async function platformLogin(
  email: string,
  password: string
): Promise<PlatformUser> {
  let response: Response;
  try {
    response = await fetch(`${PLATFORM_API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
      cache: "no-store",
    });
  } catch {
    throw new PlatformApiError("Unable to reach the authentication service.", 0);
  }

  const payload = await parseResponse(response);
  if (!response.ok) {
    throw new PlatformApiError(
      extractErrorMessage(payload, "Invalid email or password."),
      response.status
    );
  }

  const tokens = unwrapPayload<TokenResponse>(payload);
  if (!tokens?.accessToken || !tokens?.refreshToken) {
    throw new PlatformApiError("Invalid authentication response.", 500);
  }

  // Store tokens before calling /auth/me so the request is authenticated.
  const provisional = toPlatformUser(tokens.user, {
    id: tokens.user?.id ?? "",
    email: tokens.user?.email ?? email.trim(),
    roles: tokens.user?.roles ?? [],
    permissions: tokens.user?.permissions ?? [],
  });
  persistSession(tokens, provisional);

  try {
    const me = await platformFetch<MeResponse>("/auth/me");
    const user = toPlatformUser(tokens.user, me);
    persistSession(tokens, user);
    return user;
  } catch {
    clearSession();
    throw new PlatformApiError("Unable to load the signed-in profile.", 401);
  }
}

export async function platformFetchMe(): Promise<PlatformUser> {
  const stored = getStoredUser();
  const me = await platformFetch<MeResponse>("/auth/me");
  const user = toPlatformUser(stored ?? undefined, me);
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage failures.
    }
  }
  return user;
}

export async function platformLogout(): Promise<void> {
  const token = getAccessToken();
  try {
    if (token) {
      await fetch(`${PLATFORM_API_BASE}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        cache: "no-store",
      });
    }
  } catch {
    // Best-effort logout; local session is always cleared.
  } finally {
    clearSession();
  }
}

"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  PLATFORM_AUTH_CLEARED_EVENT,
  clearSession,
  getAccessToken,
  inferScope,
  platformFetchMe,
  platformLogin,
  platformLogout,
  type AccessScope,
  type PlatformUser,
} from "@/lib/platform-auth";

export interface PlatformAuthState {
  user: PlatformUser | null;
  scope: AccessScope;
  loading: boolean;
  authed: boolean;
  signIn: (email: string, password: string) => Promise<PlatformUser>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<PlatformUser | null>;
}

const PlatformAuthContext = createContext<PlatformAuthState | undefined>(
  undefined
);

export function PlatformAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<PlatformUser | null>(null);
  const [loading, setLoading] = useState<boolean>(() => Boolean(getAccessToken()));

  useEffect(() => {
    let cancelled = false;

    const restore = async () => {
      // Defer state updates to a microtask so the effect body stays sync-safe.
      await Promise.resolve();
      if (cancelled) return;
      if (!getAccessToken()) {
        setLoading(false);
        return;
      }
      try {
        const me = await platformFetchMe();
        if (!cancelled) setUser(me);
      } catch {
        clearSession();
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void restore();

    const onCleared = () => {
      if (!cancelled) setUser(null);
    };
    window.addEventListener(PLATFORM_AUTH_CLEARED_EVENT, onCleared);

    return () => {
      cancelled = true;
      window.removeEventListener(PLATFORM_AUTH_CLEARED_EVENT, onCleared);
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const next = await platformLogin(email, password);
    setUser(next);
    return next;
  }, []);

  const signOut = useCallback(async () => {
    setUser(null);
    await platformLogout();
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const me = await platformFetchMe();
      setUser(me);
      return me;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  const value = useMemo<PlatformAuthState>(
    () => ({
      user,
      scope: inferScope(user?.roles ?? []),
      loading,
      authed: Boolean(user),
      signIn,
      signOut,
      refreshUser,
    }),
    [user, loading, signIn, signOut, refreshUser]
  );

  return (
    <PlatformAuthContext.Provider value={value}>
      {children}
    </PlatformAuthContext.Provider>
  );
}

export function usePlatformAuth(): PlatformAuthState {
  const ctx = useContext(PlatformAuthContext);
  if (!ctx) {
    throw new Error(
      "usePlatformAuth must be used within <PlatformAuthProvider>"
    );
  }
  return ctx;
}

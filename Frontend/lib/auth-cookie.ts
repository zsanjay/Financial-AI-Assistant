import type { ActiveSession } from '@/lib/auth-store';

export const ACTIVE_SESSION_COOKIE = 'financial-ai-assistant-active-session';

export function serializeActiveSessionCookie(session: ActiveSession) {
  return `${ACTIVE_SESSION_COOKIE}=${encodeURIComponent(JSON.stringify(session))}; path=/; samesite=lax`;
}

export function clearActiveSessionCookieString() {
  return `${ACTIVE_SESSION_COOKIE}=; path=/; max-age=0; samesite=lax`;
}

export function parseActiveSessionCookie(cookieHeader: string | null | undefined) {
  if (!cookieHeader) return null;

  const match = cookieHeader.match(new RegExp(`${ACTIVE_SESSION_COOKIE}=([^;]+)`));
  if (!match) return null;

  try {
    return JSON.parse(decodeURIComponent(match[1])) as ActiveSession;
  } catch {
    return null;
  }
}

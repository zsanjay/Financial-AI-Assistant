import {
  clearActiveSessionCookieString,
  serializeActiveSessionCookie,
} from '@/lib/auth-cookie';
import { createNewSession } from './api';

export type RegisteredUser = {
  userId: string;
  caseId: string;
  fullName: string;
  email: string;
  nationality: string;
  dateOfBirth: string;
  mobileCountryCode: string;
  mobileNumber: string;
  createdAt: string;
};

export const NATIONALITIES = [
  'United Arab Emirates',
  'Saudi Arabia',
  'India',
  'Pakistan',
  'Bangladesh',
  'Philippines',
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Egypt',
  'Jordan',
  'Lebanon',
  'Turkey',
  'South Africa',
  'Kenya',
  'Nigeria',
  'Singapore',
  'Malaysia',
  'Nepal',
] as const;

export type ActiveSession = {
  sessionId: string;
  userId: string;
  caseId: string;
  createdAt: string;
};

type JwtPayload = {
  sub?: string;
  userId?: string;
  uid?: string;
  caseId?: string;
  case_id?: string;
};

const REGISTERED_USER_KEY = 'financial-ai-assistant:registered-user';
const ACTIVE_SESSION_KEY = 'financial-ai-assistant:active-session';

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function safeStorage() {
  if (typeof window === 'undefined') return null;
  return window.localStorage;
}

function setActiveSessionCookie(session: ActiveSession) {
  if (typeof document === 'undefined') return;
  document.cookie = serializeActiveSessionCookie(session);
}

function clearActiveSessionCookie() {
  if (typeof document === 'undefined') return;
  document.cookie = clearActiveSessionCookieString();
}

export function registerUser(input: {
  fullName: string;
  email: string;
  password: string;
  nationality: string;
  dateOfBirth: string;
  mobileCountryCode: string;
  mobileNumber: string;
}) {
  const storage = safeStorage();
  if (!storage) return null;

  const trimmedFullName = input.fullName.trim();
  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedNationality = input.nationality.trim();
  const digitsOnlyMobile = input.mobileNumber.replace(/\D/g, '');

  if (!/^[A-Za-z ]{1,50}$/.test(trimmedFullName)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return null;
  if (!NATIONALITIES.includes(normalizedNationality as (typeof NATIONALITIES)[number])) return null;
  if (!/^\d{5,15}$/.test(digitsOnlyMobile)) return null;

  const user: RegisteredUser = {
    userId: makeId(),
    caseId: makeId(),
    fullName: trimmedFullName,
    email: normalizedEmail,
    nationality: normalizedNationality,
    dateOfBirth: input.dateOfBirth,
    mobileCountryCode: input.mobileCountryCode,
    mobileNumber: `${input.mobileCountryCode} ${digitsOnlyMobile}`.trim(),
    createdAt: new Date().toISOString(),
  };

  storage.setItem(REGISTERED_USER_KEY, JSON.stringify({ ...user, password: input.password }));
  return user;
}

export function getRegisteredUser() {
  const storage = safeStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(REGISTERED_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RegisteredUser & { password?: string };
    const { password: _password, ...user } = parsed;
    return user;
  } catch {
    return null;
  }
}

export function findRegisteredUserByEmail(email: string) {
  const storage = safeStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(REGISTERED_USER_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as RegisteredUser & { password?: string };
    return parsed.email === email ? parsed : null;
  } catch {
    return null;
  }
}

function createActiveSession(user: RegisteredUser) {
  const storage = safeStorage();
  if (!storage) return null;

  const activeSession: ActiveSession = {
    sessionId: makeId(),
    userId: user.userId,
    caseId: user.caseId,
    createdAt: new Date().toISOString(),
  };

  storage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(activeSession));
  setActiveSessionCookie(activeSession);
  return activeSession;
}

export function persistActiveSession(session: ActiveSession) {
  const storage = safeStorage();
  if (!storage) return;

  storage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  setActiveSessionCookie(session);
}

export async function createSessionFromAccessToken(accessToken: string) {
  const [, payloadPart] = accessToken.split('.');
  if (!payloadPart) return null;

  try {
    const payloadJson = atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/'));
    const payload = JSON.parse(payloadJson) as JwtPayload;
    const userId = payload.sub ?? payload.userId ?? payload.uid;
    const caseId = payload.caseId ?? payload.case_id;

    if (!userId || !caseId) return null;

    const newSession = await createNewSession(caseId, 'New Chat Session');

    return {
      sessionId: newSession.id,
      userId,
      caseId,
      createdAt: new Date().toISOString(),
    } satisfies ActiveSession;
  } catch {
    return getActiveSession() ?? null;
  }
}

export function loginUser(input: { email: string; password: string }) {
  const storage = safeStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(REGISTERED_USER_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as RegisteredUser & { password?: string };
    if (parsed.email !== input.email || parsed.password !== input.password) return null;

    return createActiveSession(parsed);
  } catch {
    return null;
  }
}

export function loginWithPasskey(email: string) {
  const user = findRegisteredUserByEmail(email);
  if (!user) return null;
  return createActiveSession(user);
}

export function getActiveSession() {
  const storage = safeStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ActiveSession;
  } catch {
    return null;
  }
}

export function clearActiveSession() {
  const storage = safeStorage();
  if (!storage) return;
  storage.removeItem(ACTIVE_SESSION_KEY);
  clearActiveSessionCookie();
}

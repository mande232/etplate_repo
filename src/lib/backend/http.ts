/**
 * HTTP client and session for the EthioPlate API (server/).
 *
 * - Access token: kept in memory only (never localStorage), sent as a Bearer token.
 * - Refresh token: an httpOnly cookie the browser holds; `restoreSession()` uses it
 *   after a page load, and expired access tokens are refreshed transparently.
 * - Refreshes are single-flight: the API rotates refresh tokens and treats a
 *   replayed one as theft, so two concurrent refreshes would end the session.
 */

const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
const nodeEnv = typeof process !== "undefined" ? process.env : {};

function readEnv(name: string) {
  return (viteEnv?.[name] ?? nodeEnv[name])?.trim() || undefined;
}

function validUrl(url: string | undefined) {
  if (!url) return undefined;
  // Allow relative base paths (e.g. "/api" for a reverse-proxy setup).
  if (url.startsWith("/")) return url.replace(/\/+$/, "");
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    return parsed.toString().replace(/\/+$/, "");
  } catch {
    return undefined;
  }
}

const DEV_API_URL = "http://localhost:4000";
// Vite sets import.meta.env.DEV (a boolean); outside Vite, anything but production counts as dev.
const viteDev = (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV;
const isDevBuild = viteDev ?? nodeEnv.NODE_ENV !== "production";

/**
 * The app runs only against the API (there is no offline/demo mode). Development
 * falls back to the local API; a production build must set VITE_API_URL.
 */
export const API_URL = validUrl(readEnv("VITE_API_URL")) ?? (isDevBuild ? DEV_API_URL : undefined);
/**
 * WebSocket URL — must be a full URL since Vercel can't proxy WebSockets.
 * Falls back to API_URL (works when both are on the same origin in dev).
 */
export const WS_URL = validUrl(readEnv("VITE_WS_URL")) ?? API_URL;
/**
 * Restaurant code used when nobody has chosen one on this device. One EthioPlate
 * install hosts many restaurants; a build may still pin one with VITE_TENANT_SLUG.
 */
export const DEFAULT_TENANT_SLUG = readEnv("VITE_TENANT_SLUG") || "default";
const TENANT_STORAGE_KEY = "ep_restaurant";

/** Restaurant codes are lowercase letters, digits and dashes. */
export function normalizeTenantSlug(value: string | null | undefined) {
  const slug = (value ?? "").trim().toLowerCase();
  return /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/.test(slug) ? slug : "";
}

/** The restaurant this device signs in to (remembered after the first sign-in). */
export function getTenantSlug() {
  if (typeof window !== "undefined") {
    try {
      const stored = normalizeTenantSlug(window.localStorage.getItem(TENANT_STORAGE_KEY));
      if (stored) return stored;
    } catch {
      // Storage blocked: fall back to the build default.
    }
  }
  return DEFAULT_TENANT_SLUG;
}

/** True once someone picked a restaurant on this device (or the build pins one). */
export function hasChosenTenant() {
  if (readEnv("VITE_TENANT_SLUG")) return true;
  try {
    return Boolean(normalizeTenantSlug(window.localStorage.getItem(TENANT_STORAGE_KEY)));
  } catch {
    return false;
  }
}

export function setTenantSlug(slug: string) {
  const next = normalizeTenantSlug(slug);
  if (!next || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TENANT_STORAGE_KEY, next);
  } catch {
    // Storage blocked: the code is asked again next time.
  }
  // Lets the install links (manifest, home-screen icon) follow the restaurant.
  window.dispatchEvent(new Event("ep:tenant-changed"));
}

/** Storage keys that belong to the device, not to a restaurant. */
export const DEVICE_STORAGE_KEYS = ["theme", "lang", TENANT_STORAGE_KEY, "ep_has_session"];
/** Always true: kept so callers read naturally; data always comes from the API. */
export const isBackendConfigured: boolean = true;

if (!API_URL) {
  console.error("VITE_API_URL is not set: this build cannot reach the EthioPlate API.");
}

const isBrowser = typeof window !== "undefined";
/** Refresh this long before the access token actually expires. */
const REFRESH_MARGIN_MS = 30_000;

// Plain fields (no constructor parameter properties) so Node's type-stripping
// test runner can load this module.
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly body?: unknown;

  constructor(status: number, code: string, message: string, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.body = body;
  }
}

export function isAuthError(error: unknown) {
  return error instanceof ApiError && (error.status === 401 || error.status === 403);
}

/** The signed-in staff member as returned by the API (camelCase profile). */
export type SessionUser = {
  id: string;
  tenantId: string;
  /** Restaurant code (sign-in screen, guest QR links). */
  tenantSlug?: string;
  tenantName?: string;
  /** May manage every restaurant on the platform. */
  platformAdmin?: boolean;
  /** Platform account (signs in at /admin): manages restaurants, works in none. */
  platformOnly?: boolean;
  email: string | null;
  name: string;
  role: string;
  branch: string;
  avatar: string;
  staffSalesAll: boolean;
  assignedStore: string | null;
  assignedInventoryLocations: string[];
};

type SessionResponse = {
  accessToken: string;
  expiresIn: number;
  user: SessionUser;
};

let accessToken: string | null = null;
let accessTokenExpiresAt = 0;
let sessionUser: SessionUser | null = null;
let refreshing: Promise<boolean> | null = null;
const sessionListeners = new Set<(user: SessionUser | null) => void>();

/**
 * Marks that this browser holds a refresh cookie. It is httpOnly (unreadable
 * here), so without this hint every signed-out page load would probe
 * /auth/refresh and log a 401.
 */
const SESSION_HINT_KEY = "ep_has_session";

function writeSessionHint(present: boolean) {
  try {
    if (present) window.localStorage.setItem(SESSION_HINT_KEY, "1");
    else window.localStorage.removeItem(SESSION_HINT_KEY);
  } catch {
    // Storage blocked: restoreSession simply always asks the API.
  }
}

function hasSessionHint() {
  try {
    return window.localStorage.getItem(SESSION_HINT_KEY) !== null;
  } catch {
    return true;
  }
}

function setSession(session: SessionResponse | null) {
  const before = sessionUser;
  if (isBrowser) writeSessionHint(Boolean(session));
  accessToken = session?.accessToken ?? null;
  accessTokenExpiresAt = session ? Date.now() + session.expiresIn * 1000 : 0;
  sessionUser = session?.user ?? null;
  // Email sign-in finds the restaurant by itself: remember it for this device.
  if (sessionUser?.tenantSlug && !sessionUser.platformOnly) setTenantSlug(sessionUser.tenantSlug);
  if (before !== sessionUser) for (const listener of sessionListeners) listener(sessionUser);
}

export function getSessionUser() {
  return sessionUser;
}

/** Called with the user on sign-in/refresh and with null on sign-out or session loss. */
export function onSessionChange(listener: (user: SessionUser | null) => void) {
  sessionListeners.add(listener);
  return () => sessionListeners.delete(listener);
}

function requireApiUrl() {
  if (!API_URL) throw new Error("The API is not configured. Set VITE_API_URL.");
  return API_URL;
}

async function readError(res: Response) {
  let body: unknown;
  try {
    body = await res.json();
  } catch {
    body = undefined;
  }
  const b = (body ?? {}) as { error?: string; message?: string };
  return new ApiError(
    res.status,
    b.error ?? "http_error",
    b.message ?? `Request failed (${res.status})`,
    body,
  );
}

async function rawRequest(
  path: string,
  init: {
    method?: string;
    body?: unknown;
    token?: string | null;
    headers?: Record<string, string>;
  },
) {
  const headers: Record<string, string> = { ...init.headers };
  if (init.body !== undefined) headers["content-type"] = "application/json";
  if (init.token) headers.authorization = `Bearer ${init.token}`;
  return fetch(`${requireApiUrl()}${path}`, {
    method: init.method ?? "GET",
    headers,
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    // The refresh cookie lives on the API origin.
    credentials: "include",
  });
}

/** Uses the refresh cookie to get a new access token. Resolves false when signed out. */
function refreshSession(): Promise<boolean> {
  // A browser that never signed in has no refresh cookie: don't ask (it would only 401).
  if (!isBrowser || !API_URL || !hasSessionHint()) return Promise.resolve(false);
  refreshing ??= (async () => {
    try {
      const res = await rawRequest("/auth/refresh", { method: "POST" });
      if (!res.ok) {
        setSession(null);
        return false;
      }
      setSession((await res.json()) as SessionResponse);
      return true;
    } catch {
      // Network failure: keep the current state, callers will retry later.
      return false;
    } finally {
      refreshing = null;
    }
  })();
  return refreshing;
}

/** A valid access token, refreshed if it is about to expire; null when signed out. */
export async function getAccessToken(): Promise<string | null> {
  if (accessToken && Date.now() < accessTokenExpiresAt - REFRESH_MARGIN_MS) return accessToken;
  if (!(await refreshSession())) return null;
  return accessToken;
}

/** When the current access token expires (epoch ms); 0 when signed out. */
export function getAccessTokenExpiresAt() {
  return accessToken ? accessTokenExpiresAt : 0;
}

/** Restores the session after a page load (refresh cookie). */
export async function restoreSession(): Promise<SessionUser | null> {
  await refreshSession();
  return sessionUser;
}

async function startSession(path: string, body: unknown) {
  const res = await rawRequest(path, { method: "POST", body });
  if (!res.ok) throw await readError(res);
  const session = (await res.json()) as SessionResponse;
  setSession(session);
  return session.user;
}

export function signInWithEmail(email: string, password: string) {
  return startSession("/auth/login", { email, password });
}

/** POS password-only sign-in, scoped to this restaurant. */
export function signInWithStaffPassword(password: string) {
  return startSession("/auth/login/password", { password, tenant: getTenantSlug() });
}

export async function signOut() {
  try {
    if (API_URL) await rawRequest("/auth/logout", { method: "POST" });
  } finally {
    setSession(null);
  }
}

export type ApiRequest = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  headers?: Record<string, string>;
};

function withQuery(path: string, query: ApiRequest["query"]) {
  if (!query) return path;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

/** Authenticated request. Retries once after refreshing if the token was rejected. */
export async function api<T>(path: string, request: ApiRequest = {}): Promise<T> {
  const url = withQuery(path, request.query);
  const send = async () =>
    rawRequest(url, {
      method: request.method,
      body: request.body,
      headers: request.headers,
      token: await getAccessToken(),
    });

  let res = await send();
  if (res.status === 401 && (await refreshSession())) res = await send();
  if (!res.ok) throw await readError(res);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

/** Unauthenticated request (guest QR menu, login screen branding). */
export async function publicApi<T>(path: string, request: ApiRequest = {}): Promise<T> {
  const res = await rawRequest(withQuery(path, request.query), {
    method: request.method,
    body: request.body,
    headers: request.headers,
  });
  if (!res.ok) throw await readError(res);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

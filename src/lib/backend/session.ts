import { getAccessToken, isAuthError, isBackendConfigured, onSessionChange } from "./http.ts";

let authSyncPausedUntil = 0;
let lastAuthLogAt = 0;

export function clearAuthSyncPause() {
  authSyncPausedUntil = 0;
}

// A new session ends any "signed out" pause right away, so data syncs resume
// on sign-in instead of waiting for the pause to run out.
onSessionChange((user) => {
  if (user) clearAuthSyncPause();
});

export function pauseAuthSync(ms = 60_000) {
  authSyncPausedUntil = Math.max(authSyncPausedUntil, Date.now() + ms);
}

export function isAuthSyncPaused() {
  return Date.now() < authSyncPausedUntil;
}

/** True for "not signed in / not allowed" failures (API 401/403). */
export function isAuthFailure(error: unknown) {
  return isAuthError(error);
}

function logAuthOnce(message: string, error?: unknown) {
  const now = Date.now();
  if (now - lastAuthLogAt < 15_000) return;
  lastAuthLogAt = now;
  if (error) console.warn(message, error);
  else console.warn(message);
}

/**
 * Returns a usable access token, refreshing when needed.
 * On failure, pauses module sync briefly so the UI does not spam 401s.
 */
export async function ensureAccessToken(): Promise<string | null> {
  if (!isBackendConfigured) return null;
  if (isAuthSyncPaused()) return null;
  try {
    const token = await getAccessToken();
    if (!token) {
      pauseAuthSync();
      logAuthOnce("No active session; pausing sync — please sign in again");
      return null;
    }
    clearAuthSyncPause();
    return token;
  } catch (error) {
    pauseAuthSync();
    logAuthOnce("Session check failed; pausing sync", error);
    return null;
  }
}

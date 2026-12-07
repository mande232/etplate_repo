/**
 * Live updates from the API (Socket.IO), replacing Supabase Realtime.
 *
 * One shared connection per tab while signed in. The socket authenticates with
 * the current access token. Before that token expires the client refreshes it
 * and hands the new one to the open socket (`auth:refresh`), so the connection
 * is never dropped just because the token rolled over.
 *
 * After any reconnect, listeners get `{ table: "*", event: "RESYNC" }`: changes
 * made while offline were not pushed, so screens reload what they show.
 */
import type { Socket } from "socket.io-client";
import {
  API_URL,
  WS_URL,
  getAccessToken,
  getAccessTokenExpiresAt,
  getSessionUser,
  onSessionChange,
} from "./http.ts";

/** Same shape as the API's `db:change` event. */
export type DbChange = {
  /** `*` with RESYNC: reload everything. */
  table: string;
  /** INVALIDATE: that table changed but rows are not pushed; refetch it. */
  event: "UPDATE" | "DELETE" | "INVALIDATE" | "RESYNC";
  row?: Record<string, unknown>;
  key?: string;
  moduleKey?: string;
};

export type RealtimeStatus = "disabled" | "connecting" | "connected" | "error";

const RETRY_AFTER_REFUSAL_MS = 5_000;
/** Refresh the socket's token this long before it expires (the HTTP client refreshes within 30 s). */
const TOKEN_HANDOFF_MARGIN_MS = 25_000;
const isBrowser = typeof window !== "undefined";

let socket: Socket | null = null;
let starting: Promise<Socket | null> | null = null;
let status: RealtimeStatus = "disabled";
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let tokenTimer: ReturnType<typeof setTimeout> | null = null;
let everConnected = false;

const changeListeners = new Set<(change: DbChange) => void>();
const opsListeners = new Set<(event: Record<string, unknown>) => void>();
const statusListeners = new Set<(status: RealtimeStatus) => void>();

function setStatus(next: RealtimeStatus) {
  if (status === next) return;
  status = next;
  for (const listener of statusListeners) listener(next);
}

function scheduleReconnect() {
  if (retryTimer || !socket || !getSessionUser()) return;
  retryTimer = setTimeout(() => {
    retryTimer = null;
    if (socket && !socket.connected && getSessionUser()) socket.connect();
  }, RETRY_AFTER_REFUSAL_MS);
}

function emitChange(change: DbChange) {
  for (const listener of changeListeners) listener(change);
}

/** Gives the open socket the current token, and plans the next hand-off. */
function scheduleTokenHandoff() {
  if (tokenTimer) clearTimeout(tokenTimer);
  tokenTimer = null;
  const expiresAt = getAccessTokenExpiresAt();
  if (!socket || !expiresAt) return;
  const wait = Math.max(1_000, expiresAt - Date.now() - TOKEN_HANDOFF_MARGIN_MS);
  tokenTimer = setTimeout(() => {
    tokenTimer = null;
    // Refreshing changes the session, which hands the new token over (below).
    void getAccessToken().then((token) => {
      if (!token) return;
      // No refresh happened (token still fresh): plan the next check.
      if (getAccessTokenExpiresAt() - Date.now() > TOKEN_HANDOFF_MARGIN_MS) scheduleTokenHandoff();
    });
  }, wait);
}

function handOffToken() {
  const s = socket;
  if (!s?.connected) return;
  void getAccessToken().then((token) => {
    if (!token || !s.connected) return;
    s.timeout(10_000).emit("auth:refresh", token, (error: unknown, reply?: { ok?: boolean }) => {
      // Refused (e.g. the account changed): reconnecting re-checks it and resyncs.
      if (!error && reply?.ok === false) {
        s.disconnect();
        if (getSessionUser()) s.connect();
      }
    });
  });
}

async function ensureSocket(): Promise<Socket | null> {
  if (!isBrowser || !API_URL) return null;
  if (socket) return socket;
  starting ??= (async () => {
    const { io } = await import("socket.io-client");
    // A relative WS_URL (e.g. "/api" behind the dev proxy) would be read by
    // socket.io as a namespace; connect to this page's origin instead.
    const target = WS_URL!.startsWith("/") ? window.location.origin : WS_URL!;
    const s = io(target, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
      // Evaluated on every (re)connect, so a refreshed token is always used.
      auth: (cb) => {
        void getAccessToken().then((token) => cb({ token: token ?? "" }));
      },
      autoConnect: Boolean(getSessionUser()),
    });
    s.on("connect", () => {
      setStatus("connected");
      scheduleTokenHandoff();
      // Changes made while disconnected were not pushed: reload.
      if (everConnected) emitChange({ table: "*", event: "RESYNC" });
      everConnected = true;
    });
    s.on("disconnect", (reason) => {
      setStatus(getSessionUser() ? "connecting" : "disabled");
      // The server disconnects sockets whose token expired; the client does not
      // auto-reconnect after a server-side disconnect.
      if (reason === "io server disconnect" && getSessionUser()) s.connect();
    });
    s.on("connect_error", () => {
      setStatus("error");
      // A refused handshake (expired/invalid token) is not retried automatically.
      scheduleReconnect();
    });
    s.on("db:change", (change: DbChange) => emitChange(change));
    s.on("orders:event", (event: Record<string, unknown>) => {
      for (const listener of opsListeners) listener(event);
    });
    socket = s;
    if (s.active) setStatus("connecting");
    return s;
  })();
  try {
    return await starting;
  } finally {
    starting = null;
  }
}

onSessionChange((user) => {
  if (!socket) return;
  if (!user) {
    if (tokenTimer) clearTimeout(tokenTimer);
    tokenTimer = null;
    everConnected = false;
    socket.disconnect();
    setStatus("disabled");
  } else if (!socket.connected && !socket.active) {
    socket.connect();
  } else if (socket.connected) {
    // Signed in again or the token was refreshed: keep the live socket valid.
    handOffToken();
    scheduleTokenHandoff();
  }
});

/** Row changes pushed by the API for this restaurant. */
export function subscribeDbChanges(listener: (change: DbChange) => void) {
  changeListeners.add(listener);
  void ensureSocket();
  return () => changeListeners.delete(listener);
}

/** POS ops bus events relayed from other devices of this restaurant. */
export function subscribeOpsEvents(listener: (event: Record<string, unknown>) => void) {
  opsListeners.add(listener);
  void ensureSocket();
  return () => opsListeners.delete(listener);
}

export function emitOpsEvent(event: Record<string, unknown>) {
  if (socket?.connected) socket.emit("orders:event", event);
}

export function subscribeRealtimeStatus(listener: (status: RealtimeStatus) => void) {
  statusListeners.add(listener);
  listener(status);
  void ensureSocket();
  return () => statusListeners.delete(listener);
}

import { safeSetItem } from "./safe-storage.ts";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { api, getSessionUser, isBackendConfigured, onSessionChange } from "./backend/http.ts";
import { subscribeDbChanges, subscribeRealtimeStatus, type RealtimeStatus } from "./backend/realtime.ts";
import {
  ensureAccessToken,
  isAuthFailure,
  isAuthSyncPaused,
  pauseAuthSync,
} from "./backend/session.ts";

type ModuleRecord = { id: string };
type StoreSetter<T> = (update: T[] | ((prev: T[]) => T[])) => void;

type ModuleRecordRow = {
  module_key?: string;
  record_id: string;
  data: unknown;
};

const MODULE_SYNC_DEBOUNCE_MS = 750;
/** Coalesces a burst of change pushes into one reload. */
const MODULE_HYDRATE_DEBOUNCE_MS = 2_000;
/** Fallback poll while the live socket is down (pushes may be missed). */
const MODULE_REMOTE_POLL_MS = 60_000;
/**
 * While the live socket is connected, pushes keep data fresh: only reload on
 * focus/poll when the last full load is older than this. Every full load
 * re-reads every active row, which is the main source of database egress.
 */
const MODULE_REMOTE_SAFETY_REFRESH_MS = 10 * 60_000;

/** Live module pushes from the API are on unless VITE_MODULE_RECORDS_REALTIME=0. */
function moduleRecordsRealtimeEnabled() {
  const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  const flag = viteEnv?.VITE_MODULE_RECORDS_REALTIME?.trim().toLowerCase();
  return !(flag === "0" || flag === "false" || flag === "no");
}

type ModuleRemoteListener = (moduleKey: string) => void;

/** Module record changes pushed by the API. */
function subscribeSharedModuleRecordsRemote(listener: ModuleRemoteListener) {
  return subscribeDbChanges((change) => {
    if (change.table === "module_records") listener(change.moduleKey ?? "*");
    else if (change.event === "RESYNC") listener("*");
  });
}

const lastSyncedIdsByModule = new Map<string, string[]>();
let lastModuleAuthWarnAt = 0;
const syncStateByModule = new Map<
  string,
  {
    timer: ReturnType<typeof setTimeout> | null;
    pending: ModuleRecord[] | null;
    inFlight: Promise<void> | null;
    onError?: (error: unknown) => void;
  }
>();

function getSyncState(moduleKey: string) {
  let state = syncStateByModule.get(moduleKey);
  if (!state) {
    state = { timer: null, pending: null, inFlight: null };
    syncStateByModule.set(moduleKey, state);
  }
  return state;
}

function isModuleSyncActive(moduleKey: string) {
  const state = getSyncState(moduleKey);
  return Boolean(state.inFlight || state.timer || state.pending);
}

function storageKey(moduleKey: string) {
  return `bl_module_records_${moduleKey}`;
}

function pendingSyncStorageKey(moduleKey: string) {
  return `bl_module_records_pending_sync_${moduleKey}`;
}

/** Skip duplicating bulky lists into a second localStorage key (receipts filled the quota). */
const PENDING_SYNC_SKIP_DISK_KEYS = new Set(["pos-stored-receipts"]);
const PENDING_SYNC_MAX_CHARS = 48_000;

function isQuotaExceededError(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const value = error as { name?: string; code?: number | string };
  return value.name === "QuotaExceededError" || value.code === 22 || value.code === 1014;
}

function evictPendingSyncCaches() {
  if (typeof window === "undefined") return;
  try {
    const toRemove: string[] = [];
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (key?.startsWith("bl_module_records_pending_sync_")) toRemove.push(key);
    }
    for (const key of toRemove) window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

function safeLocalStorageSet(key: string, value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    if (!isQuotaExceededError(error)) return false;
    evictPendingSyncCaches();
    // Still full: drop the largest server-refillable caches and retry.
    return safeSetItem(key, value);
  }
}

const MODULE_RECORDS_CACHE_PREFIX = "bl_module_records_";
/** Bump when intentionally clearing remote module_records so every browser drops stale cache. */
const MODULE_RECORDS_LOCAL_PURGE_FLAG = "bl_module_records_local_purge_v6";
/** Outside the cache prefix so clearLocalModuleRecordsCache does not erase the acknowledged epoch. */
const MODULE_RECORDS_WIPE_EPOCH_KEY = "bl_module_wipe_epoch";
const MODULE_RECORDS_WIPE_MODULE_KEY = "__meta__";
const MODULE_RECORDS_WIPE_RECORD_ID = "module_records_wipe";
/** Only re-upload empty-remote pending work if it was saved very recently (not a stale clear refill). */
const PENDING_EMPTY_REMOTE_MAX_AGE_MS = 2 * 60 * 1000;

let cachedRemoteWipeEpoch: number | null = null;

/** In-memory snapshot so POS/order writes don't JSON.parse/stringify localStorage on the hot path. */
const memoryByModule = new Map<string, unknown[]>();
const persistTimers = new Map<string, ReturnType<typeof setTimeout>>();

/** Removes every module_records local/pending cache key so an empty DB is not refilled from this browser. */
export function clearLocalModuleRecordsCache() {
  if (typeof window === "undefined") return 0;
  memoryByModule.clear();
  for (const timer of persistTimers.values()) clearTimeout(timer);
  persistTimers.clear();
  for (const state of syncStateByModule.values()) {
    if (state.timer) {
      clearTimeout(state.timer);
      state.timer = null;
    }
    state.pending = null;
  }
  const keys: string[] = [];
  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (key && key.startsWith(MODULE_RECORDS_CACHE_PREFIX)) keys.push(key);
  }
  for (const key of keys) window.localStorage.removeItem(key);
  return keys.length;
}

function readLocalWipeEpoch() {
  if (typeof window === "undefined") return 0;
  const raw = Number(window.localStorage.getItem(MODULE_RECORDS_WIPE_EPOCH_KEY) ?? 0);
  return Number.isFinite(raw) ? raw : 0;
}

function writeLocalWipeEpoch(epoch: number) {
  if (typeof window === "undefined") return;
  safeLocalStorageSet(MODULE_RECORDS_WIPE_EPOCH_KEY, String(epoch));
}

export async function fetchModuleRecordsWipeEpoch(): Promise<number> {
  if (!isBackendConfigured) return 0;
  // The list endpoint answers 200 with no rows when there has never been a wipe
  // (a single-record read would be a 404 logged on every page load).
  const { rows } = await api<{ rows: ModuleRecordRow[] }>("/modules/records", {
    query: { keys: MODULE_RECORDS_WIPE_MODULE_KEY },
  });
  const data = rows.find((row) => row.record_id === MODULE_RECORDS_WIPE_RECORD_ID)?.data;
  const epoch = Number(data && typeof data === "object" ? (data as { epoch?: unknown }).epoch : 0);
  return Number.isFinite(epoch) ? epoch : 0;
}

/**
 * If the server wipe epoch is newer than this device acknowledged, drop all local
 * module caches/pending sync so old tabs cannot refill a cleared table.
 */
export function applyModuleRecordsWipeEpoch(remoteEpoch: number): boolean {
  if (!(remoteEpoch > 0)) return false;
  cachedRemoteWipeEpoch = remoteEpoch;
  const localEpoch = readLocalWipeEpoch();
  if (remoteEpoch <= localEpoch) return false;
  clearLocalModuleRecordsCache();
  writeLocalWipeEpoch(remoteEpoch);
  return true;
}

async function ensureModuleRecordsWipeApplied(): Promise<boolean> {
  if (!isBackendConfigured) return false;
  try {
    if (cachedRemoteWipeEpoch === null) {
      cachedRemoteWipeEpoch = await fetchModuleRecordsWipeEpoch();
    }
    return applyModuleRecordsWipeEpoch(cachedRemoteWipeEpoch);
  } catch (error) {
    console.warn("module_records wipe epoch check failed", error);
    return false;
  }
}

/** One-time wipe of stale module caches after a remote module_records clear. */
if (typeof window !== "undefined") {
  try {
    if (isBackendConfigured && !window.localStorage.getItem(MODULE_RECORDS_LOCAL_PURGE_FLAG)) {
      clearLocalModuleRecordsCache();
      window.localStorage.setItem(MODULE_RECORDS_LOCAL_PURGE_FLAG, "1");
    }
    // Drop the duplicate receipts queue that already filled quota on this device.
    window.localStorage.removeItem(pendingSyncStorageKey("pos-stored-receipts"));
  } catch {
    // ignore storage errors
  }
}

function isBrowserOnline() {
  return typeof navigator === "undefined" || navigator.onLine !== false;
}

function readPendingSyncRecords<T extends ModuleRecord>(moduleKey: string): T[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(pendingSyncStorageKey(moduleKey));
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return parsed as T[];
    if (parsed && typeof parsed === "object" && Array.isArray((parsed as { records?: unknown }).records)) {
      return (parsed as { records: T[] }).records;
    }
    return null;
  } catch {
    return null;
  }
}

function readPendingSyncSavedAt(moduleKey: string): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(pendingSyncStorageKey(moduleKey));
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const savedAt = Number((parsed as { savedAt?: unknown }).savedAt ?? 0);
      return Number.isFinite(savedAt) ? savedAt : 0;
    }
  } catch {
    // ignore
  }
  return 0;
}

function writePendingSyncRecords<T extends ModuleRecord>(moduleKey: string, records: T[]) {
  if (typeof window === "undefined") return;
  if (PENDING_SYNC_SKIP_DISK_KEYS.has(moduleKey)) {
    try {
      window.localStorage.removeItem(pendingSyncStorageKey(moduleKey));
    } catch {
      // ignore
    }
    return;
  }
  const payload = JSON.stringify({ records, savedAt: Date.now() });
  if (payload.length > PENDING_SYNC_MAX_CHARS) return;
  safeLocalStorageSet(pendingSyncStorageKey(moduleKey), payload);
}

function clearPendingSyncRecords(moduleKey: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(pendingSyncStorageKey(moduleKey));
  } catch {
    // ignore
  }
}

export function getModuleRecordsSnapshot<T>(moduleKey: string, fallback: T[]) {
  return readLocalRecords(moduleKey, fallback);
}

export function setModuleRecordsSnapshot<T>(moduleKey: string, records: T[]) {
  writeLocalRecords(moduleKey, records);
  notifyModuleRecordsUpdated(moduleKey);
}

function readLocalRecords<T>(moduleKey: string, fallback: T[]) {
  if (typeof window === "undefined") return fallback;
  const cached = memoryByModule.get(moduleKey);
  if (cached) return cached as T[];
  try {
    const raw = window.localStorage.getItem(storageKey(moduleKey));
    const parsed = raw ? JSON.parse(raw) : null;
    if (!Array.isArray(parsed)) return fallback;
    memoryByModule.set(moduleKey, parsed);
    return parsed as T[];
  } catch {
    return fallback;
  }
}

const LOCAL_CACHE_MAX_RECORDS: Record<string, number> = {
  "pos-stored-receipts": 250,
};

function capLocalCacheRecords<T>(moduleKey: string, records: T[]): T[] {
  const max = LOCAL_CACHE_MAX_RECORDS[moduleKey];
  if (!max || records.length <= max) return records;
  return records.slice(0, max);
}

function writeLocalRecords<T>(moduleKey: string, records: T[]) {
  if (typeof window === "undefined") return;
  memoryByModule.set(moduleKey, records);
  const previous = persistTimers.get(moduleKey);
  if (previous) clearTimeout(previous);
  // Defer stringify/setItem so order create stays responsive; memory is source of truth meantime.
  persistTimers.set(
    moduleKey,
    setTimeout(() => {
      persistTimers.delete(moduleKey);
      const latest = memoryByModule.get(moduleKey) ?? records;
      const payload = JSON.stringify(capLocalCacheRecords(moduleKey, latest));
      if (!safeLocalStorageSet(storageKey(moduleKey), payload)) {
        // Quota / private mode — in-memory + remote sync still apply.
      }
    }, 0),
  );
}

function notifyModuleRecordsUpdated(moduleKey: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(`bl_module_records_updated:${moduleKey}`));
}

/** Keep local-only rows (e.g. just-saved cash-up closings) until remote sync catches up. */
function mergeRemoteWithLocalOnly<T extends ModuleRecord>(remote: T[], local: T[]): T[] {
  if (local.length === 0) return remote;
  if (remote.length === 0) return local;
  const byId = new Map<string, T>();
  for (const row of local) byId.set(row.id, row);
  for (const row of remote) byId.set(row.id, row);
  return Array.from(byId.values());
}

export function hasPersistedModuleRecords(moduleKey: string) {
  if (typeof window === "undefined") return false;
  const cached = memoryByModule.get(moduleKey);
  if (cached) return cached.length > 0;
  const raw = window.localStorage.getItem(storageKey(moduleKey));
  if (raw === null) return false;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0;
  } catch {
    return false;
  }
}

function recordFromRow<T extends ModuleRecord>(row: ModuleRecordRow): T | null {
  if (!row.data || typeof row.data !== "object") return null;
  return { id: row.record_id, ...(row.data as object) } as T;
}

const MODULE_KEYS_PER_REQUEST = 50;
const COORDINATOR_REGISTER_DEBOUNCE_MS = 50;

const hydrateRefCounts = new Map<string, number>();
const hydrateFallbacks = new Map<string, ModuleRecord[]>();
const coordinatorStatusListeners = new Set<() => void>();
let coordinatorStarted = false;
let coordinatorHydrateTimer: ReturnType<typeof setTimeout> | null = null;
let coordinatorPollTimer: number | null = null;
let coordinatorInFlight = false;
/** Keys waiting for the next load; "all" means every registered key. */
let coordinatorPendingKeys: Set<string> | "all" = new Set();
let coordinatorLastFullLoadAt = 0;
let coordinatorRealtimeStatus: RealtimeStatus = "connecting";
let coordinatorRealtimeStatusUnsub: (() => void) | null = null;
let coordinatorHydrated = false;
let coordinatorLoading = false;
let coordinatorError: string | null = null;
let applyingCoordinatorRemote = false;
let coordinatorRealtimeUnsub: (() => void) | null = null;
let coordinatorSessionUnsub: (() => void) | null = null;
let coordinatorOnlineHandler: (() => void) | null = null;
let coordinatorVisibleHandler: (() => void) | null = null;

function notifyCoordinatorStatus() {
  for (const listener of coordinatorStatusListeners) listener();
}

export function isModuleRecordsCoordinatorApplying() {
  return applyingCoordinatorRemote;
}

export function isModuleRecordsCoordinatorHydrated() {
  return coordinatorHydrated;
}

function getCoordinatorLoading() {
  return coordinatorLoading;
}

function getCoordinatorError() {
  return coordinatorError;
}

function subscribeCoordinatorStatus(listener: () => void) {
  coordinatorStatusListeners.add(listener);
  return () => {
    coordinatorStatusListeners.delete(listener);
  };
}

async function loadAllActiveModuleRecords(keys: string[]) {
  const grouped = new Map<string, ModuleRecordRow[]>();
  if (!isBackendConfigured || keys.length === 0) return grouped;
  for (const key of keys) grouped.set(key, []);
  // The API returns every active row for up to 50 modules per request.
  for (let index = 0; index < keys.length; index += MODULE_KEYS_PER_REQUEST) {
    const batch = keys.slice(index, index + MODULE_KEYS_PER_REQUEST);
    const { rows } = await api<{ rows: ModuleRecordRow[] }>("/modules/records", {
      query: { keys: batch.join(",") },
    });
    for (const row of rows) {
      const key = typeof row.module_key === "string" ? row.module_key : "";
      grouped.get(key)?.push(row);
    }
  }
  return grouped;
}

function applyRemoteRowsForKey<T extends ModuleRecord>(
  moduleKey: string,
  rows: T[],
  wiped: boolean,
  _fallback: T[],
) {
  if (isModuleSyncActive(moduleKey)) return;
  const pendingLocal = wiped ? null : readPendingSyncRecords<T>(moduleKey);
  const pendingSavedAt = wiped ? 0 : readPendingSyncSavedAt(moduleKey);
  const cachedLocal = wiped
    ? (EMPTY_MODULE_RECORDS as T[])
    : readLocalRecords<T>(moduleKey, EMPTY_MODULE_RECORDS as T[]);
  const pendingIsFresh =
    Boolean(pendingLocal?.length) &&
    pendingSavedAt > 0 &&
    Date.now() - pendingSavedAt < PENDING_EMPTY_REMOTE_MAX_AGE_MS &&
    pendingSavedAt > readLocalWipeEpoch();

  if (rows.length === 0) {
    if (pendingIsFresh && pendingLocal) {
      writeLocalRecords(moduleKey, pendingLocal);
      lastSyncedIdsByModule.set(
        moduleKey,
        pendingLocal.map((row) => row.id),
      );
      queueModuleRecordsSync(moduleKey, pendingLocal);
    } else {
      clearPendingSyncRecords(moduleKey);
      writeLocalRecords(moduleKey, []);
      lastSyncedIdsByModule.set(moduleKey, []);
    }
  } else {
    const merged = mergeRemoteWithLocalOnly(rows, pendingLocal?.length ? pendingLocal : cachedLocal);
    if (!pendingLocal?.length) clearPendingSyncRecords(moduleKey);
    writeLocalRecords(moduleKey, merged);
    lastSyncedIdsByModule.set(
      moduleKey,
      merged.map((row) => row.id),
    );
    if (pendingLocal && pendingLocal.length > 0) {
      queueModuleRecordsSync(moduleKey, merged);
    }
  }
  notifyModuleRecordsUpdated(moduleKey);
}

function queueCoordinatorKeys(keys?: readonly string[]) {
  if (!keys) coordinatorPendingKeys = "all";
  else if (coordinatorPendingKeys !== "all") for (const key of keys) coordinatorPendingKeys.add(key);
}

function hasPendingCoordinatorKeys() {
  return coordinatorPendingKeys === "all" || coordinatorPendingKeys.size > 0;
}

/** Loads the queued keys (see queueCoordinatorKeys); a full load when none were named. */
async function runCoordinatorHydrate(only?: readonly string[]) {
  queueCoordinatorKeys(only);
  if (!isBackendConfigured) return;
  // Root-level modules also mount on login. Wait for session restoration/sign-in.
  const user = getSessionUser();
  if (!user || user.platformOnly) return;
  if (coordinatorInFlight) return; // stays queued; the running load picks it up after
  const pending = coordinatorPendingKeys;
  const registered = [...hydrateRefCounts.keys()];
  const keys = pending === "all" ? registered : registered.filter((key) => pending.has(key));
  if (keys.length === 0) {
    coordinatorPendingKeys = new Set();
    return;
  }

  if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
  if (!isBrowserOnline()) {
    coordinatorHydrated = true;
    coordinatorLoading = false;
    coordinatorError = "Offline mode: using locally saved data. Changes will sync when online.";
    notifyCoordinatorStatus();
    return;
  }
  if (isAuthSyncPaused()) {
    coordinatorHydrated = true;
    coordinatorLoading = false;
    coordinatorError = "Session expired. Sign in again to sync.";
    notifyCoordinatorStatus();
    return;
  }

  coordinatorPendingKeys = new Set();
  coordinatorInFlight = true;
  coordinatorLoading = true;
  notifyCoordinatorStatus();
  try {
    const token = await ensureAccessToken();
    if (!token) {
      coordinatorHydrated = true;
      coordinatorLoading = false;
      coordinatorError = "Session expired. Sign in again to sync.";
      notifyCoordinatorStatus();
      return;
    }
    const wiped = await ensureModuleRecordsWipeApplied();
    const grouped = await loadAllActiveModuleRecords(keys);
    applyingCoordinatorRemote = true;
    for (const key of keys) {
      const rows = ((grouped.get(key) ?? []) as ModuleRecordRow[]).flatMap(
        (row) => recordFromRow<ModuleRecord>(row) ?? [],
      );
      const fallback = (hydrateFallbacks.get(key) ?? EMPTY_MODULE_RECORDS) as ModuleRecord[];
      applyRemoteRowsForKey(key, rows, wiped, fallback);
    }
    if (pending === "all") coordinatorLastFullLoadAt = Date.now();
    coordinatorError = null;
  } catch (error) {
    if (isAuthFailure(error)) {
      pauseAuthSync();
      coordinatorError = "Session expired. Sign in again to sync.";
      if (Date.now() - lastModuleAuthWarnAt > 15_000) {
        lastModuleAuthWarnAt = Date.now();
        console.warn("module_records batch load paused (auth)", error);
      }
    } else {
      console.error("module_records batch load failed", error);
      coordinatorError = error instanceof Error ? error.message : "Module load failed.";
    }
  } finally {
    applyingCoordinatorRemote = false;
    coordinatorHydrated = true;
    coordinatorLoading = false;
    coordinatorInFlight = false;
    notifyCoordinatorStatus();
    if (hasPendingCoordinatorKeys()) void runCoordinatorHydrate([]);
  }
}

/** Debounced load of `keys` (every registered key when omitted). */
function scheduleCoordinatorHydrate(keys?: readonly string[]) {
  queueCoordinatorKeys(keys);
  if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
  if (coordinatorHydrateTimer) window.clearTimeout(coordinatorHydrateTimer);
  coordinatorHydrateTimer = setTimeout(() => {
    coordinatorHydrateTimer = null;
    void runCoordinatorHydrate([]);
  }, coordinatorHydrated ? MODULE_HYDRATE_DEBOUNCE_MS : COORDINATOR_REGISTER_DEBOUNCE_MS);
}

function startModuleRecordsCoordinator() {
  if (coordinatorStarted || typeof window === "undefined") return;
  coordinatorStarted = true;
  let sessionUserId = getSessionUser()?.id ?? null;
  coordinatorSessionUnsub = onSessionChange((user) => {
    const nextUserId = user?.id ?? null;
    if (sessionUserId === nextUserId) return;
    sessionUserId = nextUserId;
    coordinatorHydrated = false;
    coordinatorLoading = false;
    coordinatorError = null;
    notifyCoordinatorStatus();
    if (user && !user.platformOnly) void runCoordinatorHydrate();
  });
  coordinatorOnlineHandler = () => {
    void runCoordinatorHydrate();
  };
  coordinatorVisibleHandler = () => {
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    // Live pushes keep a connected device current: skip the full reload unless it is stale.
    const live = moduleRecordsRealtimeEnabled() && coordinatorRealtimeStatus === "connected";
    if (live && Date.now() - coordinatorLastFullLoadAt < MODULE_REMOTE_SAFETY_REFRESH_MS) {
      // Pushes that arrived while hidden were queued, not loaded.
      if (hasPendingCoordinatorKeys()) scheduleCoordinatorHydrate([]);
      return;
    }
    scheduleCoordinatorHydrate();
  };
  coordinatorRealtimeStatusUnsub = moduleRecordsRealtimeEnabled()
    ? subscribeRealtimeStatus((status) => {
        coordinatorRealtimeStatus = status;
      })
    : null;
  window.addEventListener("online", coordinatorOnlineHandler);
  window.addEventListener("focus", coordinatorVisibleHandler);
  document.addEventListener("visibilitychange", coordinatorVisibleHandler);
  coordinatorPollTimer = window.setInterval(coordinatorVisibleHandler, MODULE_REMOTE_POLL_MS);
  coordinatorRealtimeUnsub = moduleRecordsRealtimeEnabled()
    ? subscribeSharedModuleRecordsRemote((changedKey) => {
        if (changedKey === MODULE_RECORDS_WIPE_MODULE_KEY) {
          cachedRemoteWipeEpoch = null;
          void ensureModuleRecordsWipeApplied().then(() => scheduleCoordinatorHydrate());
          return;
        }
        // Reload only the module that changed, not every mounted module.
        scheduleCoordinatorHydrate(changedKey === "*" ? undefined : [changedKey]);
      })
    : null;
}

function stopModuleRecordsCoordinator() {
  if (!coordinatorStarted || typeof window === "undefined") return;
  coordinatorStarted = false;
  if (coordinatorHydrateTimer) {
    window.clearTimeout(coordinatorHydrateTimer);
    coordinatorHydrateTimer = null;
  }
  if (coordinatorPollTimer != null) {
    window.clearInterval(coordinatorPollTimer);
    coordinatorPollTimer = null;
  }
  if (coordinatorOnlineHandler) {
    window.removeEventListener("online", coordinatorOnlineHandler);
    coordinatorOnlineHandler = null;
  }
  if (coordinatorVisibleHandler) {
    window.removeEventListener("focus", coordinatorVisibleHandler);
    document.removeEventListener("visibilitychange", coordinatorVisibleHandler);
    coordinatorVisibleHandler = null;
  }
  coordinatorRealtimeUnsub?.();
  coordinatorRealtimeUnsub = null;
  coordinatorRealtimeStatusUnsub?.();
  coordinatorRealtimeStatusUnsub = null;
  coordinatorSessionUnsub?.();
  coordinatorSessionUnsub = null;
}

function registerModuleRecordsHydrate(moduleKey: string, fallback: ModuleRecord[]) {
  hydrateFallbacks.set(moduleKey, fallback);
  hydrateRefCounts.set(moduleKey, (hydrateRefCounts.get(moduleKey) ?? 0) + 1);
  startModuleRecordsCoordinator();
  // A newly mounted module loads only itself once the rest are loaded.
  scheduleCoordinatorHydrate(coordinatorHydrated ? [moduleKey] : undefined);
  return () => {
    const next = (hydrateRefCounts.get(moduleKey) ?? 1) - 1;
    if (next <= 0) {
      hydrateRefCounts.delete(moduleKey);
      hydrateFallbacks.delete(moduleKey);
    } else {
      hydrateRefCounts.set(moduleKey, next);
    }
    if (hydrateRefCounts.size === 0) stopModuleRecordsCoordinator();
  };
}

export async function replaceModuleRecords<T extends ModuleRecord>(
  moduleKey: string,
  records: T[],
  options?: { removedIds?: string[] },
) {
  if (!isBackendConfigured) return;

  const nextIds = records.map((record) => record.id);
  const previousIds = lastSyncedIdsByModule.get(moduleKey) ?? [];
  const removedIds =
    options?.removedIds ??
    previousIds.filter((recordId) => !nextIds.includes(recordId));

  // One transaction on the server: upsert in order, deactivate what this client
  // removed. An empty list this client never synced before clears the module.
  await api(`/modules/${encodeURIComponent(moduleKey)}/records`, {
    method: "PUT",
    body: {
      records,
      removedIds: previousIds.length > 0 ? removedIds : [],
      deactivateAll: records.length === 0 && previousIds.length === 0,
    },
  });

  lastSyncedIdsByModule.set(moduleKey, nextIds);
}

async function runSerializedModuleSync<T extends ModuleRecord>(moduleKey: string, records: T[]) {
  const state = getSyncState(moduleKey);
  if (state.inFlight) {
    await state.inFlight.catch(() => undefined);
  }

  state.inFlight = (async () => {
    try {
      const user = getSessionUser();
      if (!user || user.platformOnly) {
        writePendingSyncRecords(moduleKey, records);
        return;
      }
      if (!isBrowserOnline()) {
        throw new Error("Device is offline. Changes are saved locally and will sync when online.");
      }
      if (isAuthSyncPaused()) {
        writePendingSyncRecords(moduleKey, records);
        return;
      }
      const token = await ensureAccessToken();
      if (!token) {
        writePendingSyncRecords(moduleKey, records);
        state.onError?.(new Error("Session expired. Sign in again to sync."));
        return;
      }
      // Check for a remote wipe only after confirming an authenticated session.
      const wiped = await ensureModuleRecordsWipeApplied();
      if (wiped) {
        clearPendingSyncRecords(moduleKey);
        return;
      }
      await replaceModuleRecords(moduleKey, records);
      const pending = readPendingSyncRecords<T>(moduleKey);
      if (!pending || JSON.stringify(pending) === JSON.stringify(records)) {
        clearPendingSyncRecords(moduleKey);
      }
    } catch (error) {
      writePendingSyncRecords(moduleKey, records);
      if (isAuthFailure(error)) {
        pauseAuthSync();
        state.onError?.(new Error("Session expired. Sign in again to sync."));
        const now = Date.now();
        if (now - lastModuleAuthWarnAt > 15_000) {
          lastModuleAuthWarnAt = now;
          console.warn(`${moduleKey} module sync paused (auth)`, error);
        }
        return;
      }
      state.onError?.(error);
      console.error(`${moduleKey} module sync failed`, error);
    }
  })().finally(() => {
    state.inFlight = null;
  });
  await state.inFlight;

  if (state.pending) {
    const next = state.pending as T[];
    state.pending = null;
    await runSerializedModuleSync(moduleKey, next);
  }
}

function queueModuleRecordsSync<T extends ModuleRecord>(
  moduleKey: string,
  records: T[],
  onError?: (error: unknown) => void,
) {
  const state = getSyncState(moduleKey);
  state.pending = records;
  state.onError = onError;
  writePendingSyncRecords(moduleKey, records);
  if (isAuthSyncPaused()) {
    if (state.timer) {
      window.clearTimeout(state.timer);
      state.timer = null;
    }
    onError?.(new Error("Session expired. Sign in again to sync."));
    return;
  }
  if (state.timer) window.clearTimeout(state.timer);
  state.timer = window.setTimeout(() => {
    state.timer = null;
    const payload = state.pending as T[] | null;
    state.pending = null;
    if (!payload) return;
    void runSerializedModuleSync(moduleKey, payload);
  }, MODULE_SYNC_DEBOUNCE_MS) as unknown as ReturnType<typeof setTimeout>;
}

/** Stable empty seed — never pass inline `[]` into hooks that put fallback in effect deps. */
export const EMPTY_MODULE_RECORDS: never[] = [];

function moduleRecordsContentEqual<T extends ModuleRecord>(a: T[], b: T[]): boolean {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  for (let index = 0; index < a.length; index += 1) {
    if (a[index]?.id !== b[index]?.id) return false;
    if (JSON.stringify(a[index]) !== JSON.stringify(b[index])) return false;
  }
  return true;
}

export function useModuleRecords<T extends ModuleRecord>(moduleKey: string, fallback: T[]) {
  // Prefer local cache immediately so cash-up / closings reset dashboards before remote hydrate.
  const [records, setRecordState] = useState<T[]>(() => readLocalRecords(moduleKey, fallback));
  const [loading, setLoading] = useState(() => isBackendConfigured);
  const [backendError, setBackendError] = useState<string | null>(null);
  const hydratedRef = useRef(!isBackendConfigured);
  const applyingRemoteRef = useRef(false);
  // Callers often pass inline `[]` — keep it out of effect deps or hydrate loops forever.
  const fallbackRef = useRef(fallback);
  fallbackRef.current = fallback;

  const setRecordsLocalOnly: StoreSetter<T> = useCallback((update) => {
    setRecordState((prev) => {
      const next = typeof update === "function" ? update(prev) : update;
      if (next === prev || moduleRecordsContentEqual(prev, next)) return prev;
      writeLocalRecords(moduleKey, next);
      return next;
    });
  }, [moduleKey]);

  const syncRecords = useCallback((next: T[]) => {
    if (applyingRemoteRef.current || applyingCoordinatorRemote || !isBackendConfigured) return;
    if (!hydratedRef.current && !coordinatorHydrated) {
      // Wait for remote hydrate. Queuing here refilled an empty DB from old-device cache/seed.
      return;
    }
    queueModuleRecordsSync(moduleKey, next, (error) => {
      const message = error instanceof Error ? error.message : "Module sync failed.";
      setBackendError((prev) => (prev === message ? prev : message));
    });
  }, [moduleKey]);

  const setRecords: StoreSetter<T> = useCallback((update) => {
    let changed = false;
    setRecordState((prev) => {
      const next = typeof update === "function" ? update(prev) : update;
      if (next === prev || moduleRecordsContentEqual(prev, next)) return prev;
      changed = true;
      writeLocalRecords(moduleKey, next);
      syncRecords(next);
      return next;
    });
    // Notify other hook instances in this tab (e.g. cash-up closings → waiter dashboard).
    // Listeners must only setState — never call setRecords — or this loops.
    if (changed) {
      queueMicrotask(() => notifyModuleRecordsUpdated(moduleKey));
    }
  }, [moduleKey, syncRecords]);

  useEffect(() => {
    if (!isBackendConfigured) return;
    const unregister = registerModuleRecordsHydrate(moduleKey, fallbackRef.current);
    function applyStatus() {
      hydratedRef.current = coordinatorHydrated;
      applyingRemoteRef.current = applyingCoordinatorRemote;
      setLoading(getCoordinatorLoading());
      setBackendError(getCoordinatorError());
    }
    applyStatus();
    const unsubscribeStatus = subscribeCoordinatorStatus(applyStatus);
    return () => {
      unsubscribeStatus();
      unregister();
    };
  }, [moduleKey]);

  // Same-tab / cross-tab refresh so cash-up closings reach every dashboard without remount.
  useEffect(() => {
    const eventName = `bl_module_records_updated:${moduleKey}`;
    function refreshFromLocal() {
      if (applyingRemoteRef.current) return;
      const fresh = readLocalRecords<T>(moduleKey, fallbackRef.current);
      // State only — never writeLocal/setRecords from this path (that re-notifies forever).
      setRecordState((prev) => (moduleRecordsContentEqual(prev, fresh) ? prev : fresh));
    }
    function handleStorage(event: StorageEvent) {
      if (event.key === storageKey(moduleKey)) refreshFromLocal();
    }
    window.addEventListener(eventName, refreshFromLocal);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(eventName, refreshFromLocal);
      window.removeEventListener("storage", handleStorage);
    };
  }, [moduleKey]);

  return useMemo(
    () => ({ records, setRecords, setRecordsLocalOnly, loading, backendError }),
    [records, setRecords, setRecordsLocalOnly, loading, backendError],
  );
}

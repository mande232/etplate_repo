/**
 * localStorage writes that never throw. When the browser's quota (~5 MB) is
 * full, space is freed from caches the server can refill, then the write is
 * retried. In-memory state and server sync keep working if it still fails.
 */

const MODULE_CACHE_PREFIX = "bl_module_records_";
const PENDING_SYNC_PREFIX = "bl_module_records_pending_sync_";
/** Server-backed caches that are safe to drop; refetched on the next load. */
const REFILLABLE_KEYS = ["bl_tables", "bl_menu_items", "bl_orders", "bl_sales_records", "bl_payments"];
const MAX_EVICTIONS = 12;

export function isQuotaExceededError(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const value = error as { name?: string; code?: number | string };
  return (
    value.name === "QuotaExceededError" ||
    value.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    value.code === 22 ||
    value.code === 1014
  );
}

function storageEntries() {
  const out: { key: string; size: number }[] = [];
  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (!key) continue;
    out.push({ key, size: (window.localStorage.getItem(key) ?? "").length });
  }
  return out;
}

/** Largest server-refillable cache first, never the key being written. */
function evictionCandidates(exceptKey: string) {
  return storageEntries()
    .filter(
      ({ key }) =>
        key !== exceptKey &&
        !key.startsWith(PENDING_SYNC_PREFIX) &&
        (key.startsWith(MODULE_CACHE_PREFIX) || REFILLABLE_KEYS.includes(key)),
    )
    .sort((a, b) => b.size - a.size)
    .map(({ key }) => key);
}

export function safeSetItem(key: string, value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    if (!isQuotaExceededError(error)) return false;
  }
  try {
    const candidates = evictionCandidates(key).slice(0, MAX_EVICTIONS);
    for (const victim of candidates) {
      window.localStorage.removeItem(victim);
      try {
        window.localStorage.setItem(key, value);
        return true;
      } catch (error) {
        if (!isQuotaExceededError(error)) return false;
      }
    }
  } catch {
    // storage unavailable
  }
  return false;
}

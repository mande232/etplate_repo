/**
 * Keeps one restaurant's cached data away from another on a shared device.
 *
 * Screens cache orders, menus, stock and settings in this browser's storage
 * under fixed keys. When someone signs in to a different restaurant than the
 * last one used here, that cache is cleared (device settings such as theme,
 * language and printer setup are kept) and the app reloads, so nothing from
 * the previous restaurant can be shown or synced into the new one.
 */
import { DEVICE_STORAGE_KEYS, onSessionChange } from "./backend/http.ts";
import { POS_PRINTER_PERSISTED_STORAGE_KEYS } from "./pos-printer.ts";

const LAST_TENANT_KEY = "ep_last_restaurant_id";

function keepKeys() {
  return new Set<string>([...DEVICE_STORAGE_KEYS, ...POS_PRINTER_PERSISTED_STORAGE_KEYS, LAST_TENANT_KEY]);
}

/** Removes every restaurant-owned entry from this browser's storage. */
export function clearRestaurantCache() {
  const keep = keepKeys();
  const storage = window.localStorage;
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (key && !keep.has(key)) keys.push(key);
  }
  for (const key of keys) storage.removeItem(key);
  try {
    window.sessionStorage.clear();
  } catch {
    // ignore
  }
}

let installed = false;

/** Call once at app start (browser only). */
export function installRestaurantSwitchGuard() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  onSessionChange((user) => {
    // Platform accounts load no restaurant data: leave this device's cache alone.
    if (!user?.tenantId || user.platformOnly) return;
    let last: string | null = null;
    try {
      last = window.localStorage.getItem(LAST_TENANT_KEY);
      window.localStorage.setItem(LAST_TENANT_KEY, user.tenantId);
    } catch {
      return;
    }
    // First sign-in on this device (or before this guard existed): adopt as is.
    if (!last || last === user.tenantId) return;
    clearRestaurantCache();
    window.localStorage.setItem(LAST_TENANT_KEY, user.tenantId);
    // In-memory screens still hold the previous restaurant: start fresh.
    window.location.replace("/app");
  });
}

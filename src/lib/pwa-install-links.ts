import { API_URL, getTenantSlug, hasChosenTenant } from "./backend/http";

// Each restaurant installs the app with its own name and logo. The static
// /manifest.webmanifest and /icons/* stay as the generic EthioPlate fallback;
// once the device's restaurant is known, the manifest, iOS home-screen icon
// and tab icon are pointed at that restaurant's install data on the API.

export const TENANT_CHANGED_EVENT = "ep:tenant-changed";

/** Short hash of the logo so icon URLs change (and caches refresh) when it does. */
function logoVersion(logoUrl: string) {
  let hash = 5381;
  for (let i = 0; i < logoUrl.length; i += 1)
    hash = ((hash << 5) + hash + logoUrl.charCodeAt(i)) | 0;
  return (hash >>> 0).toString(36);
}

function setLink(rel: string, href: string, extra: Record<string, string> = {}) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }
  if (link.getAttribute("href") !== href) link.setAttribute("href", href);
  for (const [name, value] of Object.entries(extra)) link.setAttribute(name, value);
}

/** Points install links at this device's restaurant; no-op without an API. */
export function applyRestaurantInstallLinks(logoUrl: string | undefined) {
  if (typeof document === "undefined") return;
  const slug = getTenantSlug();
  // Until this device picks its restaurant, getTenantSlug() is only the build
  // default: show the generic EthioPlate install data, not that restaurant's.
  if (!API_URL || !slug || !hasChosenTenant()) {
    setLink("manifest", "/manifest.webmanifest");
    setLink("apple-touch-icon", "/icons/apple-touch-icon.png", { sizes: "180x180" });
    setLink("icon", "/icons/icon.svg", { type: "image/svg+xml", sizes: "any" });
    return;
  }
  const base = `${API_URL.replace(/\/+$/, "")}/public/${encodeURIComponent(slug)}`;
  const v = logoVersion(logoUrl?.trim() ?? "");
  setLink(
    "manifest",
    `${base}/manifest.webmanifest?origin=${encodeURIComponent(window.location.origin)}&v=${v}`,
  );
  setLink("apple-touch-icon", `${base}/icons/180.png?v=${v}`, { sizes: "180x180" });
  setLink("icon", `${base}/icons/48.png?v=${v}`, { type: "image/png", sizes: "48x48" });
}

export interface RestaurantProfile {
  name: string;
  shortName: string;
  tagline: string;
  logoUrl: string;
  address: string;
  tin: string;
  vatRegNo: string;
  currency: string;
  phone?: string;
  email?: string;
  website?: string;
  defaultLanguage?: string;
  timezone?: string;
  receiptFooter?: string;
}

/**
 * Former built-in logos. They were saved into restaurant profiles as the
 * default, so a stored copy still means "no logo chosen".
 */
const REMOVED_DEFAULT_LOGO_URLS = new Set([
  "https://res.cloudinary.com/djwboszae/image/upload/v1782558349/Picsart_25-05-01_16-26-33-344_dfrbac.jpg",
  "https://res.cloudinary.com/djwboszae/image/upload/v1782221636/TA_qrmf8d.png",
]);

/** The platform (software) name. Each restaurant shows its own name from its profile. */
export const PLATFORM_NAME = "EthioPlate";

/** Used only until a restaurant's own profile (or its platform name) has loaded. */
export const DEFAULT_RESTAURANT_PROFILE: RestaurantProfile = {
  name: "Restaurant",
  shortName: "Restaurant",
  tagline: "POS",
  // No logo unless the restaurant uploads one (Settings → Restaurant).
  logoUrl: "",
  address: "",
  tin: "",
  vatRegNo: "",
  currency: "Ethiopian Birr (ETB)",
};

const PROFILE_STORAGE_KEY = "ep_restaurant_profile";

/** Platform name for page titles, the sign-in screen and the platform admin. */
export const BRAND_NAME = PLATFORM_NAME;
export const BRAND_SHORT_NAME = DEFAULT_RESTAURANT_PROFILE.shortName;
export const BRAND_TAGLINE = DEFAULT_RESTAURANT_PROFILE.tagline;
export const BRAND_ADDRESS = DEFAULT_RESTAURANT_PROFILE.address;
export const BRAND_TIN = DEFAULT_RESTAURANT_PROFILE.tin;
export const BRAND_VAT_REG_NO = DEFAULT_RESTAURANT_PROFILE.vatRegNo;

function resolveLogoUrl(logoUrl?: string) {
  const trimmed = logoUrl?.trim() ?? "";
  return REMOVED_DEFAULT_LOGO_URLS.has(trimmed) ? "" : trimmed;
}

export function normalizeRestaurantProfile(profile: Partial<RestaurantProfile>): RestaurantProfile {
  return {
    name: profile.name?.trim() || DEFAULT_RESTAURANT_PROFILE.name,
    shortName: profile.shortName?.trim() || DEFAULT_RESTAURANT_PROFILE.shortName,
    tagline: profile.tagline?.trim() || DEFAULT_RESTAURANT_PROFILE.tagline,
    logoUrl: resolveLogoUrl(profile.logoUrl),
    address: profile.address?.trim() || DEFAULT_RESTAURANT_PROFILE.address,
    tin: profile.tin?.trim() || DEFAULT_RESTAURANT_PROFILE.tin,
    vatRegNo: profile.vatRegNo?.trim() || DEFAULT_RESTAURANT_PROFILE.vatRegNo,
    currency: profile.currency?.trim() || DEFAULT_RESTAURANT_PROFILE.currency,
    phone: profile.phone?.trim() || undefined,
    email: profile.email?.trim() || undefined,
    website: profile.website?.trim() || undefined,
    defaultLanguage: profile.defaultLanguage?.trim() || undefined,
    timezone: profile.timezone?.trim() || undefined,
    receiptFooter: profile.receiptFooter?.trim() || undefined,
  };
}

export function loadRestaurantProfile(): RestaurantProfile {
  if (typeof window === "undefined") return DEFAULT_RESTAURANT_PROFILE;

  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_RESTAURANT_PROFILE;

    const parsed = JSON.parse(raw) as Partial<RestaurantProfile>;
    const profile = normalizeRestaurantProfile(parsed);
    // Drop a former built-in logo that was stored as the default.
    if (parsed.logoUrl?.trim() !== profile.logoUrl) {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    }
    return profile;
  } catch {
    return DEFAULT_RESTAURANT_PROFILE;
  }
}

export function saveRestaurantProfile(profile: RestaurantProfile) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    PROFILE_STORAGE_KEY,
    JSON.stringify(normalizeRestaurantProfile(profile)),
  );
}

export function clearRestaurantProfile() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PROFILE_STORAGE_KEY);
}

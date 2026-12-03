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

export function normalizeRestaurantProfile(profile: Partial<RestaurantProfile>): RestaurantProfile {
  return {
    name: profile.name?.trim() || DEFAULT_RESTAURANT_PROFILE.name,
    shortName: profile.shortName?.trim() || DEFAULT_RESTAURANT_PROFILE.shortName,
    tagline: profile.tagline?.trim() || DEFAULT_RESTAURANT_PROFILE.tagline,
    logoUrl: profile.logoUrl?.trim() ?? "",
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
    return normalizeRestaurantProfile(parsed);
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

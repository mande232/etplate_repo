import type { ReactNode } from "react";
import * as Icons from "lucide-react";
import { ApiError } from "@/lib/backend/http";
import { useLang } from "@/lib/lang-context";

/** Shared pieces of the platform console (/app/platform/*). */

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  active: boolean;
  createdAt: string;
  staffCount: number;
  adminCount: number;
  lastOrderAt: string | null;
  ordersLast30Days: number;
  paymentsLast30Days: number;
};

export type PlatformNavItem = {
  to:
    | "/app/platform"
    | "/app/platform/restaurants"
    | "/app/platform/admins"
    | "/app/platform/account";
  en: string;
  am: string;
  icon: keyof typeof Icons;
  /** Only platform-only accounts (restaurant accounts change passwords in their restaurant). */
  platformOnly?: boolean;
};

export const PLATFORM_NAV: PlatformNavItem[] = [
  { to: "/app/platform", en: "Overview", am: "አጠቃላይ እይታ", icon: "LayoutDashboard" },
  { to: "/app/platform/restaurants", en: "Restaurants", am: "ምግብ ቤቶች", icon: "Store" },
  { to: "/app/platform/admins", en: "Platform admins", am: "የመድረክ አስተዳዳሪዎች", icon: "ShieldCheck" },
  {
    to: "/app/platform/account",
    en: "My account",
    am: "የእኔ መለያ",
    icon: "UserCog",
    platformOnly: true,
  },
];

/** The overview is active only on itself; the others also on their sub-pages. */
export function isPlatformNavActive(to: PlatformNavItem["to"], path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  return to === "/app/platform" ? clean === to : clean === to || clean.startsWith(`${to}/`);
}

export function useT() {
  const lang = useLang();
  return (en: string, am: string) => (lang === "am" ? am : en);
}

export const errorText = (error: unknown, fallback: string) =>
  error instanceof ApiError ? error.message : error instanceof Error ? error.message : fallback;

export const inputClass =
  "w-full h-10 px-3 rounded-lg border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50";

export const buttonClass =
  "h-9 px-3 rounded-lg border border-border bg-card text-xs inline-flex items-center gap-1.5 hover:bg-surface-2 disabled:opacity-50";

export const primaryButtonClass =
  "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50";

export const signInLink = (slug: string) => `${window.location.origin}/r/${slug}`;

/** "Addis Grill & Lounge" → "addis-grill-lounge" */
export function codeFromName(name: string) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function StatusPill({ active }: { active: boolean }) {
  const t = useT();
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
        active ? "bg-teff/10 text-teff" : "bg-destructive/10 text-destructive"
      }`}
    >
      {active ? <Icons.CircleCheck className="size-3" /> : <Icons.CirclePause className="size-3" />}
      {active ? t("Active", "ንቁ") : t("Suspended", "ታግዷል")}
    </span>
  );
}

export function Loading({ children }: { children?: ReactNode }) {
  const t = useT();
  return (
    <div className="text-sm text-muted-foreground flex items-center gap-2">
      <Icons.Loader2 className="size-4 animate-spin" /> {children ?? t("Loading…", "በመጫን ላይ…")}
    </div>
  );
}

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  const t = useT();
  return (
    <div className="surface-card p-3 sm:p-4 border-destructive/30 text-sm text-destructive flex items-center justify-between gap-3">
      <span>{message}</span>
      <button type="button" onClick={onRetry} className="underline">
        {t("Retry", "እንደገና")}
      </button>
    </div>
  );
}

/** "3 days ago" style, coarse on purpose. */
export function timeAgo(iso: string | null, t: (en: string, am: string) => string) {
  if (!iso) return t("never", "በጭራሽ");
  const minutes = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (minutes < 1) return t("just now", "አሁን");
  if (minutes < 60) return t(`${minutes} min ago`, `ከ${minutes} ደቂቃ በፊት`);
  const hours = Math.round(minutes / 60);
  if (hours < 24) return t(`${hours} h ago`, `ከ${hours} ሰዓት በፊት`);
  const days = Math.round(hours / 24);
  return t(`${days} d ago`, `ከ${days} ቀን በፊት`);
}

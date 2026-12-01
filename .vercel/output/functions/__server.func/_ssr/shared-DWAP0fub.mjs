import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useLang, cX as ApiError } from "./router-Dl6hUJaj.mjs";
import { v as LoaderCircle, ak as CircleCheck, aZ as CirclePause } from "../_libs/lucide-react.mjs";
const PLATFORM_NAV = [
  { to: "/app/platform", en: "Overview", am: "አጠቃላይ እይታ", icon: "LayoutDashboard" },
  { to: "/app/platform/restaurants", en: "Restaurants", am: "ምግብ ቤቶች", icon: "Store" },
  { to: "/app/platform/admins", en: "Platform admins", am: "የመድረክ አስተዳዳሪዎች", icon: "ShieldCheck" },
  { to: "/app/platform/account", en: "My account", am: "የእኔ መለያ", icon: "UserCog", platformOnly: true }
];
function isPlatformNavActive(to, path) {
  const clean = path.replace(/\/+$/, "") || "/";
  return to === "/app/platform" ? clean === to : clean === to || clean.startsWith(`${to}/`);
}
function useT() {
  const lang = useLang();
  return (en, am) => lang === "am" ? am : en;
}
const errorText = (error, fallback) => error instanceof ApiError ? error.message : error instanceof Error ? error.message : fallback;
const inputClass = "w-full h-10 px-3 rounded-lg border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50";
const buttonClass = "h-9 px-3 rounded-lg border border-border bg-card text-xs inline-flex items-center gap-1.5 hover:bg-surface-2 disabled:opacity-50";
const primaryButtonClass = "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50";
const signInLink = (slug) => `${window.location.origin}/r/${slug}`;
function codeFromName(name) {
  return name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
}
function StatusPill({ active }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${active ? "bg-teff/10 text-teff" : "bg-destructive/10 text-destructive"}`,
      children: [
        active ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePause, { className: "size-3" }),
        active ? t("Active", "ንቁ") : t("Suspended", "ታግዷል")
      ]
    }
  );
}
function Loading({ children }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }),
    " ",
    children ?? t("Loading…", "በመጫን ላይ…")
  ] });
}
function LoadError({ message, onRetry }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card p-3 sm:p-4 border-destructive/30 text-sm text-destructive flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: message }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onRetry, className: "underline", children: t("Retry", "እንደገና") })
  ] });
}
function timeAgo(iso, t) {
  if (!iso) return t("never", "በጭራሽ");
  const minutes = Math.round((Date.now() - Date.parse(iso)) / 6e4);
  if (minutes < 1) return t("just now", "አሁን");
  if (minutes < 60) return t(`${minutes} min ago`, `ከ${minutes} ደቂቃ በፊት`);
  const hours = Math.round(minutes / 60);
  if (hours < 24) return t(`${hours} h ago`, `ከ${hours} ሰዓት በፊት`);
  const days = Math.round(hours / 24);
  return t(`${days} d ago`, `ከ${days} ቀን በፊት`);
}
export {
  LoadError as L,
  PLATFORM_NAV as P,
  StatusPill as S,
  Loading as a,
  inputClass as b,
  codeFromName as c,
  buttonClass as d,
  errorText as e,
  isPlatformNavActive as i,
  primaryButtonClass as p,
  signInLink as s,
  timeAgo as t,
  useT as u
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, r as loadRestaurantProfile, a as useLang, b as useSetLang, t as getTenantSlug, v as hasChosenTenant, w as lookupRestaurant, B as BRAND_NAME, x as normalizeTenantSlug, y as setTenantSlug } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { Z as Sun, _ as Moon, a6 as Store, Q as CircleAlert, v as LoaderCircle, a7 as ArrowRight, O as Lock, m as EyeOff, E as Eye, V as LogIn } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/react-day-picker.mjs";
import "../_libs/date-fns__tz.mjs";
import "../_libs/date-fns.mjs";
const PARTICLES = Array.from({
  length: 18
}, (_, i) => ({
  id: i,
  size: 3 + i % 5 * 2,
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  delay: i * 0.4 % 4,
  duration: 6 + i % 4 * 2
}));
function LoginPage() {
  const {
    signInWithPasswordOnly,
    loading
  } = useAuth();
  const navigate = useNavigate();
  const [restaurantProfile, setRestaurantProfile] = reactExports.useState(() => loadRestaurantProfile());
  const lang = useLang();
  const setLang = useSetLang();
  const [dark, setDark] = reactExports.useState(false);
  const [preferencesReady, setPreferencesReady] = reactExports.useState(false);
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [showPwd, setShowPwd] = reactExports.useState(false);
  const [shake, setShake] = reactExports.useState(false);
  const [mounted, setMounted] = reactExports.useState(false);
  const [restaurantCode, setRestaurantCode] = reactExports.useState(null);
  const [changingRestaurant, setChangingRestaurant] = reactExports.useState(false);
  const [codeInput, setCodeInput] = reactExports.useState("");
  const [codeError, setCodeError] = reactExports.useState("");
  const [checkingCode, setCheckingCode] = reactExports.useState(false);
  const t = (en, am) => lang === "am" ? am : en;
  reactExports.useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const nextDark = savedTheme === "dark" || !savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    setPreferencesReady(true);
    requestAnimationFrame(() => setMounted(true));
  }, []);
  reactExports.useEffect(() => {
    const code = getTenantSlug();
    setRestaurantCode(code);
    setCodeInput(code);
    if (!hasChosenTenant()) setChangingRestaurant(true);
    void lookupRestaurant(code).then((found) => {
      if (found) setRestaurantProfile(found.profile);
      else setChangingRestaurant(true);
    }).catch((err) => console.warn("Failed to load restaurant profile", err));
  }, []);
  async function handleRestaurantCode(e) {
    e.preventDefault();
    const code = normalizeTenantSlug(codeInput);
    if (!code) {
      setCodeError(t("Enter your restaurant code (letters, digits and dashes).", "የምግብ ቤት ኮድ ያስገቡ።"));
      return;
    }
    setCheckingCode(true);
    try {
      const found = await lookupRestaurant(code);
      if (!found) {
        setCodeError(t("No restaurant uses that code.", "በዚህ ኮድ ምግብ ቤት አልተገኘም።"));
        return;
      }
      setTenantSlug(found.slug);
      setRestaurantCode(found.slug);
      setRestaurantProfile(found.profile);
      setChangingRestaurant(false);
      setCodeError("");
      setError("");
    } catch {
      setCodeError(t("Could not reach the server. Try again.", "ከአገልጋዩ ጋር መገናኘት አልተቻለም።"));
    } finally {
      setCheckingCode(false);
    }
  }
  reactExports.useEffect(() => {
    if (!preferencesReady) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark, preferencesReady]);
  async function handleLogin(e) {
    e.preventDefault();
    if (!password.trim()) {
      triggerError(t("Enter your password.", "የይለፍ ቃል ያስገቡ።"));
      return;
    }
    const result = await signInWithPasswordOnly(password);
    if (!result.ok) {
      triggerError(result.error);
      return;
    }
    navigate({
      to: "/app"
    });
  }
  function triggerError(msg) {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 600);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,color-mix(in_oklab,var(--ember)_18%,transparent)_0%,transparent_55%),radial-gradient(ellipse_at_80%_80%,oklch(0.45_0.12_150/0.15)_0%,transparent_55%),radial-gradient(ellipse_at_60%_10%,oklch(0.78_0.14_80/0.12)_0%,transparent_45%)] dark:bg-[radial-gradient(ellipse_at_20%_20%,color-mix(in_oklab,var(--ember)_22%,transparent)_0%,transparent_55%),radial-gradient(ellipse_at_80%_80%,oklch(0.62_0.14_150/0.18)_0%,transparent_55%)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      background: "var(--color-background)",
      opacity: 0.7
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: PARTICLES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute rounded-full bg-ember/20 dark:bg-ember/15", style: {
      width: p.size,
      height: p.size,
      left: `${p.x}%`,
      top: `${p.y}%`,
      animation: `loginFloat ${p.duration}s ${p.delay}s ease-in-out infinite alternate`
    } }, p.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 right-4 flex items-center gap-2 z-10", style: {
      opacity: mounted ? 1 : 0,
      transform: mounted ? "translateY(0)" : "translateY(-12px)",
      transition: "opacity 0.5s 0.1s, transform 0.5s 0.1s"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-xl border border-border/60 p-0.5 bg-card/80 backdrop-blur-sm text-xs shadow-sm", children: ["en", "am"].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setLang(l), className: `min-w-10 h-8 px-2.5 rounded-lg font-medium touch-manipulation transition-all duration-200 ${lang === l ? "bg-ember text-ember-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`, children: l === "en" ? "EN" : "አማ" }, l)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDark((d) => !d), className: "size-9 grid place-items-center rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm hover:bg-surface-2 touch-manipulation transition-all duration-200 shadow-sm", "aria-label": dark ? t("Light mode", "ብርሃን") : t("Dark mode", "ጨለማ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
        display: "inline-flex",
        transition: "transform 0.4s, opacity 0.3s",
        transform: dark ? "rotate(0deg)" : "rotate(-90deg)"
      }, children: dark ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "size-4" }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-[380px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 mb-8", style: {
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0) scale(1)" : "translateY(24px) scale(0.95)",
        transition: "opacity 0.6s 0.05s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s 0.05s cubic-bezier(0.34,1.56,0.64,1)"
      }, children: [
        !changingRestaurant && restaurantProfile.logoUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-3xl bg-ember/20 blur-xl scale-110 animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: restaurantProfile.logoUrl, alt: `${restaurantProfile.name} logo`, className: "relative size-24 rounded-3xl object-cover border-2 border-white/20 shadow-[0_8px_32px_-8px_color-mix(in_oklab,var(--ember)_50%,transparent)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold tracking-tight", children: changingRestaurant ? BRAND_NAME : restaurantProfile.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 tracking-widest uppercase", children: t("Point of Sale", "የሽያጭ ስርዓት") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: {
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.6s 0.18s ease-out, transform 0.6s 0.18s ease-out"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-px rounded-2xl bg-gradient-to-br from-ember/30 via-transparent to-teff/20 opacity-60 blur-sm pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative bg-card/90 backdrop-blur-xl border border-border/60 rounded-2xl shadow-[0_24px_64px_-16px_oklch(0.2_0.04_60/0.2)] p-7", children: changingRestaurant ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-7 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold leading-tight", children: t("Find your restaurant", "ምግብ ቤትዎን ያግኙ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: t("Enter the restaurant code from your manager. This device remembers it.", "ከአስተዳዳሪዎ የተሰጠዎትን የምግብ ቤት ኮድ ያስገቡ። መሣሪያው ያስታውሰዋል።") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRestaurantCode, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground tracking-wide uppercase", htmlFor: "restaurant-code", children: t("Restaurant code", "የምግብ ቤት ኮድ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "restaurant-code", value: codeInput, onChange: (e) => {
                  setCodeInput(e.target.value);
                  setCodeError("");
                }, placeholder: "addis-grill", className: `w-full h-12 pl-10 pr-3 rounded-xl border bg-surface/60 text-sm lowercase focus:outline-none focus:ring-2 transition-all duration-200 ${codeError ? "border-destructive/60 focus:ring-destructive/25" : "border-border focus:ring-ember/25 focus:border-ember/50"}`, autoFocus: true, autoCapitalize: "none", autoCorrect: "off", spellCheck: false, enterKeyHint: "next" })
              ] })
            ] }),
            codeError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 rounded-xl bg-destructive/8 border border-destructive/25 px-3.5 py-3 text-sm text-destructive", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "size-4 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: codeError })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: checkingCode || !codeInput.trim(), className: "w-full h-12 rounded-xl bg-ember text-ember-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 touch-manipulation transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.98]", children: [
              checkingCode ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" }),
              t("Continue", "ቀጥል")
            ] }),
            restaurantCode && hasChosenTenant() && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
              setChangingRestaurant(false);
              setCodeInput(restaurantCode);
              setCodeError("");
            }, className: "w-full text-xs text-muted-foreground hover:text-foreground", children: t("Back to sign-in", "ወደ መግቢያ ተመለስ") })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-7 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold leading-tight", children: t("Welcome back", "እንኳን ደህና መጡ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground tracking-wide uppercase", htmlFor: "pwd", children: t("Password", "የይለፍ ቃል") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-2", style: shake ? {
                animation: "loginShake 0.5s ease-in-out"
              } : {}, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 rounded-xl transition-all duration-300 pointer-events-none ${error ? "shadow-[0_0_0_2px_oklch(0.55_0.22_27/0.4)]" : "shadow-none"}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none z-10" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "pwd", type: showPwd ? "text" : "password", value: password, onChange: (e) => {
                  setPassword(e.target.value);
                  setError("");
                }, placeholder: t("Enter your password", "የይለፍ ቃልዎን ያስገቡ"), className: `w-full h-12 pl-10 pr-12 rounded-xl border bg-surface/60 text-sm focus:outline-none focus:ring-2 transition-all duration-200 ${error ? "border-destructive/60 focus:ring-destructive/25" : "border-border focus:ring-ember/25 focus:border-ember/50"}`, autoFocus: true, autoComplete: "current-password", enterKeyHint: "go" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowPwd((v) => !v), className: "absolute right-1 top-1/2 -translate-y-1/2 size-10 grid place-items-center rounded-lg text-muted-foreground hover:text-foreground touch-manipulation transition-colors", "aria-label": showPwd ? t("Hide", "ደብቅ") : t("Show", "አሳይ"), children: showPwd ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-4" }) })
              ] })
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 rounded-xl bg-destructive/8 border border-destructive/25 px-3.5 py-3 text-sm text-destructive", style: {
              animation: "loginFadeIn 0.3s ease-out"
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "size-4 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: loading || !password.trim(), className: "relative w-full h-12 rounded-xl bg-ember text-ember-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 touch-manipulation transition-all duration-200 overflow-hidden mt-1 disabled:opacity-40 disabled:cursor-not-allowed group hover:opacity-90 active:scale-[0.98]", style: {
              boxShadow: "0 4px 20px -4px color-mix(in oklab, var(--ember) 50%, transparent)"
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" }),
              loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "size-4 transition-transform duration-200 group-hover:translate-x-0.5" }),
              t("Sign in", "ይግቡ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "size-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: restaurantCode }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
              setChangingRestaurant(true);
              setCodeError("");
            }, className: "font-medium text-foreground/80 underline-offset-2 hover:underline", children: t("Change restaurant", "ምግብ ቤት ቀይር") })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground/60 mt-6", style: {
        opacity: mounted ? 1 : 0,
        transition: "opacity 0.6s 0.4s"
      }, children: t(`Powered by ${BRAND_NAME}`, `በ${BRAND_NAME} የቀረበ`) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes loginFloat {
          0%   { transform: translateY(0px) scale(1); opacity: 0.4; }
          100% { transform: translateY(-22px) scale(1.15); opacity: 0.15; }
        }
        @keyframes loginShake {
          0%,100% { transform: translateX(0); }
          18%     { transform: translateX(-7px); }
          36%     { transform: translateX(7px); }
          54%     { transform: translateX(-5px); }
          72%     { transform: translateX(5px); }
          90%     { transform: translateX(-2px); }
        }
        @keyframes loginFadeIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      ` })
  ] });
}
export {
  LoginPage as component
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, a as useLang, b as useSetLang, B as BRAND_NAME } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { M as Building2, N as Mail, O as Lock, m as EyeOff, E as Eye, Q as CircleAlert, v as LoaderCircle, V as LogIn } from "../_libs/lucide-react.mjs";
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
function AdminSignIn() {
  const {
    user,
    loading,
    signInWithPassword,
    logout
  } = useAuth();
  const navigate = useNavigate();
  const lang = useLang();
  const setLang = useSetLang();
  const t = (en, am) => lang === "am" ? am : en;
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPwd, setShowPwd] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved === "dark" || !saved && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  }, []);
  reactExports.useEffect(() => {
    if (!loading && user?.platformAdmin) void navigate({
      to: "/app/platform",
      replace: true
    });
  }, [loading, navigate, user]);
  async function submit(e) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError(t("Enter your email and password.", "ኢሜይልዎን እና የይለፍ ቃልዎን ያስገቡ።"));
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const result = await signInWithPassword(email.trim(), password);
      if (!result.ok) {
        setError(t("Incorrect email or password.", "ኢሜይል ወይም የይለፍ ቃል ትክክል አይደለም።"));
        return;
      }
      if (!result.user.platformAdmin) {
        logout();
        setError(t("This account is not a platform administrator. Restaurant staff sign in on the restaurant sign-in page.", "ይህ መለያ የመድረክ አስተዳዳሪ አይደለም። የምግብ ቤት ሰራተኞች በምግብ ቤት መግቢያ ገጽ ይግቡ።"));
        return;
      }
      await navigate({
        to: "/app/platform",
        replace: true
      });
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-dvh min-h-screen bg-background flex flex-col items-center justify-center px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4 flex rounded-xl border border-border/60 p-0.5 bg-card text-xs shadow-sm", children: ["en", "am"].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setLang(l), className: `min-w-10 h-8 px-2.5 rounded-lg font-medium ${lang === l ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:text-foreground"}`, children: l === "en" ? "EN" : "አማ" }, l)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[380px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 mb-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-2xl bg-primary text-primary-foreground grid place-items-center shadow-[var(--shadow-lift)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "size-6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold tracking-tight", children: BRAND_NAME }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 tracking-widest uppercase", children: t("Platform administration", "የመድረክ አስተዳደር") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl shadow-[var(--shadow-lift)] p-7", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "admin-email", className: "text-xs font-semibold text-muted-foreground tracking-wide uppercase", children: t("Email", "ኢሜይል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "admin-email", type: "email", autoComplete: "username", autoFocus: true, value: email, onChange: (e) => {
              setEmail(e.target.value);
              setError("");
            }, className: "w-full h-12 pl-10 pr-3 rounded-xl border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "admin-password", className: "text-xs font-semibold text-muted-foreground tracking-wide uppercase", children: t("Password", "የይለፍ ቃል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "admin-password", type: showPwd ? "text" : "password", autoComplete: "current-password", value: password, onChange: (e) => {
              setPassword(e.target.value);
              setError("");
            }, className: "w-full h-12 pl-10 pr-12 rounded-xl border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowPwd((v) => !v), className: "absolute right-1 top-1/2 -translate-y-1/2 size-10 grid place-items-center rounded-lg text-muted-foreground hover:text-foreground", "aria-label": showPwd ? t("Hide", "ደብቅ") : t("Show", "አሳይ"), children: showPwd ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-4" }) })
          ] })
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", className: "flex items-start gap-2.5 rounded-xl bg-destructive/8 border border-destructive/25 px-3.5 py-3 text-sm text-destructive", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "size-4 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: submitting, className: "w-full h-12 rounded-xl bg-ember text-ember-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 hover:opacity-90", children: [
          submitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "size-4" }),
          t("Sign in", "ይግቡ")
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-center text-xs text-muted-foreground", children: [
        t("Restaurant staff?", "የምግብ ቤት ሰራተኛ?"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "font-medium text-foreground/80 underline-offset-2 hover:underline", children: t("Restaurant sign-in", "የምግብ ቤት መግቢያ") })
      ] })
    ] })
  ] });
}
export {
  AdminSignIn as component
};

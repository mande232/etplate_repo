import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth, eh as api, P as PageHeader, O as Card, ak as formatDateTime$1 } from "./router-Dl6hUJaj.mjs";
import { u as useT, e as errorText, p as primaryButtonClass, b as inputClass, L as LoadError, a as Loading, t as timeAgo } from "./shared-DWAP0fub.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { X, ah as UserPlus, v as LoaderCircle, aC as ShieldCheck, bm as UserMinus } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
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
const emptyForm = {
  name: "",
  email: "",
  password: ""
};
function PlatformAdminsPage() {
  const {
    user
  } = useAuth();
  const t = useT();
  const [admins, setAdmins] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [adding, setAdding] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(emptyForm);
  const [busy, setBusy] = reactExports.useState(null);
  const load = reactExports.useCallback(async () => {
    try {
      setAdmins((await api("/platform/admins")).admins);
      setError("");
    } catch (e) {
      setError(errorText(e, "Could not load platform administrators."));
    }
  }, []);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  async function add(e) {
    e.preventDefault();
    setBusy("new");
    try {
      const created = await api("/platform/admins", {
        method: "POST",
        body: {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password
        }
      });
      setAdmins((prev) => [...prev ?? [], created]);
      setForm(emptyForm);
      setAdding(false);
      toast.success(t(`${created.email} can now sign in at /admin`, `${created.email} አሁን በ/admin መግባት ይችላሉ`));
    } catch (err) {
      toast.error(errorText(err, "Could not add the administrator."));
    } finally {
      setBusy(null);
    }
  }
  async function remove(a) {
    const message = a.platformOnly ? t(`Remove ${a.name}? Their platform account is deactivated and signed out at once.`, `${a.name} ይወገዱ? የመድረክ መለያቸው ወዲያው ይቦዝናል።`) : t(`Remove platform access from ${a.name}? They keep their role in ${a.restaurant?.name ?? "their restaurant"}.`, `ከ${a.name} የመድረክ ፈቃድ ይወገድ? በምግብ ቤታቸው ያላቸው ሚና ይቀራል።`);
    if (!window.confirm(message)) return;
    setBusy(a.id);
    try {
      await api(`/platform/admins/${a.id}`, {
        method: "DELETE"
      });
      setAdmins((prev) => (prev ?? []).filter((x) => x.id !== a.id));
      toast.success(t(`${a.name} removed`, `${a.name} ተወግደዋል`));
    } catch (err) {
      toast.error(errorText(err, "Could not remove the administrator."));
    } finally {
      setBusy(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Platform admins", "የመድረክ አስተዳዳሪዎች"), subtitle: t("People who can manage every restaurant", "ሁሉንም ምግብ ቤቶች ማስተዳደር የሚችሉ"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setAdding((v) => !v), className: primaryButtonClass, children: [
      adding ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
      adding ? t("Cancel", "ሰርዝ") : t("Add platform admin", "የመድረክ አስተዳዳሪ ጨምር")
    ] }) }),
    adding && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: add, className: "grid gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("Creates a platform account. It signs in at /admin with this email and password and belongs to no restaurant.", "የመድረክ መለያ ይፈጥራል። በ/admin በዚህ ኢሜይል እና የይለፍ ቃል ይገባል።") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Full name", "ሙሉ ስም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, autoFocus: true, className: inputClass, value: form.name, onChange: (e) => setForm((f) => ({
            ...f,
            name: e.target.value
          })) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Email", "ኢሜይል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", className: inputClass, value: form.email, onChange: (e) => setForm((f) => ({
            ...f,
            email: e.target.value
          })) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Password (min 8)", "የይለፍ ቃል (ቢያንስ 8)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, minLength: 8, type: "password", autoComplete: "new-password", className: inputClass, value: form.password, onChange: (e) => setForm((f) => ({
            ...f,
            password: e.target.value
          })) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: busy === "new", className: primaryButtonClass, children: [
        busy === "new" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
        t("Create platform admin", "የመድረክ አስተዳዳሪ ፍጠር")
      ] }) })
    ] }) }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadError, { message: error, onRetry: () => void load() }),
    admins === null && !error ? /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: (admins ?? []).map((a) => {
      const you = a.id === user?.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-col sm:flex-row sm:items-center gap-2 px-4 py-3 ${a.active ? "" : "opacity-60"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-full bg-primary/10 text-primary grid place-items-center text-sm font-semibold shrink-0", children: a.name.slice(0, 1).toUpperCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: a.name }),
            you && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground", children: t("You", "እርስዎ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] px-2 py-0.5 rounded-full bg-surface-2 text-muted-foreground", children: a.platformOnly ? t("Platform account", "የመድረክ መለያ") : t(`Staff of ${a.restaurant?.name}`, `የ${a.restaurant?.name} ሰራተኛ`) }),
            !a.active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: t("inactive", "ንቁ ያልሆነ") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-0.5 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: a.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { title: a.lastSignInAt ? formatDateTime$1(a.lastSignInAt) : void 0, children: [
              t("Last sign-in", "መጨረሻ የገባበት"),
              ": ",
              timeAgo(a.lastSignInAt, t)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              t("Since", "ከ"),
              " ",
              formatDateTime$1(a.grantedAt)
            ] })
          ] })
        ] }),
        !you && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: busy === a.id, onClick: () => void remove(a), className: "h-9 px-3 rounded-lg border border-destructive/30 text-destructive text-xs inline-flex items-center gap-1.5 hover:bg-destructive/5 disabled:opacity-50 self-start sm:self-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "size-3.5" }),
          " ",
          t("Remove", "አስወግድ")
        ] })
      ] }, a.id);
    }) }) })
  ] });
}
export {
  PlatformAdminsPage as component
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth, O as Card, P as PageHeader, eh as api } from "./router-Dl6hUJaj.mjs";
import { u as useT, p as primaryButtonClass, e as errorText, b as inputClass } from "./shared-DWAP0fub.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { aC as ShieldCheck, v as LoaderCircle, bc as KeyRound } from "../_libs/lucide-react.mjs";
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
const empty = {
  current: "",
  next: "",
  confirm: ""
};
function AccountPage() {
  const {
    user,
    signInWithPassword
  } = useAuth();
  const t = useT();
  const [form, setForm] = reactExports.useState(empty);
  const [saving, setSaving] = reactExports.useState(false);
  const [show, setShow] = reactExports.useState(false);
  if (!user) return null;
  if (!user.platformOnly) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "max-w-lg text-sm text-muted-foreground", children: t("This account belongs to a restaurant. Change its password from that restaurant's Staff page.", "ይህ መለያ የምግብ ቤት ነው። የይለፍ ቃሉን ከምግብ ቤቱ የሰራተኞች ገጽ ይቀይሩ።") });
  }
  async function changePassword(e) {
    e.preventDefault();
    if (form.next !== form.confirm) {
      toast.error(t("The new passwords do not match.", "አዲሶቹ የይለፍ ቃሎች አይመሳሰሉም።"));
      return;
    }
    setSaving(true);
    try {
      await api("/platform/me/password", {
        method: "POST",
        body: {
          currentPassword: form.current,
          password: form.next
        }
      });
      if (user?.email) await signInWithPassword(user.email, form.next);
      setForm(empty);
      toast.success(t("Password changed. Other devices were signed out.", "የይለፍ ቃል ተቀይሯል። ሌሎች መሣሪያዎች ወጥተዋል።"));
    } catch (err) {
      toast.error(errorText(err, "Could not change the password."));
    } finally {
      setSaving(false);
    }
  }
  const field = (key, label, autoComplete) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, minLength: key === "current" ? 1 : 8, type: show ? "text" : "password", autoComplete, className: inputClass, value: form[key], onChange: (e) => setForm((f) => ({
      ...f,
      [key]: e.target.value
    })) })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("My account", "የእኔ መለያ"), subtitle: t("Your platform sign-in", "የመድረክ መግቢያዎ") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-11 rounded-full bg-primary text-primary-foreground grid place-items-center font-semibold", children: user.name.slice(0, 1).toUpperCase() }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: user.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground truncate", children: user.email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-[11px] px-2 py-0.5 rounded-full bg-ember/10 text-ember inline-flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3" }),
        " ",
        t("Platform administrator", "የመድረክ አስተዳዳሪ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: changePassword, className: "grid gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Change password", "የይለፍ ቃል ቀይር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("At least 8 characters. Your other devices are signed out.", "ቢያንስ 8 ቁምፊዎች። ሌሎች መሣሪያዎችዎ ይወጣሉ።") })
      ] }),
      field("current", t("Current password", "የአሁኑ የይለፍ ቃል"), "current-password"),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
        field("next", t("New password", "አዲስ የይለፍ ቃል"), "new-password"),
        field("confirm", t("Repeat new password", "አዲሱን ይድገሙ"), "new-password")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: show, onChange: (e) => setShow(e.target.checked) }),
          t("Show passwords", "የይለፍ ቃሎችን አሳይ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: saving, className: primaryButtonClass, children: [
          saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "size-4" }),
          t("Change password", "የይለፍ ቃል ቀይር")
        ] })
      ] })
    ] }) })
  ] });
}
export {
  AccountPage as component
};

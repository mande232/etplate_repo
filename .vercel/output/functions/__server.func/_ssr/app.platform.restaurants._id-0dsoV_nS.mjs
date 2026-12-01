import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link$1 } from "../_libs/tanstack__react-router.mjs";
import { ej as Route, u as useAuth, eh as api, ak as formatDateTime$1, N as Stat, X as formatETB, O as Card } from "./router-Dl6hUJaj.mjs";
import { u as useT, e as errorText, L as LoadError, a as Loading, b as inputClass, p as primaryButtonClass, S as StatusPill, d as buttonClass, s as signInLink, t as timeAgo } from "./shared-DWAP0fub.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { bo as Link, al as ExternalLink, t as Pencil, aZ as CirclePause, bp as CirclePlay, ah as UserPlus, X, bc as KeyRound, J as ChevronLeft } from "../_libs/lucide-react.mjs";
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
function RestaurantPage() {
  const {
    id
  } = Route.useParams();
  const {
    user
  } = useAuth();
  const t = useT();
  const [detail, setDetail] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [renaming, setRenaming] = reactExports.useState(null);
  const [addingAdmin, setAddingAdmin] = reactExports.useState(null);
  const [resetting, setResetting] = reactExports.useState(null);
  const [showInactive, setShowInactive] = reactExports.useState(false);
  const [staffQuery, setStaffQuery] = reactExports.useState("");
  const load = reactExports.useCallback(async () => {
    try {
      setDetail(await api(`/platform/restaurants/${id}`));
      setError("");
    } catch (e) {
      setError(errorText(e, "Could not load the restaurant."));
    }
  }, [id]);
  reactExports.useEffect(() => {
    setDetail(null);
    void load();
  }, [load]);
  const back = /* @__PURE__ */ jsxRuntimeExports.jsxs(Link$1, { to: "/app/platform/restaurants", className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }),
    " ",
    t("All restaurants", "ሁሉም ምግብ ቤቶች")
  ] });
  if (error) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    back,
    /* @__PURE__ */ jsxRuntimeExports.jsx(LoadError, { message: error, onRetry: () => void load() })
  ] });
  if (!detail) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    back,
    /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, {})
  ] });
  const r = detail.restaurant;
  const own = r.slug === user?.tenantSlug;
  const q = staffQuery.trim().toLowerCase();
  const staff = detail.staff.filter((s) => (showInactive || s.active) && (!q || s.name.toLowerCase().includes(q) || (s.email ?? "").toLowerCase().includes(q) || s.role.toLowerCase().includes(q)));
  const inactiveCount = detail.staff.filter((s) => !s.active).length;
  async function patch(body) {
    setBusy(true);
    try {
      const updated = await api(`/platform/restaurants/${id}`, {
        method: "PATCH",
        body
      });
      setDetail((d) => d ? {
        ...d,
        restaurant: updated
      } : d);
      return true;
    } catch (e) {
      toast.error(errorText(e, "Could not save the change."));
      return false;
    } finally {
      setBusy(false);
    }
  }
  async function toggleActive() {
    if (r.active && !window.confirm(t(`Suspend ${r.name}? Its staff are signed out at once and cannot sign in, and its guest menu goes offline. Nothing is deleted; you can reactivate it later.`, `${r.name} ይታገድ? ሰራተኞቹ ወዲያው ይወጣሉ። ምንም አይሰረዝም፤ በኋላ ማንቃት ይቻላል።`))) {
      return;
    }
    if (await patch({
      active: !r.active
    })) {
      toast.success(r.active ? t(`${r.name} suspended`, `${r.name} ታግዷል`) : t(`${r.name} reactivated`, `${r.name} ነቅቷል`));
    }
  }
  async function saveRename(e) {
    e.preventDefault();
    if (!renaming?.trim()) return;
    if (await patch({
      name: renaming.trim()
    })) {
      setRenaming(null);
      toast.success(t("Renamed", "ስም ተቀይሯል"));
    }
  }
  async function saveAdmin(e) {
    e.preventDefault();
    if (!addingAdmin) return;
    setBusy(true);
    try {
      await api(`/platform/restaurants/${id}/admins`, {
        method: "POST",
        body: {
          name: addingAdmin.name.trim(),
          email: addingAdmin.email.trim(),
          password: addingAdmin.password
        }
      });
      toast.success(t(`Administrator ${addingAdmin.email} added`, `አስተዳዳሪ ${addingAdmin.email} ታክሏል`));
      setAddingAdmin(null);
      await load();
    } catch (err) {
      toast.error(errorText(err, "Could not add the administrator."));
    } finally {
      setBusy(false);
    }
  }
  async function resetPassword(e) {
    e.preventDefault();
    if (!resetting) return;
    setBusy(true);
    try {
      await api(`/platform/restaurants/${id}/staff/${resetting.userId}/password`, {
        method: "POST",
        body: {
          password: resetting.password
        }
      });
      toast.success(t("Password changed. They were signed out on every device.", "የይለፍ ቃል ተቀይሯል። ከሁሉም መሣሪያዎች ወጥተዋል።"));
      setResetting(null);
    } catch (err) {
      toast.error(errorText(err, "Could not change the password."));
    } finally {
      setBusy(false);
    }
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(signInLink(r.slug));
      toast.success(t("Sign-in link copied", "የመግቢያ ሊንክ ተቀድቷል"));
    } catch {
      toast.message(signInLink(r.slug));
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    back,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row lg:items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        renaming !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: saveRename, className: "flex gap-2 max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, "aria-label": t("Restaurant name", "የምግብ ቤት ስም"), className: inputClass, value: renaming, onChange: (e) => setRenaming(e.target.value) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: primaryButtonClass, children: t("Save", "አስቀምጥ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRenaming(null), className: "h-10 px-3 rounded-lg border border-border text-sm", children: t("Cancel", "ሰርዝ") })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl sm:text-2xl font-semibold", children: r.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusPill, { active: r.active }),
          own && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground", children: t("Your restaurant", "የእርስዎ ምግብ ቤት") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: r.slug }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Joined", "የተቀላቀለበት"),
            ": ",
            formatDateTime$1(r.createdAt)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Last order", "የመጨረሻ ትዕዛዝ"),
            ": ",
            r.lastOrderAt ? formatDateTime$1(r.lastOrderAt) : t("none yet", "እስካሁን የለም")
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void copyLink(), className: buttonClass, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "size-3.5" }),
          " ",
          t("Sign-in link", "የመግቢያ ሊንክ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: signInLink(r.slug), target: "_blank", rel: "noreferrer", className: buttonClass, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-3.5" }),
          " ",
          t("Open sign-in", "መግቢያ ክፈት")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setRenaming(r.name), className: buttonClass, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" }),
          " ",
          t("Rename", "ስም ቀይር")
        ] }),
        !own && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: busy, onClick: () => void toggleActive(), className: `h-9 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 disabled:opacity-50 ${r.active ? "border border-destructive/30 text-destructive hover:bg-destructive/5" : "bg-teff text-teff-foreground hover:opacity-90"}`, children: [
          r.active ? /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePause, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "size-3.5" }),
          r.active ? t("Suspend", "አግድ") : t("Reactivate", "አንቃ")
        ] })
      ] })
    ] }),
    !r.active && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive flex items-start gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePause, { className: "size-4 mt-0.5 shrink-0" }),
      t("Suspended: staff cannot sign in and the guest menu is offline. Reactivate to restore access; no data was deleted.", "ታግዷል፡ ሰራተኞች መግባት አይችሉም። ለመመለስ ያንቁ፤ ምንም መረጃ አልተሰረዘም።")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open orders", "ክፍት ትዕዛዞች"), value: String(detail.stats.openOrders), icon: "Receipt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Orders, 30 days", "ትዕዛዞች፣ 30 ቀን"), value: String(detail.stats.ordersLast30Days), icon: "ShoppingBag", tone: "ember" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን"), value: formatETB(detail.stats.paymentsLast30Days), icon: "Banknote", tone: "gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Staff accounts", "የሰራተኛ መለያዎች"), value: String(r.staffCount), hint: t(`${r.adminCount} administrators`, `${r.adminCount} አስተዳዳሪዎች`), icon: "Users", tone: "teff" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: t("Staff accounts", "የሰራተኛ መለያዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 sm:ml-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: `${inputClass} h-9 w-48`, value: staffQuery, onChange: (e) => setStaffQuery(e.target.value), placeholder: t("Search staff", "ሰራተኛ ይፈልጉ"), "aria-label": t("Search staff", "ሰራተኛ ይፈልጉ") }),
          inactiveCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: showInactive, onChange: (e) => setShowInactive(e.target.checked) }),
            t(`Show inactive (${inactiveCount})`, `ንቁ ያልሆኑ (${inactiveCount})`)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setAddingAdmin(addingAdmin ? null : {
            name: "",
            email: "",
            password: ""
          }), className: buttonClass, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-3.5" }),
            " ",
            t("Add admin", "አስተዳዳሪ ጨምር")
          ] })
        ] })
      ] }),
      addingAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: saveAdmin, className: "mb-3 rounded-lg border border-border bg-surface-2/40 p-3 grid sm:grid-cols-4 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, autoFocus: true, className: inputClass, placeholder: t("Name", "ስም"), "aria-label": t("Administrator name", "የአስተዳዳሪ ስም"), value: addingAdmin.name, onChange: (e) => setAddingAdmin({
          ...addingAdmin,
          name: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", className: inputClass, placeholder: t("Email", "ኢሜይል"), "aria-label": t("Administrator email", "የአስተዳዳሪ ኢሜይል"), value: addingAdmin.email, onChange: (e) => setAddingAdmin({
          ...addingAdmin,
          email: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, minLength: 8, type: "password", autoComplete: "new-password", className: inputClass, placeholder: t("Password (min 8)", "የይለፍ ቃል (ቢያንስ 8)"), "aria-label": t("Administrator password", "የአስተዳዳሪ የይለፍ ቃል"), value: addingAdmin.password, onChange: (e) => setAddingAdmin({
          ...addingAdmin,
          password: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: `${primaryButtonClass} flex-1`, children: t("Add", "ጨምር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setAddingAdmin(null), className: "h-10 px-3 rounded-lg border border-border text-sm", "aria-label": t("Cancel", "ሰርዝ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border rounded-lg border border-border", children: [
        staff.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `px-3 py-2 ${s.active ? "" : "opacity-60"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: s.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[11px] px-2 py-0.5 rounded-full ${s.role === "Administrator" ? "bg-ember/10 text-ember" : "bg-surface-2 text-muted-foreground"}`, children: s.role }),
            !s.active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: t("inactive", "ንቁ ያልሆነ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate", children: s.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", title: s.lastSignInAt ? formatDateTime$1(s.lastSignInAt) : void 0, children: [
              t("Last sign-in", "መጨረሻ የገባበት"),
              ": ",
              timeAgo(s.lastSignInAt, t)
            ] }),
            s.active && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setResetting(resetting?.userId === s.id ? null : {
              userId: s.id,
              password: ""
            }), className: "ml-auto h-8 px-2.5 rounded-md border border-border text-xs inline-flex items-center gap-1 hover:bg-surface-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "size-3.5" }),
              " ",
              t("Reset password", "የይለፍ ቃል ቀይር")
            ] })
          ] }),
          resetting?.userId === s.id && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: resetPassword, className: "mt-2 flex gap-2 max-w-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, autoFocus: true, minLength: 8, type: "password", autoComplete: "new-password", "aria-label": t("New password", "አዲስ የይለፍ ቃል"), placeholder: t("New password (min 8)", "አዲስ የይለፍ ቃል (ቢያንስ 8)"), className: inputClass, value: resetting.password, onChange: (e) => setResetting({
              userId: s.id,
              password: e.target.value
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: primaryButtonClass, children: t("Save", "አስቀምጥ") })
          ] })
        ] }, s.id)),
        staff.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-sm text-muted-foreground", children: t("No staff match.", "ምንም ሰራተኛ አልተገኘም።") })
      ] })
    ] })
  ] });
}
export {
  RestaurantPage as component
};

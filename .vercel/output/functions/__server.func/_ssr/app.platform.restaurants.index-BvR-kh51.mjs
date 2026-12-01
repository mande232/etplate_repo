import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, ei as Route$1, eh as api, P as PageHeader, B as BRAND_NAME, O as Card, X as formatETB, x as normalizeTenantSlug } from "./router-Dl6hUJaj.mjs";
import { u as useT, e as errorText, p as primaryButtonClass, b as inputClass, c as codeFromName, d as buttonClass, L as LoadError, a as Loading, S as StatusPill, t as timeAgo, s as signInLink } from "./shared-DWAP0fub.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { X, k as Plus, v as LoaderCircle, a6 as Store, o as Search, D as Download, bn as PanelRightOpen, bo as Link$1, aZ as CirclePause, bp as CirclePlay } from "../_libs/lucide-react.mjs";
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
const emptyForm = {
  name: "",
  slug: "",
  adminName: "",
  adminEmail: "",
  adminPassword: ""
};
function RestaurantsPage() {
  const {
    user
  } = useAuth();
  const t = useT();
  const search = Route$1.useSearch();
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = reactExports.useState(null);
  const [loadError, setLoadError] = reactExports.useState("");
  const [query, setQuery] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState("name");
  const [creating, setCreating] = reactExports.useState(Boolean(search.new));
  const [form, setForm] = reactExports.useState(emptyForm);
  const [codeTouched, setCodeTouched] = reactExports.useState(false);
  const [saving, setSaving] = reactExports.useState(false);
  const [busyId, setBusyId] = reactExports.useState(null);
  const load = reactExports.useCallback(async () => {
    try {
      const {
        restaurants: rows
      } = await api("/platform/restaurants");
      setRestaurants(rows);
      setLoadError("");
    } catch (error) {
      setLoadError(errorText(error, "Could not load restaurants."));
    }
  }, []);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  reactExports.useEffect(() => {
    if (search.new) setCreating(true);
  }, [search.new]);
  const counts = reactExports.useMemo(() => {
    const rows = restaurants ?? [];
    const active = rows.filter((r) => r.active).length;
    return {
      all: rows.length,
      active,
      suspended: rows.length - active
    };
  }, [restaurants]);
  const visible = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = (restaurants ?? []).filter((r) => (status === "all" || status === "active" === r.active) && (!q || r.name.toLowerCase().includes(q) || r.slug.includes(q)));
    const time = (iso) => iso ? Date.parse(iso) : 0;
    return rows.sort((a, b) => {
      if (sort === "newest") return time(b.createdAt) - time(a.createdAt);
      if (sort === "payments") return b.paymentsLast30Days - a.paymentsLast30Days;
      if (sort === "lastOrder") return time(b.lastOrderAt) - time(a.lastOrderAt);
      return a.name.localeCompare(b.name);
    });
  }, [query, restaurants, sort, status]);
  function closeForm() {
    setCreating(false);
    if (search.new) void navigate({
      to: "/app/platform/restaurants",
      search: {},
      replace: true
    });
  }
  async function createRestaurant(e) {
    e.preventDefault();
    const slug = normalizeTenantSlug(form.slug);
    if (!slug) {
      toast.error(t("The code may only use lowercase letters, digits and dashes.", "ኮዱ ትንሽ ፊደላት፣ ቁጥሮች እና ሰረዝ ብቻ።"));
      return;
    }
    setSaving(true);
    try {
      const created = await api("/platform/restaurants", {
        method: "POST",
        body: {
          slug,
          name: form.name.trim(),
          admin: {
            name: form.adminName.trim(),
            email: form.adminEmail.trim(),
            password: form.adminPassword
          }
        }
      });
      setRestaurants((prev) => [...prev ?? [], created]);
      setForm(emptyForm);
      setCodeTouched(false);
      closeForm();
      toast.success(t(`${created.name} is ready`, `${created.name} ዝግጁ ነው`), {
        description: t(`Sign-in link: ${signInLink(created.slug)}`, `የመግቢያ ሊንክ፡ ${signInLink(created.slug)}`)
      });
    } catch (error) {
      toast.error(errorText(error, "Could not create the restaurant."));
    } finally {
      setSaving(false);
    }
  }
  async function toggleActive(r) {
    if (r.active && !window.confirm(t(`Suspend ${r.name}? Its staff are signed out at once and cannot sign in, and its guest menu goes offline. Nothing is deleted; you can reactivate it later.`, `${r.name} ይታገድ? ሰራተኞቹ ወዲያው ይወጣሉ። ምንም አይሰረዝም፤ በኋላ ማንቃት ይቻላል።`))) {
      return;
    }
    setBusyId(r.id);
    try {
      const updated = await api(`/platform/restaurants/${r.id}`, {
        method: "PATCH",
        body: {
          active: !r.active
        }
      });
      setRestaurants((prev) => (prev ?? []).map((x) => x.id === r.id ? updated : x));
      toast.success(r.active ? t(`${r.name} suspended`, `${r.name} ታግዷል`) : t(`${r.name} reactivated`, `${r.name} ነቅቷል`));
    } catch (error) {
      toast.error(errorText(error, "Could not save the change."));
    } finally {
      setBusyId(null);
    }
  }
  async function copyLink(slug) {
    try {
      await navigator.clipboard.writeText(signInLink(slug));
      toast.success(t("Sign-in link copied", "የመግቢያ ሊንክ ተቀድቷል"));
    } catch {
      toast.message(signInLink(slug));
    }
  }
  function exportCsv() {
    const header = ["name", "code", "status", "staff", "admins", "orders_30d", "payments_30d", "last_order", "joined"];
    const quote = (v) => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
    const lines = visible.map((r) => [r.name, r.slug, r.active ? "active" : "suspended", String(r.staffCount), String(r.adminCount), String(r.ordersLast30Days), r.paymentsLast30Days.toFixed(2), r.lastOrderAt ?? "", r.createdAt].map(quote).join(","));
    const blob = new Blob([[header.join(","), ...lines].join("\n")], {
      type: "text/csv"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `restaurants-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Restaurants", "ምግብ ቤቶች"), subtitle: t(`Every restaurant on ${BRAND_NAME}`, `በ${BRAND_NAME} ላይ ያሉ ሁሉም ምግብ ቤቶች`), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => creating ? closeForm() : setCreating(true), className: primaryButtonClass, children: [
      creating ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
      creating ? t("Cancel", "ሰርዝ") : t("New restaurant", "አዲስ ምግብ ቤት")
    ] }) }),
    creating && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: createRestaurant, className: "grid gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: t("New restaurant", "አዲስ ምግብ ቤት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: t("Creates the restaurant and its first administrator. The administrator signs in with this code and password, then sets up menu, tables and staff.", "ምግብ ቤቱን እና የመጀመሪያ አስተዳዳሪውን ይፈጥራል።") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Restaurant name", "የምግብ ቤት ስም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, autoFocus: true, className: inputClass, value: form.name, onChange: (e) => setForm((f) => ({
            ...f,
            name: e.target.value,
            slug: codeTouched ? f.slug : codeFromName(e.target.value)
          })), placeholder: "Addis Grill" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Restaurant code (sign-in and QR links)", "የምግብ ቤት ኮድ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, className: `${inputClass} font-mono lowercase`, value: form.slug, onChange: (e) => {
            setCodeTouched(true);
            setForm((f) => ({
              ...f,
              slug: e.target.value.toLowerCase()
            }));
          }, placeholder: "addis-grill", autoCapitalize: "none", spellCheck: false })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Administrator name", "የአስተዳዳሪ ስም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, className: inputClass, value: form.adminName, onChange: (e) => setForm((f) => ({
            ...f,
            adminName: e.target.value
          })) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Administrator email", "የአስተዳዳሪ ኢሜይል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", className: inputClass, value: form.adminEmail, onChange: (e) => setForm((f) => ({
            ...f,
            adminEmail: e.target.value
          })) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "grid gap-1.5 text-sm sm:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: t("Administrator password (min 8 characters)", "የአስተዳዳሪ የይለፍ ቃል (ቢያንስ 8)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, minLength: 8, type: "password", autoComplete: "new-password", className: inputClass, value: form.adminPassword, onChange: (e) => setForm((f) => ({
            ...f,
            adminPassword: e.target.value
          })) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: saving, className: primaryButtonClass, children: [
        saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "size-4" }),
        t("Create restaurant", "ምግብ ቤት ፍጠር")
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative md:max-w-xs flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: `${inputClass} pl-9`, value: query, onChange: (e) => setQuery(e.target.value), placeholder: t("Search by name or code", "በስም ወይም በኮድ ይፈልጉ"), "aria-label": t("Search restaurants", "ምግብ ቤቶችን ይፈልጉ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-lg border border-border bg-card p-0.5 text-xs w-fit", role: "group", "aria-label": t("Status", "ሁኔታ"), children: [["all", t("All", "ሁሉም")], ["active", t("Active", "ንቁ")], ["suspended", t("Suspended", "የታገዱ")]].map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "aria-pressed": status === key, onClick: () => setStatus(key), className: `h-8 px-3 rounded-md font-medium ${status === key ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:text-foreground"}`, children: [
        label,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: counts[key] })
      ] }, key)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs text-muted-foreground md:ml-auto", children: [
        t("Sort", "ደርድር"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: sort, onChange: (e) => setSort(e.target.value), className: "h-9 rounded-lg border border-border bg-card px-2 text-sm text-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "name", children: t("Name", "ስም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: t("Newest", "አዲስ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "payments", children: t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "lastOrder", children: t("Last order", "የመጨረሻ ትዕዛዝ") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: exportCsv, disabled: !visible.length, className: buttonClass, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-3.5" }),
        " CSV"
      ] })
    ] }),
    loadError && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadError, { message: loadError, onRetry: () => void load() }),
    restaurants === null && !loadError ? /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, { children: t("Loading restaurants…", "በመጫን ላይ…") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3", children: [
      visible.map((r) => {
        const own = r.slug === user?.tenantSlug;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: r.active ? "" : "opacity-75", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row lg:items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/platform/restaurants/$id", params: {
                id: r.id
              }, className: "font-semibold hover:underline underline-offset-2", children: r.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusPill, { active: r.active }),
              own && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground", children: t("Your restaurant", "የእርስዎ ምግብ ቤት") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: r.slug }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                r.staffCount,
                " ",
                t("staff", "ሰራተኞች"),
                " · ",
                r.adminCount,
                " ",
                t("admins", "አስተዳዳሪዎች")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                t("30 days", "30 ቀን"),
                ": ",
                r.ordersLast30Days,
                " ",
                t("orders", "ትዕዛዞች"),
                " · ",
                formatETB(r.paymentsLast30Days)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                t("Last order", "የመጨረሻ ትዕዛዝ"),
                ": ",
                r.lastOrderAt ? timeAgo(r.lastOrderAt, t) : t("none yet", "እስካሁን የለም")
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/platform/restaurants/$id", params: {
              id: r.id
            }, className: buttonClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PanelRightOpen, { className: "size-3.5" }),
              " ",
              t("Manage", "አስተዳድር")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void copyLink(r.slug), className: buttonClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link$1, { className: "size-3.5" }),
              " ",
              t("Sign-in link", "የመግቢያ ሊንክ")
            ] }),
            !own && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: busyId === r.id, onClick: () => void toggleActive(r), className: `h-9 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 disabled:opacity-50 ${r.active ? "border border-destructive/30 text-destructive hover:bg-destructive/5" : "bg-teff text-teff-foreground hover:opacity-90"}`, children: [
              r.active ? /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePause, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "size-3.5" }),
              r.active ? t("Suspend", "አግድ") : t("Reactivate", "አንቃ")
            ] })
          ] })
        ] }) }, r.id);
      }),
      restaurants && visible.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: t("No restaurants match.", "ምንም አልተገኘም።") })
    ] })
  ] });
}
export {
  RestaurantsPage as component
};

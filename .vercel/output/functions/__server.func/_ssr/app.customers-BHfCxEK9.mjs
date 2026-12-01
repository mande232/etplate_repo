import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { D as DateRangePicker } from "./date-range-picker-q2Gia-_z.mjs";
import { ae as useT, a as useLang, c as useStore, af as defaultDateRangeValue, ag as loadSystemSettings, P as PageHeader, aj as RealtimeBadge, N as Stat, Q as Chip, X as formatETB } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { ah as UserPlus, aj as Send, o as Search, X, ak as CircleCheck, v as LoaderCircle, a4 as Circle, u as TriangleAlert } from "../_libs/lucide-react.mjs";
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
const TIER_TONE = {
  Platinum: "ember",
  Gold: "gold",
  Silver: "muted",
  Bronze: "muted"
};
const TIER_POINTS = {
  Bronze: 500,
  Silver: 1e3,
  Gold: 5e3,
  Platinum: Infinity
};
const TIERS = ["Bronze", "Silver", "Gold", "Platinum"];
function nextTier(tier) {
  const idx = TIERS.indexOf(tier);
  return idx < TIERS.length - 1 ? TIERS[idx + 1] : null;
}
function Customers() {
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const customers = store.customers;
  const setCustomers = store.setCustomers;
  const [selected, setSelected] = reactExports.useState(null);
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [showCampaign, setShowCampaign] = reactExports.useState(false);
  const [search, setSearch] = reactExports.useState("");
  const [filterTier, setFilterTier] = reactExports.useState("All");
  const [dateRange, setDateRange] = reactExports.useState(defaultDateRangeValue);
  const datePrefs = loadSystemSettings().calendar;
  const filtered = customers.filter((c) => {
    const query = search.toLowerCase();
    const matchSearch = c.name.toLowerCase().includes(query) || c.phone.includes(search) || (c.email ?? "").toLowerCase().includes(query);
    const matchTier = filterTier === "All" || c.tier === filterTier;
    return matchSearch && matchTier;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Customers & Loyalty", "ደንበኞች እና ታማኝነት"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DateRangePicker, { value: dateRange, onChange: setDateRange, preferences: datePrefs, compact: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
        t("Add customer", "ደንበኛ ጨምር")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowCampaign(true), className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
        t("Send campaign", "ዘመቻ ላክ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: TIERS.map((tier) => {
      const count = customers.filter((c) => c.tier === tier).length;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: tier, value: `${count}`, tone: tier === "Platinum" || tier === "Gold" ? "gold" : "muted" }, tier);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-48", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: search, onChange: (e) => setSearch(e.target.value), placeholder: t("Search name or phone…", "ስም ወይም ስልክ ፈልግ…"), className: "w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      ["All", ...TIERS].map((tier) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilterTier(tier), className: `h-9 px-4 rounded-full text-sm font-medium transition-colors ${filterTier === tier ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`, children: tier }, tier))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filtered.map((c) => {
      const next = nextTier(c.tier);
      const nextPoints = next ? TIER_POINTS[next] : null;
      const progress = nextPoints ? Math.min(c.points / nextPoints * 100, 100) : 100;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card !p-5 cursor-pointer hover:shadow-[var(--shadow-lift)] transition-all hover:-translate-y-0.5 rounded-2xl", onClick: () => setSelected(c), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground font-display font-semibold", children: c.name.split(" ").map((n) => n[0]).join("").slice(0, 2) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold", children: c.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-mono", children: c.phone }),
              c.email ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: c.email }) : null
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: TIER_TONE[c.tier], children: c.tier })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mt-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Visits", "ጉብኝቶች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold", children: c.visits })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Spent", "ወጪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold", children: formatETB(c.spent).replace("ETB ", "") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Points", "ነጥቦች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold", children: c.points })
          ] })
        ] }),
        next && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              t("Progress to", "ወደ"),
              " ",
              next
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              c.points,
              "/",
              nextPoints
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-surface-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-ember rounded-full transition-all", style: {
            width: `${progress}%`
          } }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-muted-foreground", children: [
          t("Last visit:", "የመጨረሻ ጉብኝት:"),
          " ",
          c.lastVisit
        ] })
      ] }, c.id);
    }) }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerModal, { customer: selected, onClose: () => setSelected(null), onSave: (updated) => {
      setCustomers((cs) => cs.map((c) => c.id === updated.id ? updated : c));
      setSelected(null);
    }, lang }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(AddCustomerModal, { onClose: () => setShowAdd(false), onSave: (c) => {
      setCustomers((cs) => [...cs, c]);
      setShowAdd(false);
    }, lang }),
    showCampaign && /* @__PURE__ */ jsxRuntimeExports.jsx(CampaignModal, { customers: filtered, onClose: () => setShowCampaign(false), lang })
  ] });
}
function CustomerModal({
  customer,
  onClose,
  onSave,
  lang
}) {
  const [c, setC] = reactExports.useState(customer);
  const t = (en, am) => lang === "am" ? am : en;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: c.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Name", "ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: c.name, onChange: (e) => setC({
          ...c,
          name: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Phone", "ስልክ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: c.phone, onChange: (e) => setC({
          ...c,
          phone: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Email", "ኢሜይል") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: c.email ?? "", onChange: (e) => setC({
          ...c,
          email: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Tier", "ደረጃ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: c.tier, onChange: (e) => setC({
          ...c,
          tier: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: TIERS.map((tier) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: tier }, tier)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Loyalty Points", "ታማኝነት ነጥቦች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: c.points, onChange: (e) => setC({
          ...c,
          points: Number(e.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Feedback", "አስተያየት") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: c.feedback, onChange: (e) => setC({
        ...c,
        feedback: e.target.value
      }), rows: 3, className: "w-full mt-1 px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mb-5 text-center text-sm bg-surface-2 rounded-xl p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: t("Visits", "ጉብኝቶች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: c.visits })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: t("Spent", "ወጪ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: formatETB(c.spent) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: t("Last visit", "ያለፈ ጉብኝት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: c.lastVisit })
      ] })
    ] }),
    c.feedback && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 p-3 rounded-lg bg-teff/5 border border-teff/20 text-sm italic text-muted-foreground", children: [
      '"',
      c.feedback,
      '"'
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(c), className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Save changes", "ለውጦችን አስቀምጥ") })
    ] })
  ] }) });
}
function AddCustomerModal({
  onClose,
  onSave,
  lang
}) {
  const t = (en, am) => lang === "am" ? am : en;
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    email: "",
    tier: "Bronze"
  });
  function submit() {
    if (!form.name || !form.phone) return;
    onSave({
      id: `c${Date.now()}`,
      name: form.name,
      phone: form.phone,
      email: form.email.trim(),
      visits: 0,
      spent: 0,
      tier: form.tier,
      lastVisit: "Today",
      points: 0,
      feedback: ""
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Add Customer", "ደንበኛ ጨምር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Full Name", "ሙሉ ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Phone", "ስልክ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.phone, onChange: (e) => setForm({
          ...form,
          phone: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Email address", "ኢሜይል አድራሻ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), placeholder: t("For campaigns and promotions", "ለዘመቻ እና ማስታወቂያ"), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Starting Tier", "የጀማሪ ደረጃ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.tier, onChange: (e) => setForm({
          ...form,
          tier: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: TIERS.map((tier) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: tier }, tier)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Add", "ጨምር") })
    ] })
  ] }) });
}
function interpolate(template, customer) {
  return template.replace(/\{\{name\}\}/g, customer.name).replace(/\{\{points\}\}/g, String(customer.points)).replace(/\{\{tier\}\}/g, customer.tier).replace(/\{\{email\}\}/g, customer.email ?? "");
}
function CampaignModal({
  customers,
  onClose,
  lang
}) {
  const t = (en, am) => lang === "am" ? am : en;
  const [tierFilter, setTierFilter] = reactExports.useState("All");
  const [subject, setSubject] = reactExports.useState(t("A special message from us 🎉", "ከኛ ልዩ መልዕክት 🎉"));
  const [body, setBody] = reactExports.useState(t(`Dear {{name}},

Thank you for being a valued ${"{{tier}}"}  member!

You currently have {{points}} loyalty points. Visit us soon to redeem them for exclusive rewards.

We look forward to seeing you again!

Warm regards,
EthioPlate Team`, `ውድ {{name}},

የ{{tier}} አባል ሆነው ስለቆዩ እናመሰግናለን!

አሁን {{points}} የታማኝነት ነጥቦች አሎት። ልዩ ሽልማቶችን ለማግኘት ቶሎ ይጎብኙን።

እንደገና ለማየት እንጓጓለን!

ሞቅ ያለ ሰላምታ,
EthioPlate ቡድን`));
  const [previewCustomer, setPreviewCustomer] = reactExports.useState(null);
  const [statuses, setStatuses] = reactExports.useState({});
  const [sending, setSending] = reactExports.useState(false);
  const [done, setDone] = reactExports.useState(false);
  const recipients = customers.filter((c) => {
    const hasEmail = Boolean(c.email?.trim());
    const matchTier = tierFilter === "All" || c.tier === tierFilter;
    return hasEmail && matchTier;
  });
  const skipped = customers.filter((c) => {
    const noEmail = !c.email?.trim();
    const matchTier = tierFilter === "All" || c.tier === tierFilter;
    return noEmail && matchTier;
  });
  const preview = previewCustomer ?? recipients[0] ?? null;
  async function sendCampaign() {
    if (!subject.trim() || !body.trim() || recipients.length === 0) return;
    setSending(true);
    const initial = {};
    for (const c of recipients) initial[c.id] = "idle";
    for (const c of skipped) initial[c.id] = "skipped";
    setStatuses(initial);
    for (const c of recipients) {
      setStatuses((prev) => ({
        ...prev,
        [c.id]: "sending"
      }));
      await new Promise((resolve) => setTimeout(resolve, 120));
      const payload = {
        to: c.email,
        subject: interpolate(subject, c),
        body: interpolate(body, c),
        customer: {
          id: c.id,
          name: c.name,
          tier: c.tier,
          points: c.points
        }
      };
      console.log("[Campaign] Sending email:", payload);
      setStatuses((prev) => ({
        ...prev,
        [c.id]: "sent"
      }));
    }
    setSending(false);
    setDone(true);
  }
  const sentCount = Object.values(statuses).filter((s) => s === "sent").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-3xl w-full !p-6 my-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Send Email Campaign", "የኢሜይል ዘመቻ ላክ") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Filter recipients by tier", "ተቀባዮችን በደረጃ አጣራ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mt-1 flex-wrap", children: ["All", ...TIERS].map((tier) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTierFilter(tier), className: `h-8 px-3 rounded-full text-xs font-medium transition-colors ${tierFilter === tier ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`, children: tier }, tier)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 rounded-lg bg-surface-2 p-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Will receive", "ይቀበላሉ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold text-teff", children: recipients.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("No email", "ኢሜይል የለም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold text-muted-foreground", children: skipped.length })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Subject", "ርዕስ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: subject, onChange: (e) => setSubject(e.target.value), disabled: sending || done, className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Message body", "የመልዕክት ይዘት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: body, onChange: (e) => setBody(e.target.value), disabled: sending || done, rows: 9, className: "w-full mt-1 px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none disabled:opacity-60 font-mono" })
        ] }),
        done ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-10 rounded-lg bg-teff/10 text-teff text-sm font-medium flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4" }),
          t(`Sent to ${sentCount} recipient${sentCount === 1 ? "" : "s"}.`, `ለ${sentCount} ተቀባዮች ተልኳል።`)
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendCampaign, disabled: sending || recipients.length === 0 || !subject.trim() || !body.trim(), className: "w-full h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40", children: [
          sending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
          sending ? t(`Sending… ${sentCount}/${recipients.length}`, `እየተላከ… ${sentCount}/${recipients.length}`) : t(`Send to ${recipients.length} recipient${recipients.length === 1 ? "" : "s"}`, `ለ${recipients.length} ተቀባዮች ላክ`)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        preview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Email preview", "የኢሜይል ቅድመ እይታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: previewCustomer?.id ?? "", onChange: (e) => setPreviewCustomer(recipients.find((c) => c.id === e.target.value) ?? null), className: "h-7 px-2 rounded-lg border border-border bg-card text-xs focus:outline-none", children: recipients.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.name }, c.id)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2 p-3 text-xs space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground w-12 shrink-0", children: t("To:", "ወደ:") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: preview.email })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground w-12 shrink-0", children: t("Points:", "ነጥቦች:") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                preview.points,
                " pts · ",
                preview.tier
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground w-12 shrink-0", children: t("Subject:", "ርዕስ:") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: interpolate(subject, preview) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 pt-2 border-t border-border whitespace-pre-wrap leading-relaxed", children: interpolate(body, preview) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs text-muted-foreground mb-1 block", children: [
            t("Recipients", "ተቀባዮች"),
            " (",
            recipients.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border overflow-hidden max-h-52 overflow-y-auto", children: [
            recipients.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-6 text-center text-xs text-muted-foreground", children: t("No recipients", "ተቀባዮች የሉም") }),
            recipients.map((c) => {
              const status = statuses[c.id];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-2 border-b border-border last:border-0 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: c.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-mono truncate", children: c.email })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground shrink-0", children: [
                  c.points,
                  " pts · ",
                  c.tier
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-5", children: [
                  status === "sent" && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4 text-teff" }),
                  status === "sending" && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin text-ember" }),
                  status === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "size-4 text-muted-foreground" })
                ] })
              ] }, c.id);
            })
          ] })
        ] }),
        skipped.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-gold/10 border border-gold/30 px-3 py-2 text-xs text-gold-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "size-3 inline mr-1" }),
          t(`${skipped.length} customer${skipped.length === 1 ? "" : "s"} skipped — no email address on file.`, `${skipped.length} ደንበኛ${skipped.length === 1 ? "" : "ዎች"} ተዘሏል — ኢሜይል አድራሻ የለም።`)
        ] })
      ] })
    ] })
  ] }) });
}
export {
  Customers as component
};

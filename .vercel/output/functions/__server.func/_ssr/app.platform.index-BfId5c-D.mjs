import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { eh as api, N as Stat, X as formatETB, O as Card, P as PageHeader, B as BRAND_NAME } from "./router-Dl6hUJaj.mjs";
import { u as useT, e as errorText, L as LoadError, a as Loading, t as timeAgo, p as primaryButtonClass, S as StatusPill } from "./shared-DWAP0fub.mjs";
import "../_libs/sonner.mjs";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar } from "../_libs/recharts.mjs";
import { aV as RefreshCw, k as Plus } from "../_libs/lucide-react.mjs";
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
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const CHART_EMBER = "#b84a2a";
function PlatformOverview() {
  const t = useT();
  const [data, setData] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [metric, setMetric] = reactExports.useState("payments");
  const load = reactExports.useCallback(async () => {
    try {
      setData(await api("/platform/overview"));
      setError("");
    } catch (e) {
      setError(errorText(e, "Could not load the overview."));
    }
  }, []);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  const header = /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Overview", "አጠቃላይ እይታ"), subtitle: t(`How ${BRAND_NAME} is doing across every restaurant`, `${BRAND_NAME} በሁሉም ምግብ ቤቶች`), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => void load(), className: "h-10 px-3 rounded-lg border border-border bg-card text-sm inline-flex items-center gap-2 hover:bg-surface-2", title: t("Refresh", "አድስ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "size-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/platform/restaurants", search: {
      new: true
    }, className: primaryButtonClass, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
      " ",
      t("New restaurant", "አዲስ ምግብ ቤት")
    ] })
  ] }) });
  if (error) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    header,
    /* @__PURE__ */ jsxRuntimeExports.jsx(LoadError, { message: error, onRetry: () => void load() })
  ] });
  if (!data) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    header,
    /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, {})
  ] });
  const {
    totals
  } = data;
  const chartData = data.daily.map((d) => ({
    ...d,
    label: (/* @__PURE__ */ new Date(`${d.date}T00:00:00`)).toLocaleDateString(void 0, {
      month: "short",
      day: "numeric"
    })
  }));
  const hasActivity = data.daily.some((d) => d.orders > 0 || d.payments > 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    header,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Restaurants", "ምግብ ቤቶች"), value: String(totals.restaurants), hint: t(`${totals.newLast30Days} new in 30 days`, `በ30 ቀን ${totals.newLast30Days} አዲስ`), icon: "Store", tone: "ember", to: "/app/platform/restaurants" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Active / suspended", "ንቁ / የታገዱ"), value: `${totals.active} / ${totals.suspended}`, icon: "CircleCheck", tone: "teff", to: "/app/platform/restaurants" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን"), value: formatETB(totals.paymentsLast30Days), hint: t(`${totals.ordersLast30Days} orders`, `${totals.ordersLast30Days} ትዕዛዞች`), icon: "Banknote", tone: "gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open orders now", "አሁን ክፍት ትዕዛዞች"), value: String(totals.openOrders), hint: t(`${totals.staff} staff accounts`, `${totals.staff} የሰራተኛ መለያዎች`), icon: "Receipt" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-base font-semibold", children: [
          metric === "payments" ? t("Payments per day", "ክፍያዎች በቀን") : t("Orders per day", "ትዕዛዞች በቀን"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-xs font-normal text-muted-foreground", children: t("last 30 days", "ያለፉት 30 ቀናት") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-lg border border-border p-0.5 text-xs", role: "group", "aria-label": t("Metric", "መለኪያ"), children: ["payments", "orders"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": metric === m, onClick: () => setMetric(m), className: `h-7 px-2.5 rounded-md font-medium ${metric === m ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:text-foreground"}`, children: m === "payments" ? t("Payments", "ክፍያዎች") : t("Orders", "ትዕዛዞች") }, m)) })
      ] }),
      hasActivity ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: chartData, margin: {
        top: 4,
        right: 4,
        bottom: 0,
        left: 0
      }, barCategoryGap: 2, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false, stroke: "currentColor", strokeOpacity: 0.08 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "label", tickLine: false, axisLine: false, interval: "preserveStartEnd", minTickGap: 24, tick: {
          fontSize: 11,
          fill: "currentColor",
          opacity: 0.6
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { width: metric === "payments" ? 64 : 32, tickLine: false, axisLine: false, allowDecimals: false, tick: {
          fontSize: 11,
          fill: "currentColor",
          opacity: 0.6
        }, tickFormatter: (v) => metric === "payments" && v >= 1e3 ? `${Math.round(v / 1e3)}k` : String(v) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { cursor: {
          fill: "currentColor",
          fillOpacity: 0.06
        }, contentStyle: {
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          fontSize: 12,
          color: "var(--foreground)"
        }, formatter: (v) => metric === "payments" ? [formatETB(v), t("Payments", "ክፍያዎች")] : [v, t("Orders", "ትዕዛዞች")] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: metric, fill: CHART_EMBER, radius: [4, 4, 0, 0], maxBarSize: 18 })
      ] }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 grid place-items-center text-sm text-muted-foreground", children: t("No orders or payments in the last 30 days.", "ባለፉት 30 ቀናት ትዕዛዝ ወይም ክፍያ የለም።") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RestaurantList, { title: t("Busiest restaurants", "በጣም ስራ የበዛባቸው"), hint: t("By payments, last 30 days", "በክፍያ፣ ያለፉት 30 ቀናት"), empty: t("No activity yet.", "እስካሁን እንቅስቃሴ የለም።"), rows: data.topRestaurants, right: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm", children: formatETB(r.paymentsLast30Days) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
          r.ordersLast30Days,
          " ",
          t("orders", "ትዕዛዞች")
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RestaurantList, { title: t("Gone quiet", "ዝም ያሉ"), hint: t("Active, but no order for 14 days or more", "ንቁ፣ ግን ለ14 ቀናት ትዕዛዝ የሌላቸው"), empty: t("Every active restaurant took an order recently.", "ሁሉም ንቁ ምግብ ቤቶች በቅርቡ ትዕዛዝ ወስደዋል።"), rows: data.quietRestaurants, right: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right text-xs text-muted-foreground", children: [
        t("Last order", "የመጨረሻ ትዕዛዝ"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: timeAgo(r.lastOrderAt, t) })
      ] }) })
    ] })
  ] });
}
function RestaurantList({
  title,
  hint,
  empty,
  rows,
  right
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: hint }),
    rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground py-4", children: empty }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/platform/restaurants/$id", params: {
      id: r.id
    }, className: "flex items-center gap-3 py-2 -mx-2 px-2 rounded-lg hover:bg-surface-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium truncate", children: r.name }),
          !r.active && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusPill, { active: false })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-mono", children: r.slug })
      ] }),
      right(r)
    ] }, r.id)) })
  ] });
}
export {
  PlatformOverview as component
};

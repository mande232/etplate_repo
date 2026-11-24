import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { u as useStore, l as useStockManagementModule, a6 as useT, b as useLang, a as useAuth, P as PageHeader, ab as RealtimeBadge, G as Chip, ae as isConfiguredStation, ag as menuItemName, L as formatETB, F as Card, ah as stationTone, J as showError, K as showSuccess, at as isGoatPoolSku, am as stationToOperationalLocation, av as spiritYieldForItem, aw as GOAT_LIMB_SKU, au as isOperationalStockLocation } from "./router-Vb911OjB.mjs";
import { b as buildPaginationSteps, M as MENU_TABS, S as StationIcon, d as downloadTextFile } from "./menu-shared-Bw7hYpL0.mjs";
import "../_libs/sonner.mjs";
import { k as Plus, t as Pencil, T as Trash2, u as TriangleAlert, J as ChevronLeft, ax as Ellipsis, G as ChevronRight, X, o as Search, ay as SlidersHorizontal } from "../_libs/lucide-react.mjs";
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
const CENTRAL_STORES = /* @__PURE__ */ new Set(["Store 1", "Store 2"]);
const HIGH_UNIT_PRICE = 5e3;
const HIGH_KG_PRICE = 15e3;
const LOW_PRICE = 5;
function defaultMenuFilters() {
  return {
    search: "",
    category: "All",
    station: "All",
    deductionLocation: "All",
    diet: "All",
    itemType: "All",
    quick: "all",
    priceMin: "",
    priceMax: "",
    marginMin: ""
  };
}
function isButcherStation(station) {
  const key = station.toLowerCase();
  return key.includes("butcher") || key.includes("meat") || key.includes("grill");
}
function resolveItemType(item) {
  if (item.stockDeductionRule === "direct" || item.stockSku) return "Direct Stock";
  if (item.stockDeductionRule === "recipe") return "Recipe Item";
  if (item.pricingMode === "kg") return "Direct Stock";
  return "Recipe Item";
}
function detectPriceIssues(item) {
  const issues = [];
  if (item.price == null || Number.isNaN(item.price)) issues.push("missing");
  else if (item.price === 0) issues.push("zero");
  else if (item.price < 0) issues.push("negative");
  else {
    const highThreshold = item.pricingMode === "kg" ? HIGH_KG_PRICE : HIGH_UNIT_PRICE;
    if (item.price > highThreshold) issues.push("unusually_high");
    if (item.price < LOW_PRICE) issues.push("unusually_low");
  }
  if (item.cost > 0 && item.price > 0 && item.cost > item.price) issues.push("cost_above_price");
  if (item.cost > 0 && item.price > 0 && item.price < item.cost) issues.push("below_cost");
  return issues;
}
function computeMargin(item) {
  const revenue = Math.max(0, item.price);
  const cost = Math.max(0, item.cost);
  const grossProfit = revenue - cost;
  const marginPct = revenue > 0 ? grossProfit / revenue * 100 : 0;
  return { grossProfit, marginPct };
}
function recipeForItem(item, recipes) {
  return recipes.find(
    (recipe) => recipe.menuItemName.trim().toLowerCase() === item.name_en.trim().toLowerCase() || recipe.menuItemName.trim().toLowerCase() === item.name_am.trim().toLowerCase()
  );
}
function qty(value) {
  return Math.round((Number.isFinite(value) ? value : 0) * 1e3) / 1e3;
}
function resolveMenuStockLookupLocation(item) {
  const explicit = item.stockDeductionLocation?.trim();
  if (explicit && isOperationalStockLocation(explicit)) return explicit;
  if (explicit) {
    const mappedExplicit = stationToOperationalLocation(explicit);
    if (mappedExplicit) return mappedExplicit;
  }
  const fromStation = stationToOperationalLocation(item.station);
  if (fromStation) return fromStation;
  return explicit || item.station || null;
}
function goatPoolLotRemainingKg(stockSku, lots) {
  return qty(
    lots.filter(
      (lot) => lot.itemId === stockSku && lot.location === "Butcher" && lot.status === "Available"
    ).reduce((sum, lot) => sum + lot.quantity, 0)
  );
}
function stockBalanceForItem(item, stockItems, balances, lots = []) {
  if (!item.stockSku) return void 0;
  if (isGoatPoolSku(item.stockSku)) {
    const hasGoatLots = lots.some((lot) => lot.itemId === item.stockSku);
    if (hasGoatLots) return goatPoolLotRemainingKg(item.stockSku, lots);
    const butcherRow = balances.find(
      (balance) => balance.itemId === item.stockSku && balance.location === "Butcher"
    );
    if (butcherRow) return butcherRow.quantity;
  }
  const location = resolveMenuStockLookupLocation(item);
  if (location) {
    const row = balances.find(
      (balance) => balance.itemId === item.stockSku && String(balance.location) === location
    );
    if (row) return row.availableQuantity;
  }
  return balances.filter((balance) => balance.itemId === item.stockSku).reduce((sum, balance) => sum + balance.availableQuantity, 0);
}
function detectRoutingIssues(item, stations, recipes) {
  const issues = [];
  if (!item.station?.trim()) issues.push("missing_station");
  else if (!isConfiguredStation(item.station, stations)) issues.push("invalid_station");
  const deduction = item.stockDeductionLocation || item.station;
  if (!deduction) issues.push("missing_deduction_location");
  else if (CENTRAL_STORES.has(deduction)) issues.push("store_deduction_location");
  const type = resolveItemType(item);
  if (type === "Direct Stock" && !item.stockSku) issues.push("missing_stock_link");
  if (type === "Recipe Item" && !recipeForItem(item, recipes)) issues.push("missing_recipe");
  return issues;
}
function resolveAvailability(item, stockQty) {
  if (item.outOfStockBehavior === "auto_unavailable" && stockQty != null && stockQty <= 0) {
    return "Out of Stock";
  }
  if (item.minimumStock != null && stockQty != null && stockQty <= item.minimumStock) {
    return "Low Stock";
  }
  if (stockQty != null && stockQty <= 0 && item.stockSku) return "Out of Stock";
  return "Available";
}
function analyzeMenuItem(item, stations, recipes, stockItems, balances, lots = []) {
  const recipe = recipeForItem(item, recipes);
  const priceIssues = detectPriceIssues(item);
  const routingIssues = detectRoutingIssues(item, stations, recipes);
  const { grossProfit, marginPct } = computeMargin(item);
  const stockQty = stockBalanceForItem(item, stockItems, balances, lots);
  const itemType = resolveItemType(item);
  let recipeStatus = "N/A";
  if (itemType === "Recipe Item") {
    if (!recipe) recipeStatus = "Missing";
    else if (recipe.ingredients.length === 0) recipeStatus = "Incomplete";
    else if (item.cost <= 0) recipeStatus = "Zero Cost";
    else if (item.cost > item.price && item.price > 0) recipeStatus = "Cost Above Price";
    else recipeStatus = "Complete";
  }
  const attentionCount = priceIssues.length + routingIssues.length + (recipeStatus === "Missing" || recipeStatus === "Incomplete" ? 1 : 0);
  return {
    item,
    itemType,
    margin: marginPct,
    marginPct,
    grossProfit,
    availability: resolveAvailability(item, stockQty),
    posVisible: true,
    priceIssues,
    routingIssues,
    recipeStatus,
    recipe,
    stockQty,
    attentionCount
  };
}
function robustAveragePrice(items) {
  const unitPrices = items.filter((item) => item.price > 0).map((item) => item.price).sort((a, b) => a - b);
  if (unitPrices.length === 0) return 0;
  const median = unitPrices[Math.floor(unitPrices.length / 2)] ?? 0;
  const trimmed = unitPrices.filter((price) => price <= median * 4 && price >= median / 4);
  const pool = trimmed.length > 0 ? trimmed : unitPrices;
  return pool.reduce((sum, price) => sum + price, 0) / pool.length;
}
function medianPrice(items) {
  const prices = items.map((item) => item.price).filter((price) => price > 0).sort((a, b) => a - b);
  if (!prices.length) return 0;
  return prices[Math.floor(prices.length / 2)] ?? 0;
}
function computeStationSummaries(items, stations, recipes, stockItems, balances, lots = []) {
  return stations.map((station) => {
    const stationItems = items.filter((item) => item.station === station);
    const insights = stationItems.map(
      (item) => analyzeMenuItem(item, stations, recipes, stockItems, balances, lots)
    );
    const costs = stationItems.filter((item) => item.cost > 0);
    const margins = insights.filter((row) => row.item.price > 0);
    return {
      station,
      total: stationItems.length,
      active: stationItems.length,
      inactive: 0,
      available: insights.filter((row) => row.availability === "Available").length,
      outOfStock: insights.filter((row) => row.availability === "Out of Stock").length,
      missingRecipe: insights.filter((row) => row.recipeStatus === "Missing").length,
      missingStockLink: insights.filter((row) => row.routingIssues.includes("missing_stock_link")).length,
      routingErrors: insights.filter((row) => row.routingIssues.length > 0).length,
      averagePrice: robustAveragePrice(stationItems),
      medianPrice: medianPrice(stationItems),
      averageCost: costs.length ? costs.reduce((sum, item) => sum + item.cost, 0) / costs.length : 0,
      averageMarginPct: margins.length ? margins.reduce((sum, row) => sum + row.marginPct, 0) / margins.length : 0,
      attentionCount: insights.filter((row) => row.attentionCount > 0).length
    };
  });
}
function computeMenuSummary(items, categories, stations, insights) {
  return {
    totalItems: items.length,
    totalCategories: Math.max(0, categories.filter((category) => category !== "All").length),
    totalStations: stations.length,
    activeItems: items.length,
    unavailableItems: insights.filter(
      (row) => row.availability === "Out of Stock" || row.availability === "Temporarily Unavailable"
    ).length,
    routingProblems: insights.filter((row) => row.routingIssues.length > 0).length,
    priceIssueCount: insights.filter((row) => row.priceIssues.length > 0).length,
    lastUpdated: (/* @__PURE__ */ new Date()).toLocaleString()
  };
}
function filterMenuItems(insights, filters, lang) {
  const query = filters.search.trim().toLowerCase();
  return insights.filter((row) => {
    const item = row.item;
    if (filters.category !== "All" && item.category !== filters.category) return false;
    if (filters.station !== "All" && item.station !== filters.station) return false;
    if (filters.deductionLocation !== "All" && (item.stockDeductionLocation || item.station) !== filters.deductionLocation)
      return false;
    if (filters.diet === "Veg" && !item.veg) return false;
    if (filters.diet === "Non-Veg" && item.veg) return false;
    if (filters.itemType !== "All" && row.itemType !== filters.itemType) return false;
    if (query) {
      const haystack = [
        item.name_en,
        item.name_am,
        item.id,
        item.emoji,
        item.category,
        item.station,
        item.stockSku ?? ""
      ].join(" ").toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (filters.priceMin && item.price < Number(filters.priceMin)) return false;
    if (filters.priceMax && item.price > Number(filters.priceMax)) return false;
    if (filters.marginMin && row.marginPct < Number(filters.marginMin)) return false;
    switch (filters.quick) {
      case "available":
        if (row.availability !== "Available") return false;
        break;
      case "out_of_stock":
        if (row.availability !== "Out of Stock") return false;
        break;
      case "missing_recipe":
        if (row.recipeStatus !== "Missing") return false;
        break;
      case "missing_station":
        if (!row.routingIssues.includes("missing_station") && !row.routingIssues.includes("invalid_station")) return false;
        break;
      case "missing_stock_link":
        if (!row.routingIssues.includes("missing_stock_link")) return false;
        break;
      case "low_margin":
        if (row.marginPct >= 20) return false;
        break;
      case "price_issues":
        if (row.priceIssues.length === 0) return false;
        break;
    }
    return true;
  });
}
function exportMenuCsv(items) {
  const headers = [
    "id",
    "name_en",
    "name_am",
    "category",
    "station",
    "stockDeductionLocation",
    "price",
    "cost",
    "veg",
    "stockSku",
    "stockDeductionRule",
    "pricingMode",
    "unitLabel"
  ];
  const rows = items.map(
    (item) => [
      item.id,
      item.name_en,
      item.name_am,
      item.category,
      item.station,
      item.stockDeductionLocation ?? "",
      item.price,
      item.cost,
      item.veg ? "yes" : "no",
      item.stockSku ?? "",
      item.stockDeductionRule ?? "",
      item.pricingMode ?? "unit",
      item.unitLabel ?? ""
    ].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
const QUICK_FILTERS = [
  { id: "all", labelEn: "All", labelAm: "ሁሉም" },
  { id: "active", labelEn: "Active", labelAm: "ንቁ" },
  { id: "available", labelEn: "Available", labelAm: "ይገኛል" },
  { id: "out_of_stock", labelEn: "Out of stock", labelAm: "አልቋል" },
  { id: "price_issues", labelEn: "Price issues", labelAm: "የዋጋ ችግር" },
  { id: "missing_station", labelEn: "Needs station", labelAm: "ጣቢያ ያስፈልጋል" }
];
function MenuFiltersPanel({
  filters,
  onChange,
  categories,
  stations,
  resultCount,
  expanded = false,
  onToggleExpanded
}) {
  const t = useT();
  function patch(partial) {
    onChange({ ...filters, ...partial });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-20 -mx-1 px-1 py-2 bg-background/95 backdrop-blur border-b border-border mb-3 space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[160px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: filters.search,
            onChange: (event) => patch({ search: event.target.value }),
            placeholder: t("Search menu…", "ምናሌ ይፈልጉ…"),
            className: "h-10 w-full pl-9 pr-3 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: filters.category,
          onChange: (event) => patch({ category: event.target.value }),
          className: "h-10 px-2 rounded-lg border border-border bg-card text-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("Category", "ምድብ") }),
            categories.filter((category) => category !== "All").map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: category, children: category }, category))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: filters.station,
          onChange: (event) => patch({ station: event.target.value }),
          className: "h-10 px-2 rounded-lg border border-border bg-card text-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("Station", "ጣቢያ") }),
            stations.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: station, children: station }, station))
          ]
        }
      ),
      onToggleExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onToggleExpanded,
          className: `h-10 px-3 rounded-lg border text-sm inline-flex items-center gap-1.5 ${expanded ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:bg-surface-2"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "size-3.5" }),
            t("More", "ተጨማሪ")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onChange(defaultMenuFilters()),
          className: "h-10 px-3 rounded-lg text-sm text-muted-foreground hover:text-foreground",
          children: t("Reset", "ዳግም")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground sm:ml-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: resultCount }),
        " ",
        t("items", "እቃዎች")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1", children: QUICK_FILTERS.map((quick) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => patch({ quick: quick.id }),
        className: `shrink-0 h-8 px-3 rounded-lg text-xs font-medium border transition-colors ${filters.quick === quick.id ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground"}`,
        children: t(quick.labelEn, quick.labelAm)
      },
      quick.id
    )) }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Item type", "የእቃ አይነት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: filters.itemType,
            onChange: (event) => patch({ itemType: event.target.value }),
            className: "w-full h-9 px-2 rounded-lg border border-border bg-card text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Direct Stock", children: t("Direct Stock", "ቀጥተኛ ክምችት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Recipe Item", children: t("Recipe Item", "የምግብ አዘገጃጀት") })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Diet", "አመጋገብ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: filters.diet,
            onChange: (event) => patch({ diet: event.target.value }),
            className: "w-full h-9 px-2 rounded-lg border border-border bg-card text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Veg", children: t("Vegetarian", "አትክልታማ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Non-Veg", children: t("Non-Veg", "የሥጋ") })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Min price", "ዝቅተኛ ዋጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            value: filters.priceMin,
            onChange: (event) => patch({ priceMin: event.target.value }),
            className: "w-full h-9 px-2 rounded-lg border border-border bg-card text-sm font-mono"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Max price", "ከፍተኛ ዋጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            value: filters.priceMax,
            onChange: (event) => patch({ priceMax: event.target.value }),
            className: "w-full h-9 px-2 rounded-lg border border-border bg-card text-sm font-mono"
          }
        )
      ] })
    ] })
  ] });
}
function availabilityTone(status) {
  if (status === "Available") return "teff";
  if (status === "Low Stock") return "gold";
  if (status === "Out of Stock") return "destructive";
  return "muted";
}
function MenuItemDrawer({ insight, onClose, onEdit, readOnly }) {
  const t = useT();
  const lang = useLang();
  if (!insight) return null;
  const { item, itemType, grossProfit, marginPct, availability, priceIssues, routingIssues, recipe, recipeStatus, stockQty } = insight;
  const deductionLocation = item.stockDeductionLocation || item.station;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-40 bg-foreground/30", onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-card border-l border-border shadow-xl flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-start justify-between gap-3 p-4 border-b border-border shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-lg bg-surface-2 grid place-items-center text-lg font-semibold shrink-0", children: item.emoji || item.name_en.slice(0, 2).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold truncate", children: menuItemName(item, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: item.emoji || item.id }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: stationTone(item.station), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StationIcon, { station: item.station, className: "size-3" }),
                item.station
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: availabilityTone(availability), children: availability }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: itemType })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: t("General", "አጠቃላይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-2 gap-x-3 gap-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Category", "ምድብ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.category })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Diet", "አመጋገብ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.veg ? t("Vegetarian", "አትክልታማ") : t("Standard", "መደበኛ") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("English name", "እንግሊዝኛ ስም") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.name_en })
            ] }),
            item.name_am && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Amharic name", "አማርኛ ስም") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.name_am })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: t("Pricing", "ዋጋ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-2 gap-x-3 gap-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Selling price", "የሽያጭ ዋጋ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { className: "font-mono font-semibold", children: [
                formatETB(item.price),
                (item.pricingMode === "kg" || isButcherStation(item.station)) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-sans text-muted-foreground ml-1", children: t("per kg", "በኪ.ግ") })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Cost", "ወጪ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(item.cost) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Gross profit", "የድምጽ ትርፍ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(grossProfit) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Margin", "ትርፍ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { className: "font-mono", children: [
                marginPct.toFixed(1),
                "%"
              ] })
            ] }),
            item.vipPrice != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("VIP price", "VIP ዋጋ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: formatETB(item.vipPrice) })
            ] })
          ] }),
          priceIssues.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 rounded-lg border border-gold/40 bg-gold/10 p-2 text-xs", children: [
            t("Price review:", "የዋጋ ምርመራ፦"),
            " ",
            priceIssues.join(", ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: t("Production routing", "የምርት ማስተላለፊያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-2 gap-x-3 gap-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Primary station", "ዋና ጣቢያ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.station })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Deduction location", "የቅነሳ ቦታ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: deductionLocation })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Deduction rule", "የቅነሳ ደንብ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.stockDeductionRule ?? (item.stockSku ? "direct" : "recipe") })
            ] })
          ] }),
          routingIssues.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 rounded-lg border border-destructive/30 bg-destructive/10 p-2 text-xs text-destructive", children: routingIssues.join(", ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: t("Inventory", "ክምችት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-2 gap-x-3 gap-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Stock SKU", "SKU") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.stockSku ?? "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Selling unit", "የሽያጭ መለኪያ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: item.sellingUnit ?? item.unitLabel ?? "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Available qty", "የሚገኝ ብዛት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: stockQty != null ? stockQty : "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground text-xs", children: t("Min stock", "ዝቅተኛ ክምችት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono", children: item.minimumStock ?? "—" })
            ] })
          ] })
        ] }),
        recipe && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: [
            t("Recipe", "የምግብ አዘገጃጀት"),
            " (",
            recipeStatus,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-sm", children: recipe.ingredients.map((ingredient, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-2 rounded-lg border border-border px-2 py-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: ingredient.itemName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-muted-foreground shrink-0", children: [
              ingredient.quantity,
              " ",
              ingredient.unit,
              ingredient.stockDeductionLocation ? ` · ${ingredient.stockDeductionLocation}` : ""
            ] })
          ] }, `${ingredient.itemId}-${index}`)) })
        ] })
      ] }),
      !readOnly && onEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "p-4 border-t border-border shrink-0 flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onEdit,
          className: "flex-1 h-11 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4" }),
            t("Edit item", "እቃ አስተካክል")
          ]
        }
      ) })
    ] })
  ] });
}
function isSpiritCategory(category) {
  const key = category.trim().toLowerCase();
  return key === "spirits" || key === "spirit" || key === "whisky";
}
function isProductionStation(station, stations) {
  return isConfiguredStation(station, stations);
}
function cleanPositive(value, fallback) {
  return Number.isFinite(value) && value > 0 ? value : fallback;
}
function isButcherHouseStock(stock) {
  if (isGoatPoolSku(stock.id)) return true;
  return stock.preferredLocation === "Butcher" && stock.baseUnit === "kg";
}
function defaultButcherKgStockSku(stockItems, current) {
  if (current && stockItems.some((row) => row.id === current && isButcherHouseStock(row))) {
    return current;
  }
  if (stockItems.some((row) => row.id === GOAT_LIMB_SKU)) return GOAT_LIMB_SKU;
  return stockItems.find((row) => isButcherHouseStock(row))?.id;
}
function butcherOnHandQty(stockId, location, balances, lots) {
  if (isGoatPoolSku(stockId) && lots && lots.length > 0) {
    const hasLots = lots.some((lot) => lot.itemId === stockId);
    if (hasLots) {
      return Math.round(
        (lots.filter(
          (lot) => lot.itemId === stockId && lot.location === "Butcher" && lot.status === "Available"
        ).reduce((sum, lot) => sum + lot.quantity, 0) + Number.EPSILON) * 1e3
      ) / 1e3;
    }
  }
  return balances?.find((row) => row.itemId === stockId && row.location === location)?.quantity ?? 0;
}
function MenuItemModal({
  item,
  categories,
  stations,
  stockItems,
  balances,
  lots,
  onClose,
  onSave
}) {
  const t = useT();
  const initialStation = item && isProductionStation(item.station, stations) ? item.station : stations[0] ?? "";
  const initialButcherMode = isButcherStation(initialStation);
  const initialKgMode = initialButcherMode && (item?.pricingMode ?? "kg") === "kg";
  const [form, setForm] = reactExports.useState(
    item ? {
      ...item,
      station: initialStation,
      stockDeductionLocation: initialKgMode || isGoatPoolSku(item.stockSku ?? "") ? "Butcher" : item.stockDeductionLocation
    } : {
      id: `m${Date.now()}`,
      name_en: "",
      name_am: "",
      category: categories[0] ?? "Mains",
      price: 0,
      vipPrice: void 0,
      cost: 0,
      station: initialStation,
      emoji: "",
      pricingMode: initialButcherMode ? "kg" : "unit",
      unitLabel: initialButcherMode ? "kg" : "Plate",
      defaultQty: initialButcherMode ? 1 : void 0,
      qtyStep: initialButcherMode ? 0.25 : void 0,
      stockSku: initialButcherMode ? defaultButcherKgStockSku(stockItems) : void 0,
      stockDeductionLocation: initialButcherMode ? "Butcher" : void 0,
      stockDeductionRule: initialButcherMode ? "direct" : void 0
    }
  );
  const butcherMode = isButcherStation(form.station);
  const butcherKgMode = butcherMode && form.pricingMode === "kg";
  const deductionDepartment = butcherKgMode ? "Butcher" : form.stockDeductionLocation || stationToOperationalLocation(form.station) || null;
  const butcherStockItems = reactExports.useMemo(
    () => stockItems.filter((stock) => isButcherHouseStock(stock)),
    [stockItems]
  );
  const spiritMode = isSpiritCategory(form.category);
  const linkableStockItems = butcherKgMode ? butcherStockItems : spiritMode ? stockItems.filter(
    (stock) => stock.baseUnit === "bottle" && (stock.preferredLocation === "VIP Bar" || stock.category === "Whisky")
  ) : stockItems;
  const stockOptions = reactExports.useMemo(
    () => linkableStockItems.map((stock) => {
      if (!deductionDepartment) {
        return { id: stock.id, label: `${stock.name} (${stock.baseUnit})` };
      }
      const deptQty = butcherOnHandQty(stock.id, deductionDepartment, balances, lots);
      return {
        id: stock.id,
        label: `${stock.name} (${stock.baseUnit} · ${deductionDepartment}: ${deptQty})`
      };
    }),
    [linkableStockItems, balances, lots, deductionDepartment]
  );
  const categoryOptions = reactExports.useMemo(() => {
    const base = categories.filter(Boolean);
    if (!base.some((row) => row.trim().toLowerCase() === "whisky")) base.push("Whisky");
    return base;
  }, [categories]);
  const linkedStock = form.stockSku ? stockItems.find((row) => row.id === form.stockSku) : void 0;
  const yieldHint = linkedStock ? spiritYieldForItem({ baseUnit: linkedStock.baseUnit, conversions: linkedStock.conversions ?? [] }) : null;
  function submit() {
    if (!form.name_en.trim()) return;
    if (!form.category.trim()) return;
    if (!stations.length || !isProductionStation(form.station, stations)) return;
    const nextButcherMode = isButcherStation(form.station);
    const kgMode = nextButcherMode && form.pricingMode === "kg";
    const nextSpirit = isSpiritCategory(form.category);
    const linkedSku = kgMode ? defaultButcherKgStockSku(stockItems, form.stockSku) || form.stockSku || void 0 : form.stockSku || void 0;
    onSave({
      ...form,
      name_en: form.name_en.trim(),
      name_am: form.name_am.trim(),
      category: form.category.trim(),
      station: form.station,
      price: Math.max(0, form.price),
      vipPrice: nextSpirit ? void 0 : form.vipPrice !== void 0 ? Math.max(0, form.vipPrice) : void 0,
      singlePrice: nextSpirit && form.singlePrice !== void 0 && form.singlePrice !== null ? Math.max(0, form.singlePrice) : nextSpirit ? void 0 : form.singlePrice,
      doublePrice: nextSpirit && form.doublePrice !== void 0 && form.doublePrice !== null ? Math.max(0, form.doublePrice) : nextSpirit ? void 0 : form.doublePrice,
      halfBottlePrice: nextSpirit && form.halfBottlePrice !== void 0 && form.halfBottlePrice !== null ? Math.max(0, form.halfBottlePrice) : nextSpirit && form.price > 0 ? Math.round(form.price / 2 * 100) / 100 : nextSpirit ? void 0 : form.halfBottlePrice,
      cost: Math.max(0, form.cost),
      pricingMode: kgMode ? "kg" : "unit",
      unitLabel: kgMode ? "kg" : nextSpirit ? "Bottle" : form.unitLabel?.trim() || void 0,
      defaultQty: kgMode ? cleanPositive(form.defaultQty ?? 1, 1) : void 0,
      qtyStep: kgMode ? cleanPositive(form.qtyStep ?? 0.25, 0.25) : void 0,
      stockSku: linkedSku,
      stockDeductionLocation: kgMode || linkedSku && isGoatPoolSku(linkedSku) ? "Butcher" : nextSpirit ? form.stockDeductionLocation || "VIP Bar" : form.stockDeductionLocation || void 0,
      stockDeductionRule: form.stockDeductionRule || (linkedSku ? "direct" : void 0),
      sellingUnit: form.sellingUnit?.trim() || form.unitLabel?.trim() || void 0,
      minimumStock: form.minimumStock != null ? Math.max(0, form.minimumStock) : void 0,
      outOfStockBehavior: form.outOfStockBehavior || void 0
    });
  }
  function selectStation(station) {
    const nextButcherMode = isButcherStation(station);
    setForm({
      ...form,
      station,
      pricingMode: nextButcherMode ? form.pricingMode ?? "kg" : "unit",
      unitLabel: nextButcherMode ? form.pricingMode === "unit" ? form.unitLabel ?? "Plate" : "kg" : form.unitLabel ?? "Plate",
      defaultQty: nextButcherMode && form.pricingMode !== "unit" ? form.defaultQty ?? 1 : void 0,
      qtyStep: nextButcherMode && form.pricingMode !== "unit" ? form.qtyStep ?? 0.25 : void 0,
      veg: nextButcherMode ? false : form.veg,
      stockSku: nextButcherMode ? defaultButcherKgStockSku(stockItems, form.stockSku) : form.stockSku,
      stockDeductionLocation: nextButcherMode ? "Butcher" : form.stockDeductionLocation,
      stockDeductionRule: nextButcherMode ? form.stockDeductionRule ?? "direct" : form.stockDeductionRule
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: item ? t("Edit item", "እቃ አስተካክል") : t("Add item", "እቃ ያክሉ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Name (English)", "ስም (እንግሊዝኛ)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: form.name_en,
            onChange: (event) => setForm({ ...form, name_en: event.target.value }),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Name (AM)", "ስም (አማርኛ)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: form.name_am,
            onChange: (event) => setForm({ ...form, name_am: event.target.value }),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Category", "ምድብ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: form.category,
            onChange: (event) => {
              const category = event.target.value;
              const nextSpirit = isSpiritCategory(category);
              setForm((current) => ({
                ...current,
                category,
                stockDeductionLocation: nextSpirit ? "VIP Bar" : current.stockDeductionLocation,
                stockDeductionRule: nextSpirit ? "direct" : current.stockDeductionRule,
                unitLabel: nextSpirit ? "Bottle" : current.unitLabel,
                vipPrice: nextSpirit ? void 0 : current.vipPrice
              }));
            },
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
            children: categoryOptions.map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: category }, category))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Production station", "የምርት ጣቢያ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: form.station,
            onChange: (event) => selectStation(event.target.value),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
            children: stations.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: station }, station))
          }
        )
      ] }),
      butcherMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Pricing mode", "የዋጋ አይነት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 flex rounded-lg border border-border overflow-hidden", children: ["kg", "unit"].map((mode) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setForm({
              ...form,
              pricingMode: mode,
              unitLabel: mode === "kg" ? "kg" : "Plate",
              defaultQty: mode === "kg" ? form.defaultQty ?? 1 : void 0,
              qtyStep: mode === "kg" ? form.qtyStep ?? 0.25 : void 0,
              stockSku: mode === "kg" ? defaultButcherKgStockSku(stockItems, form.stockSku) : form.stockSku,
              stockDeductionLocation: mode === "kg" ? "Butcher" : form.stockDeductionLocation,
              stockDeductionRule: mode === "kg" ? form.stockDeductionRule ?? "direct" : form.stockDeductionRule
            }),
            className: `flex-1 h-9 text-sm font-medium transition-colors ${form.pricingMode === mode ? "bg-foreground text-background" : "bg-card text-muted-foreground hover:text-foreground"}`,
            children: mode === "kg" ? t("By kg", "በኪ.ግ") : t("By plate", "በሳህን")
          },
          mode
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: spiritMode ? t("Bottle price (ETB)", "የጠርሙስ ዋጋ (ብር)") : butcherMode && form.pricingMode === "kg" ? t("Price per kg (ETB)", "ዋጋ በኪ.ግ (ብር)") : t("Price (ETB)", "ዋጋ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            min: 0,
            value: form.price,
            onChange: (event) => setForm({ ...form, price: Number(event.target.value) }),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      spiritMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Single shot price (ETB)", "ነጠላ ሾት ዋጋ (ብር)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 0,
              value: form.singlePrice ?? "",
              placeholder: t("Leave blank if not sold", "ካልተሸጠ ባዶ ይተዉ"),
              onChange: (event) => setForm({
                ...form,
                singlePrice: event.target.value === "" ? void 0 : Number(event.target.value),
                unitLabel: "Bottle"
              }),
              className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Double shot price (ETB)", "ድርብ ሾት ዋጋ (ብር)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 0,
              value: form.doublePrice ?? "",
              placeholder: t("Leave blank if not sold", "ካልተሸጠ ባዶ ይተዉ"),
              onChange: (event) => setForm({
                ...form,
                doublePrice: event.target.value === "" ? void 0 : Number(event.target.value),
                unitLabel: "Bottle"
              }),
              className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Half bottle price (ETB)", "ግማሽ ጠርሙስ ዋጋ (ብር)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 0,
              value: form.halfBottlePrice ?? "",
              placeholder: t("Defaults to half of bottle price", "ነባሪ፡ የጠርሙስ ዋጋ ግማሽ"),
              onChange: (event) => setForm({
                ...form,
                halfBottlePrice: event.target.value === "" ? void 0 : Number(event.target.value),
                unitLabel: "Bottle"
              }),
              className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] }),
        yieldHint ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 text-xs text-muted-foreground rounded-lg border border-border bg-surface-2/50 px-3 py-2", children: t(
          `Linked stock yield: 1 bottle = ${yieldHint.doublesPerBottle} doubles / ${yieldHint.singlesPerBottle} singles${linkedStock?.bottleVolumeMl ? ` · ${linkedStock.bottleVolumeMl} ml` : ""}. Edit yield on stock master.`,
          `የተገናኘ ክምችት: 1 ጠርሙስ = ${yieldHint.doublesPerBottle} ድርብ / ${yieldHint.singlesPerBottle} ነጠላ${linkedStock?.bottleVolumeMl ? ` · ${linkedStock.bottleVolumeMl} ml` : ""}። ውጤቱን በክምችት ዝርዝር ያስተካክሉ።`
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 text-xs text-muted-foreground", children: t("Link a whisky stock SKU to show doubles-per-bottle yield.", "ድርብ በጠርሙስ ለማሳየት የዊስኪ ክምችት SKU ያገናኙ።") })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("VIP Price (ETB)", "VIP ዋጋ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            min: 0,
            value: form.vipPrice ?? "",
            placeholder: t("Same as regular", "እንደ መደበኛ"),
            onChange: (event) => setForm({ ...form, vipPrice: event.target.value === "" ? void 0 : Number(event.target.value) }),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      (!butcherMode || form.pricingMode === "unit") && !spiritMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Unit label", "የመለኪያ ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: ["Plate", "Bottle", "Double Shot", "Glass", "Cup", "Bowl"].includes(form.unitLabel ?? "") ? form.unitLabel ?? "Plate" : "__custom",
            onChange: (event) => {
              if (event.target.value !== "__custom") setForm({ ...form, unitLabel: event.target.value });
              else setForm({ ...form, unitLabel: "" });
            },
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
            children: [
              ["Plate", "Bottle", "Double Shot", "Glass", "Cup", "Bowl"].map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt, children: opt }, opt)),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "__custom", children: t("Custom…", "ሌላ…") })
            ]
          }
        ),
        !["Plate", "Bottle", "Double Shot", "Glass", "Cup", "Bowl"].includes(form.unitLabel ?? "") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: form.unitLabel ?? "",
            placeholder: t("e.g. Tray, Jug", "ለምሳሌ Tray, Jug"),
            onChange: (event) => setForm({ ...form, unitLabel: event.target.value || void 0 }),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Short code", "አጭር ኮድ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: form.emoji,
            placeholder: t("e.g. AF, TJ, MW", "ለምሳሌ AF, TJ, MW"),
            onChange: (event) => setForm({ ...form, emoji: event.target.value }),
            className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      butcherMode && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Cost (ETB)", "ዋጋ (ብር)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 0,
              value: form.cost,
              onChange: (event) => setForm({ ...form, cost: Number(event.target.value) }),
              className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] }),
        form.pricingMode === "kg" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Default kg", "መደበኛ ኪ.ግ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "number",
                min: 0.01,
                step: 0.01,
                value: form.defaultQty ?? 1,
                onChange: (event) => setForm({ ...form, defaultQty: Number(event.target.value) }),
                className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Kg step", "ኪ.ግ እርምጃ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "number",
                min: 0.01,
                step: 0.01,
                value: form.qtyStep ?? 0.25,
                onChange: (event) => setForm({ ...form, qtyStep: Number(event.target.value) }),
                className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Linked inventory stock", "የተገናኘ የክምችት እቃ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: form.stockSku ?? "",
                onChange: (event) => setForm({
                  ...form,
                  stockSku: event.target.value || void 0,
                  stockDeductionLocation: "Butcher",
                  stockDeductionRule: "direct"
                }),
                className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("No inventory stock", "የክምችት እቃ የለም") }),
                  stockOptions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id, children: s.label }, s.id))
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: t(
              "Goat limb kg is deducted only from Butcher House stock.",
              "የፍየል እግር ኪ.ግ ከቁራኛ ቤት ክምችት ብቻ ይቀነሳል።"
            ) })
          ] })
        ] })
      ] }),
      !butcherMode && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Linked stock item", "የተገናኘ የክምችት እቃ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: form.stockSku ?? "",
              onChange: (event) => setForm({ ...form, stockSku: event.target.value || void 0 }),
              className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("None (name match only)", "የለም (በስም ብቻ)") }),
                stockOptions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id, children: s.label }, s.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 flex items-center gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              id: "veg",
              checked: form.veg ?? false,
              onChange: (event) => setForm({ ...form, veg: event.target.checked }),
              className: "size-4 rounded"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "veg", className: "text-sm", children: t("Vegetarian", "አትክልታማ") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 mt-2 rounded-xl border border-border bg-surface-2/40 p-3 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("POS inventory controls", "የPOS ክምችት ቁጥጥር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Deduction rule", "የቅነሳ ደንብ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: form.stockDeductionRule ?? (form.stockSku ? "direct" : "recipe"),
                onChange: (event) => setForm({ ...form, stockDeductionRule: event.target.value }),
                className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
                disabled: butcherKgMode,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "direct", children: t("Direct stock SKU", "ቀጥተኛ የክምችት SKU") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "recipe", children: t("Recipe / BOM", "የምግብ አዘገጃጀት") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Stock deduction location", "የክምችት ቅነሳ ቦታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: butcherKgMode ? "Butcher" : form.stockDeductionLocation ?? "",
                onChange: (event) => setForm({ ...form, stockDeductionLocation: event.target.value || void 0 }),
                className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
                disabled: butcherKgMode,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("From station mapping", "ከጣቢያ ካርታ") }),
                  ["Main Bar", "VIP Bar", "Kitchen", "Butcher", "Coffee House"].map((location) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: location, children: location }, location))
                ]
              }
            ),
            butcherKgMode ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: t("Locked to Butcher House for kg sales.", "ለኪ.ግ ሽያጭ በቁራኛ ቤት ብቻ ተቆልፏል።") }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Selling unit", "የሽያጭ መለኪያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: form.sellingUnit ?? form.unitLabel ?? "",
                onChange: (event) => setForm({ ...form, sellingUnit: event.target.value || void 0 }),
                className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
                placeholder: form.unitLabel || "Plate"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Minimum stock", "ዝቅተኛ ክምችት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "number",
                min: 0,
                value: form.minimumStock ?? 0,
                onChange: (event) => setForm({ ...form, minimumStock: Math.max(0, Number(event.target.value) || 0) }),
                className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Out-of-stock behavior", "ከክምችት ውጭ ባህሪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: form.outOfStockBehavior ?? "",
                onChange: (event) => setForm({
                  ...form,
                  outOfStockBehavior: event.target.value || void 0
                }),
                className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Use inventory default", "የክምችት ነባሪ ተጠቀም") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "block", children: t("Block sale", "ሽያጭ አግድ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "warn_manager", children: t("Warn / manager override", "አስጠንቅቅ / አስተዳዳሪ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "allow_negative_authorized", children: t("Allow negative (authorized)", "አሉታዊ ፍቀድ (ፈቃድ ያለው)") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "auto_unavailable", children: t("Auto unavailable", "ራስ-ሰር አይገኝም") })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "flex-1 min-h-12 rounded-lg border border-border bg-card text-sm hover:bg-surface-2",
          children: t("Cancel", "ሰርዝ")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: submit,
          className: "flex-1 min-h-12 rounded-lg bg-ember text-ember-foreground text-sm font-semibold",
          children: t("Save", "አስቀምጥ")
        }
      )
    ] })
  ] }) });
}
const PAGE_SIZE = 20;
function useMenuPermissions(role) {
  const readOnly = role === "Cashier" || role === "Auditor";
  const canManage = role === "Branch Manager" || role === "Administrator" || role === "Inventory Administrator" || role === "Store Manager" || role === "Supervisor";
  const canPublish = canManage;
  const canBulkEdit = canManage;
  return { readOnly, canManage, canPublish, canBulkEdit };
}
function MenuShell({ store, stock }) {
  const t = useT();
  const lang = useLang();
  const { user } = useAuth();
  const permissions = useMenuPermissions(user?.role);
  const [tab, setTab] = reactExports.useState("items");
  const [filters, setFilters] = reactExports.useState(() => defaultMenuFilters());
  const [filtersExpanded, setFiltersExpanded] = reactExports.useState(false);
  const [page, setPage] = reactExports.useState(1);
  const [pageSize, setPageSize] = reactExports.useState(PAGE_SIZE);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [drawerInsight, setDrawerInsight] = reactExports.useState(null);
  const [editing, setEditing] = reactExports.useState(null);
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [newCategory, setNewCategory] = reactExports.useState("");
  const [showPosPreview, setShowPosPreview] = reactExports.useState(false);
  const [draftPending, setDraftPending] = reactExports.useState(false);
  const items = store.menuItems;
  const categories = store.menuCategories;
  const stations = store.menuStations;
  const insights = reactExports.useMemo(
    () => items.map(
      (item) => analyzeMenuItem(item, stations, stock.recipes, stock.items, stock.balances, stock.lots ?? [])
    ),
    [items, stations, stock.recipes, stock.items, stock.balances, stock.lots]
  );
  const insightMap = reactExports.useMemo(() => new Map(insights.map((row) => [row.item.id, row])), [insights]);
  const summary = reactExports.useMemo(
    () => computeMenuSummary(items, categories, stations, insights),
    [items, categories, stations, insights]
  );
  const stationSummaries = reactExports.useMemo(
    () => computeStationSummaries(
      items,
      stations,
      stock.recipes,
      stock.items,
      stock.balances,
      stock.lots ?? []
    ),
    [items, stations, stock.recipes, stock.items, stock.balances, stock.lots]
  );
  const filtered = reactExports.useMemo(
    () => filterMenuItems(insights, filters),
    [insights, filters, lang]
  );
  const issueCount = summary.routingProblems + summary.priceIssueCount;
  const hasPriceIssues = summary.priceIssueCount > 0;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = reactExports.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);
  const pageSteps = reactExports.useMemo(() => buildPaginationSteps(currentPage, totalPages), [currentPage, totalPages]);
  const startRow = filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endRow = Math.min(currentPage * pageSize, filtered.length);
  reactExports.useEffect(() => {
    setPage(1);
  }, [filters, tab, pageSize]);
  reactExports.useEffect(() => {
    setPage((current) => Math.min(Math.max(current, 1), totalPages));
  }, [totalPages]);
  function save(item) {
    const selectedStation = isConfiguredStation(item.station, stations) ? item.station : stations[0] ?? item.station;
    store.saveMenuItem({ ...item, station: selectedStation });
    setEditing(null);
    setShowAdd(false);
    setDraftPending(true);
    showSuccess(t("Saving to database…", "ወደ ዳታቤዝ በመቀመጥ ላይ…"));
  }
  function remove(id) {
    if (window.confirm(t("Delete this menu item?", "ይህን የምናሌ እቃ ሰርዝ?"))) {
      store.removeMenuItem(id);
      setDraftPending(true);
    }
  }
  function addCategory() {
    const value = newCategory.trim();
    if (!value) return;
    store.addMenuCategory(value);
    setNewCategory("");
    setDraftPending(true);
  }
  function editCategory(category) {
    const next = window.prompt(t("Rename category", "ምድብ እንደገና ይሰይሙ"), category)?.trim();
    if (!next || next === category) return;
    store.renameMenuCategory(category, next);
    setDraftPending(true);
  }
  function deleteCategory(category) {
    if (!window.confirm(t(`Delete category "${category}" and its menu items?`, `ምድብ "${category}" እና እቃዎቹን ሰርዝ?`))) return;
    store.removeMenuCategory(category);
    if (filters.category === category) setFilters((current) => ({ ...current, category: "All" }));
    setDraftPending(true);
  }
  function toggleSelect(id) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function toggleSelectAll() {
    if (selectedIds.size === pageItems.length) {
      setSelectedIds(/* @__PURE__ */ new Set());
    } else {
      setSelectedIds(new Set(pageItems.map((row) => row.item.id)));
    }
  }
  function applyBulkStation() {
    if (!permissions.canBulkEdit || selectedIds.size === 0) return;
    const station = window.prompt(t("Assign production station", "የምርት ጣቢያ"), stations[0])?.trim();
    if (!station || !isConfiguredStation(station, stations)) return;
    for (const id of selectedIds) {
      const item = items.find((row) => row.id === id);
      if (item) store.saveMenuItem({ ...item, station });
    }
    setSelectedIds(/* @__PURE__ */ new Set());
    setDraftPending(true);
  }
  function exportCsv(scope) {
    const rows = scope === "selected" ? items.filter((item) => selectedIds.has(item.id)) : scope === "filtered" ? filtered.map((row) => row.item) : items;
    downloadTextFile(`menu-export-${Date.now()}.csv`, exportMenuCsv(rows), "text/csv;charset=utf-8");
  }
  function filterByStation(station) {
    setTab("items");
    setFilters((current) => ({ ...current, station, quick: "all" }));
  }
  function publishMenu() {
    if (summary.routingProblems > 0) {
      showError(t("Fix routing problems before publishing.", "ከመሰራጨት በፊት የማስተላለፊያ ችግሮችን ያስተካክሉ።"));
      return;
    }
    void store.publishMenuChanges().then((result) => {
      if (!result.ok) {
        showError(
          result.error ? t(
            `Could not publish menu to the database.

${result.error}`,
            `ምናሌን ወደ ዳታቤዝ ማሰራጨት አልተቻለም።

${result.error}`
          ) : t("Could not publish menu to the database.", "ምናሌን ወደ ዳታቤዝ ማሰራጨት አልተቻለም።")
        );
        return;
      }
      setDraftPending(false);
      showSuccess(t("Menu published.", "ምናሌ ተሰራጭቷል።"));
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t("Menu", "ምናሌ"),
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: summary.lastUpdated }),
          draftPending && permissions.canPublish && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Unpublished", "ያልተሰራጨ") }),
          !permissions.readOnly && permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowAdd(true),
              className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
                " ",
                t("Add item", "እቃ ያክሉ")
              ]
            }
          ),
          !permissions.readOnly && permissions.canPublish && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: publishMenu,
              className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-semibold",
              children: t("Publish", "አሰራጭ")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowPosPreview(true),
              className: "h-10 px-3 rounded-lg border border-border bg-card text-sm",
              children: t("Preview", "ቅድመ-እይታ")
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setTab("items");
            setFilters((current) => ({ ...current, quick: "active" }));
          },
          className: "rounded-lg border border-border bg-card p-3 text-left hover:bg-surface-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Active", "ንቁ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold", children: summary.activeItems })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setTab("items");
            setFilters((current) => ({ ...current, quick: "out_of_stock" }));
          },
          className: "rounded-lg border border-border bg-card p-3 text-left hover:bg-surface-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Unavailable", "አይገኝም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold", children: summary.unavailableItems })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setTab("items");
            setFilters((current) => ({
              ...current,
              quick: hasPriceIssues ? "price_issues" : "missing_station"
            }));
          },
          className: "rounded-lg border border-border bg-card p-3 text-left hover:bg-surface-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Issues", "ችግሮች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `font-display text-2xl font-semibold ${issueCount ? "text-destructive" : ""}`, children: issueCount })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 overflow-x-auto pb-2 mb-3 border-b border-border", children: MENU_TABS.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setTab(entry.id),
        className: `shrink-0 h-9 px-4 rounded-lg text-sm font-medium transition-colors ${tab === entry.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground hover:bg-surface-2"}`,
        children: t(entry.labelEn, entry.labelAm)
      },
      entry.id
    )) }),
    tab === "items" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 overflow-x-auto mb-3 pb-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setFilters((current) => ({ ...current, station: "All" })),
            className: `shrink-0 h-8 px-3 rounded-lg text-xs font-medium border ${filters.station === "All" ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground"}`,
            children: t("All stations", "ሁሉም ጣቢያዎች")
          }
        ),
        stationSummaries.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => filterByStation(stat.station),
            className: `shrink-0 h-8 px-3 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 ${filters.station === stat.station ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StationIcon, { station: stat.station, className: "size-3.5" }),
              stat.station,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: stat.total })
            ]
          },
          stat.station
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MenuFiltersPanel,
        {
          filters,
          onChange: setFilters,
          categories,
          stations,
          resultCount: filtered.length,
          expanded: filtersExpanded,
          onToggleExpanded: () => setFiltersExpanded((value) => !value)
        }
      ),
      selectedIds.size > 0 && permissions.canBulkEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          selectedIds.size,
          " ",
          t("selected", "ተመርጠዋል")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: applyBulkStation,
            className: "h-8 px-2 rounded border border-border bg-card text-xs",
            children: t("Change station", "ጣቢያ ቀይር")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => exportCsv("selected"),
            className: "h-8 px-2 rounded border border-border bg-card text-xs",
            children: t("Export", "ላክ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedIds(/* @__PURE__ */ new Set()),
            className: "h-8 px-2 text-xs text-muted-foreground",
            children: t("Clear", "አጽዳ")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 lg:hidden", children: [
        pageItems.map((row) => {
          const item = row.item;
          const itemStation = isConfiguredStation(item.station, stations) ? item.station : stations[0] ?? item.station;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDrawerInsight(row), className: "w-full text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-11 rounded-lg bg-surface-2 grid place-items-center text-sm font-semibold shrink-0", children: item.emoji || item.name_en.slice(0, 2).toUpperCase() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold truncate", children: menuItemName(item, lang) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                      item.category,
                      " · ",
                      itemStation
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold shrink-0", children: formatETB(item.price) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Chip,
                    {
                      tone: row.availability === "Available" ? "teff" : row.availability === "Out of Stock" ? "destructive" : "gold",
                      children: row.availability
                    }
                  ),
                  row.priceIssues.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Price", "ዋጋ") })
                ] })
              ] })
            ] }) }),
            !permissions.readOnly && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex justify-end gap-1 border-t border-border pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setEditing(item),
                  className: "size-8 grid place-items-center rounded-lg border border-border",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => remove(item.id),
                  className: "size-8 grid place-items-center rounded-lg border border-border text-destructive",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" })
                }
              )
            ] })
          ] }, item.id);
        }),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-muted-foreground py-10 text-sm", children: t("No menu items match", "ምንም የሚመሳሰሉ ምናሌ እቃዎች የሉም") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden hidden lg:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            !permissions.readOnly && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 w-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: pageItems.length > 0 && selectedIds.size === pageItems.length,
                onChange: toggleSelectAll,
                className: "size-4"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5", children: t("Item", "እቃ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5", children: t("Category", "ምድብ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5", children: t("Station", "ጣቢያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5", children: t("Price", "ዋጋ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5", children: t("Status", "ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pageItems.map((row) => {
            const item = row.item;
            const itemStation = isConfiguredStation(item.station, stations) ? item.station : stations[0] ?? item.station;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-t border-border hover:bg-surface-2/60 cursor-pointer",
                onClick: () => setDrawerInsight(row),
                children: [
                  !permissions.readOnly && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", onClick: (event) => event.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: selectedIds.has(item.id),
                      onChange: () => toggleSelect(item.id),
                      className: "size-4"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-[180px]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-9 rounded-lg bg-surface-2 grid place-items-center text-xs font-semibold shrink-0", children: item.emoji || item.name_en.slice(0, 2).toUpperCase() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: menuItemName(item, lang) }),
                      item.name_am && lang !== "am" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: item.name_am }) : null
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground", children: item.category }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: stationTone(itemStation), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StationIcon, { station: itemStation, className: "size-3" }),
                    " ",
                    itemStation
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 text-right font-mono font-semibold", children: [
                    formatETB(item.price),
                    row.priceIssues.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "inline size-3 text-gold ml-1" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Chip,
                    {
                      tone: row.availability === "Available" ? "teff" : row.availability === "Out of Stock" ? "destructive" : "gold",
                      children: row.availability
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", onClick: (event) => event.stopPropagation(), children: !permissions.readOnly && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setEditing(item),
                        className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
                        title: t("Edit", "አስተካክል"),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => remove(item.id),
                        className: "size-8 grid place-items-center rounded-lg hover:bg-destructive/10 hover:text-destructive",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" })
                      }
                    )
                  ] }) })
                ]
              },
              item.id
            );
          }) })
        ] }) }),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-muted-foreground py-10 text-sm", children: t("No menu items match", "ምንም የሚመሳሰሉ ምናሌ እቃዎች የሉም") })
      ] }),
      filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Showing", "የሚታዩ"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
              startRow,
              "-",
              endRow
            ] }),
            " ",
            t("of", "ከ"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: filtered.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: pageSize,
              onChange: (event) => setPageSize(Number(event.target.value)),
              className: "h-8 px-2 rounded border border-border bg-card text-xs",
              children: [10, 20, 50].map((size) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: size, children: [
                size,
                " / ",
                t("page", "ገጽ")
              ] }, size))
            }
          )
        ] }),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage((current) => Math.max(1, current - 1)),
              disabled: currentPage === 1,
              className: "inline-flex size-8 items-center justify-center rounded-lg border border-border disabled:opacity-50",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" })
            }
          ),
          pageSteps.map(
            (step, index) => step === "ellipsis" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "inline-flex size-8 items-center justify-center text-muted-foreground",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "size-4" })
              },
              `ellipsis-${index}`
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setPage(step),
                className: `inline-flex size-8 items-center justify-center rounded-lg border text-sm ${step === currentPage ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-surface-2"}`,
                children: step
              },
              step
            )
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage((current) => Math.min(totalPages, current + 1)),
              disabled: currentPage === totalPages,
              className: "inline-flex size-8 items-center justify-center rounded-lg border border-border disabled:opacity-50",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" })
            }
          )
        ] })
      ] })
    ] }),
    tab === "categories" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: t("Categories", "ምድቦች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: summary.totalCategories })
      ] }),
      !permissions.readOnly && permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: newCategory,
            onChange: (event) => setNewCategory(event.target.value),
            onKeyDown: (event) => {
              if (event.key === "Enter") addCategory();
            },
            placeholder: t("New category…", "አዲስ ምድብ…"),
            className: "flex-1 h-10 px-3 rounded-lg border border-border bg-card text-sm"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: addCategory,
            className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-medium",
            children: t("Add", "አክል")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: categories.filter((category) => category !== "All").map((category) => {
        const count = items.filter((item) => item.category === category).length;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "text-left min-w-0",
                  onClick: () => {
                    setTab("items");
                    setFilters((current) => ({ ...current, category, quick: "all" }));
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: category }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                      count,
                      " ",
                      t("items", "እቃዎች")
                    ] })
                  ]
                }
              ),
              !permissions.readOnly && permissions.canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => editCategory(category),
                    className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => deleteCategory(category),
                    className: "size-8 grid place-items-center rounded-lg hover:bg-destructive/10 hover:text-destructive",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" })
                  }
                )
              ] })
            ]
          },
          category
        );
      }) })
    ] }),
    tab === "export" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-2", children: t("Export menu", "ምናሌ ላክ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: t(
        "Download your menu as CSV for backup or editing.",
        "ምናሌዎን ለመጠባበቂያ ወይም ለማስተካከል እንደ CSV ያውርዱ።"
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => exportCsv("all"),
            className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-medium",
            children: t("Export all", "ሁሉንም ላክ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => exportCsv("filtered"),
            className: "h-10 px-4 rounded-lg border border-border bg-card text-sm",
            children: t("Export filtered", "የተጣሩትን ላክ")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MenuItemDrawer,
      {
        insight: drawerInsight,
        onClose: () => setDrawerInsight(null),
        readOnly: permissions.readOnly,
        onEdit: drawerInsight && !permissions.readOnly ? () => {
          setEditing(drawerInsight.item);
          setDrawerInsight(null);
        } : void 0
      }
    ),
    (editing || showAdd) && !permissions.readOnly && /* @__PURE__ */ jsxRuntimeExports.jsx(
      MenuItemModal,
      {
        item: editing ?? void 0,
        categories: categories.filter((category) => category !== "All"),
        stations,
        stockItems: stock.items,
        balances: stock.balances,
        lots: stock.lots,
        onClose: () => {
          setEditing(null);
          setShowAdd(false);
        },
        onSave: save
      }
    ),
    showPosPreview && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-4xl w-full max-h-[90vh] overflow-y-auto !p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("POS Preview", "POS ቅድመ-እይታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setShowPosPreview(false),
            className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-4 overflow-x-auto", children: categories.filter((category) => category !== "All").map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: category }, category)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", children: items.slice(0, 24).map((item) => {
        const row = insightMap.get(item.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-10 rounded-lg bg-surface-2 grid place-items-center text-sm font-semibold", children: item.emoji || item.name_en.slice(0, 2) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: menuItemName(item, lang) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm", children: formatETB(item.price) })
            ] })
          ] }),
          row && row.availability !== "Available" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "destructive", children: row.availability })
        ] }, item.id);
      }) })
    ] }) })
  ] });
}
function MenuRoute() {
  const store = useStore();
  const stock = useStockManagementModule();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(MenuShell, { store, stock: {
    items: stock.items,
    recipes: stock.recipes,
    balances: stock.balances,
    lots: stock.lots
  } });
}
export {
  MenuRoute as component
};

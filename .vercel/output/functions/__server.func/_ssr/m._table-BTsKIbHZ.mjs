import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { e6 as Route$6, e7 as setGuestTenantSlug, r as loadRestaurantProfile, e8 as loadProductionStations, e9 as findStoredTable, ea as loadStoredMenuItems, a as useLang, b as useSetLang, eb as vatBreakdown, ec as loadBackendRestaurantProfile, ed as loadGuestOrderingSnapshot, ee as upsertGuestOrderRequest, ef as encodeGuestOrderQr, al as menuCategoryName, an as menuItemGlyph, X as formatETB, bN as resolveProductionStation, ao as menuItemName } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { e as ClipboardList, aL as Minus, k as Plus, X, T as Trash2, bj as QrCode, aj as Send, aH as UserCheck, bl as ArrowLeft } from "../_libs/lucide-react.mjs";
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
function stationForItem(item, stations) {
  return resolveProductionStation(item, stations);
}
function isButcherStationName(station) {
  const key = station.toLowerCase();
  return key.includes("butcher") || key.includes("meat") || key.includes("grill");
}
function isKiloPricedItem(item, stations) {
  return item.pricingMode === "kg" || isButcherStationName(stationForItem(item, stations));
}
function itemQtyStep(item, stations) {
  if (!isKiloPricedItem(item, stations)) return 1;
  return Number.isFinite(item.qtyStep ?? NaN) && (item.qtyStep ?? 0) > 0 ? item.qtyStep ?? 0.25 : 0.25;
}
function itemDefaultQty(item, stations) {
  if (!isKiloPricedItem(item, stations)) return 1;
  return Number.isFinite(item.defaultQty ?? NaN) && (item.defaultQty ?? 0) > 0 ? item.defaultQty ?? 1 : 1;
}
function normalizeQty(value) {
  return Math.round(value * 1e3) / 1e3;
}
function formatLineQty(line, stations) {
  if (!isKiloPricedItem(line.item, stations)) return `${line.qty}`;
  return `${line.qty.toLocaleString(void 0, {
    maximumFractionDigits: 3
  })} ${line.item.unitLabel ?? "kg"}`;
}
function itemUnitLabel(item, stations) {
  return isKiloPricedItem(item, stations) ? `per ${item.unitLabel ?? "kg"}` : "each";
}
function orderItem(item, stations) {
  if (!isKiloPricedItem(item, stations) || item.unitLabel) return item;
  return {
    ...item,
    pricingMode: "kg",
    unitLabel: "kg"
  };
}
function GuestMenu() {
  const {
    table
  } = Route$6.useParams();
  const {
    r: restaurantCode
  } = Route$6.useSearch();
  setGuestTenantSlug(restaurantCode);
  const [restaurantProfile, setRestaurantProfile] = reactExports.useState(() => loadRestaurantProfile());
  const [stations, setStations] = reactExports.useState(() => loadProductionStations());
  const [assignedTable, setAssignedTable] = reactExports.useState(() => findStoredTable(table));
  const [menuItems, setMenuItems] = reactExports.useState(() => loadStoredMenuItems([]));
  const lang = useLang();
  const setLang = useSetLang();
  const [cat, setCat] = reactExports.useState("All");
  const [cart, setCart] = reactExports.useState([]);
  const [screen, setScreen] = reactExports.useState("menu");
  const [note, setNote] = reactExports.useState("");
  const [submittedOrder, setSubmittedOrder] = reactExports.useState(null);
  const categories = ["All", ...Array.from(new Set(menuItems.map((item) => item.category))).sort()];
  const assignedWaiter = assignedTable?.server ?? "Unassigned waiter";
  const assignedArea = assignedTable?.area ?? "Main Hall";
  const items = cat === "All" ? menuItems : menuItems.filter((item) => item.category === cat);
  const subtotal = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);
  const {
    vat,
    total
  } = vatBreakdown(subtotal);
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const label = (item) => menuItemName(item, lang);
  reactExports.useEffect(() => {
    void loadBackendRestaurantProfile().then((profile) => {
      if (profile) setRestaurantProfile(profile);
    }).catch((error) => console.warn("Failed to load restaurant profile", error));
  }, []);
  reactExports.useEffect(() => {
    let active = true;
    void loadGuestOrderingSnapshot(table).then((snapshot) => {
      if (!active || !snapshot) return;
      setMenuItems(snapshot.menuItems);
      setAssignedTable(snapshot.table ?? findStoredTable(table));
      if (snapshot.stations.length > 0) setStations(snapshot.stations);
    }).catch((error) => console.error("Failed to load guest menu", error));
    return () => {
      active = false;
    };
  }, [table]);
  function add(item) {
    const step = itemQtyStep(item, stations);
    const defaultQty = itemDefaultQty(item, stations);
    setCart((current) => {
      const existing = current.find((line) => line.item.id === item.id);
      return existing ? current.map((line) => line.item.id === item.id ? {
        ...line,
        qty: normalizeQty(line.qty + step)
      } : line) : [...current, {
        item,
        qty: normalizeQty(defaultQty)
      }];
    });
  }
  function dec(id) {
    setCart((current) => current.flatMap((line) => {
      if (line.item.id !== id) return [line];
      const nextQty = normalizeQty(line.qty - itemQtyStep(line.item, stations));
      return nextQty > 0 ? [{
        ...line,
        qty: nextQty
      }] : [];
    }));
  }
  function buildRequest(status) {
    return {
      id: submittedOrder?.id ?? `guest-${Date.now()}`,
      tableNumber: table,
      area: assignedArea,
      waiter: assignedWaiter,
      status,
      note: note.trim(),
      createdAt: (/* @__PURE__ */ new Date()).toLocaleString("en-GB"),
      total,
      items: cart.map((line) => ({
        item: orderItem(line.item, stations),
        qty: line.qty
      }))
    };
  }
  function sendToWaiter() {
    if (cart.length === 0) return;
    const request = buildRequest("SENT_TO_WAITER");
    upsertGuestOrderRequest(request);
    setSubmittedOrder(request);
    setScreen("confirmed");
  }
  function generateOrderQr() {
    if (cart.length === 0) return;
    const request = buildRequest("QR_GENERATED");
    upsertGuestOrderRequest(request);
    setSubmittedOrder(request);
    setScreen("orderQr");
  }
  if (screen === "confirmed") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmedScreen, { request: submittedOrder, table, total, onBack: () => {
      setCart([]);
      setNote("");
      setSubmittedOrder(null);
      setScreen("menu");
    } });
  }
  if (screen === "orderQr" && submittedOrder) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(OrderQrScreen, { request: submittedOrder, qrValue: encodeGuestOrderQr(submittedOrder), onSendToWaiter: () => {
      const next = {
        ...submittedOrder,
        status: "SENT_TO_WAITER"
      };
      upsertGuestOrderRequest(next);
      setSubmittedOrder(next);
      setScreen("confirmed");
    }, onBack: () => setScreen("request") });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background max-w-md mx-auto relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 h-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          restaurantProfile.logoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: restaurantProfile.logoUrl, alt: `${restaurantProfile.name} logo`, className: "size-8 rounded-lg object-cover bg-card border border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-sm font-semibold leading-none", children: restaurantProfile.shortName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground mt-0.5", children: [
              "Table ",
              table
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center rounded-full border border-border p-0.5 text-xs bg-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setLang("en"), className: `px-2.5 h-6 rounded-full font-medium transition-colors ${lang === "en" ? "bg-ember text-ember-foreground" : "text-muted-foreground"}`, children: "EN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setLang("am"), className: `px-2.5 h-6 rounded-full font-medium transition-colors ${lang === "am" ? "bg-ember text-ember-foreground" : "text-muted-foreground"}`, children: "AM" })
          ] }),
          count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setScreen("request"), className: "relative size-9 grid place-items-center rounded-full bg-ember text-ember-foreground shadow-[var(--shadow-glow)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 size-4 rounded-full bg-foreground text-background text-[9px] font-bold grid place-items-center", children: count })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-none", children: categories.map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(category), className: `shrink-0 h-8 px-3.5 rounded-full text-xs font-medium transition-colors ${cat === category ? "bg-ember text-ember-foreground shadow-[var(--shadow-glow)]" : "bg-surface-2 text-muted-foreground hover:text-foreground"}`, children: menuCategoryName(category, lang) }, category)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-4 rounded-2xl bg-ember text-ember-foreground px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.18em] opacity-80", children: "Welcome" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl font-semibold mt-0.5", children: restaurantProfile.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs opacity-85 mt-1", children: "Browse, create your order, then send it to your waiter." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-3 rounded-xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground", children: [
      "Assigned waiter: ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: assignedWaiter }),
      ". The waiter reviews your order and sends it to cashier."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-32 space-y-2", children: [
      items.map((item) => {
        const line = cart.find((entry) => entry.item.id === item.id);
        const station = stationForItem(item, stations);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `surface-card !p-0 overflow-hidden transition-all ${line ? "ring-2 ring-ember/40" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-stretch", children: [
          menuItemGlyph(item.emoji, lang) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 shrink-0 bg-surface-2 grid place-items-center text-4xl py-4", children: menuItemGlyph(item.emoji, lang) }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-sm leading-tight", children: label(item) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold", children: formatETB(item.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: itemUnitLabel(item, stations) }),
                item.veg && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-1.5 h-4 rounded-full text-[9px] font-medium bg-teff/15 text-teff", children: "Veg" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-1.5 h-4 rounded-full text-[9px] bg-surface-2 text-muted-foreground", children: station })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: line ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(item.id), className: "size-7 grid place-items-center rounded-full border border-border bg-card hover:bg-surface-2 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-12 text-center text-sm font-bold", children: formatLineQty(line, stations) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(item), className: "size-7 grid place-items-center rounded-full bg-ember text-ember-foreground hover:opacity-90 transition-opacity", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3" }) })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(item), className: "size-8 grid place-items-center rounded-full bg-ember text-ember-foreground shadow-[var(--shadow-glow)] hover:opacity-90 transition-opacity", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) }) })
          ] }) })
        ] }) }, item.id);
      }),
      items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border-2 border-dashed border-border p-8 text-center text-sm text-muted-foreground", children: "No menu items are available yet." })
    ] }),
    count > 0 && screen === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-0 inset-x-0 max-w-md mx-auto p-4 bg-background/95 backdrop-blur-sm border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setScreen("request"), className: "w-full h-14 rounded-2xl bg-ember text-ember-foreground font-semibold shadow-[var(--shadow-glow)] flex items-center justify-between px-5 hover:opacity-95 transition-opacity", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-7 grid place-items-center rounded-full bg-ember-foreground/20 text-sm font-bold", children: count }),
        "Review order"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-base", children: formatETB(total) })
    ] }) }),
    screen === "request" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm flex items-end justify-center", onClick: () => setScreen("menu"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: (event) => event.stopPropagation(), className: "bg-background rounded-t-3xl w-full max-w-md max-h-[90vh] flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-3 pb-1 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-border" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "Your order" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setScreen("menu"), className: "size-8 grid place-items-center rounded-full bg-surface-2 hover:bg-accent transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-5 mb-3 rounded-xl bg-surface-2 px-3 py-2 text-xs text-muted-foreground", children: [
        "Your assigned waiter is",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: assignedWaiter }),
        ". Send it now or generate an order QR for the waiter to scan."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-5 space-y-2 pb-2", children: cart.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-2 border-b border-border last:border-0", children: [
        menuItemGlyph(line.item.emoji, lang) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: menuItemGlyph(line.item.emoji, lang) }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium truncate", children: label(line.item) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground font-mono", children: [
            formatETB(line.item.price),
            " ",
            itemUnitLabel(line.item, stations)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(line.item.id), className: "size-7 grid place-items-center rounded-full border border-border hover:bg-surface-2", children: line.qty <= itemQtyStep(line.item, stations) ? /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3 text-destructive" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-3" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-12 text-center text-sm font-bold", children: formatLineQty(line, stations) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(line.item), className: "size-7 grid place-items-center rounded-full bg-ember text-ember-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-mono font-semibold w-16 text-right shrink-0", children: formatETB(line.item.price * line.qty) })
      ] }, line.item.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-3 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: note, onChange: (event) => setNote(event.target.value), placeholder: "Add a note for the waiter", rows: 2, className: "w-full px-3 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none text-muted-foreground placeholder:text-muted-foreground/60" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-6 shrink-0 border-t border-border pt-3 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal estimate" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(subtotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "VAT estimate" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(vat) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-semibold text-base border-t border-dashed border-border pt-2 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(total) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: generateOrderQr, className: "h-13 py-3.5 rounded-2xl border border-border bg-card font-semibold text-center hover:bg-surface-2 transition-colors inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "size-4" }),
            " Generate QR"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendToWaiter, className: "h-13 py-3.5 rounded-2xl bg-ember text-ember-foreground font-semibold shadow-[var(--shadow-glow)] text-center hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
            " Send to waiter"
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
function OrderQrScreen({
  request,
  qrValue,
  onSendToWaiter,
  onBack
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background max-w-md mx-auto px-5 py-6 flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onBack, className: "self-start h-9 px-3 rounded-lg border border-border bg-card text-sm inline-flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4" }),
      " Back"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-xl bg-ember/10 text-ember grid place-items-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "size-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold", children: "Order QR" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-2 max-w-xs", children: [
        "Show this QR to ",
        request.waiter,
        ". The waiter scans it from the QR Scanner sidebar, reviews the order, and sends it to cashier."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 rounded-3xl bg-white p-5 shadow-[var(--shadow-soft)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: qrValue, size: 230, level: "M", includeMargin: false }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 w-full rounded-xl bg-surface-2 p-4 text-sm space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Table" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: request.tableNumber })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Waiter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: request.waiter })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Items" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: request.items.reduce((sum, line) => sum + line.qty, 0) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Estimated total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(request.total) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onSendToWaiter, className: "w-full h-12 rounded-2xl bg-ember text-ember-foreground font-semibold shadow-[var(--shadow-glow)] inline-flex items-center justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
      " Also send to waiter"
    ] })
  ] });
}
function ConfirmedScreen({
  request,
  table,
  total,
  onBack
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background max-w-md mx-auto flex flex-col items-center justify-center px-6 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-24 rounded-full bg-teff/15 grid place-items-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "size-12 text-teff" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold mb-2", children: "Order sent to waiter" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mb-6", children: [
      request?.waiter ?? "Your waiter",
      " will review it and send it to cashier."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full rounded-2xl bg-surface-2 p-5 mb-8 text-sm space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: table })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Estimated total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(total) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "After receipt" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Waiter" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: request?.waiter ?? "Assigned waiter" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-teff font-medium", children: "Sent to waiter" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onBack, className: "w-full h-12 rounded-2xl bg-ember text-ember-foreground font-semibold shadow-[var(--shadow-glow)] hover:opacity-95 transition-opacity", children: "Browse more" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Thank you" })
  ] });
}
export {
  GuestMenu as component
};

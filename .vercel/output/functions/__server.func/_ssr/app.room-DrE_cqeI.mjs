import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as useStore, ae as useT, a as useLang, d as useModuleRecords, d6 as ROOM_ORDERS, P as PageHeader, N as Stat, X as formatETB, O as Card, Q as Chip, a3 as orderLineName, an as menuItemGlyph, ao as menuItemName } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { k as Plus, a7 as ArrowRight, b5 as Hotel, b6 as BedDouble, X } from "../_libs/lucide-react.mjs";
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
const STATUS_CYCLE = {
  New: "Preparing",
  Preparing: "On the way",
  "On the way": "Delivered"
};
const STATUS_TONE = {
  New: "ember",
  Preparing: "gold",
  "On the way": "teff",
  Delivered: "muted"
};
function roomStatusLabel(status, t) {
  if (status === "New") return t("New", "አዲስ");
  if (status === "Preparing") return t("Preparing", "እየተዘጋጀ");
  if (status === "On the way") return t("On the way", "በመንገድ ላይ");
  return t("Delivered", "ደርሷል");
}
function roomOrderItemName(item, menuItems, lang) {
  return orderLineName(item, menuItems, lang);
}
function RoomService() {
  const store = useStore();
  const t = useT();
  const lang = useLang();
  const {
    records: orders,
    setRecords: setOrders
  } = useModuleRecords("room_orders", ROOM_ORDERS.map((o) => ({
    ...o
  })));
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [filter, setFilter] = reactExports.useState("Active");
  const active = orders.filter((o) => o.status !== "Delivered").length;
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  function advance(id) {
    setOrders((prev) => prev.map((o) => o.id === id && STATUS_CYCLE[o.status] ? {
      ...o,
      status: STATUS_CYCLE[o.status]
    } : o));
  }
  const list = filter === "Active" ? orders.filter((o) => o.status !== "Delivered") : orders;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Room Service", "የክፍል አገልግሎት"), subtitle: t("In-room dining orders - charged to guest folio", "የክፍል ውስጥ ምግብ ትዕዛዞች - ወደ የእንግዳ ፎሊዮ ይጨምራሉ"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
      " ",
      t("New order", "አዲስ ትዕዛዝ")
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Active orders", "ንቁ ትዕዛዞች"), value: `${active}`, tone: "ember", icon: "BedDouble" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Today's revenue", "የዛሬ ገቢ"), value: formatETB(revenue), tone: "teff", icon: "TrendingUp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("On the way", "በመንገድ ላይ"), value: `${orders.filter((o) => o.status === "On the way").length}`, tone: "gold", icon: "Truck" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Delivered", "ደርሷል"), value: `${orders.filter((o) => o.status === "Delivered").length}`, icon: "CheckCircle" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-5", children: [{
      key: "Active",
      label: t("Active", "ንቁ")
    }, {
      key: "All",
      label: t("All", "ሁሉም")
    }].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(item.key), className: `h-9 px-4 rounded-full text-sm font-medium transition-colors ${filter === item.key ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`, children: item.label }, item.key)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-4", children: [
      list.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg font-semibold", children: o.room }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: STATUS_TONE[o.status] ?? "muted", children: roomStatusLabel(o.status, t) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: o.guest }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground font-mono mt-0.5", children: [
              t("Folio", "ፎሊዮ"),
              " ",
              o.folio,
              " · ",
              t("Ordered", "ታዘዘ"),
              " ",
              o.placedAt
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl font-semibold font-mono", children: formatETB(o.total) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 mb-4", children: o.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            item.qty,
            "x ",
            roomOrderItemName(item, store.menuItems, lang)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: formatETB(item.price) })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          o.status !== "Delivered" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => advance(o.id), className: "flex-1 h-9 rounded-lg bg-ember/10 text-ember text-sm font-medium hover:bg-ember/20 transition-colors inline-flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" }),
            " ",
            t("Next", "ቀጣይ"),
            " ",
            roomStatusLabel(STATUS_CYCLE[o.status], t)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex-1 h-9 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 ${o.status === "Delivered" ? "bg-teff/10 text-teff" : "bg-surface-2 text-muted-foreground"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Hotel, { className: "size-3.5" }),
            " ",
            t("Charge to room", "ወደ ክፍል ይመዝግቡ")
          ] })
        ] })
      ] }, o.id)),
      list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 text-center py-16 text-muted-foreground text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BedDouble, { className: "size-10 mx-auto mb-3 opacity-30" }),
        t("No active room service orders", "ንቁ የክፍል አገልግሎት ትዕዛዞች የሉም")
      ] })
    ] }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(NewRoomOrderModal, { menuItems: store.menuItems, onClose: () => setShowAdd(false), onSave: (o) => {
      setOrders((prev) => [o, ...prev]);
      setShowAdd(false);
    } })
  ] });
}
function NewRoomOrderModal({
  menuItems,
  onClose,
  onSave
}) {
  const t = useT();
  const lang = useLang();
  const [room, setRoom] = reactExports.useState("R-101");
  const [guest, setGuest] = reactExports.useState("");
  const [selected, setSelected] = reactExports.useState([]);
  const foodItems = menuItems.filter((m) => m.category !== "Drinks");
  function toggleItem(m) {
    const label = menuItemName(m, lang);
    setSelected((prev) => {
      const ex = prev.find((s) => s.menuItemId === m.id);
      return ex ? prev.filter((s) => s.menuItemId !== m.id) : [...prev, {
        menuItemId: m.id,
        name: label,
        qty: 1,
        price: m.price
      }];
    });
  }
  function submit() {
    if (!guest || selected.length === 0) return;
    const total = selected.reduce((s, i) => s + i.price * i.qty, 0);
    const now = /* @__PURE__ */ new Date();
    onSave({
      id: `ro${Date.now()}`,
      room,
      guest,
      items: selected,
      status: "New",
      placedAt: `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`,
      total,
      folio: `F-${Math.floor(1e3 + Math.random() * 9e3)}`
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("New Room Service Order", "አዲስ የክፍል አገልግሎት ትዕዛዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Room", "ክፍል") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: room, onChange: (e) => setRoom(e.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: ["R-101", "R-102", "R-201", "R-204", "R-302", "R-405"].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: r }, r)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Guest name", "የእንግዳ ስም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: guest, onChange: (e) => setGuest(e.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-2", children: t("Select items", "እቃዎችን ይምረጡ") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 mb-5 max-h-52 overflow-y-auto", children: foodItems.map((m) => {
      const sel = selected.find((s) => s.menuItemId === m.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: () => toggleItem(m), className: `flex items-center gap-2 p-2 rounded-lg border cursor-pointer text-sm transition-colors ${sel ? "border-ember bg-ember/10" : "border-border hover:bg-surface-2"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: menuItemGlyph(m.emoji, lang) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: menuItemName(m, lang) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-mono", children: formatETB(m.price) })
        ] })
      ] }, m.id);
    }) }),
    selected.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 p-3 rounded-lg bg-surface-2 text-sm", children: [
      t("Total", "ጠቅላላ"),
      ":",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatETB(selected.reduce((s, i) => s + i.price * i.qty, 0)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, disabled: !guest || selected.length === 0, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold disabled:opacity-40", children: t("Place order", "ትዕዛዝ ያስገቡ") })
    ] })
  ] }) });
}
export {
  RoomService as component
};

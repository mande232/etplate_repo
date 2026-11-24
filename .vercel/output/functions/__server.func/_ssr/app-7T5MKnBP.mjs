import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, f as useRouterState, L as Link, O as Outlet } from "../_libs/tanstack__react-router.mjs";
import { M as EllipsisVertical, N as House, O as Sun, Q as Moon, V as LogOut, Y as Menu, Z as PanelLeftOpen, _ as PanelLeftClose, p as Icons, $ as Circle, a0 as Bell } from "../_libs/lucide-react.mjs";
import { a as useAuth, u as useStore, S as StockModuleProvider, b as useLang, c as useSetLang, d as useCalendar, e as useSetCalendar, f as connectOrdersSocket, s as subscribeOrdersSocket, g as canApproveOrderReturns, h as showInfo, R as ROLE_NAV, i as useModuleRecords, E as EMPTY_MODULE_RECORDS, B as BRANCH_PRINTERS_MODULE_KEY, j as cacheBranchPrinters, k as formatEthiopic, l as useStockManagementModule, m as canApproveOrderVoids } from "./router-Vb911OjB.mjs";
import { g as getNotificationsForUser } from "./notifications-89ev3ZdY.mjs";
import { u as useFailedPrintReprintJobs } from "./print-gateway-BMaukRwp.mjs";
import "../_libs/sonner.mjs";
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
function StockModuleBridge({ children }) {
  const { salesRecords } = useStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StockModuleProvider, { salesRecords, children });
}
const EMPTY_POS_SEARCH = {
  table: void 0,
  area: void 0,
  waiter: void 0,
  orderId: void 0,
  mode: void 0
};
function useNotificationCount(user) {
  const {
    orders,
    menuStations
  } = useStore();
  const stockModule = useStockManagementModule();
  const printReprintJobs = useFailedPrintReprintJobs(canApproveOrderVoids(user.role));
  return reactExports.useMemo(() => getNotificationsForUser(user, orders, stockModule.balances, stockModule.requests, stockModule.transfers, menuStations, void 0, "en", printReprintJobs).length, [user, orders, stockModule.balances, stockModule.requests, stockModule.transfers, menuStations, printReprintJobs]);
}
function NotificationBell({
  user,
  t
}) {
  const notificationCount = useNotificationCount(user);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/notifications", className: "relative size-11 grid place-items-center rounded-md border border-border bg-card hover:bg-surface-2", title: `${notificationCount} ${t("new notifications", "አዲስ ማሳወቂያዎች")}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "size-3.5" }),
    notificationCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-ember text-ember-foreground text-[9px] font-bold grid place-items-center", children: notificationCount > 9 ? "9+" : notificationCount })
  ] });
}
function NavNotificationBadge({
  user,
  active
}) {
  const notificationCount = useNotificationCount(user);
  if (notificationCount <= 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `ml-auto grid h-4 min-w-4 place-items-center rounded-full px-1 text-[9px] font-bold ${active ? "bg-background text-foreground" : "bg-ember text-ember-foreground"}`, children: notificationCount > 9 ? "9+" : notificationCount });
}
const NAV = [{
  to: "/app",
  label: "Dashboard",
  icon: "LayoutDashboard",
  group: "Overview"
}, {
  to: "/app/notifications",
  label: "Notifications",
  icon: "BellRing",
  group: "Overview"
}, {
  to: "/app/pos",
  label: "POS",
  icon: "Receipt",
  group: "Service"
}, {
  to: "/app/kds",
  label: "Stations",
  icon: "ChefHat",
  group: "Service"
}, {
  to: "/app/tables",
  label: "Tables",
  icon: "LayoutGrid",
  group: "Service"
}, {
  to: "/app/orders",
  label: "Orders",
  icon: "ClipboardList",
  group: "Service"
}, {
  to: "/app/reservations",
  label: "Reservations",
  icon: "CalendarClock",
  group: "Service"
}, {
  to: "/app/digital-menu",
  label: "Digital Menu",
  icon: "QrCode",
  group: "Service"
}, {
  to: "/app/qr-scanner",
  label: "QR Scanner",
  icon: "ScanQrCode",
  group: "Service"
}, {
  to: "/app/menu",
  label: "Menu",
  icon: "BookOpen",
  group: "Catalog"
}, {
  to: "/app/stock-management",
  label: "Stock Management",
  icon: "Warehouse",
  group: "Catalog"
}, {
  to: "/app/purchases",
  label: "Purchases",
  icon: "ShoppingBag",
  group: "Catalog"
}, {
  to: "/app/suppliers",
  label: "Suppliers",
  icon: "Truck",
  group: "Catalog"
}, {
  to: "/app/customers",
  label: "Customers",
  icon: "Users",
  group: "People"
}, {
  to: "/app/staff",
  label: "Staff Management",
  icon: "IdCard",
  group: "People"
}, {
  to: "/app/staff-sales",
  label: "Staff Sales",
  icon: "UserRoundCheck",
  group: "People"
}, {
  to: "/app/staff-consumption",
  label: "Staff Consumption",
  icon: "Coffee",
  group: "People"
}, {
  to: "/app/events",
  label: "Events",
  icon: "PartyPopper",
  group: "Operations"
}, {
  to: "/app/catering",
  label: "Catering",
  icon: "UtensilsCrossed",
  group: "Operations"
}, {
  to: "/app/payments",
  label: "Payments",
  icon: "Wallet",
  group: "Finance"
}, {
  to: "/app/receipts",
  label: "Receipts",
  icon: "Receipt",
  group: "Finance"
}, {
  to: "/app/reports",
  label: "Reports",
  icon: "BarChart3",
  group: "Finance"
}, {
  to: "/app/printer-settings",
  label: "POS Printer",
  icon: "Printer",
  group: "System"
}, {
  to: "/app/settings",
  label: "Settings",
  icon: "Settings2",
  group: "Finance"
}];
const GROUP_LABELS = {
  Overview: {
    en: "Overview",
    am: "አጠቃላይ"
  },
  Service: {
    en: "Service",
    am: "አገልግሎት"
  },
  Catalog: {
    en: "Catalog",
    am: "ሜኑ እና ክምችት"
  },
  People: {
    en: "People",
    am: "ሰራተኛ እና ደንበኛ"
  },
  Operations: {
    en: "Operations",
    am: "ስራዎች"
  },
  Finance: {
    en: "Finance",
    am: "ፋይናንስ"
  },
  System: {
    en: "System",
    am: "ስርዓት"
  }
};
const NAV_LABELS = {
  Dashboard: {
    en: "Dashboard",
    am: "ዳሽቦርድ"
  },
  Notifications: {
    en: "Notifications",
    am: "ማሳወቂያዎች"
  },
  POS: {
    en: "POS",
    am: "POS"
  },
  Stations: {
    en: "Stations",
    am: "ጣቢያዎች"
  },
  Tables: {
    en: "Tables",
    am: "ጠረጴዛዎች"
  },
  Orders: {
    en: "Orders",
    am: "ትዕዛዞች"
  },
  Reservations: {
    en: "Reservations",
    am: "ቦታ ማስያዝ"
  },
  "Digital Menu": {
    en: "Digital Menu",
    am: "ዲጂታል ሜኑ"
  },
  "QR Scanner": {
    en: "QR Scanner",
    am: "QR ስካነር"
  },
  Menu: {
    en: "Menu",
    am: "ሜኑ"
  },
  Inventory: {
    en: "Inventory",
    am: "ክምችት"
  },
  "Stock Management": {
    en: "Stock Management",
    am: "የክምችት አስተዳደር"
  },
  Purchases: {
    en: "Purchases",
    am: "ግዢዎች"
  },
  Suppliers: {
    en: "Suppliers",
    am: "አቅራቢዎች"
  },
  Customers: {
    en: "Customers",
    am: "ደንበኞች"
  },
  Staff: {
    en: "Staff Management",
    am: "የሰራተኞች አስተዳደር"
  },
  "Staff Sales": {
    en: "Staff Sales",
    am: "የሰራተኞች ሽያጭ"
  },
  "Staff Consumption": {
    en: "Staff Consumption",
    am: "የሰራተኞች ፍጆታ"
  },
  "System Users": {
    en: "System Users",
    am: "የስርዓት ተጠቃሚዎች"
  },
  Events: {
    en: "Events",
    am: "ዝግጅቶች"
  },
  Catering: {
    en: "Catering",
    am: "የውጭ አገልግሎት"
  },
  Payments: {
    en: "Payments",
    am: "ክፍያዎች"
  },
  Receipts: {
    en: "Receipts",
    am: "ደረሰኞች"
  },
  Reports: {
    en: "Reports",
    am: "ሪፖርቶች"
  },
  "POS Printer": {
    en: "POS Printer",
    am: "POS ማተሚያ"
  },
  Settings: {
    en: "Settings",
    am: "ቅንብሮች"
  }
};
const ROLE_LABELS = {
  Administrator: {
    en: "Administrator",
    am: "አስተዳዳሪ"
  },
  "Branch Manager": {
    en: "Branch Manager",
    am: "ቅርንጫፍ አስተዳዳሪ"
  },
  Cashier: {
    en: "Cashier",
    am: "ካሸር"
  },
  Waiter: {
    en: "Waiter",
    am: "አስተናጋጅ"
  },
  "Kitchen Staff": {
    en: "Kitchen Staff",
    am: "የኩሽና ሰራተኛ"
  },
  Bartender: {
    en: "Bartender",
    am: "ባር ሰራተኛ"
  },
  "Butcher House Staff": {
    en: "Butcher House Staff",
    am: "የስጋ ክፍል ሰራተኛ"
  },
  "Coffee House Staff": {
    en: "Coffee House Staff",
    am: "የቡና ቤት ሰራተኛ"
  },
  Storekeeper: {
    en: "Storekeeper",
    am: "መጋዘን ሰራተኛ"
  },
  "Procurement Officer": {
    en: "Procurement Officer",
    am: "የግዢ ኦፊሰር"
  },
  Chef: {
    en: "Chef",
    am: "ሼፍ"
  },
  "Event Coordinator": {
    en: "Event Coordinator",
    am: "የዝግጅት አስተባባሪ"
  },
  Accountant: {
    en: "Accountant",
    am: "አካውንታንት"
  }
};
function NavIcon({
  name,
  className
}) {
  const Cmp = Icons[name] ?? Circle;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Cmp, { className });
}
function isNavActive(path, to) {
  if (to === "/app") return path === to;
  return path === to || path.startsWith(`${to}/`);
}
function isDepartmentInventoryRole(role) {
  return ["Bartender", "Bar Staff", "Kitchen Staff", "Butcher Staff", "Butcher House Staff", "Coffee House Staff"].includes(role);
}
function AppShell() {
  const auth = useAuth();
  const navigate = useNavigate();
  const path = useRouterState({
    select: (s) => s.location.pathname
  });
  reactExports.useEffect(() => {
    if (auth.loading && !auth.user) return;
    if (!auth.user) navigate({
      to: "/login"
    });
  }, [auth.loading, auth.user, navigate]);
  if (auth.loading && !auth.user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen grid place-items-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-full border-4 border-ember/20 border-t-ember animate-spin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Restoring session" })
    ] }) });
  }
  if (!auth.user) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StockModuleBridge, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Inner, { user: auth.user, onLogout: () => {
    auth.logout();
    navigate({
      to: "/login"
    });
  }, path }) });
}
function BranchPrinterCacheSync() {
  const {
    records
  } = useModuleRecords(BRANCH_PRINTERS_MODULE_KEY, EMPTY_MODULE_RECORDS);
  reactExports.useEffect(() => {
    cacheBranchPrinters(records);
  }, [records]);
  return null;
}
function Inner({
  user,
  onLogout,
  path
}) {
  const {
    restaurantProfile
  } = useStore();
  const lang = useLang();
  const setLang = useSetLang();
  const calendar = useCalendar();
  const setCalendar = useSetCalendar();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = reactExports.useState(false);
  const mobileMenuRef = reactExports.useRef(null);
  const [sidebarHidden, setSidebarHidden] = reactExports.useState(false);
  const [dark, setDark] = reactExports.useState(false);
  const [preferencesReady, setPreferencesReady] = reactExports.useState(false);
  const [today, setToday] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const nextDark = savedTheme === "dark" || !savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(nextDark);
    setSidebarHidden(localStorage.getItem("sidebarHidden") === "true");
    document.documentElement.classList.toggle("dark", nextDark);
    setToday(/* @__PURE__ */ new Date());
    setPreferencesReady(true);
  }, []);
  reactExports.useEffect(() => {
    if (!preferencesReady) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark, preferencesReady]);
  reactExports.useEffect(() => {
    if (!preferencesReady) return;
    localStorage.setItem("sidebarHidden", sidebarHidden ? "true" : "false");
  }, [sidebarHidden, preferencesReady]);
  reactExports.useEffect(() => {
    if (!mobileMenuOpen) return;
    function onPointerDown(event) {
      if (!mobileMenuRef.current?.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setMobileMenuOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);
  reactExports.useEffect(() => {
    let active = true;
    let disconnect;
    void connectOrdersSocket().then((fn) => {
      if (active) disconnect = fn;
      else fn?.();
    });
    const unsubscribe = subscribeOrdersSocket((event) => {
      if (event.type !== "order:return-requested") return;
      if (!canApproveOrderReturns(user.role)) return;
      if (event.actor && event.actor === user.name) return;
      showInfo(lang === "am" ? "የትዕዛዝ መልስ ተጠይቋል" : "Order return requested", [event.orderNo, event.actor, event.message].filter(Boolean).join(" · "));
    });
    return () => {
      active = false;
      unsubscribe();
      disconnect?.();
    };
  }, [lang, user.name, user.role]);
  const t = (en, am) => lang === "am" ? am : en;
  const formatHeaderDate = (date) => calendar === "ethiopian" ? formatEthiopic(date, lang) : date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  const groupLabel = (group) => GROUP_LABELS[group]?.[lang] ?? group;
  const navLabel = (label) => NAV_LABELS[label]?.[lang] ?? label;
  const roleLabel = ROLE_LABELS[user.role]?.[lang] ?? user.role;
  const allowed = ROLE_NAV[user.role] ?? [];
  const visibleNav = NAV.filter((n) => n.to === "/app/staff-sales" || allowed.includes(n.to));
  const departmentInventoryRole = isDepartmentInventoryRole(user.role);
  const groups = Array.from(new Set(visibleNav.map((n) => n.group)));
  const isDashboard = path === "/app" || path === "/app/";
  const mobileActions = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: mobileMenuRef, className: "relative lg:hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "size-11 grid place-items-center rounded-md border border-border bg-card hover:bg-surface-2 transition-colors", title: t("More actions", "ተጨማሪ እርምጃዎች"), "aria-label": t("More actions", "ተጨማሪ እርምጃዎች"), "aria-expanded": mobileMenuOpen, "aria-haspopup": "menu", onClick: () => setMobileMenuOpen((open) => !open), children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { className: "size-3.5" }) }),
    mobileMenuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "menu", className: "absolute right-0 top-full z-50 mt-1 w-56 overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-2 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: user.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          roleLabel,
          " · ",
          user.branch
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-1 h-px bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 text-xs text-muted-foreground", children: t("Language", "ቋንቋ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: `flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent ${lang === "en" ? "font-medium" : ""}`, onClick: () => {
        setLang("en");
        setMobileMenuOpen(false);
      }, children: t("English", "እንግሊዝኛ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: `flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent ${lang === "am" ? "font-medium" : ""}`, onClick: () => {
        setLang("am");
        setMobileMenuOpen(false);
      }, children: "አማርኛ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-1 h-px bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 text-xs text-muted-foreground", children: t("Calendar", "የቀን መቁጠሪያ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: `flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent ${calendar === "gregorian" ? "font-medium" : ""}`, onClick: () => {
        setCalendar("gregorian");
        setMobileMenuOpen(false);
      }, children: t("Gregorian", "ጎርጎርዮሳዊ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: `flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent ${calendar === "ethiopian" ? "font-medium" : ""}`, onClick: () => {
        setCalendar("ethiopian");
        setMobileMenuOpen(false);
      }, children: t("Ethiopian", "ኢትዮጵያዊ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-1 h-px bg-border" }),
      !isDashboard ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "menuitem", className: "flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent", onClick: () => {
        setMobileMenuOpen(false);
        void navigate({
          to: "/app"
        });
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "size-4" }),
        t("Dashboard", "ዳሽቦርድ")
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "menuitem", className: "flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent", onClick: () => {
        setDark((value) => !value);
        setMobileMenuOpen(false);
      }, children: [
        dark ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "size-4" }),
        dark ? t("Light mode", "ብርሃን ሁነታ") : t("Dark mode", "ጨለማ ሁነታ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "menuitem", className: "flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-destructive hover:bg-accent", onClick: () => {
        setMobileMenuOpen(false);
        onLogout();
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
        t("Sign out", "ውጣ")
      ] })
    ] }) : null
  ] });
  const sidebar = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 shrink-0 items-center gap-2 border-b border-border px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex min-w-0 flex-1 items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: restaurantProfile.logoUrl, alt: `${restaurantProfile.name} logo`, className: "size-7 shrink-0 rounded-lg border border-border bg-card object-cover shadow-[var(--shadow-glow)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 leading-tight", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-display text-sm font-semibold", children: restaurantProfile.shortName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[9px] uppercase tracking-[0.14em] text-muted-foreground", children: restaurantProfile.tagline })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 space-y-3 overflow-y-auto px-2 py-2.5", children: groups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 px-2.5 text-[9px] uppercase tracking-[0.16em] text-muted-foreground", children: groupLabel(g) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0.5", children: visibleNav.filter((n) => n.group === g).map((n) => {
        const active = isNavActive(path, n.to);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: n.to, ...n.to === "/app/pos" ? {
          search: EMPTY_POS_SEARCH
        } : {}, onClick: () => setMobileOpen(false), className: `flex min-h-11 items-center gap-2 rounded-md px-2.5 text-[13px] transition-colors ${active ? "bg-ember text-ember-foreground shadow-[var(--shadow-soft)]" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(NavIcon, { name: n.icon, className: "size-3.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium", children: departmentInventoryRole && n.to === "/app/stock-management" ? t("My Inventory", "የእኔ ክምችት") : navLabel(n.label) }),
          n.to === "/app/notifications" ? /* @__PURE__ */ jsxRuntimeExports.jsx(NavNotificationBadge, { user, active }) : null
        ] }, n.to);
      }) })
    ] }, g)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 border-t border-border p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 px-2.5 py-2 text-[11px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-0.5 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-teff animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium", children: user.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onLogout, title: t("Sign out", "ውጣ"), className: "grid size-6 shrink-0 place-items-center rounded-md hover:bg-destructive/10 hover:text-destructive transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-3" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-muted-foreground", children: [
        roleLabel,
        " · ",
        user.branch
      ] })
    ] }) })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex bg-surface/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(BranchPrinterCacheSync, {}),
    !sidebarHidden && /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:flex h-screen w-56 shrink-0 flex-col sticky top-0 border-r border-border bg-card", children: sidebar }),
    mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-40 flex lg:hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/40 backdrop-blur-sm", onClick: () => setMobileOpen(false) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "relative z-50 flex h-full w-[min(14rem,86vw)] flex-col border-r border-border bg-card", children: sidebar })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-20 h-12 backdrop-blur-md bg-background/85 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-12 items-center justify-between gap-1.5 px-2.5 min-[380px]:gap-2 min-[380px]:px-4 sm:px-5 lg:gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-1.5 min-[380px]:gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMobileOpen(true), title: t("Open navigation", "አሰሳ ክፈት"), "aria-label": t("Open navigation", "አሰሳ ክፈት"), className: "lg:hidden size-11 grid shrink-0 place-items-center rounded-md border border-border bg-card hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "size-3.5" }) }),
          !isDashboard ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app", title: t("Dashboard", "ዳሽቦርድ"), "aria-label": t("Back to dashboard", "ወደ ዳሽቦርድ ተመለስ"), className: "lg:hidden inline-flex min-h-11 items-center gap-1 rounded-md border border-border bg-card px-2 text-xs font-medium hover:bg-surface-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "size-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden min-[380px]:inline", children: t("Home", "መነሻ") })
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSidebarHidden((hidden) => !hidden), className: "hidden lg:grid size-11 place-items-center rounded-md border border-border bg-card hover:bg-surface-2 transition-colors", title: sidebarHidden ? t("Show navigation", "አሰሳ አሳይ") : t("Hide navigation", "አሰሳ ደብቅ"), children: sidebarHidden ? /* @__PURE__ */ jsxRuntimeExports.jsx(PanelLeftOpen, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PanelLeftClose, { className: "size-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden min-[360px]:block min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[8.5rem] min-[420px]:max-w-[11rem] truncate text-[10px] min-[380px]:text-[11px] text-muted-foreground", children: today ? formatHeaderDate(today) : "" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-1 min-[380px]:gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex items-center gap-1.5 h-8 px-2 rounded-md border border-border bg-card text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-5 rounded-full bg-gradient-to-br from-ember to-teff grid place-items-center text-ember-foreground text-[9px] font-semibold", children: user.avatar }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium", children: user.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
              "· ",
              roleLabel
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex items-center rounded-md border border-border p-0.5 bg-card text-[11px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setLang("en"), className: `px-2 h-6 rounded font-medium ${lang === "en" ? "bg-ember text-ember-foreground" : "text-muted-foreground"}`, children: "EN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setLang("am"), className: `px-2 h-6 rounded font-medium ${lang === "am" ? "bg-ember text-ember-foreground" : "text-muted-foreground"}`, children: "አማ" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex items-center rounded-md border border-border p-0.5 bg-card text-[11px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCalendar("gregorian"), className: `px-2 h-6 rounded font-medium ${calendar === "gregorian" ? "bg-ember text-ember-foreground" : "text-muted-foreground"}`, title: t("Gregorian calendar", "ጎርጎርዮሳዊ ቀን መቁጠሪያ"), children: t("GR", "ጎር") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCalendar("ethiopian"), className: `px-2 h-6 rounded font-medium ${calendar === "ethiopian" ? "bg-ember text-ember-foreground" : "text-muted-foreground"}`, title: t("Ethiopian calendar", "የኢትዮጵያ ቀን መቁጠሪያ"), children: t("ET", "ኢት") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDark((d) => !d), className: "hidden lg:grid size-11 place-items-center rounded-md border border-border bg-card hover:bg-surface-2 transition-colors", title: dark ? t("Switch to light mode", "ወደ ብርሃን ሁነታ ቀይር") : t("Switch to dark mode", "ወደ ጨለማ ሁነታ ቀይር"), children: dark ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "size-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationBell, { user, t }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onLogout, title: t("Sign out", "ውጣ"), className: "hidden lg:grid size-11 place-items-center rounded-md border border-destructive/30 bg-card hover:bg-destructive/5 hover:text-destructive transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-3.5" }) }),
          mobileActions
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-3 sm:p-4 ${path.startsWith("/app/pos") || path.startsWith("/app/staff-consumption") ? "max-w-none" : "max-w-[1600px] mx-auto"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] })
  ] });
}
export {
  AppShell as component
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { u as useAuth, t as getTenantSlug, ae as useT, a as useLang, c as useStore, ag as loadSystemSettings, P as PageHeader, aj as RealtimeBadge, N as Stat, Q as Chip, O as Card, ak as formatDateTime$1, X as formatETB, al as menuCategoryName, am as isConfiguredStation, an as menuItemGlyph, ao as menuItemName, ap as stationTone } from "./router-Dl6hUJaj.mjs";
import "../_libs/sonner.mjs";
import { g as BookOpen, n as LayoutGrid, al as ExternalLink, am as Check, an as Copy, ao as Printer, ap as Share2, aq as Smartphone } from "../_libs/lucide-react.mjs";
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
function guestMenuUrl(base, tableLabel, restaurantCode) {
  return `${base}/m/${encodeURIComponent(tableLabel)}?r=${encodeURIComponent(restaurantCode)}`;
}
const BASE_URL = typeof window !== "undefined" ? window.location.origin : "";
function tableTone(status) {
  if (status === "Available") return "teff";
  if (status === "Occupied" || status === "Bill") return "ember";
  return "muted";
}
function DigitalMenu() {
  const {
    user
  } = useAuth();
  const restaurantCode = user?.tenantSlug || getTenantSlug();
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const [selectedTableId, setSelectedTableId] = reactExports.useState(store.tables[0]?.id ?? "");
  const [previewCat, setPreviewCat] = reactExports.useState("All");
  const [previewStation, setPreviewStation] = reactExports.useState("All");
  const [tab, setTab] = reactExports.useState("tables");
  const [copied, setCopied] = reactExports.useState(null);
  const qrRef = reactExports.useRef(null);
  const tables = store.tables;
  const selectedTable = tables.find((table) => table.id === selectedTableId) ?? tables[0];
  const categories = store.menuCategories;
  const menuItems = store.menuItems;
  const stations = store.menuStations;
  const guestRequests = store.guestOrderRequests;
  const datePrefs = loadSystemSettings().calendar;
  const baseUrl = reactExports.useMemo(() => {
    if (typeof window === "undefined") return BASE_URL;
    return window.location.origin;
  }, []);
  reactExports.useEffect(() => {
    if (tables.length === 0) {
      if (selectedTableId) setSelectedTableId("");
      return;
    }
    if (!tables.some((table) => table.id === selectedTableId)) {
      setSelectedTableId(tables[0]?.id ?? "");
    }
  }, [selectedTableId, tables]);
  reactExports.useEffect(() => {
    if (previewCat !== "All" && !categories.includes(previewCat)) {
      setPreviewCat("All");
    }
  }, [categories, previewCat]);
  const menuUrl = selectedTable ? guestMenuUrl(baseUrl, selectedTable.label, restaurantCode) : "";
  const filteredItems = menuItems.filter((item) => {
    const categoryMatch = previewCat === "All" || item.category === previewCat;
    const stationMatch = previewStation === "All" || item.station === previewStation;
    return categoryMatch && stationMatch;
  });
  const areaCount = reactExports.useMemo(() => new Set(tables.map((table) => table.area)).size, [tables]);
  const stationCounts = reactExports.useMemo(() => {
    return stations.map((station) => ({
      station,
      count: menuItems.filter((item) => item.station === station).length
    }));
  }, [menuItems, stations]);
  const sentToWaiterCount = reactExports.useMemo(() => guestRequests.filter((request) => request.status === "SENT_TO_WAITER").length, [guestRequests]);
  const qrGeneratedCount = reactExports.useMemo(() => guestRequests.filter((request) => request.status === "QR_GENERATED").length, [guestRequests]);
  async function copyLink(tableLabel) {
    const url = guestMenuUrl(baseUrl, tableLabel, restaurantCode);
    if (!url) return;
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(tableLabel);
    setTimeout(() => setCopied(null), 2e3);
  }
  async function shareLink() {
    if (!selectedTable || !menuUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${store.restaurantProfile.name} - ${selectedTable.label}`,
          text: t("Open the guest menu for this table.", "የዚህን ጠረጴዛ የእንግዳ ሜኑ ይክፈቱ።"),
          url: menuUrl
        });
        return;
      } catch {
      }
    }
    await copyLink(selectedTable.label);
  }
  function printQR() {
    if (!selectedTable) return;
    const svgEl = qrRef.current?.querySelector("svg");
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const html = `<!DOCTYPE html><html><head><title>${t("QR", "QR")} - ${selectedTable.label}</title>
<style>
  body { font-family: Arial, sans-serif; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; gap:12px; color:#1a1a1a; }
  h2 { font-size:20px; font-weight:700; margin:0; }
  p  { font-size:12px; color:#555; margin:0; text-align:center; max-width:260px; }
  @media print { @page { margin:0; } }
</style></head><body>
  <h2>${store.restaurantProfile.name}</h2>
  <p>${selectedTable.area} ${selectedTable.label}</p>
  <p>${t("Scan to view the menu. Please give your order to the waiter.", "ሜኑውን ለማየት ይቃኙ። እባክዎ ትዕዛዝዎን ለአስተናጋጁ ይስጡ።")}</p>
  ${svgData}
  <p>${menuUrl}</p>
</body></html>`;
    const win = window.open("", "_blank", "width=400,height=520");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    win.onload = () => {
      win.print();
      win.close();
    };
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Digital Menu & QR", "ዲጂታል ሜኑ እና QR"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/menu", className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "size-4" }),
        " ",
        t("Menu", "ሜኑ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/tables", className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "size-4" }),
        " ",
        t("Tables", "ጠረጴዛዎች")
      ] }),
      selectedTable && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/m/$table", params: {
        table: selectedTable.label
      }, search: {
        r: restaurantCode
      }, target: "_blank", className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-4" }),
        " ",
        t("Open Guest View", "የእንግዳ እይታ ክፈት")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 xl:grid-cols-6 gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Menu items", "የሜኑ ንጥሎች"), value: `${menuItems.length}`, icon: "BookOpen" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Tables with QR", "QR ያላቸው ጠረጴዛዎች"), value: `${tables.length}`, icon: "QrCode" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Seating areas", "የመቀመጫ ክልሎች"), value: `${areaCount}`, icon: "LayoutGrid" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("QR requests", "የQR ጥያቄዎች"), value: `${qrGeneratedCount}`, tone: "gold", icon: "ScanQrCode" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Sent to waiter", "ወደ አስተናጋጅ የተላኩ"), value: `${sentToWaiterCount}`, tone: "teff", icon: "Send" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Order entry", "የትዕዛዝ ማስገቢያ"), value: t("Cashier", "ካሸሪ"), icon: "Receipt" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-5", children: ["tables", "preview"].map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(option), className: `h-9 px-4 rounded-full text-sm font-medium transition-colors ${tab === option ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`, children: option === "tables" ? t("Table QR Codes", "የጠረጴዛ QR ኮዶች") : t("Guest Menu Preview", "የእንግዳ ሜኑ ቅድመ እይታ") }, option)) }),
    tab === "tables" && selectedTable && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[1fr_320px] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 xl:grid-cols-3 gap-3", children: tables.map((table) => {
        const url = guestMenuUrl(BASE_URL, table.label, restaurantCode);
        const active = selectedTable.id === table.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSelectedTableId(table.id), className: `surface-card !p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] ${active ? "ring-2 ring-ember" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold", children: table.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                table.area,
                " - ",
                table.seats,
                " seats"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: tableTone(table.status), children: table.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-lg p-3 mb-3 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: url, size: 120, level: "M", includeMargin: false }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] font-mono text-muted-foreground truncate mb-2", children: [
            "/m/",
            table.label
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", onClick: (event) => event.stopPropagation(), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void copyLink(table.label), className: `flex-1 h-7 rounded-lg border text-xs inline-flex items-center justify-center gap-1 transition-colors ${copied === table.label ? "border-teff/40 bg-teff/10 text-teff" : "border-border hover:bg-surface-2"}`, children: copied === table.label ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3" }),
              " ",
              t("Copied", "ተቀድቷል")
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-3" }),
              " ",
              t("Copy", "ቅዳ")
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/m/$table", params: {
              table: table.label
            }, search: {
              r: restaurantCode
            }, target: "_blank", className: "flex-1 h-7 rounded-lg bg-ember/10 text-ember text-xs font-medium inline-flex items-center justify-center gap-1 hover:bg-ember/20 transition-colors", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-3" }),
              " ",
              t("Open", "ክፈት")
            ] })
          ] })
        ] }, table.id);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: selectedTable.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: selectedTable.area })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: tableTone(selectedTable.status), children: selectedTable.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: qrRef, className: "bg-white rounded-2xl p-5 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: menuUrl, size: 200, level: "H", includeMargin: false, fgColor: "#1a1a1a", bgColor: "#ffffff" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-mono bg-surface-2 rounded-lg px-3 py-2 mb-4 break-all text-muted-foreground", children: menuUrl }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void copyLink(selectedTable.label), className: `h-10 rounded-lg border text-sm inline-flex items-center justify-center gap-1.5 transition-colors ${copied === selectedTable.label ? "border-teff/40 bg-teff/10 text-teff" : "border-border bg-card hover:bg-surface-2"}`, children: copied === selectedTable.label ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }),
              " ",
              t("Copied", "ተቀድቷል")
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4" }),
              " ",
              t("Copy link", "ሊንክ ቅዳ")
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: printQR, className: "h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
              " ",
              t("Print QR", "QR አትም")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void shareLink(), className: "mt-2 w-full h-10 rounded-lg border border-border bg-card text-sm inline-flex items-center justify-center gap-1.5 hover:bg-surface-2 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "size-4" }),
            " ",
            t("Share or copy link", "ሊንክ አጋራ ወይም ቅዳ")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/m/$table", params: {
            table: selectedTable.label
          }, search: {
            r: restaurantCode
          }, target: "_blank", className: "mt-2 w-full h-10 rounded-lg border border-border bg-card text-sm inline-flex items-center justify-center gap-1.5 hover:bg-surface-2 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "size-4" }),
            " ",
            t("Preview guest menu", "የእንግዳ ሜኑ ቅድመ እይታ")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm mb-3", children: t("Live guest requests", "የቀጥታ የእንግዳ ጥያቄዎች") }),
          guestRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: t("No guest requests", "የእንግዳ ጥያቄዎች የሉም") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: guestRequests.slice(0, 5).map((request) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-medium", children: [
                  request.tableNumber,
                  " · ",
                  request.waiter
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: formatDateTime$1(request.createdAt, datePrefs) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: request.status === "SENT_TO_WAITER" ? "teff" : "gold", children: request.status === "SENT_TO_WAITER" ? t("Sent", "ተልኳል") : t("QR ready", "QR ዝግጁ") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-muted-foreground", children: [
              request.items.length,
              " ",
              t("items", "ንጥሎች"),
              " · ",
              formatETB(request.total)
            ] })
          ] }, request.id)) })
        ] })
      ] })
    ] }),
    tab === "tables" && !selectedTable && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-8 text-center text-sm text-muted-foreground", children: t("No tables", "ጠረጴዛዎች የሉም") }),
    tab === "preview" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[220px_1fr] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm mb-3", children: t("Categories", "ምድቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex lg:flex-col gap-2 flex-wrap", children: categories.map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPreviewCat(category), className: `h-9 px-4 rounded-full text-sm font-medium transition-colors ${previewCat === category ? "bg-ember text-ember-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`, children: menuCategoryName(category, lang) }, category)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm mb-3", children: t("Stations", "ጣቢያዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex lg:flex-col gap-2 flex-wrap", children: ["All", ...stations].map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPreviewStation(station), className: `h-9 px-3 rounded-lg text-xs font-medium border text-left ${previewStation === station ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground"}`, children: station }, station)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 xl:grid-cols-4 gap-3", children: stationCounts.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: entry.station }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold mt-1", children: entry.count })
        ] }, entry.station)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 xl:grid-cols-3 gap-3", children: filteredItems.map((item) => {
          const station = isConfiguredStation(item.station, stations) ? item.station : stations[0] ?? item.station;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            menuItemGlyph(item.emoji, lang) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl", children: menuItemGlyph(item.emoji, lang) }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-sm", children: menuItemName(item, lang) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold", children: formatETB(item.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap justify-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: stationTone(station), children: station }),
                  item.veg && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("veg", "ቬግ") })
                ] })
              ] })
            ] })
          ] }) }, item.id);
        }) }),
        filteredItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border-2 border-dashed border-border p-8 text-center text-sm text-muted-foreground", children: t("No menu items match", "የሚዛመዱ የሜኑ ንጥሎች የሉም") })
      ] })
    ] })
  ] });
}
export {
  DigitalMenu as component
};

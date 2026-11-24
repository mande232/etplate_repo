import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a6 as useT, b as useLang, u as useStore, a as useAuth, A as assignedWaiterMatches, bU as stillOccupiesTable, cm as waiterCannotUseTableReason, P as PageHeader, F as Card, G as Chip, L as formatETB, ag as menuItemName, J as showError, K as showSuccess, cn as decodeGuestOrderQr } from "./router-Vb911OjB.mjs";
import "../_libs/sonner.mjs";
import { e as ClipboardList, a1 as Lock, a4 as Receipt, aU as ScanQrCode, aV as Camera, G as ChevronRight, ag as Send } from "../_libs/lucide-react.mjs";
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
function resolveOrderArea(request, tables, tableAreas) {
  const requestedArea = request.area.trim();
  const configuredAreas = tableAreas.filter((area) => area !== "All");
  const matchedArea = configuredAreas.find((area) => area.toLowerCase() === requestedArea.toLowerCase());
  const tableArea = tables.find((table) => table.label.toLowerCase() === request.tableNumber.trim().toLowerCase())?.area;
  return matchedArea ?? tableArea ?? requestedArea ?? configuredAreas[0] ?? "Main Hall";
}
function orderQty(request) {
  return request.items.reduce((sum, line) => sum + line.qty, 0);
}
function lineQty(qty, unitLabel) {
  const value = qty.toLocaleString(void 0, {
    maximumFractionDigits: 3
  });
  return unitLabel ? `${value} ${unitLabel}` : `x${value}`;
}
function itemUnitLabel(unitLabel) {
  return unitLabel ? `per ${unitLabel}` : "each";
}
function WaiterQrScanner() {
  const t = useT();
  const lang = useLang();
  const store = useStore();
  const {
    user
  } = useAuth();
  const videoRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const detectorRef = reactExports.useRef(null);
  const [scanActive, setScanActive] = reactExports.useState(false);
  const [manualValue, setManualValue] = reactExports.useState("");
  const [request, setRequest] = reactExports.useState(null);
  const waiterName = user?.name ?? t("Waiter", "አስተናጋጅ");
  const isWaiter = user?.role === "Waiter";
  const pendingRequests = store.guestOrderRequests.filter((item) => item.status !== "SENT_TO_CASHIER").filter((item) => !item.waiter || item.waiter === "Unassigned waiter" || item.waiter === waiterName).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const assignedToAnother = Boolean(request?.waiter && request.waiter !== "Unassigned waiter" && !assignedWaiterMatches(request.waiter, {
    name: waiterName,
    email: user?.email
  }));
  const tableConflict = (() => {
    if (!request) return null;
    const area = resolveOrderArea(request, store.tables, store.tableAreas);
    const table = store.tables.find((row) => row.label.trim().toLowerCase() === request.tableNumber.trim().toLowerCase() && row.area.trim().toLowerCase() === area.trim().toLowerCase()) ?? store.tables.find((row) => row.label.trim().toLowerCase() === request.tableNumber.trim().toLowerCase());
    const occupyingOrder = store.orders.find((order) => stillOccupiesTable(order) && order.tableNumber.trim().toLowerCase() === request.tableNumber.trim().toLowerCase() && order.area.trim().toLowerCase() === area.trim().toLowerCase()) ?? null;
    return waiterCannotUseTableReason({
      waiter: waiterName,
      table: table ? {
        area: table.area,
        label: table.label,
        server: table.server
      } : {
        area,
        label: request.tableNumber,
        server: void 0
      },
      occupyingOrder
    });
  })();
  const alreadySent = request?.status === "SENT_TO_CASHIER";
  reactExports.useEffect(() => {
    return () => stopCamera();
  }, []);
  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setScanActive(false);
  }
  function acceptQrPayload(value) {
    if (!isWaiter) return;
    const decoded = decodeGuestOrderQr(value);
    if (!decoded) {
      showError(t("This QR is not a valid guest order QR.", "ይህ QR ትክክለኛ የእንግዳ ትዕዛዝ QR አይደለም።"));
      return;
    }
    const existing = store.guestOrderRequests.find((item) => item.id === decoded.id);
    if (existing?.status === "SENT_TO_CASHIER") {
      setRequest(existing);
      showError(t("This QR order was already sent to cashier.", "ይህ QR ትዕዛዝ አስቀድሞ ወደ ካሸሪ ተልኳል።"));
      stopCamera();
      return;
    }
    const imported = {
      ...decoded,
      waiter: decoded.waiter && decoded.waiter !== "Unassigned waiter" ? decoded.waiter : waiterName,
      status: "IMPORTED"
    };
    store.upsertGuestOrderRequest(imported);
    setRequest(imported);
    stopCamera();
  }
  async function startCamera() {
    const Detector = window.BarcodeDetector;
    if (!Detector) {
      showError(t("Camera QR scanning is not supported in this browser. Paste the order QR text below.", "የካሜራ QR ማንበቢያ በዚህ አሳሽ አይደገፍም። እባክዎ የትዕዛዙን QR ጽሑፍ ከታች ይለጥፉ።"));
      return;
    }
    try {
      detectorRef.current = new Detector({
        formats: ["qr_code"]
      });
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment"
        }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setScanActive(true);
      scanLoop();
    } catch {
      showError(t("Camera access failed. Allow camera permission or paste the order QR text below.", "የካሜራ ፍቃድ አልተሰጠም። እባክዎ ፍቃድ ይፍቀዱ ወይም የትዕዛዙን QR ጽሑፍ ከታች ይለጥፉ።"));
      stopCamera();
    }
  }
  async function scanLoop() {
    if (!videoRef.current || !detectorRef.current) return;
    try {
      const codes = await detectorRef.current.detect(videoRef.current);
      const value = codes[0]?.rawValue;
      if (value) {
        acceptQrPayload(value);
        return;
      }
    } catch {
      showError(t("Could not read the QR from the camera.", "ከካሜራው QR ማንበብ አልተቻለም።"));
      stopCamera();
      return;
    }
    if (streamRef.current) {
      window.setTimeout(scanLoop, 450);
    }
  }
  function importManualQr() {
    if (!isWaiter) return;
    acceptQrPayload(manualValue);
  }
  function openPendingRequest(next) {
    if (!isWaiter) return;
    const imported = {
      ...next,
      waiter: next.waiter && next.waiter !== "Unassigned waiter" ? next.waiter : waiterName,
      status: next.status === "QR_GENERATED" ? "IMPORTED" : next.status
    };
    store.upsertGuestOrderRequest(imported);
    setRequest(imported);
    setManualValue("");
    stopCamera();
  }
  async function createLiveOrderFromQr() {
    if (!isWaiter || assignedToAnother || tableConflict || alreadySent || !request || request.items.length === 0) return;
    const order = store.createOrder({
      area: resolveOrderArea(request, store.tables, store.tableAreas),
      tableNumber: request.tableNumber,
      waiter: waiterName,
      enteredByCashier: waiterName,
      sendToCashier: false,
      items: request.items
    });
    if (!order) {
      showError(tableConflict || t("Could not create the order. If this table has another waiter's open bill, clear it first.", "ትዕዛዙን መፍጠር አልተቻለም። ይህ ጠረጴዛ የሌላ አስተናጋጅ ክፍት ሂሳብ ካለው መጀመሪያ ያፅዱ።"));
      return;
    }
    const persist = await store.ensureOrdersPersisted([order.id], {
      waitForRemoteMs: 900
    });
    if (!persist.ok) {
      showError(persist.error || t("Order could not be saved. Try again before printing Bono.", "ትዕዛዙ ማስቀመጥ አልተቻለም። ቦኖ ከማተምዎ በፊት እንደገና ይሞክሩ።"));
      return;
    }
    store.updateGuestOrderRequestStatus(request.id, "SENT_TO_CASHIER");
    showSuccess(`${order.orderNo} ${t("sent to stations for", "ወደ ጣቢያዎች ተልኳል ለ")} ${order.area} ${order.tableNumber}.`);
    setRequest(null);
    setManualValue("");
  }
  if (!isWaiter) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("QR Scanner", "QR ማንበቢያ"), subtitle: t("Guest QR intake is handled by waiter accounts.", "የእንግዳ QR መቀበያ በአስተናጋጅ መለያዎች ይደረጋል።"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-4" }),
        " ",
        t("Orders", "ትዕዛዞች")
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-lg bg-gold/20 text-gold-foreground grid place-items-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Waiter-only page", "ለአስተናጋጅ ብቻ የሚገኝ ገጽ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: t("QR Scanner imports customer QR orders under the logged-in waiter and sends them to cashier approval. Cashiers should use POS and Orders for acceptance, receipt, and payment.", "QR ማንበቢያው የደንበኛ QR ትዕዛዞችን በገባው አስተናጋጅ ስር ያስመጣል እና ወደ ካሸሪ ማረጋገጫ ይልካል። ካሸሪዎች ለመቀበል፣ ለደረሰኝ እና ለክፍያ POS እና ትዕዛዞችን መጠቀም አለባቸው።") })
        ] })
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("QR Scanner", "QR ማንበቢያ"), subtitle: t("Scan a customer's order QR, review it, then send it to cashier.", "የደንበኛውን QR ይቃኙ፣ ይገምግሙ፣ ከዚያም ወደ ካሸሪ ይላኩ።"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/pos", className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-4" }),
      " POS"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-border flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Camera scanner", "የካሜራ ማንበቢያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Use the customer's generated order QR.", "የደንበኛውን የተፈጠረ QR ይጠቀሙ።") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: scanActive ? "ember" : "muted", children: scanActive ? t("Scanning", "በማንበብ ላይ") : t("Ready", "ዝግጁ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video rounded-xl overflow-hidden bg-surface-2 border border-border grid place-items-center", children: scanActive ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref: videoRef, className: "size-full object-cover", muted: true, playsInline: true }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScanQrCode, { className: "size-12 mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: t("Camera preview appears here", "የካሜራ ቅድመ እይታ እዚህ ይታያል") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: startCamera, disabled: !isWaiter, className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "size-4" }),
              " ",
              t("Start scan", "መቃኘት ጀምር")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: stopCamera, disabled: !scanActive, className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium hover:bg-surface-2 disabled:opacity-40", children: t("Stop", "አቁም") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-3", children: t("Paste QR text", "QR ጽሑፍ ለጥፍ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: manualValue, onChange: (event) => setManualValue(event.target.value), placeholder: t("Paste BL_ORDER:... here if camera scanning is not available", "የካሜራ ማንበብ ካልቻለ የBL_ORDER:... ጽሑፉን እዚህ ይለጥፉ"), rows: 5, className: "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: importManualQr, disabled: !manualValue.trim() || !isWaiter, className: "mt-3 w-full h-10 rounded-lg bg-foreground text-background text-sm font-semibold disabled:opacity-40", children: t("Import order QR", "የትዕዛዝ QR አስመጣ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: t("Pending guest QR orders", "ተጠባባቂ የእንግዳ QR ትዕዛዞች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: pendingRequests.length > 0 ? "gold" : "muted", children: pendingRequests.length })
          ] }),
          pendingRequests.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingRequests.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => openPendingRequest(item), className: "w-full rounded-lg border border-border bg-card px-3 py-3 text-left hover:bg-surface-2 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
                item.tableNumber,
                " · ",
                item.area || t("Main Hall", "ዋና አዳራሽ")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
                item.items.length,
                " ",
                item.items.length === 1 ? t("item", "ንጥል") : t("items", "ንጥሎች"),
                " · ",
                formatETB(item.total)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground mt-1 truncate", children: [
                item.waiter || t("Unassigned waiter", "ያልተመደበ አስተናጋጅ"),
                " · ",
                item.status
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4 shrink-0 text-muted-foreground" })
          ] }) }, item.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border-2 border-dashed border-border p-6 text-center text-sm text-muted-foreground", children: t("No pending guest QR orders yet.", "እስካሁን ተጠባባቂ የእንግዳ QR ትዕዛዞች የሉም።") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-3", children: t("Scanned order", "የተቃኘ ትዕዛዝ") }),
          request ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3 text-sm space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Table", "ጠረጴዛ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: request.tableNumber })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Area", "አካባቢ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: request.area })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Assigned waiter", "ተመድቧል አስተናጋጅ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: request.waiter })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Items", "ንጥሎች") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: orderQty(request) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Estimated total", "የተገመተ ጠቅላላ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(request.total) })
              ] })
            ] }),
            assignedToAnother && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-gold/10 text-gold-foreground px-3 py-2 text-xs", children: t(`This QR is assigned to ${request.waiter}. Only that waiter can send it to cashier.`, `ይህ QR ለ${request.waiter} ተመድቧል። ያ አስተናጋጅ ብቻ ወደ ካሸሪ መላክ ይችላል።`) }),
            tableConflict && !assignedToAnother && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-gold/10 text-gold-foreground px-3 py-2 text-xs", children: tableConflict }),
            alreadySent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-teff/10 text-teff px-3 py-2 text-xs", children: t("This QR order has already been sent to cashier.", "ይህ የQR ትዕዛዝ አስቀድሞ ወደ ካሸሪ ተልኳል።") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: request.items.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: menuItemName(line.item, lang) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                  formatETB(line.item.price),
                  " ",
                  itemUnitLabel(line.item.unitLabel)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: lineQty(line.qty, line.item.unitLabel) })
            ] }, line.item.id)) }),
            request.note && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-1", children: t("Customer note", "የደንበኛ ማስታወሻ") }),
              request.note
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void createLiveOrderFromQr(), disabled: assignedToAnother || Boolean(tableConflict) || alreadySent, className: "w-full h-11 rounded-lg bg-ember text-ember-foreground text-sm font-semibold shadow-[var(--shadow-glow)] inline-flex items-center justify-center gap-2 disabled:opacity-40 disabled:shadow-none", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
              " ",
              t("Create & send to stations", "ፍጠር እና ወደ ጣቢያዎች ላክ")
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border-2 border-dashed border-border p-8 text-center text-sm text-muted-foreground", children: t("Scan an order QR to review it here.", "ለመገምገም የትዕዛዝ QR እዚህ ይቃኙ።") })
        ] })
      ] })
    ] })
  ] });
}
export {
  WaiterQrScanner as component
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a6 as useT, b as useLang, d as useCalendar, u as useStore, a as useAuth, d8 as collectManualDeliveryTicketViews, bo as loadPosPrinterSettings, J as showError, d9 as printKitchenTickets, K as showSuccess, da as bonoTicketsToPrint } from "./router-Vb911OjB.mjs";
import { X, al as Printer } from "../_libs/lucide-react.mjs";
function resolvePrintOrders(viewOrders, liveOrders) {
  return viewOrders.map((order) => {
    const live = liveOrders.find((row) => row.id === order.id);
    if (!live) return order;
    const isPartialNewLines = order.stationTickets.length === 0 && order.items.length > 0 && order.items.length < (live.items?.length ?? 0);
    if (isPartialNewLines) {
      return {
        ...live,
        items: order.items,
        stationTickets: [],
        bonoPrintCount: live.bonoPrintCount,
        bonoLastPrintedBy: live.bonoLastPrintedBy
      };
    }
    return live;
  });
}
function hasUnprintedNewTickets(orders) {
  return orders.some(
    (order) => order.stationTickets.some((ticket) => ticket.status === "NEW" && !ticket.bonoPrinted)
  );
}
function ticketIdsToMark(order, liveOrder, printOptions) {
  const jobs = bonoTicketsToPrint(order, printOptions);
  if (order.stationTickets.length === 0 && liveOrder) {
    const stations = new Set(jobs.map((job) => job.station.trim().toLowerCase()));
    return liveOrder.stationTickets.filter(
      (ticket) => ticket.status === "NEW" && !ticket.bonoPrinted && stations.has(ticket.station.trim().toLowerCase())
    ).map((ticket) => ticket.id);
  }
  return jobs.flatMap((job) => job.ticketIds ?? (job.ticketId ? [job.ticketId] : []));
}
function TicketCard({ ticket }) {
  const paperWidth = loadPosPrinterSettings().paperWidth === "58mm" ? "58mm" : "80mm";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border bg-white p-2 shadow-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "pre",
    {
      className: "mx-auto max-w-full whitespace-pre-wrap text-black leading-[1.35]",
      style: {
        width: paperWidth,
        fontSize: paperWidth === "58mm" ? "11pt" : "12pt",
        fontFamily: 'ui-monospace, "Courier New", Consolas, "Noto Sans Ethiopic", Nyala, monospace'
      },
      children: ticket.text
    }
  ) });
}
function StationTicketPreviewDialog({
  view,
  onClose
}) {
  const t = useT();
  const lang = useLang();
  const calendar = useCalendar();
  const store = useStore();
  const { user } = useAuth();
  const { menuItems } = store;
  const printableOrders = reactExports.useMemo(
    () => resolvePrintOrders(view.orders, store.orders),
    [view.orders, store.orders]
  );
  const isNewLinesOnly = reactExports.useMemo(
    () => view.orders.some(
      (order) => order.stationTickets.length === 0 && order.items.length > 0 && store.orders.some(
        (live) => live.id === order.id && order.items.length < live.items.length
      )
    ),
    [view.orders, store.orders]
  );
  const hasFreshSlips = isNewLinesOnly || hasUnprintedNewTickets(printableOrders);
  const reprint = !hasFreshSlips && printableOrders.some((order) => (order.bonoPrintCount ?? 0) > 0);
  const printOptions = reactExports.useMemo(
    () => ({ menuItems, lang, calendar, reprint }),
    [menuItems, lang, calendar, reprint]
  );
  const tickets = collectManualDeliveryTicketViews(printableOrders, printOptions);
  const paperLabel = loadPosPrinterSettings().paperWidth;
  const orderIds = reactExports.useMemo(() => view.orders.map((order) => order.id), [view.orders]);
  const ordersExistLocally = reactExports.useMemo(
    () => orderIds.length > 0 && orderIds.every(
      (id) => store.orders.some((order) => order.id === id) || view.orders.some((order) => order.id === id)
    ),
    [orderIds, store.orders, view.orders]
  );
  const [persistState, setPersistState] = reactExports.useState(
    ordersExistLocally ? "ready" : "checking"
  );
  const [persistError, setPersistError] = reactExports.useState(null);
  const [syncHint, setSyncHint] = reactExports.useState(false);
  const [printing, setPrinting] = reactExports.useState(false);
  const [printArmed, setPrintArmed] = reactExports.useState(false);
  const printLockRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    setPrintArmed(false);
    const timer = window.setTimeout(() => setPrintArmed(true), 400);
    return () => window.clearTimeout(timer);
  }, [orderIds]);
  reactExports.useEffect(() => {
    let active = true;
    setPersistError(null);
    if (!ordersExistLocally) {
      setPersistState("checking");
    } else {
      setPersistState("ready");
      setSyncHint(true);
    }
    void store.ensureOrdersPersisted(orderIds, {
      waitForRemoteMs: ordersExistLocally ? 0 : 400
    }).then((result) => {
      if (!active) return;
      if (result.ok) {
        setPersistState("ready");
        setPersistError(null);
        setSyncHint(false);
        return;
      }
      if (!ordersExistLocally) {
        setPersistState("failed");
        setPersistError(
          result.error || t(
            "Order is not saved yet. Bono cannot print until the bill is created.",
            "ትዕዛዙ ገና አልተቀመጠም። ሂሳቡ እስኪፈጠር ድረስ ቦኖ ማተም አይቻልም።"
          )
        );
        return;
      }
      setPersistState("ready");
      setSyncHint(false);
    });
    return () => {
      active = false;
    };
  }, [orderIds, ordersExistLocally, store, t]);
  async function handlePrint() {
    if (printLockRef.current || printing || !printArmed) return;
    printLockRef.current = true;
    setPrinting(true);
    try {
      const persist = await store.ensureOrdersPersisted(orderIds, {
        waitForRemoteMs: ordersExistLocally ? 0 : 400
      });
      if (!persist.ok && !ordersExistLocally) {
        setPersistState("failed");
        const message = persist.error || t(
          "Order is not saved yet. Bono cannot print until the bill is created.",
          "ትዕዛዙ ገና አልተቀመጠም። ሂሳቡ እስኪፈጠር ድረስ ቦኖ ማተም አይቻልም።"
        );
        setPersistError(message);
        showError(message);
        return;
      }
      setPersistState("ready");
      setPersistError(null);
      setSyncHint(false);
      const printable = resolvePrintOrders(view.orders, store.orders);
      if (printable.length === 0) {
        showError(
          t(
            "Order is not saved yet. Bono cannot print until the bill is created.",
            "ትዕዛዙ ገና አልተቀመጠም። ሂሳቡ እስኪፈጠር ድረስ ቦኖ ማተም አይቻልም።"
          )
        );
        return;
      }
      const freshOnly = isNewLinesOnly || hasUnprintedNewTickets(printable);
      const clickOptions = {
        ...printOptions,
        reprint: !freshOnly && printable.some((order) => (order.bonoPrintCount ?? 0) > 0)
      };
      const result = printKitchenTickets(printable, clickOptions);
      if (!result.ok) {
        showError(result.error ?? t("Bono could not be printed.", "ቦኖ ማተም አልተቻለም።"));
        return;
      }
      const actor = user?.name?.trim() || "Staff";
      for (const order of printable) {
        const live = store.orders.find((row) => row.id === order.id);
        if (!live) continue;
        store.recordBonoPrint(order.id, actor, ticketIdsToMark(order, live, clickOptions));
      }
      showSuccess(
        result.viaGateway ? t(
          "Ticket queued for the cashier printer.",
          "ትኬቱ ለካሸር አታሚ ተሰልፏል።"
        ) : t(
          `${result.printed} station slip(s) printed — give each to the waitress.`,
          `${result.printed} የጣቢያ ወረቀት ታትሟል — እያንዳንዱን ለአስተናጋጅቱ ይስጡ።`
        )
      );
      onClose();
    } finally {
      setPrinting(false);
      printLockRef.current = false;
    }
  }
  const canPrint = tickets.length > 0 && persistState === "ready" && !printing && printArmed;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-h-[90vh] w-full max-w-md overflow-y-auto !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Station slips", "የጣቢያ ወረቀቶች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: t(
          `Print these ${paperLabel} slips and give them to the waitress for each station.`,
          `እነዚህን ${paperLabel} ወረቀቶች አትመው ለእያንዳንዱ ጣቢያ ለአስተናጋጅቱ ይስጡ።`
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }),
    persistState === "checking" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 rounded-lg border border-border bg-surface-2 px-3 py-2 text-xs text-muted-foreground", children: t("Creating order…", "ትዕዛዝ በመፍጠር ላይ…") }) : null,
    persistState === "ready" && syncHint ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 rounded-lg border border-border bg-surface-2 px-3 py-2 text-xs text-muted-foreground", children: t("Order created — you can print now.", "ትዕዛዙ ተፈጥሯል — አሁን ማተም ይችላሉ።") }) : null,
    persistState === "failed" && persistError ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive", children: persistError }) : null,
    tickets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-surface-2 px-4 py-8 text-center text-sm text-muted-foreground", children: t("No station Bono slips for this order.", "ለዚህ ትዕዛዝ የጣቢያ ቦኖ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: tickets.map((ticket, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(TicketCard, { ticket }, `${ticket.orderId}-${ticket.station}-${index}`)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => void handlePrint(),
          disabled: !canPrint,
          className: "inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)] disabled:opacity-40",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
            printing ? t("Printing…", "በማተም ላይ…") : persistState === "checking" ? t("Creating…", "በመፍጠር ላይ…") : reprint ? t("Reprint slips", "ወረቀቶችን እንደገና አትም") : t("Print slips", "ወረቀቶችን አትም")
          ]
        }
      ),
      persistState === "failed" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            setPersistState(ordersExistLocally ? "ready" : "checking");
            setPersistError(null);
            void store.ensureOrdersPersisted(orderIds, {
              waitForRemoteMs: ordersExistLocally ? 0 : 400
            }).then((result) => {
              if (result.ok || ordersExistLocally) {
                setPersistState("ready");
                return;
              }
              setPersistState("failed");
              setPersistError(result.error || t("Save failed.", "ማስቀመጥ አልተሳካም።"));
            });
          },
          className: "inline-flex h-10 items-center justify-center rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2",
          children: t("Retry", "እንደገና")
        }
      ) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "inline-flex h-10 items-center justify-center rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2",
          children: t("Close", "ዝጋ")
        }
      )
    ] })
  ] }) });
}
export {
  StationTicketPreviewDialog as S
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, e as useSearch, L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as useStore, p as useStockManagementModule, u as useAuth, ae as useT, a as useLang, k as canApproveOrderReturns, aL as canApproveWaiterBillTransfers, bx as getRecentOrdersSocketEvents, by as loadPosPrinterVerification, bz as isPosPrinterVerifiedForOrdering, ao as menuItemName, al as menuCategoryName, bA as isPosMenuStockDisconnected, bB as isPosStockDisconnectedMenuItem, bC as findStockManagedItemForMenuItem, bD as resolveMenuStockLocation, aB as isGoatPoolSku, bE as normalizeInventorySettings, z as dateKey, G as resolveBranchDashboardPeriodStart, Y as isOpenBillInCurrentServicePeriod, L as isFinalOrderStatus, bF as isStaffConsumptionStationOrder, bG as hasLiveBillBlockingSeat, K as assignedWaiterMatches, j as connectOrdersSocket, s as subscribeOrdersSocket, A as openBillsOwnedByWaiter, aM as ordersWithPendingWaiterTransfer, aK as canApproveReturnOrder, bH as waiterCanAccessAssignedTable, bI as canAddItemsToOrder, P as PageHeader, aj as RealtimeBadge, Q as Chip, X as formatETB, O as Card, ap as stationTone, bJ as FOOD_COST_WARN_THRESHOLD, an as menuItemGlyph, bK as translateBonoPreference, aG as summarizeReturnRequestedLines, b4 as statusBadgeClass, bh as displayPaymentStatus, bi as paymentBadgeClass, T as canRequestReturnOrder, b8 as canGenerateReceipt, bL as isButcherStation, bM as preferencesForStation, bN as resolveProductionStation, bO as computeRecipePortionsAvailable, bP as resolveEffectivePosOutOfStockBehavior, bQ as resolvePosAvailabilityStatus, bR as isHalfBottleUnitLabel, bS as stockUnitFromOrderUnitLabel, bT as convertStockQuantity, bU as evaluatePosStockSale, V as showError, aS as isBackendConfigured, bq as isPrintGatewayMode, q as canApproveOrderVoids, br as UNPRINTED_PRINT_STATUSES, bs as listPrintJobs, bt as isUnprintedFailedJob, bu as subscribePrintJobs, aJ as failedJobReprintRequest, bV as runPosPrinterTestPrint, W as showSuccess, bW as probePosPrinterConnection, bX as restorePosPrinterVerifiedAfterProbe, bY as markPosPrinterUnavailable, ay as createDepartmentStockRequest, aA as toStockRequestRecord, au as stationToOperationalLocation, bZ as getLocationPolicy, ax as suggestDepartmentRestockQuantity, az as pickPreferredSourceStore, b_ as isKitchenStation, b$ as recordPosNegativeSaleAttempt, c0 as stillOccupiesTable, bc as returnQtyMapFromLines, aI as selectText, aC as isOperationalStockLocation, aH as retryFailedPrintJob, bv as requestFailedPrintJobReprint, bw as loadPosPrinterSettings } from "./router-Dl6hUJaj.mjs";
import { l as loadPrintGatewaySnapshot } from "./print-gateway-ndj39RTA.mjs";
import { B as BillDialog, R as ReceiptDialog } from "./order-bill-dialogs-Cbza_2jT.mjs";
import { B as BonoStationActions } from "./bono-station-actions-BTAX_xIU.mjs";
import { S as StationTicketPreviewDialog } from "./station-ticket-preview-CX1SD6mj.mjs";
import { P as PosPrinterSetup, a as PosPrinterUnavailablePanel, b as appendPosPrinterAudit } from "./pos-printer-setup-5D-494_v.mjs";
import "../_libs/sonner.mjs";
import "../_libs/seroval.mjs";
import { ao as Printer, e as ClipboardList, w as Radio, s as ChevronDown, aF as Ticket, X, am as Check, u as TriangleAlert, o as Search, k as Plus, J as ChevronLeft, aA as Ellipsis, G as ChevronRight, aj as Send, aB as SlidersHorizontal, aL as Minus, v as LoaderCircle, aa as ArrowRightLeft, R as RotateCcw, E as Eye, aC as ShieldCheck, aI as Wallet, aE as ReceiptText, a8 as Receipt, aS as Clock, a1 as House, S as ShoppingBag, ay as ChevronUp } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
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
import "./server-CmLFZvB9.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
const OPERATOR_ROLES = /* @__PURE__ */ new Set([
  "Administrator",
  "Branch Manager",
  "Supervisor",
  "Cashier"
]);
const QUEUE_STATUSES = ["QUEUED", "CLAIMED", "PRINTING"];
function formatTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function jobTitle(job) {
  const order = job.payload.orderNo ?? job.orderId ?? job.id;
  const station = job.payload.station?.trim();
  return station ? `${order} · ${station}` : order;
}
function jobKindLabel(job, t) {
  if (job.jobType === "STATION_BONO") return t("Bono", "ቦኖ");
  if (job.jobType === "CUSTOMER_RECEIPT") return t("Receipt", "ደረሰኝ");
  if (job.jobType === "REPRINT") return t("Reprint", "እንደገና ህትመት");
  return t("Test", "ሙከራ");
}
function PrintJobPreview({
  job,
  onClose
}) {
  const t = useT();
  const paperWidth = job.payload.paperWidth ?? loadPosPrinterSettings().paperWidth ?? "80mm";
  const text = job.payload.text?.trim() || t("No print content stored for this job.", "ለዚህ ስራ የህትመት ይዘት አልተቀመጠም።");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[60] grid place-items-center bg-foreground/50 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-h-[90vh] w-full max-w-md overflow-hidden !p-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 border-b border-border p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Print preview", "የህትመት ቅድመ እይታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 truncate text-xs text-muted-foreground", children: [
          jobTitle(job),
          " · ",
          jobKindLabel(job, t)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
          "aria-label": t("Close", "ዝጋ"),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-[70vh] overflow-y-auto bg-surface-2/40 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border bg-white p-3 shadow-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "pre",
      {
        className: "mx-auto max-w-full whitespace-pre-wrap text-black leading-[1.35]",
        style: {
          width: paperWidth === "58mm" ? "58mm" : "80mm",
          fontSize: paperWidth === "58mm" ? "11pt" : "12pt",
          fontFamily: 'ui-monospace, "Courier New", Consolas, "Noto Sans Ethiopic", Nyala, monospace'
        },
        children: text
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end border-t border-border p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onClose,
        className: "h-9 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2",
        children: t("Close", "ዝጋ")
      }
    ) })
  ] }) });
}
function PrintGatewayBadge() {
  const t = useT();
  const { user } = useAuth();
  const [snapshot, setSnapshot] = reactExports.useState(null);
  const [open, setOpen] = reactExports.useState(false);
  const [busyId, setBusyId] = reactExports.useState(null);
  const [view, setView] = reactExports.useState("status");
  const [viewJobs, setViewJobs] = reactExports.useState(null);
  const [previewJob, setPreviewJob] = reactExports.useState(null);
  const [loadingView, setLoadingView] = reactExports.useState(false);
  const canSee = Boolean(user && OPERATOR_ROLES.has(user.role)) && isBackendConfigured && isPrintGatewayMode();
  const canPrintFailed = Boolean(user && canApproveOrderVoids(user.role));
  const canRequestReprint = Boolean(user && OPERATOR_ROLES.has(user.role) && !canPrintFailed);
  const refresh = reactExports.useCallback(async () => {
    if (!canSee) return;
    try {
      const next = await loadPrintGatewaySnapshot();
      setSnapshot(next);
      return next;
    } catch {
      return null;
    }
  }, [canSee]);
  const loadViewJobs = reactExports.useCallback(
    async (nextView, gatewayId) => {
      const id = gatewayId ?? snapshot?.gateway?.id;
      if (!id) {
        setViewJobs([]);
        return;
      }
      if (nextView === "status") {
        setViewJobs(null);
        return;
      }
      setLoadingView(true);
      try {
        const status = nextView === "queue" ? QUEUE_STATUSES : UNPRINTED_PRINT_STATUSES;
        const jobs = await listPrintJobs({ gatewayId: id, status, limit: 50 });
        setViewJobs(
          nextView === "queue" ? jobs : jobs.filter((job) => isUnprintedFailedJob(job, snapshot?.online ?? false))
        );
      } catch (error) {
        showError(error instanceof Error ? error.message : t("Could not load jobs.", "ስራዎችን መጫን አልተቻለም።"));
        setViewJobs([]);
      } finally {
        setLoadingView(false);
      }
    },
    [snapshot?.gateway?.id, snapshot?.online, t]
  );
  reactExports.useEffect(() => {
    if (!canSee) return;
    void refresh();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      void refresh();
    }, 6e4);
    return () => window.clearInterval(timer);
  }, [canSee, refresh]);
  reactExports.useEffect(() => {
    if (!canSee || !snapshot?.gateway?.id) return;
    let timer = null;
    const unsubscribe = subscribePrintJobs(snapshot.gateway.id, () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        void refresh().then((next) => {
          if (view !== "status") void loadViewJobs(view, next?.gateway?.id ?? snapshot.gateway?.id);
        });
      }, 2500);
    });
    return () => {
      if (timer) window.clearTimeout(timer);
      unsubscribe?.();
    };
  }, [canSee, loadViewJobs, refresh, snapshot?.gateway?.id, view]);
  const online = snapshot?.online ?? false;
  const waiting = snapshot?.waiting ?? 0;
  const failed = snapshot?.failed ?? 0;
  const queued = snapshot?.queued ?? 0;
  const displayedJobs = reactExports.useMemo(() => {
    if (view === "queue") return viewJobs ?? [];
    const jobs = view === "failed" ? viewJobs ?? snapshot?.recentJobs ?? [] : snapshot?.recentJobs ?? [];
    return jobs.filter((job) => isUnprintedFailedJob(job, online));
  }, [online, snapshot?.recentJobs, view, viewJobs]);
  if (!canSee) return null;
  async function selectView(next) {
    setView(next);
    if (next === "status") {
      setViewJobs(null);
      await refresh();
      return;
    }
    await loadViewJobs(next);
  }
  async function printFailedJob(job) {
    if (!canPrintFailed) {
      showError(
        t(
          "Only a manager can print failed jobs. Send a reprint request instead.",
          "ያልተሳኩ ስራዎችን ማተም የሚችለው ማኔጀር ብቻ ነው። እንደገና የህትመት ጥያቄ ይላኩ።"
        )
      );
      return;
    }
    if (job.status === "PRINTED" || !isUnprintedFailedJob(job, online)) {
      showError(
        t(
          "Only jobs that did not print can be sent to the printer.",
          "ወደ አታሚ መላክ የሚቻለው ያልተሳኩ ስራዎች ብቻ ናቸው።"
        )
      );
      return;
    }
    setBusyId(job.id);
    try {
      await retryFailedPrintJob(job.id);
      showSuccess(t("Failed job sent to the printer.", "ያልተሳካው ስራ ወደ አታሚ ተልኳል።"));
      await refresh();
      if (view !== "status") await loadViewJobs(view);
    } catch (error) {
      showError(error instanceof Error ? error.message : t("Print failed.", "ህትመት አልተሳካም።"));
    } finally {
      setBusyId(null);
    }
  }
  async function requestReprint(job) {
    if (!canRequestReprint || !user) {
      showError(
        t("You are not allowed to request a reprint.", "የህትመት ድጋሚ ጥያቄ መላክ አይችሉም።")
      );
      return;
    }
    if (job.status === "PRINTED" || !isUnprintedFailedJob(job, online)) {
      showError(
        t("Only jobs that did not print can be requested for reprint.", "ድጋሚ ህትመት የሚጠየቀው ያልታተሙ ስራዎች ብቻ ናቸው።")
      );
      return;
    }
    setBusyId(job.id);
    try {
      await requestFailedPrintJobReprint({
        jobId: job.id,
        requestedBy: user.name
      });
      showSuccess(
        t(
          "Reprint requested. A manager can print it from the print gateway.",
          "የህትመት ድጋሚ ተጠይቋል። ማኔጀር ከህትመት ጌትዌይ ማተም ይችላል።"
        )
      );
      await refresh();
      if (view !== "status") await loadViewJobs(view);
    } catch (error) {
      showError(error instanceof Error ? error.message : t("Request failed.", "ጥያቄው አልተሳካም።"));
    } finally {
      setBusyId(null);
    }
  }
  const cardBase = "rounded-lg border p-2 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";
  const cardIdle = "border-border bg-card hover:bg-surface-2";
  const cardActive = "border-ember/40 bg-ember/10 ring-1 ring-ember/20";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen(true),
        className: `inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium ${online ? "border-border bg-card text-foreground" : "border-destructive/40 bg-destructive/10 text-destructive"}`,
        title: t("Printer gateway status", "የአታሚ ጌትዌይ ሁኔታ"),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `size-2 rounded-full ${online ? "bg-teff" : "bg-destructive"}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: online ? t("Online", "መስመር ላይ") : t("Offline", "ከመስመር ውጭ") }),
          waiting > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md bg-foreground/10 px-1.5 py-0.5 font-mono", children: waiting })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden !p-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 border-b border-border p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Print gateway", "የህትመት ጌትዌይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-xs text-muted-foreground", children: [
            snapshot?.gateway?.name ?? t("Cashier Laptop", "የካሸር ላፕቶፕ"),
            " ·",
            " ",
            snapshot?.gateway?.code ?? "CASHIER-LAPTOP-01"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setOpen(false),
            className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 border-b border-border p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => void selectView("status"),
              className: `${cardBase} ${view === "status" ? cardActive : cardIdle}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Status", "ሁኔታ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-semibold ${online ? "text-teff" : "text-destructive"}`, children: online ? t("Online", "መስመር ላይ") : t("Offline", "ከመስመር ውጭ") })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => void selectView("queue"),
              className: `${cardBase} ${view === "queue" ? cardActive : cardIdle}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Queue", "ወረፋ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: queued })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => void selectView("failed"),
              className: `${cardBase} ${view === "failed" ? cardActive : cardIdle}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Failed", "ያልተሳካ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `font-mono text-sm font-semibold ${failed ? "text-destructive" : ""}`, children: failed })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          t("Last print", "የመጨረሻ ህትመት"),
          ": ",
          formatTime(snapshot?.lastPrintedAt)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                void refresh().then(() => {
                  if (view !== "status") void loadViewJobs(view);
                });
              },
              className: "h-9 rounded-lg border border-border bg-card px-3 text-sm",
              children: t("Refresh", "አድስ")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/app/printer-settings",
              className: "inline-flex h-9 items-center rounded-lg border border-border bg-card px-3 text-sm",
              onClick: () => setOpen(false),
              children: t("Printer settings", "የአታሚ ቅንብሮች")
            }
          )
        ] }),
        !online && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(
          "Start the print agent on the cashier laptop and confirm the XPrinter is connected in Windows.",
          "በካሸር ላፕቶፕ ላይ የህትመት ኤጀንትን ያስጀምሩ እና XPrinter በWindows እንደተገናኘ ያረጋግጡ።"
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2 overflow-y-auto p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-xs font-medium text-muted-foreground", children: view === "queue" ? t("Queued jobs", "በወረፋ ላይ ያሉ ስራዎች") : t("Failed jobs", "ያልተሳኩ ስራዎች") }),
        view !== "queue" ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-[11px] text-muted-foreground", children: canPrintFailed ? t(
          "Jobs that did not print are listed, including queued tickets while the gateway is offline. Managers can print them.",
          "የሚታዩት ያልተሳኩ ስራዎች ብቻ ናቸው። ማኔጀር ማተም ይችላል። የተሳኩ ስራዎችን ከዚህ ማተም አይቻልም።"
        ) : t(
          "Jobs that did not print are listed. Send a reprint request so a manager can print it.",
          "የሚታዩት ያልተሳኩ ስራዎች ብቻ ናቸው። ማኔጀር እንዲያትም የህትመት ድጋሚ ጥያቄ ይላኩ።"
        ) }) : null,
        loadingView && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-6 text-center text-sm text-muted-foreground", children: t("Loading…", "በመጫን ላይ…") }),
        !loadingView && displayedJobs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-6 text-center text-sm text-muted-foreground", children: view === "queue" ? t("Queue is empty.", "ወረፋው ባዶ ነው።") : t("No failed jobs.", "ያልተሳኩ ስራዎች የሉም።") }),
        !loadingView && displayedJobs.map((job) => {
          const reprintRequest = isUnprintedFailedJob(job, online) ? failedJobReprintRequest(job) : null;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 rounded-lg border border-border p-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-medium", children: jobTitle(job) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-mono text-[11px] text-muted-foreground", children: job.id }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: jobKindLabel(job, t) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `shrink-0 text-[11px] font-semibold ${job.status === "PRINTED" ? "text-teff" : job.status === "FAILED" ? "text-destructive" : "text-muted-foreground"}`,
                  children: job.status
                }
              )
            ] }),
            job.errorMessage ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-destructive", children: job.errorMessage }) : !online && job.status !== "FAILED" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-destructive", children: t("Did not print — gateway is offline.", "አልታተመም — ጌትዌይ ከመስመር ውጭ ነው።") }) : null,
            reprintRequest ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-gold-foreground", children: [
              t("Reprint requested by", "የህትመት ድጋሚ የጠየቀ"),
              ": ",
              reprintRequest.by
            ] }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 pt-1", children: [
              job.payload.text?.trim() ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setPreviewJob(job),
                  className: "inline-flex h-8 items-center gap-1 rounded-md border border-border px-2 text-xs hover:bg-surface-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-3.5" }),
                    t("Preview", "ቅድመ እይታ")
                  ]
                }
              ) : null,
              isUnprintedFailedJob(job, online) && canPrintFailed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  disabled: busyId === job.id,
                  onClick: () => void printFailedJob(job),
                  className: "inline-flex h-8 items-center gap-1 rounded-md bg-ember px-2 text-xs font-semibold text-ember-foreground disabled:opacity-50",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
                    t("Print failed job", "ያልተሳካውን አትም")
                  ]
                }
              ) : null,
              isUnprintedFailedJob(job, online) && canRequestReprint ? reprintRequest ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex h-8 items-center rounded-md border border-border px-2 text-xs text-muted-foreground", children: t("Requested", "ተጠይቋል") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  disabled: busyId === job.id,
                  onClick: () => void requestReprint(job),
                  className: "inline-flex h-8 items-center gap-1 rounded-md bg-ember px-2 text-xs font-semibold text-ember-foreground disabled:opacity-50",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" }),
                    t("Request reprint", "ድጋሚ ህትመት ጠይቅ")
                  ]
                }
              ) : null
            ] })
          ] }, job.id);
        })
      ] })
    ] }) }),
    previewJob ? /* @__PURE__ */ jsxRuntimeExports.jsx(PrintJobPreview, { job: previewJob, onClose: () => setPreviewJob(null) }) : null
  ] });
}
const POS_PAGE_SIZE = 36;
const POS_LATIN_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const TOUCH_BTN = "h-10 min-h-10 px-3 rounded-lg text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap";
const TOUCH_ICON_BTN = "size-10 shrink-0 grid place-items-center rounded-lg border border-border hover:bg-surface-2 transition-colors";
function itemAlphaKey(item, lang) {
  const name = menuItemName(item, lang).trim();
  if (!name) return "#";
  const first = [...name][0] ?? "#";
  const upper = first.toLocaleUpperCase(lang === "am" ? "am-ET" : "en-US");
  if (/^[A-Z]$/.test(upper)) return upper;
  if (new RegExp("\\p{L}", "u").test(upper)) return upper;
  return "#";
}
function stationAccentClass(tone) {
  if (tone === "ember") return "bg-ember/60";
  if (tone === "teff") return "bg-teff/60";
  if (tone === "gold") return "bg-gold/60";
  return "bg-border";
}
function stationForItem(item, stations, area) {
  return resolveProductionStation(item, stations);
}
function isButcherStationName(station) {
  const key = station.toLowerCase();
  return key.includes("butcher") || key.includes("meat") || key.includes("grill");
}
function isMeatMenuItem(item, stations) {
  const category = item.category.trim().toLowerCase();
  return item.pricingMode === "kg" || category === "meat" || isButcherStationName(stationForItem(item, stations));
}
function isBonoMenuItem(item, stations, area) {
  const station = stationForItem(item, stations);
  return isButcherStation(station) || isKitchenStation(station);
}
function isSpiritMenuItem(item) {
  const category = item.category.trim().toLowerCase();
  return category.includes("spirit") || category.includes("whisky") || category.includes("whiskey");
}
function isVipSeatingArea(area) {
  return area.trim().toLowerCase().includes("vip");
}
function itemPriceForArea(item, area) {
  if (isSpiritMenuItem(item)) return item.price;
  return isVipSeatingArea(area) && item.vipPrice != null ? item.vipPrice : item.price;
}
function linePriceForArea(line, area) {
  if (isSpiritMenuItem(line.item)) return line.unitPrice;
  return isVipSeatingArea(area) && line.item.vipPrice != null ? line.item.vipPrice : line.item.price;
}
function spiritPourPrice(item, mode) {
  if (mode === "single") return item.singlePrice ?? null;
  if (mode === "double") return item.doublePrice ?? null;
  if (mode === "half") {
    if (item.halfBottlePrice != null) return item.halfBottlePrice;
    if (item.price > 0) return Math.round(item.price / 2 * 100) / 100;
    return null;
  }
  return item.price;
}
function spiritModeEnabled(item, mode) {
  if (mode === "bottle") return item.price > 0;
  if (mode === "half") return spiritPourPrice(item, "half") != null;
  return spiritPourPrice(item, mode) != null;
}
function itemQtyStep(item, stations) {
  if (isMeatMenuItem(item, stations)) return 0.25;
  return 1;
}
function nextMeatQty(currentQty) {
  if (currentQty <= 0.25) return 0;
  if (currentQty <= 0.5) return 0.25;
  if (currentQty <= 1) return 0.5;
  return normalizeQty(currentQty - 0.25);
}
function normalizeQty(value) {
  return Math.round(value * 1e3) / 1e3;
}
function formatLineQty(line) {
  const value = line.qty.toLocaleString(void 0, {
    maximumFractionDigits: 3
  });
  return line.unitLabel ? `${value} ${line.unitLabel}` : value;
}
function formatOrderQty(qty, unitLabel) {
  const value = qty.toLocaleString(void 0, {
    maximumFractionDigits: 3
  });
  return unitLabel ? `${value} ${unitLabel}` : value;
}
function itemUnitLabel(item, stations) {
  if (isMeatMenuItem(item, stations)) return `per ${item.unitLabel ?? "kg"}`;
  if (isSpiritMenuItem(item)) {
    const parts = [];
    if (item.singlePrice != null) parts.push("Single");
    if (item.doublePrice != null) parts.push("Double");
    parts.push("Half", "Bottle");
    return parts.join(" / ");
  }
  return item.unitLabel ?? "each";
}
function getSpiritPrice(item, mode) {
  return spiritPourPrice(item, mode) ?? item.price;
}
function getSpiritUnitLabel(mode) {
  if (mode === "single") return "Single Shot";
  if (mode === "double") return "Double Shot";
  if (mode === "half") return "Half Bottle";
  return "Bottle";
}
function lineQtyInStockUnits(line, stockItem, stations) {
  if (!stockItem || !isSpiritMenuItem(line.item)) return line.qty;
  if (isHalfBottleUnitLabel(line.unitLabel)) {
    return normalizeQty(line.qty * 0.5);
  }
  const soldUnit = stockUnitFromOrderUnitLabel(line.unitLabel) ?? stockItem.baseUnit;
  if (soldUnit === stockItem.baseUnit) return line.qty;
  const asBase = convertStockQuantity(stockItem, line.qty, soldUnit, stockItem.baseUnit);
  return Number.isFinite(asBase) ? normalizeQty(asBase) : line.qty;
}
function openBillSearchHaystack(order) {
  return [order.orderNo, order.area, order.tableNumber, order.waiter, order.orderedByWaiter, order.receiptNumber, order.receipt?.receiptNumber, order.status, ...order.items.map((line) => line.name)].filter(Boolean).join(" ").toLowerCase();
}
function matchesOpenBillQuickFilter(order, filter) {
  switch (filter) {
    case "pay":
      return Boolean(order.receipt) && order.status !== "PENDING_CASHIER";
    case "receipt":
      return !order.receipt && order.status !== "PENDING_CASHIER" && canGenerateReceipt(order);
    case "pending":
      return order.status === "PENDING_CASHIER";
    case "return":
      return Boolean(order.returnRequestedBy);
    default:
      return true;
  }
}
function sortOpenBills(orders, sort) {
  const list = [...orders];
  switch (sort) {
    case "table":
      return list.sort((a, b) => `${a.area} ${a.tableNumber}`.localeCompare(`${b.area} ${b.tableNumber}`, void 0, {
        numeric: true,
        sensitivity: "base"
      }));
    case "amount":
      return list.sort((a, b) => b.total - a.total);
    case "waiter":
      return list.sort((a, b) => (a.waiter || "").localeCompare(b.waiter || "", void 0, {
        sensitivity: "base"
      }));
    case "newest":
    default:
      return list.sort((a, b) => {
        const aTime = Date.parse(a.createdAtIso || a.sentAt || "") || 0;
        const bTime = Date.parse(b.createdAtIso || b.sentAt || "") || 0;
        return bTime - aTime;
      });
  }
}
function buildPaginationSteps(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({
      length: totalPages
    }, (_, index) => index + 1);
  }
  const pages = /* @__PURE__ */ new Set([1, totalPages]);
  if (currentPage <= 4) {
    for (let page = 2; page <= Math.min(5, totalPages - 1); page += 1) pages.add(page);
  } else if (currentPage >= totalPages - 3) {
    for (let page = Math.max(2, totalPages - 4); page <= totalPages - 1; page += 1) pages.add(page);
  } else {
    for (let page = currentPage - 1; page <= currentPage + 1; page += 1) pages.add(page);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.reduce((result, page) => {
    const last = result[result.length - 1];
    if (typeof last === "number" && page - last > 1) result.push("ellipsis");
    result.push(page);
    return result;
  }, []);
}
function cartItemSummary(cart, item) {
  const matches = cart.filter((line) => line.item.id === item.id);
  const qty = matches.reduce((sum, line) => sum + line.qty, 0);
  const total = matches.reduce((sum, line) => sum + line.qty * line.unitPrice, 0);
  return {
    qty: normalizeQty(qty),
    total,
    count: matches.length
  };
}
function orderStatusLabel(status, lang) {
  if (status === "PENDING_CASHIER") return selectText(lang, "Waiting cashier", "ካሸር እየጠበቀ");
  if (status === "NEW") return selectText(lang, "New", "አዲስ");
  if (status === "PARTIALLY READY") return selectText(lang, "Partially ready", "በከፊል ዝግጁ");
  if (status === "READY TO SERVE") return selectText(lang, "Ready to serve", "ለማቅረብ ዝግጁ");
  if (status === "RECEIPT_GENERATED") return selectText(lang, "Receipt generated", "ደረሰኝ ተፈጥሯል");
  if (status === "CLOSED") return selectText(lang, "Closed", "ተዘግቷል");
  if (status === "CANCELLED") return selectText(lang, "Cancelled", "ተሰርዟል");
  return status;
}
function namesMatch(left, right) {
  return (left ?? "").trim().toLowerCase() === (right ?? "").trim().toLowerCase();
}
function findTableByLabelArea(tables, label, areaName) {
  const withArea = tables.find((row) => namesMatch(row.label, label) && (!areaName || namesMatch(row.area, areaName)));
  if (withArea) return withArea;
  return tables.find((row) => namesMatch(row.label, label)) ?? null;
}
function tablesAvailableToWaiter(tables, orders, waiter) {
  const identity = typeof waiter === "string" ? {
    name: waiter
  } : waiter;
  if (!identity.name?.trim() && !identity.email?.trim()) return [];
  return tables.filter((table) => waiterCanAccessAssignedTable(identity, table, orders));
}
function uniqueNames(names) {
  const seen = /* @__PURE__ */ new Set();
  return names.reduce((items, name) => {
    const value = name.trim();
    const key = value.toLowerCase();
    if (!value || seen.has(key)) return items;
    seen.add(key);
    return [...items, value];
  }, []);
}
function normalizedKey(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function findStockBalance(balances, item, location, options) {
  if (location) {
    const exact = balances.find((row) => row.itemId === item.id && row.location === location);
    if (exact) return exact;
    if (options?.strictLocation) return void 0;
  }
  const preferred = balances.find((row) => row.itemId === item.id && row.location === item.preferredLocation);
  if (preferred) return preferred;
  return balances.find((row) => row.itemId === item.id);
}
function availableMenuQtyFromRecipe(recipe, stockItemsById, balances) {
  const items = [...stockItemsById.values()];
  const result = computeRecipePortionsAvailable(recipe, items, balances);
  return result;
}
function availableMenuQtyFromDirectStock(stockItem, balances, location, lots = []) {
  if (isGoatPoolSku(stockItem.id)) {
    const butcherLots = lots.filter((lot) => lot.itemId === stockItem.id && lot.location === "Butcher" && lot.status === "Available");
    if (butcherLots.length > 0 || lots.some((lot) => lot.itemId === stockItem.id)) {
      const lotQty = normalizeQty(butcherLots.reduce((sum, lot) => sum + lot.quantity, 0));
      const reservedQty = normalizeQty(balances.find((row) => row.itemId === stockItem.id && row.location === "Butcher")?.reservedQuantity ?? 0);
      return {
        availableQty: normalizeQty(Math.max(0, lotQty - reservedQty)),
        reservedQty,
        reorderLevel: balances.find((row) => row.itemId === stockItem.id && row.location === "Butcher")?.reorderLevel ?? stockItem.reorderLevel ?? 0,
        balance: balances.find((row) => row.itemId === stockItem.id && row.location === "Butcher")
      };
    }
  }
  const strictLocation = Boolean(location && isOperationalStockLocation(location));
  const balance = findStockBalance(balances, stockItem, location, {
    strictLocation
  });
  const availableQty = balance ? normalizeQty(Math.max(0, balance.availableQuantity ?? balance.quantity ?? 0)) : strictLocation ? 0 : normalizeQty(Math.max(0, stockItem.currentStock ?? 0));
  return {
    availableQty,
    reservedQty: normalizeQty(balance?.reservedQuantity ?? 0),
    reorderLevel: balance?.reorderLevel ?? stockItem.reorderLevel ?? 0,
    balance
  };
}
function availabilityLabel(status, t) {
  if (status === "In Stock") return t("In Stock", "በክምችት");
  if (status === "Low") return t("Low", "ዝቅተኛ");
  if (status === "Out") return t("Out", "አልቋል");
  if (status === "Insufficient Ingredients") return t("Insufficient Ingredients", "ንጥረ ነገር አይበቃም");
  if (status === "Temporarily Blocked") return t("Temporarily Blocked", "ለጊዜው ታግዷል");
  return "";
}
function availabilityTone(status) {
  if (status === "In Stock") return "teff";
  if (status === "Low") return "gold";
  if (status === "Out" || status === "Insufficient Ingredients" || status === "Temporarily Blocked") return "destructive";
  return "muted";
}
function POS() {
  const store = useStore();
  const stockModule = useStockManagementModule();
  const {
    user,
    users
  } = useAuth();
  const t = useT();
  const lang = useLang();
  const navigate = useNavigate({
    from: "/app/pos"
  });
  const posSearch = useSearch({
    from: "/app/pos"
  });
  const activeUserName = user?.name?.trim() || (user?.email?.includes("@") ? user.email.split("@")[0].trim() : user?.email?.trim()) || "Staff";
  const canSendToStations = user?.role === "Cashier" || user?.role === "Branch Manager" || user?.role === "Administrator";
  const canManageBills = canSendToStations;
  const canApproveReturns = canApproveOrderReturns(user?.role);
  const canApproveTransfers = canApproveWaiterBillTransfers(user?.role);
  const isWaiter = user?.role === "Waiter";
  const canUseReturns = canManageBills || canApproveReturns || isWaiter;
  const createsLiveOrder = canSendToStations || isWaiter;
  const sendsToCashier = !createsLiveOrder;
  const cashierName = canSendToStations || isWaiter ? activeUserName : t("Pending cashier", "ካሸር እየተጠበቀ");
  const [search, setSearch] = reactExports.useState("");
  const [area, setArea] = reactExports.useState(() => posSearch.area?.trim() || "Main Hall");
  const [tableNumber, setTableNumber] = reactExports.useState(() => posSearch.table?.trim() || "");
  const [waiter, setWaiter] = reactExports.useState(() => posSearch.waiter?.trim() || "");
  const [cart, setCart] = reactExports.useState([]);
  const [page, setPage] = reactExports.useState(1);
  const [draftSelection, setDraftSelection] = reactExports.useState(null);
  const [prepDraft, setPrepDraft] = reactExports.useState(null);
  const [lastSent, setLastSent] = reactExports.useState(null);
  const [paymentOrder, setPaymentOrder] = reactExports.useState(null);
  const [receiptView, setReceiptView] = reactExports.useState(null);
  const [ticketPreview, setTicketPreview] = reactExports.useState(null);
  const [returnDialog, setReturnDialog] = reactExports.useState(null);
  const [returnReason, setReturnReason] = reactExports.useState("");
  const [returnQtys, setReturnQtys] = reactExports.useState({});
  const [restorePackagedStock, setRestorePackagedStock] = reactExports.useState(false);
  const [skippedStockItems, setSkippedStockItems] = reactExports.useState([]);
  const [stockWarning, setStockWarning] = reactExports.useState(null);
  const [managerStockOverride, setManagerStockOverride] = reactExports.useState(false);
  const [itemClickPopup, setItemClickPopup] = reactExports.useState(null);
  const [restockDialog, setRestockDialog] = reactExports.useState(null);
  const [restockQty, setRestockQty] = reactExports.useState(0);
  const [stationFilter, setStationFilter] = reactExports.useState("All");
  const [letterFilter, setLetterFilter] = reactExports.useState("All");
  const [stockFilter, setStockFilter] = reactExports.useState("all");
  const [liveEvents, setLiveEvents] = reactExports.useState(() => getRecentOrdersSocketEvents());
  const [mobileCartOpen, setMobileCartOpen] = reactExports.useState(false);
  const [transferOpen, setTransferOpen] = reactExports.useState(false);
  const [transferFrom, setTransferFrom] = reactExports.useState("");
  const [transferTo, setTransferTo] = reactExports.useState("");
  const [transferSelectedIds, setTransferSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [addingToOrder, setAddingToOrder] = reactExports.useState(null);
  const [feedExpanded, setFeedExpanded] = reactExports.useState(false);
  const [printerVerification, setPrinterVerification] = reactExports.useState(() => loadPosPrinterVerification());
  const [printerProbeBusy, setPrinterProbeBusy] = reactExports.useState(false);
  const printerReadyForWaiter = !isWaiter || isPosPrinterVerifiedForOrdering(printerVerification);
  const printerUnavailable = isWaiter && printerVerification.status === "unavailable";
  const showPrinterSetupGate = isWaiter && !isPosPrinterVerifiedForOrdering(printerVerification);
  const [openBillSearch, setOpenBillSearch] = reactExports.useState("");
  const [openBillAreaFilter, setOpenBillAreaFilter] = reactExports.useState("All");
  const [openBillWaiterFilter, setOpenBillWaiterFilter] = reactExports.useState("All");
  const [openBillQuickFilter, setOpenBillQuickFilter] = reactExports.useState("all");
  const [openBillSort, setOpenBillSort] = reactExports.useState("newest");
  const sendInFlightRef = reactExports.useRef(false);
  const [isSending, setIsSending] = reactExports.useState(false);
  const stationScopedItems = reactExports.useMemo(() => {
    let list = store.menuItems;
    if (stationFilter !== "All") {
      list = list.filter((item) => stationForItem(item, store.menuStations) === stationFilter);
    }
    if (search) {
      const needle = search.toLowerCase();
      list = list.filter((m) => m.name_en.toLowerCase().includes(needle) || (m.name_am ?? "").toLowerCase().includes(needle) || menuItemName(m, "am").toLowerCase().includes(needle) || menuCategoryName(m.category, "am").toLowerCase().includes(needle));
    }
    return list;
  }, [area, search, stationFilter, store.menuItems, store.menuStations]);
  const letterOptions = reactExports.useMemo(() => {
    const counts = /* @__PURE__ */ new Map();
    for (const item of stationScopedItems) {
      const key = itemAlphaKey(item, lang);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    if (lang === "am") {
      return [...counts.keys()].sort((left, right) => {
        if (left === "#") return 1;
        if (right === "#") return -1;
        return left.localeCompare(right, "am-ET");
      });
    }
    const latin = POS_LATIN_LETTERS.filter((letter) => (counts.get(letter) ?? 0) > 0);
    return counts.has("#") ? [...latin, "#"] : latin;
  }, [lang, stationScopedItems]);
  const filteredItems = reactExports.useMemo(() => {
    let list = stationScopedItems;
    if (letterFilter !== "All") {
      list = list.filter((item) => itemAlphaKey(item, lang) === letterFilter);
    }
    return [...list].sort((left, right) => menuItemName(left, lang).localeCompare(menuItemName(right, lang), lang === "am" ? "am-ET" : "en-US"));
  }, [lang, letterFilter, stationScopedItems]);
  const itemLabel = (item) => menuItemName(item, lang);
  const stockItemsById = reactExports.useMemo(() => new Map(stockModule.items.map((item) => [item.id, item])), [stockModule.items]);
  const stockRecipesByMenuName = reactExports.useMemo(() => new Map(stockModule.recipes.map((recipe) => [normalizedKey(recipe.menuItemName), recipe])), [stockModule.recipes]);
  const getAvailableStockForMenuItem = reactExports.useMemo(() => {
    return (item) => {
      if (isPosMenuStockDisconnected() || isPosStockDisconnectedMenuItem(item.id, item.name_en)) {
        return {
          tracked: false,
          availableQty: null,
          reservedQty: 0,
          reorderLevel: 0,
          source: null,
          location: null,
          bottleneckItemId: null,
          bottleneckItemName: null,
          stockItemId: null
        };
      }
      const directStockItem = findStockManagedItemForMenuItem(stockModule.items, item);
      const deductionLocation = resolveMenuStockLocation({
        station: item.station,
        stockDeductionLocation: item.stockDeductionLocation,
        menuCategory: item.category,
        stockPreferredLocation: directStockItem?.preferredLocation
      }) ?? void 0;
      const recipe = stockRecipesByMenuName.get(normalizedKey(item.name_en));
      if (recipe || item.stockDeductionRule === "recipe") {
        if (recipe) {
          const recipeAvailability = availableMenuQtyFromRecipe(recipe, stockItemsById, stockModule.balances);
          if (recipeAvailability.portions != null) {
            return {
              tracked: true,
              availableQty: recipeAvailability.portions,
              reservedQty: 0,
              reorderLevel: item.minimumStock ?? 0,
              source: "recipe",
              location: deductionLocation ?? recipe.stockDeductionLocation ?? null,
              bottleneckItemId: recipeAvailability.bottleneckItemId,
              bottleneckItemName: recipeAvailability.bottleneckItemName,
              stockItemId: recipeAvailability.bottleneckItemId
            };
          }
        }
      }
      if (directStockItem) {
        const location = isGoatPoolSku(directStockItem.id) ? "Butcher" : deductionLocation;
        const direct = availableMenuQtyFromDirectStock(directStockItem, stockModule.balances, location, stockModule.lots);
        return {
          tracked: true,
          availableQty: direct.availableQty,
          reservedQty: direct.reservedQty,
          reorderLevel: direct.reorderLevel,
          source: "direct",
          location: location ?? directStockItem.preferredLocation ?? null,
          bottleneckItemId: null,
          bottleneckItemName: null,
          stockItemId: directStockItem.id
        };
      }
      return {
        tracked: false,
        availableQty: null,
        reservedQty: 0,
        reorderLevel: 0,
        source: null,
        location: null,
        bottleneckItemId: null,
        bottleneckItemName: null,
        stockItemId: null
      };
    };
  }, [stockModule.balances, stockModule.items, stockModule.lots, stockItemsById, stockRecipesByMenuName]);
  const inventorySettings = reactExports.useMemo(() => normalizeInventorySettings(stockModule.settings), [stockModule.settings]);
  function getRemainingStockForItem(item, nextQty = 0, nextUnitLabel) {
    const stockInfo = getAvailableStockForMenuItem(item);
    const stockItem = findStockManagedItemForMenuItem(stockModule.items, item);
    if (!stockInfo.tracked || stockInfo.availableQty == null) {
      return {
        ...stockInfo,
        remainingQty: null,
        cartReservedQty: 0,
        status: null
      };
    }
    const cartReservedQty = normalizeQty(cart.filter((line) => line.item.id === item.id).reduce((sum, line) => sum + lineQtyInStockUnits(line, stockItem, store.menuStations), 0));
    const nextQtyInStockUnits = nextQty > 0 ? lineQtyInStockUnits({
      item,
      qty: nextQty,
      unitLabel: nextUnitLabel
    }, stockItem, store.menuStations) : 0;
    const remainingQty = normalizeQty(stockInfo.availableQty - cartReservedQty - nextQtyInStockUnits);
    const behavior = resolveEffectivePosOutOfStockBehavior(inventorySettings, item.outOfStockBehavior);
    const status = resolvePosAvailabilityStatus({
      availableQty: stockInfo.availableQty,
      remainingQty,
      minimumStock: item.minimumStock,
      reorderLevel: stockInfo.reorderLevel,
      source: stockInfo.source,
      behavior
    });
    return {
      ...stockInfo,
      cartReservedQty: normalizeQty(cartReservedQty),
      remainingQty,
      status
    };
  }
  function resolveSalePolicy(item, remainingQty, tracked) {
    const behavior = resolveEffectivePosOutOfStockBehavior(inventorySettings, item.outOfStockBehavior);
    return {
      behavior,
      decision: evaluatePosStockSale({
        behavior,
        remainingQty,
        tracked,
        role: user?.role,
        managerApproved: managerStockOverride
      })
    };
  }
  const stockFilteredItems = reactExports.useMemo(() => {
    if (stockFilter === "all") return filteredItems;
    return filteredItems.filter((item) => {
      const stockInfo = getRemainingStockForItem(item);
      const inCart = cart.some((line) => line.item.id === item.id);
      if (stockFilter === "in_cart") return inCart;
      if (!stockInfo.tracked) return stockFilter === "available";
      const status = stockInfo.status;
      if (stockFilter === "out") return status === "Out" || status === "Insufficient Ingredients";
      if (stockFilter === "low") return status === "Low";
      if (stockFilter === "available") {
        return status === "In Stock" || status == null;
      }
      return true;
    });
  }, [cart, filteredItems, stockFilter, getAvailableStockForMenuItem, inventorySettings, managerStockOverride, user?.role]);
  const totalPages = Math.max(1, Math.ceil(stockFilteredItems.length / POS_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = reactExports.useMemo(() => {
    const start = (currentPage - 1) * POS_PAGE_SIZE;
    return stockFilteredItems.slice(start, start + POS_PAGE_SIZE);
  }, [currentPage, stockFilteredItems]);
  const pageSteps = reactExports.useMemo(() => buildPaginationSteps(currentPage, totalPages), [currentPage, totalPages]);
  const startRow = stockFilteredItems.length === 0 ? 0 : (currentPage - 1) * POS_PAGE_SIZE + 1;
  const endRow = Math.min(currentPage * POS_PAGE_SIZE, stockFilteredItems.length);
  const cartStockIssues = reactExports.useMemo(() => {
    const demandByItem = /* @__PURE__ */ new Map();
    for (const line of cart) {
      const stockItem = findStockManagedItemForMenuItem(stockModule.items, line.item);
      const demand = lineQtyInStockUnits(line, stockItem, store.menuStations);
      demandByItem.set(line.item.id, normalizeQty((demandByItem.get(line.item.id) ?? 0) + demand));
    }
    return cart.flatMap((line) => {
      const stockInfo = getAvailableStockForMenuItem(line.item);
      if (!stockInfo.tracked || stockInfo.availableQty == null) return [];
      const totalDemand = demandByItem.get(line.item.id) ?? 0;
      const remainingQty = normalizeQty(stockInfo.availableQty - totalDemand);
      if (remainingQty >= 0) return [];
      const {
        behavior,
        decision
      } = resolveSalePolicy(line.item, remainingQty, true);
      if (decision.allowed) return [];
      return [{
        item: line.item,
        availableQty: stockInfo.availableQty,
        requestedQty: totalDemand,
        behavior,
        requiresManager: decision.requiresManager,
        reason: decision.reason
      }];
    });
  }, [cart, getAvailableStockForMenuItem, inventorySettings, managerStockOverride, user?.role, stockModule.items, store.menuStations]);
  const hasCartStockConflict = cartStockIssues.length > 0;
  const cartNeedsManagerOverride = cartStockIssues.some((issue) => issue.requiresManager);
  const openBillTodayKey = dateKey();
  const openBillPeriodStart = reactExports.useMemo(() => resolveBranchDashboardPeriodStart(stockModule.closings, openBillTodayKey), [openBillTodayKey, stockModule.closings]);
  const pendingCashierOrders = reactExports.useMemo(() => store.orders.filter((order) => order.status === "PENDING_CASHIER" && isOpenBillInCurrentServicePeriod(order, {
    today: openBillTodayKey,
    periodStart: openBillPeriodStart
  })), [openBillPeriodStart, openBillTodayKey, store.orders]);
  const openOrders = reactExports.useMemo(() => store.orders.filter((order) => !isFinalOrderStatus(order.status) && order.paymentStatus !== "Paid" && !isStaffConsumptionStationOrder(order) && isOpenBillInCurrentServicePeriod(order, {
    today: openBillTodayKey,
    periodStart: openBillPeriodStart
  })), [openBillPeriodStart, openBillTodayKey, store.orders]);
  const liveSeatOrders = reactExports.useMemo(() => store.orders.filter((order) => hasLiveBillBlockingSeat(order, openBillTodayKey, openBillPeriodStart)), [openBillPeriodStart, openBillTodayKey, store.orders]);
  const visibleOpenOrders = reactExports.useMemo(() => canManageBills ? openOrders : openOrders.filter((order) => assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)), [canManageBills, openOrders, user]);
  const openBillAreaOptions = reactExports.useMemo(() => ["All", ...uniqueNames(visibleOpenOrders.map((order) => order.area))], [visibleOpenOrders]);
  const openBillWaiterOptions = reactExports.useMemo(() => ["All", ...uniqueNames(visibleOpenOrders.map((order) => order.waiter))], [visibleOpenOrders]);
  const filteredOpenOrders = reactExports.useMemo(() => {
    const needle = openBillSearch.trim().toLowerCase();
    const filtered = visibleOpenOrders.filter((order) => {
      if (openBillAreaFilter !== "All" && !namesMatch(order.area, openBillAreaFilter)) return false;
      if (openBillWaiterFilter !== "All" && !assignedWaiterMatches(order.waiter, openBillWaiterFilter)) {
        return false;
      }
      if (!matchesOpenBillQuickFilter(order, openBillQuickFilter)) return false;
      if (needle && !openBillSearchHaystack(order).includes(needle)) return false;
      return true;
    });
    return sortOpenBills(filtered, openBillSort);
  }, [openBillAreaFilter, openBillQuickFilter, openBillSearch, openBillSort, openBillWaiterFilter, visibleOpenOrders]);
  const openBillFiltersActive = Boolean(openBillSearch.trim()) || openBillAreaFilter !== "All" || openBillWaiterFilter !== "All" || openBillQuickFilter !== "all" || openBillSort !== "newest";
  const canTransferBills = isWaiter || canManageBills;
  const subtotal = cart.reduce((sum, line) => sum + line.unitPrice * line.qty, 0);
  const cartLineCount = cart.reduce((sum, line) => sum + line.qty, 0);
  const sendActionLabel = addingToOrder ? t("Add to bill & print Bono", "ወደ ሂሳብ አክል እና ቦኖ አትም") : sendsToCashier ? t("Send to cashier", "ወደ ካሸር ላክ") : t("Create & print Bono", "ፍጠር እና ቦኖ አትም");
  const cartStations = reactExports.useMemo(() => uniqueNames(cart.map((line) => stationForItem(line.item, store.menuStations))), [area, cart, store.menuStations]);
  const occupiedInArea = reactExports.useMemo(() => {
    const seats = /* @__PURE__ */ new Set();
    for (const order of openOrders) {
      if (!namesMatch(order.area, area)) continue;
      seats.add(`${order.area.trim().toLowerCase()}\0${order.tableNumber.trim().toLowerCase()}`);
    }
    return seats.size;
  }, [area, openOrders]);
  reactExports.useEffect(() => {
    if (openBillAreaFilter !== "All" && !openBillAreaOptions.includes(openBillAreaFilter)) {
      setOpenBillAreaFilter("All");
    }
  }, [openBillAreaFilter, openBillAreaOptions]);
  reactExports.useEffect(() => {
    if (openBillWaiterFilter !== "All" && !openBillWaiterOptions.includes(openBillWaiterFilter)) {
      setOpenBillWaiterFilter("All");
    }
  }, [openBillWaiterFilter, openBillWaiterOptions]);
  reactExports.useEffect(() => {
    setPage(1);
  }, [search, stationFilter, letterFilter, stockFilter, area]);
  reactExports.useEffect(() => {
    if (letterFilter === "All") return;
    if (!letterOptions.includes(letterFilter)) setLetterFilter("All");
  }, [letterFilter, letterOptions]);
  reactExports.useEffect(() => {
    let active = true;
    let disconnect;
    void connectOrdersSocket().then((fn) => {
      if (active) disconnect = fn;
      else fn?.();
    });
    const unsubscribe = subscribeOrdersSocket((event) => {
      setLiveEvents((prev) => [event, ...prev].slice(0, 30));
    });
    return () => {
      active = false;
      unsubscribe();
      disconnect?.();
    };
  }, []);
  const allWaiterNames = reactExports.useMemo(() => {
    const staffWaiters = users.filter((staffUser) => staffUser.role === "Waiter").map((staffUser) => staffUser.name);
    return uniqueNames([...isWaiter ? [activeUserName] : [], ...staffWaiters]).sort((a, b) => a.localeCompare(b));
  }, [activeUserName, isWaiter, users]);
  const waiterOptions = reactExports.useMemo(() => {
    if (isWaiter) return allWaiterNames;
    const assigned = allWaiterNames.filter((name) => tablesAvailableToWaiter(store.tables, liveSeatOrders, name).length > 0);
    const requested = (posSearch.waiter || waiter).trim();
    if (!requested) return assigned;
    const extra = allWaiterNames.find((name) => namesMatch(name, requested)) ?? requested;
    if (!assigned.some((name) => namesMatch(name, extra))) {
      return [...assigned, extra].sort((a, b) => a.localeCompare(b));
    }
    return assigned;
  }, [allWaiterNames, isWaiter, liveSeatOrders, posSearch.waiter, store.tables, waiter]);
  const transferWaiterOptions = allWaiterNames;
  const selectedWaiter = isWaiter ? activeUserName : waiterOptions.find((name) => namesMatch(name, waiter)) ?? "";
  const transferSourceWaiter = isWaiter ? activeUserName : transferFrom || selectedWaiter;
  const transferCandidateBills = reactExports.useMemo(() => openBillsOwnedByWaiter(openOrders, transferSourceWaiter), [openOrders, transferSourceWaiter]);
  const pendingTransferGroups = reactExports.useMemo(() => {
    if (!canApproveTransfers) return [];
    const pending = ordersWithPendingWaiterTransfer(store.orders);
    const groups = /* @__PURE__ */ new Map();
    for (const order of pending) {
      const from = order.waiter.trim();
      const to = order.waiterTransferRequestedTo?.trim() || "";
      if (!from || !to) continue;
      const key = `${from.toLowerCase()}=>${to.toLowerCase()}`;
      const current = groups.get(key) ?? {
        from,
        to,
        orderIds: [],
        bills: []
      };
      current.orderIds.push(order.id);
      current.bills.push(order);
      groups.set(key, current);
    }
    return [...groups.values()];
  }, [canApproveTransfers, store.orders]);
  const pendingReturnOrders = reactExports.useMemo(() => canApproveReturns ? store.orders.filter((order) => canApproveReturnOrder(order)) : [], [canApproveReturns, store.orders]);
  const assignedTables = reactExports.useMemo(() => {
    const waiterIdentity = isWaiter ? {
      name: activeUserName,
      email: user?.email
    } : {
      name: selectedWaiter
    };
    if (!(selectedWaiter || isWaiter)) return [];
    const forWaiter = tablesAvailableToWaiter(store.tables, liveSeatOrders, waiterIdentity);
    if (isWaiter) return forWaiter;
    const seen = new Set(forWaiter.map((table) => table.id));
    const unassignedFree = store.tables.filter((table) => {
      if (seen.has(table.id)) return false;
      if (table.server?.trim()) return false;
      const blocked = liveSeatOrders.some((order) => namesMatch(order.area, table.area) && namesMatch(order.tableNumber, table.label));
      return !blocked;
    });
    return [...forWaiter, ...unassignedFree];
  }, [store.tables, liveSeatOrders, selectedWaiter, isWaiter, activeUserName, user?.email]);
  const selectedFloorTable = reactExports.useMemo(() => store.tables.find((table) => namesMatch(table.area, area) && namesMatch(table.label, tableNumber)) ?? null, [store.tables, area, tableNumber]);
  const selectedAssignedTable = reactExports.useMemo(() => assignedTables.find((table) => namesMatch(table.area, area) && namesMatch(table.label, tableNumber)) ?? selectedFloorTable, [assignedTables, selectedFloorTable, area, tableNumber]);
  const selectedTableClaimable = reactExports.useMemo(() => {
    if (!tableNumber?.trim() || !selectedWaiter) return false;
    const identity = isWaiter ? user : {
      name: selectedWaiter
    };
    if (!identity) return false;
    if (isWaiter) {
      if (selectedFloorTable) {
        return waiterCanAccessAssignedTable(identity, selectedFloorTable, liveSeatOrders);
      }
      return false;
    }
    if (selectedFloorTable?.server?.trim()) {
      if (!assignedWaiterMatches(selectedFloorTable.server, identity)) return false;
    }
    if (selectedFloorTable?.status === "Available" || selectedFloorTable?.status === "Cleaning" || !selectedFloorTable) {
      return true;
    }
    const foreignLive = liveSeatOrders.some((order) => namesMatch(order.area, area) && namesMatch(order.tableNumber, tableNumber) && !(assignedWaiterMatches(order.waiter, identity) || assignedWaiterMatches(order.orderedByWaiter, identity)));
    return !foreignLive;
  }, [tableNumber, selectedWaiter, selectedFloorTable, liveSeatOrders, area, isWaiter, user]);
  const posSessionReady = Boolean(selectedWaiter && tableNumber && selectedTableClaimable);
  const sendBusy = isSending;
  const sendDisabled = sendBusy || cart.length === 0 || !tableNumber || !selectedWaiter || hasCartStockConflict || !selectedTableClaimable || isWaiter && (!printerReadyForWaiter || printerUnavailable);
  const sendButtonLabel = sendBusy ? t("Sending…", "በመላክ ላይ…") : sendActionLabel;
  reactExports.useEffect(() => {
    if (isWaiter) return;
    if (posSearch.waiter || posSearch.table) return;
    if (waiter && !waiterOptions.some((name) => namesMatch(name, waiter))) {
      setWaiter("");
    }
  }, [isWaiter, waiter, waiterOptions, posSearch.waiter, posSearch.table]);
  reactExports.useEffect(() => {
    if (posSearch.table || posSearch.orderId) return;
    if (addingToOrder) return;
    if (assignedTables.length === 0) {
      if (store.tables.length === 0) return;
      if (tableNumber) setTableNumber("");
      return;
    }
    const stillValid = assignedTables.some((table) => namesMatch(table.area, area) && namesMatch(table.label, tableNumber));
    if (stillValid) return;
    if (isWaiter && assignedTables.length === 1 && !tableNumber) {
      const next = assignedTables[0];
      setArea(next.area);
      setTableNumber(next.label);
      return;
    }
    if (tableNumber) setTableNumber("");
  }, [assignedTables, area, tableNumber, isWaiter, addingToOrder, posSearch.table, posSearch.orderId, store.tables.length]);
  reactExports.useEffect(() => {
    if (stationFilter !== "All") return;
    if (letterFilter !== "All") setLetterFilter("All");
  }, [stationFilter, letterFilter]);
  reactExports.useEffect(() => {
    setPage((current) => Math.min(Math.max(current, 1), totalPages));
  }, [totalPages]);
  reactExports.useEffect(() => {
    setCart((current) => current.map((line) => {
      const unitPrice = linePriceForArea(line, area);
      return line.unitPrice === unitPrice ? line : {
        ...line,
        unitPrice
      };
    }));
  }, [area]);
  reactExports.useEffect(() => {
    if (!itemClickPopup) return;
    const timeout = window.setTimeout(() => setItemClickPopup(null), 900);
    return () => window.clearTimeout(timeout);
  }, [itemClickPopup]);
  reactExports.useEffect(() => {
    if (!stockWarning) return;
    const timeout = window.setTimeout(() => setStockWarning(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [stockWarning]);
  function selectAssignedTable(tableId) {
    if (!tableId) {
      setTableNumber("");
      return;
    }
    const table = assignedTables.find((row) => row.id === tableId);
    if (!table) return;
    setArea(table.area);
    setTableNumber(table.label);
  }
  function cartLineKey(line) {
    const prefs = (line.preferences ?? []).map((value) => value.toUpperCase()).join(",");
    return `${line.item.id}|${line.unitPrice}|${line.unitLabel ?? ""}|${prefs}|${line.note ?? ""}`;
  }
  function openPrepDraft(item, existing) {
    const isMeat = isMeatMenuItem(item, store.menuStations);
    setPrepDraft({
      item,
      qty: existing?.qty ?? (isMeat ? 1 : 1),
      unitLabel: existing?.unitLabel ?? (isMeat ? "kg" : item.unitLabel ?? void 0),
      qtyStep: existing?.qtyStep ?? itemQtyStep(item, store.menuStations),
      preferences: [...existing?.preferences ?? []],
      note: existing?.note ?? "",
      editKey: existing ? cartLineKey(existing) : void 0
    });
  }
  function togglePrepPreference(pref) {
    setPrepDraft((current) => {
      if (!current) return current;
      const has = current.preferences.some((value) => value.toUpperCase() === pref.toUpperCase());
      return {
        ...current,
        preferences: has ? current.preferences.filter((value) => value.toUpperCase() !== pref.toUpperCase()) : [...current.preferences, pref]
      };
    });
  }
  function confirmPrepDraft() {
    if (!prepDraft) return;
    const line = {
      item: prepDraft.item,
      qty: normalizeQty(prepDraft.qty),
      unitPrice: itemPriceForArea(prepDraft.item, area),
      unitLabel: prepDraft.unitLabel,
      qtyStep: prepDraft.qtyStep,
      preferences: prepDraft.preferences,
      note: prepDraft.note.trim() || void 0
    };
    if (prepDraft.editKey) {
      const editKey = prepDraft.editKey;
      setCart((current) => current.map((entry) => cartLineKey(entry) === editKey ? {
        ...entry,
        ...line
      } : entry));
    } else {
      addToCart(line);
      showItemClickPopup(line.item, line.qty, line.unitLabel);
    }
    setPrepDraft(null);
  }
  function addToCart(line) {
    if (!isPosMenuStockDisconnected()) {
      const remaining = getRemainingStockForItem(line.item, line.qty, line.unitLabel);
      const {
        behavior,
        decision
      } = resolveSalePolicy(line.item, remaining.remainingQty, remaining.tracked);
      if (!decision.allowed) {
        stockModule.savePosNegativeSaleAttempt(recordPosNegativeSaleAttempt({
          attemptedBy: activeUserName,
          menuItemId: line.item.id,
          menuItemName: itemLabel(line.item),
          requestedQty: line.qty,
          availableQty: remaining.availableQty,
          remainingQty: remaining.remainingQty,
          behavior,
          reason: decision.reason || "Blocked by out-of-stock policy",
          role: user?.role
        }));
        if (behavior === "auto_unavailable") {
          setStockWarning(`${itemLabel(line.item)} ${t("is marked unavailable (out of stock).", "ከክምችት ውጭ ስለሆነ አይገኝም።")}`);
        } else if (decision.requiresManager) {
          setStockWarning(`${itemLabel(line.item)} ${t("needs manager approval to sell beyond stock.", "ከክምችት በላይ ለመሸጥ የአስተዳዳሪ ፈቃድ ያስፈልጋል።")}`);
        } else {
          setStockWarning(decision.reason || `${itemLabel(line.item)} ${t("is out of stock or exceeds available quantity.", "ከክምችት ውጭ ነው ወይም ያለውን መጠን አልፏል።")}`);
        }
        return;
      }
    }
    setCart((current) => {
      const existing = current.find((entry) => cartLineKey(entry) === cartLineKey(line));
      if (existing) {
        return current.map((entry) => cartLineKey(entry) === cartLineKey(line) ? {
          ...entry,
          qty: normalizeQty(entry.qty + line.qty)
        } : entry);
      }
      return [...current, line];
    });
  }
  function openRestockDialog(item, stockInfo) {
    const stockItemId = stockInfo.stockItemId || item.stockSku;
    if (!stockItemId) return;
    const stockItem = stockModule.items.find((row) => row.id === stockItemId);
    if (!stockItem) return;
    const department = stockInfo.location || stationToOperationalLocation(item.station) || "Kitchen";
    const balance = stockModule.balances.find((row) => row.itemId === stockItem.id && row.location === department) || stockModule.balances.find((row) => row.itemId === stockItem.id);
    const policy = getLocationPolicy(stockModule.locationPolicies, stockItem.id, department);
    const suggestedQty = suggestDepartmentRestockQuantity(balance ?? {
      quantity: 0,
      availableQuantity: 0,
      reorderLevel: stockItem.reorderLevel ?? 0
    }, policy);
    const store1Qty = stockModule.balances.find((row) => row.itemId === stockItem.id && row.location === "Store 1")?.availableQuantity ?? stockModule.balances.find((row) => row.itemId === stockItem.id && row.location === "Store 1")?.quantity ?? 0;
    const store2Qty = stockModule.balances.find((row) => row.itemId === stockItem.id && row.location === "Store 2")?.availableQuantity ?? stockModule.balances.find((row) => row.itemId === stockItem.id && row.location === "Store 2")?.quantity ?? 0;
    const sourceStore = pickPreferredSourceStore(stockModule.balances, stockItem.id);
    setRestockQty(Math.max(1, suggestedQty || 1));
    setRestockDialog({
      itemId: stockItem.id,
      itemName: stockItem.name,
      department,
      suggestedQty: Math.max(1, suggestedQty || 1),
      unit: stockItem.baseUnit,
      store1Qty,
      store2Qty,
      sourceStore
    });
  }
  function submitRestockRequest() {
    if (!restockDialog || !user || !(restockQty > 0)) return;
    const availableQuantityAtDepartment = stockModule.balances.find((row) => row.itemId === restockDialog.itemId && row.location === restockDialog.department)?.availableQuantity ?? stockModule.balances.find((row) => row.itemId === restockDialog.itemId && row.location === restockDialog.department)?.quantity ?? 0;
    const document2 = createDepartmentStockRequest({
      requestingDepartment: restockDialog.department,
      requestedSourceStore: restockDialog.sourceStore,
      priority: availableQuantityAtDepartment <= 0 ? "Urgent" : "Normal",
      reason: "POS low stock replenishment",
      requiredDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      requestedBy: user.name,
      notes: `Requested from POS for ${restockDialog.itemName}`,
      lines: [{
        itemId: restockDialog.itemId,
        itemName: restockDialog.itemName,
        availableQuantityAtDepartment,
        requestedQuantity: restockQty,
        unit: restockDialog.unit
      }]
    });
    stockModule.saveRequest(toStockRequestRecord(document2));
    setStockWarning(t("Department stock request submitted.", "የክፍል የክምችት ጥያቄ ተልኳል።"));
    setRestockDialog(null);
  }
  function showItemClickPopup(item, qty, unitLabel) {
    setItemClickPopup({
      name: itemLabel(item),
      qty,
      unitLabel
    });
  }
  function openItem(item) {
    if (isSpiritMenuItem(item)) {
      const defaultMode = item.doublePrice != null ? "double" : item.singlePrice != null ? "single" : "bottle";
      setDraftSelection({
        item,
        qty: 1,
        mode: defaultMode
      });
      return;
    }
    if (isBonoMenuItem(item, store.menuStations)) {
      openPrepDraft(item);
      return;
    }
    const isMeat = isMeatMenuItem(item, store.menuStations);
    const qtyStep = itemQtyStep(item, store.menuStations);
    const qty = isMeat ? 1 : 1;
    const unitLabel = isMeat ? "kg" : item.unitLabel ?? void 0;
    addToCart({
      item,
      qty: normalizeQty(qty),
      unitPrice: itemPriceForArea(item, area),
      unitLabel,
      qtyStep
    });
    showItemClickPopup(item, qty, unitLabel);
  }
  function confirmDraftSelection() {
    if (!draftSelection) return;
    const {
      item,
      qty,
      mode
    } = draftSelection;
    const isSpirit = isSpiritMenuItem(item);
    const isMeat = isMeatMenuItem(item, store.menuStations);
    const qtyStep = itemQtyStep(item, store.menuStations);
    addToCart({
      item,
      qty: normalizeQty(qty),
      unitPrice: isSpirit ? getSpiritPrice(item, mode) : itemPriceForArea(item, area),
      unitLabel: isSpirit ? getSpiritUnitLabel(mode) : isMeat ? "kg" : item.unitLabel ?? void 0,
      qtyStep
    });
    showItemClickPopup(item, qty, isSpirit ? getSpiritUnitLabel(mode) : isMeat ? "kg" : item.unitLabel ?? void 0);
    setDraftSelection(null);
  }
  function dec(line) {
    setCart((current) => current.flatMap((entry) => {
      if (cartLineKey(entry) !== cartLineKey(line)) return [entry];
      const nextQty = isMeatMenuItem(entry.item, store.menuStations) ? nextMeatQty(entry.qty) : normalizeQty(entry.qty - (entry.qtyStep || 1));
      return nextQty > 0 ? [{
        ...entry,
        qty: nextQty
      }] : [];
    }));
  }
  function refreshPrinterVerification() {
    setPrinterVerification(loadPosPrinterVerification());
  }
  async function ensureWaiterPrinterReady(action = "send") {
    if (!isWaiter) return true;
    const current = loadPosPrinterVerification();
    setPrinterVerification(current);
    if (!isPosPrinterVerifiedForOrdering(current)) {
      showError(t("Complete printer setup before taking orders.", "ትዕዛዝ ከመውሰድዎ በፊት የአታሚ ቅንብርን ያጠናቅቁ።"));
      return false;
    }
    if (action === "add") return true;
    setPrinterProbeBusy(true);
    try {
      const probe = await probePosPrinterConnection({
        branch: user?.branch
      });
      if (!probe.ok) {
        const next = markPosPrinterUnavailable(probe.reason || "Printer unavailable");
        setPrinterVerification(next);
        appendPosPrinterAudit({
          action: "unavailable",
          actor: activeUserName,
          actorRole: user?.role || "Waiter",
          branch: user?.branch,
          previous: current,
          next,
          reason: probe.reason
        });
        showError(t("Printer unavailable", "አታሚ አይገኝም"));
        return false;
      }
      if (current.status === "unavailable") {
        const restored = restorePosPrinterVerifiedAfterProbe();
        setPrinterVerification(restored);
        appendPosPrinterAudit({
          action: "restore",
          actor: activeUserName,
          actorRole: user?.role || "Waiter",
          branch: user?.branch,
          previous: current,
          next: restored
        });
      }
      return true;
    } finally {
      setPrinterProbeBusy(false);
    }
  }
  async function retryPrinterConnection() {
    setPrinterProbeBusy(true);
    try {
      const previous = loadPosPrinterVerification();
      const probe = await probePosPrinterConnection({
        branch: user?.branch
      });
      if (probe.ok) {
        const restored = restorePosPrinterVerifiedAfterProbe();
        setPrinterVerification(restored);
        appendPosPrinterAudit({
          action: "restore",
          actor: activeUserName,
          actorRole: user?.role || "Waiter",
          branch: user?.branch,
          previous,
          next: restored
        });
        showSuccess(t("Printer connection restored.", "የአታሚ ግንኙነት ተመልሷል።"));
        return;
      }
      const next = markPosPrinterUnavailable(probe.reason || "Printer unavailable");
      setPrinterVerification(next);
      showError(probe.reason || t("Printer unavailable", "አታሚ አይገኝም"));
    } finally {
      setPrinterProbeBusy(false);
    }
  }
  async function testPrinterFromPos() {
    setPrinterProbeBusy(true);
    try {
      const previous = loadPosPrinterVerification();
      const result = await runPosPrinterTestPrint({
        branch: user?.branch,
        requestedBy: activeUserName
      });
      setPrinterVerification(result.verification);
      appendPosPrinterAudit({
        action: "test_print",
        actor: activeUserName,
        actorRole: user?.role || "Waiter",
        branch: user?.branch,
        testPrintOk: result.ok,
        previous,
        next: result.verification,
        reason: result.error
      });
      if (result.ok) {
        showSuccess(t("Test print succeeded.", "የሙከራ ህትመት ተሳክቷል።"));
      } else {
        showError(result.error || t("Test print failed.", "የሙከራ ህትመት አልተሳካም።"));
      }
    } finally {
      setPrinterProbeBusy(false);
    }
  }
  function requestManagerForPrinter() {
    showError(t("Ask a manager or administrator to sign in on this terminal to unlock or change the printer.", "አታሚውን ለመክፈት ወይም ለመቀየር ሥራ አስኪያጅ ወይም አስተዳዳሪ በዚህ ተርሚናል እንዲገቡ ይጠይቁ።"));
  }
  function cancelAddToOrder() {
    setAddingToOrder(null);
    setCart([]);
    setManagerStockOverride(false);
  }
  function startAddToOrder(order) {
    if (!canAddItemsToOrder(order)) return;
    if (!canManageBills && !assignedWaiterMatches(order.waiter, user)) return;
    if (isWaiter && !isPosPrinterVerifiedForOrdering(loadPosPrinterVerification())) {
      showError(t("Complete printer setup before taking orders.", "ትዕዛዝ ከመውሰድዎ በፊት የአታሚ ቅንብርን ያጠናቅቁ።"));
      refreshPrinterVerification();
      return;
    }
    if (isWaiter && loadPosPrinterVerification().status === "unavailable") {
      showError(t("Printer unavailable", "አታሚ አይገኝም"));
      refreshPrinterVerification();
      return;
    }
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    setAddingToOrder(fresh);
    if (!isWaiter) setWaiter(fresh.waiter);
    setArea(fresh.area);
    setTableNumber(fresh.tableNumber);
    setCart([]);
    setManagerStockOverride(false);
    setMobileCartOpen(false);
  }
  function focusOpenBillSeat(order) {
    setArea(order.area);
    setTableNumber(order.tableNumber);
    if (!isWaiter && order.waiter?.trim()) setWaiter(order.waiter);
  }
  function clearOpenBillFilters() {
    setOpenBillSearch("");
    setOpenBillAreaFilter("All");
    setOpenBillWaiterFilter("All");
    setOpenBillQuickFilter("all");
    setOpenBillSort("newest");
  }
  reactExports.useEffect(() => {
    const {
      table,
      area: searchArea,
      waiter: searchWaiter,
      orderId,
      mode
    } = posSearch;
    if (!table && !orderId && !searchArea && !searchWaiter && !mode) return;
    let applied = false;
    if (orderId) {
      const order = store.orders.find((row) => row.id === orderId);
      if (!order) {
        if (table) {
          setTableNumber(table);
          if (searchArea) setArea(searchArea);
        }
        return;
      }
      if ((mode === "add" || !mode) && canAddItemsToOrder(order) && (canManageBills || assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user))) {
        startAddToOrder(order);
        applied = true;
      } else if (canManageBills || assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)) {
        setArea(order.area);
        setTableNumber(order.tableNumber);
        if (!isWaiter) setWaiter(order.waiter);
        applied = true;
      }
    } else if (table) {
      if (store.tables.length === 0) return;
      const matchFromFloor = findTableByLabelArea(store.tables, table, searchArea);
      const match = findTableByLabelArea(assignedTables, table, searchArea) ?? matchFromFloor ?? null;
      if (match) {
        setArea(match.area);
        setTableNumber(match.label);
        if (!isWaiter) {
          const waiterName = searchWaiter?.trim() || match.server?.trim() || "";
          if (waiterName) setWaiter(waiterName);
        }
        if (mode === "create") setAddingToOrder(null);
        applied = true;
      } else if (!matchFromFloor) {
        if (searchArea) setArea(searchArea);
        setTableNumber(table);
        if (!isWaiter && searchWaiter?.trim()) setWaiter(searchWaiter);
        if (mode === "create") setAddingToOrder(null);
        applied = true;
      }
    } else if (searchWaiter && !isWaiter) {
      setWaiter(searchWaiter);
      applied = true;
    }
    if (!applied) return;
    void navigate({
      search: {
        table: void 0,
        area: void 0,
        waiter: void 0,
        orderId: void 0,
        mode: void 0
      },
      replace: true
    });
  }, [posSearch.table, posSearch.area, posSearch.waiter, posSearch.orderId, posSearch.mode, store.orders.length, store.tables.length, assignedTables.length]);
  async function sendOrder() {
    if (sendInFlightRef.current || isSending) return;
    if (!selectedWaiter) return;
    if (!tableNumber || !selectedTableClaimable) {
      showError(t("Select a free table (or one assigned to this waiter).", "ነፃ ጠረጴዛ ይምረጡ (ወይም ለዚህ አስተናጋጅ የተመደበ)።"));
      return;
    }
    if (cart.length === 0) {
      showError(t("Add items before sending the order.", "ትዕዛዙን ከመላክዎ በፊት እቃዎችን ያክሉ።"));
      return;
    }
    if (hasCartStockConflict) {
      const firstIssue = cartStockIssues[0];
      if (firstIssue) {
        setStockWarning(`${itemLabel(firstIssue.item)} ${t("does not have enough stock for this order.", "ለዚህ ትዕዛዝ በቂ ክምችት የለውም።")}`);
      }
      return;
    }
    sendInFlightRef.current = true;
    setIsSending(true);
    try {
      if (!await ensureWaiterPrinterReady("send")) return;
      async function afterSaved(order2, previewOrder) {
        const persist = await store.ensureOrdersPersisted([order2.id], {
          waitForRemoteMs: 350
        });
        if (!persist.ok) {
          showError(persist.error || t("Order could not be saved. Bono will not print until the bill is created.", "ትዕዛዙ ማስቀመጥ አልተቻለም። ሂሳቡ እስኪፈጠር ድረስ ቦኖ አይታተምም።"));
          return false;
        }
        const saved = persist.orders[0] ?? order2;
        setLastSent(saved);
        if (createsLiveOrder && previewOrder) {
          openTicketPreview(previewOrder.id === saved.id ? {
            ...saved,
            ...previewOrder,
            id: saved.id
          } : saved);
        } else if (createsLiveOrder) {
          openTicketPreview(saved);
        }
        return true;
      }
      const pinnedBill = addingToOrder ? store.orders.find((order2) => order2.id === addingToOrder.id) ?? addingToOrder : null;
      const openOnTable = store.orders.find((order2) => stillOccupiesTable(order2) && isOpenBillInCurrentServicePeriod(order2, {
        today: openBillTodayKey,
        periodStart: openBillPeriodStart
      }) && canAddItemsToOrder(order2) && namesMatch(order2.area, area) && namesMatch(order2.tableNumber, tableNumber) && (assignedWaiterMatches(order2.waiter, selectedWaiter) || assignedWaiterMatches(order2.orderedByWaiter, selectedWaiter) || isWaiter && (assignedWaiterMatches(order2.waiter, user) || assignedWaiterMatches(order2.orderedByWaiter, user))));
      const addTarget = pinnedBill ?? openOnTable ?? null;
      if (addTarget) {
        if (!canAddItemsToOrder(addTarget)) {
          showError(t("This table already has an open order that cannot accept more items. Clear the table or generate a receipt first.", "ይህ ጠረጴዛ አስቀድሞ ክፍት ትዕዛዝ አለው እና ተጨማሪ እቃ አይቀበልም። መጀመሪያ ጠረጴዛውን ያፅዱ ወይም ደረሰኝ ይፍጠሩ።"));
          return;
        }
        const result = store.addItemsToOpenOrder(addTarget.id, {
          items: cart,
          enteredBy: cashierName,
          actingWaiter: isWaiter ? selectedWaiter : void 0,
          fallbackOrder: addTarget
        });
        if (!result.ok || !result.order) {
          showError(result.error ?? t("Could not add items to this bill.", "ወደ ሂሳቡ እቃዎችን ማክል አልተቻለም።"));
          return;
        }
        const updated = result.order;
        const addedLines = result.addedLines ?? [];
        setCart([]);
        setAddingToOrder(null);
        setMobileCartOpen(false);
        setManagerStockOverride(false);
        const saved = await afterSaved(updated, createsLiveOrder && addedLines.length > 0 ? {
          ...updated,
          items: addedLines,
          stationTickets: []
        } : void 0);
        if (!saved) return;
        showSuccess(t(`Added ${addedLines.length} item(s) to ${updated.orderNo}. Station tickets updated.`, `${addedLines.length} እቃ ወደ ${updated.orderNo} ታክሏል። የጣቢያ ቲኬቶች ተዘምነዋል።`));
        return;
      }
      const order = store.createOrder({
        area,
        tableNumber,
        waiter: selectedWaiter,
        enteredByCashier: cashierName,
        sendToCashier: sendsToCashier,
        items: cart
      });
      if (!order) {
        showError(t("Could not create the order. If this table has another waiter's open bill, clear it first.", "ትዕዛዙን መፍጠር አልተቻለም። ይህ ጠረጴዛ የሌላ አስተናጋጅ ክፍት ሂሳብ ካለው መጀመሪያ ያፅዱ።"));
        return;
      }
      setCart([]);
      setMobileCartOpen(false);
      setManagerStockOverride(false);
      const savedOk = await afterSaved(order, createsLiveOrder ? order : void 0);
      if (!savedOk) return;
      const confirmed = store.orders.find((row) => row.id === order.id) ?? order;
      if (createsLiveOrder) {
        showSuccess(t(`${confirmed.orderNo} sent to stations for ${confirmed.area} ${confirmed.tableNumber}.`, `${confirmed.orderNo} ወደ ጣቢያዎች ተልኳል ለ ${confirmed.area} ${confirmed.tableNumber}።`));
      } else {
        showSuccess(t(`${confirmed.orderNo} sent to cashier for ${confirmed.area} ${confirmed.tableNumber}.`, `${confirmed.orderNo} ወደ ካሸር ተልኳል ለ ${confirmed.area} ${confirmed.tableNumber}።`));
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error ?? "");
      showError(t(`Order failed and was not sent.${message ? ` ${message}` : ""}`, `ትዕዛዙ አልተላከም።${message ? ` ${message}` : ""}`));
    } finally {
      sendInFlightRef.current = false;
      setIsSending(false);
    }
  }
  async function acceptWaiterOrder(order) {
    const accepted = store.acceptWaiterOrder(order.id, activeUserName);
    if (!accepted) return;
    const persist = await store.ensureOrdersPersisted([accepted.id], {
      waitForRemoteMs: 350
    });
    if (!persist.ok) {
      showError(persist.error || t("Order could not be saved. Bono will not print until the bill is created.", "ትዕዛዙ ማስቀመጥ አልተቻለም። ሂሳቡ እስኪፈጠር ድረስ ቦኖ አይታተምም።"));
      return;
    }
    const saved = persist.orders[0] ?? accepted;
    setLastSent(saved);
    openTicketPreview(saved);
  }
  function openTicketPreview(order) {
    if (!canManageBills && !(isWaiter && (assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)))) {
      return;
    }
    if (isWaiter && !isPosPrinterVerifiedForOrdering(loadPosPrinterVerification())) {
      showError(t("Complete printer setup before taking orders.", "ትዕዛዝ ከመውሰድዎ በፊት የአታሚ ቅንብርን ያጠናቅቁ።"));
      refreshPrinterVerification();
      return;
    }
    if (isWaiter && loadPosPrinterVerification().status === "unavailable") {
      showError(t("Printer unavailable", "አታሚ አይገኝም"));
      refreshPrinterVerification();
      return;
    }
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    const previewOrder = order.items.length > 0 && order.stationTickets.length === 0 && order.id === fresh.id ? order : fresh;
    if (previewOrder.items.length === 0 && previewOrder.stationTickets.length === 0) return;
    setTicketPreview({
      orders: [previewOrder]
    });
  }
  function openBillTransfer() {
    const from = isWaiter ? activeUserName : transferFrom || selectedWaiter || transferWaiterOptions.find((name) => openBillsOwnedByWaiter(openOrders, name).length > 0) || transferWaiterOptions[0] || "";
    const to = transferWaiterOptions.find((name) => !assignedWaiterMatches(name, from)) ?? "";
    setTransferFrom(from);
    setTransferTo(to);
    const bills = openBillsOwnedByWaiter(openOrders, from);
    setTransferSelectedIds(new Set(bills.map((order) => order.id)));
    setTransferOpen(true);
  }
  function toggleTransferOrder(orderId) {
    setTransferSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) next.delete(orderId);
      else next.add(orderId);
      return next;
    });
  }
  function submitBillTransfer() {
    const from = isWaiter ? activeUserName : transferFrom;
    const selected = [...transferSelectedIds];
    if (selected.length === 0) {
      showError(t("Select at least one bill.", "ቢያንስ አንድ ሂሳብ ይምረጡ።"));
      return;
    }
    if (isWaiter) {
      const result2 = store.requestWaiterBillTransfer(from, transferTo, activeUserName, selected);
      if (!result2.ok) {
        showError(result2.error ?? t("Could not request transfer.", "ማስተላለፍ መጠየቅ አልተቻለም።"));
        return;
      }
      showSuccess(t(`${result2.requested} bill(s) sent for cashier/manager approval.`, `${result2.requested} ሂሳብ ለካሸር/ሥራ አስኪያጅ ማፅደቂያ ተልኳል።`));
      setTransferOpen(false);
      return;
    }
    const result = store.transferWaiterBills(from, transferTo, activeUserName, selected);
    if (!result.ok) {
      showError(result.error ?? t("Could not transfer bills.", "ሂሳቦችን ማስተላለፍ አልተቻለም።"));
      return;
    }
    showSuccess(t(`${result.transferred} bill(s) transferred to ${transferTo}.`, `${result.transferred} ሂሳብ ወደ ${transferTo} ተላልፏል።`));
    setTransferOpen(false);
  }
  function approvePendingTransfer(fromWaiter, toWaiter, orderIds) {
    const result = store.approveWaiterBillTransfer(fromWaiter, toWaiter, activeUserName, orderIds);
    if (!result.ok) {
      showError(result.error ?? t("Could not approve transfer.", "ማስተላለፍ ማፅደቅ አልተቻለም።"));
      return;
    }
    showSuccess(t(`${result.transferred} bill(s) transferred to ${toWaiter}.`, `${result.transferred} ሂሳብ ወደ ${toWaiter} ተላልፏል።`));
  }
  function rejectPendingTransfer(orderIds) {
    const result = store.rejectWaiterBillTransfer(orderIds);
    if (!result.ok) {
      showError(result.error ?? t("Could not reject transfer.", "ማስተላለፍ መሰረዝ አልተቻለም።"));
      return;
    }
    showSuccess(t("Transfer request rejected.", "የማስተላለፊያ ጥያቄ ተሰርዟል።"));
  }
  function rejectPendingReturn(orderId) {
    store.rejectReturnOrder(orderId);
    showSuccess(t("Return request rejected.", "የመልስ ጥያቄ ተሰርዟል።"));
    if (returnDialog?.orderId === orderId) {
      setReturnDialog(null);
      setReturnReason("");
      setReturnQtys({});
      setRestorePackagedStock(false);
    }
  }
  function openReturnOrder(order) {
    if (!canUseReturns) return;
    if (isWaiter && order.waiter !== activeUserName && order.orderedByWaiter !== activeUserName) {
      return;
    }
    if (canApproveReturns) {
      if (!canRequestReturnOrder(order) && !canApproveReturnOrder(order)) return;
    } else if (!canRequestReturnOrder(order)) {
      return;
    }
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    setReturnReason(fresh.returnReason ?? "");
    const pending = Boolean(fresh.returnRequestedBy);
    if (pending && fresh.returnRequestedLines?.length) {
      setReturnQtys(returnQtyMapFromLines(fresh.returnRequestedLines));
    } else if (!canApproveReturns) {
      setReturnQtys({});
    } else {
      setReturnQtys(Object.fromEntries(fresh.items.map((line, index) => [index, line.qty])));
    }
    setRestorePackagedStock(false);
    setReturnDialog({
      orderId: fresh.id,
      orderNo: fresh.orderNo,
      requestedBy: fresh.returnRequestedBy,
      pending
    });
  }
  function setReturnLineQty(index, qty, maxQty) {
    const next = Math.min(Math.max(0, qty), maxQty);
    setReturnQtys((prev) => {
      const copy = {
        ...prev
      };
      if (next <= 0) {
        delete copy[index];
      } else {
        copy[index] = next;
      }
      return copy;
    });
  }
  function submitReturnOrder() {
    if (!returnDialog || !returnReason.trim()) return;
    const returnLines = Object.entries(returnQtys).map(([index, qty]) => ({
      index: Number(index),
      qty: Number(qty)
    })).filter((row) => Number.isInteger(row.index) && row.qty > 0);
    if (returnLines.length === 0) {
      showError(t("Select at least one item quantity to return.", "ቢያንስ አንድ እቃ መጠን ይምረጡ።"));
      return;
    }
    if (!canApproveReturns) {
      store.requestReturnOrder(returnDialog.orderId, activeUserName, returnReason.trim(), returnLines);
      showSuccess(t("Return request sent to manager", "የመልስ ጥያቄ ለሥራ አስኪያጅ ተልኳል"));
      setReturnDialog(null);
      setReturnReason("");
      setReturnQtys({});
      setRestorePackagedStock(false);
      return;
    }
    const orderBefore = store.orders.find((order) => order.id === returnDialog.orderId);
    const returningAll = !!orderBefore && returnLines.length === orderBefore.items.length && returnLines.every((row) => row.qty >= (orderBefore.items[row.index]?.qty ?? 0));
    const result = store.approveReturnOrder(returnDialog.orderId, activeUserName, {
      restorePackagedStock,
      reason: returnReason.trim(),
      direct: !returnDialog.pending,
      returnLines
    });
    if (!result.ok) {
      showError(result.error ?? t("Could not return order", "ትዕዛዙን መመለስ አልተቻለም"));
      return;
    }
    showSuccess(returningAll ? t("Order returned", "ትዕዛዙ ተመልሷል") : t("Selected quantity returned", "የተመረጠው መጠን ተመልሷል"));
    setReturnDialog(null);
    setReturnReason("");
    setReturnQtys({});
    setRestorePackagedStock(false);
    if (lastSent?.id === returnDialog.orderId) setLastSent(null);
  }
  function openPayment(order) {
    if (!canManageBills) return;
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    setPaymentOrder(fresh);
  }
  function generateOrShowReceipt(order) {
    const fresh = store.orders.find((item) => item.id === order.id) ?? order;
    if (fresh.receipt) {
      setReceiptView({
        order: fresh,
        receipt: fresh.receipt
      });
      return;
    }
    if (!canGenerateReceipt(fresh)) {
      showError(t("Order is not ready for a customer receipt yet.", "ትዕዛዙ ለደንበኛ ደረሰኝ ገና ዝግጁ አይደለም።"));
      return;
    }
    const generated = store.generateReceipt(fresh.id, {
      generatedBy: activeUserName
    });
    if (!generated) {
      showError(t("Could not generate receipt.", "ደረሰኝ መፍጠር አልተቻለም።"));
      return;
    }
    const nextOrder = {
      ...fresh,
      status: "RECEIPT_GENERATED",
      paymentStatus: "Unpaid",
      receipt: generated,
      receiptNumber: generated.receiptNumber,
      receiptGeneratedAt: generated.generatedAt,
      receiptGeneratedBy: generated.generatedBy,
      lockedForEditing: true,
      total: generated.grandTotal
    };
    setReceiptView({
      order: nextOrder,
      receipt: generated
    });
    showSuccess(t("Customer receipt ready.", "የደንበኛ ደረሰኝ ዝግጁ ነው።"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 pb-24 lg:pb-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Point of Sale", "ፖስ"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PrintGatewayBadge, {}),
      isWaiter && printerReadyForWaiter && !printerUnavailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
        t("Printer Ready", "አታሚ ዝግጁ")
      ] }) : null,
      isWaiter && printerUnavailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "destructive", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
        t("Printer unavailable", "አታሚ አይገኝም")
      ] }) : null,
      canSendToStations && pendingCashierOrders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "ember", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-ember animate-pulse" }),
        pendingCashierOrders.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium hover:bg-surface-2 sm:px-3 sm:text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-3.5" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden min-[400px]:inline", children: t("Open bills", "ክፍት ሂሳቦች") })
      ] })
    ] }) }),
    showPrinterSetupGate ? /* @__PURE__ */ jsxRuntimeExports.jsx(PosPrinterSetup, { forced: true, onVerified: (next) => {
      setPrinterVerification(next);
    }, onStartTakingOrders: () => {
      refreshPrinterVerification();
    } }) : null,
    !showPrinterSetupGate && printerUnavailable ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PosPrinterUnavailablePanel, { reason: printerVerification.unavailableReason, busy: printerProbeBusy, onRetry: () => void retryPrinterConnection(), onTest: () => void testPrinterFromPos(), onRequestManager: requestManagerForPrinter }) }) : null,
    !showPrinterSetupGate ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 grid grid-cols-4 gap-1.5 sm:gap-2 xl:grid-cols-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "rounded-lg border border-amber-500/30 bg-amber-500/5 p-2 text-left transition-colors active:scale-[0.98] sm:p-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] uppercase tracking-wide text-muted-foreground sm:text-[10px]", children: t("Waiting", "በመጠባበቅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-display text-lg font-semibold sm:text-xl", children: pendingCashierOrders.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-sky-500/30 bg-sky-500/5 p-2 text-left sm:p-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] uppercase tracking-wide text-muted-foreground sm:text-[10px]", children: t("Open", "ክፍት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-display text-lg font-semibold sm:text-xl", children: visibleOpenOrders.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-orange-500/30 bg-orange-500/5 p-2 text-left sm:p-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] uppercase tracking-wide text-muted-foreground sm:text-[10px]", children: t("Tables", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-display text-lg font-semibold sm:text-xl", children: occupiedInArea })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setMobileCartOpen(true), className: "rounded-lg border border-ember/30 bg-ember/5 p-2 text-left transition-colors active:scale-[0.98] sm:p-2.5 lg:pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] uppercase tracking-wide text-muted-foreground sm:text-[10px]", children: t("Cart", "ትዕዛዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 truncate font-display text-base font-semibold sm:text-lg", children: [
            formatOrderQty(cartLineCount),
            " · ",
            formatETB(subtotal).replace("ETB ", "")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-4 hidden rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-2.5 text-left xl:col-span-1 xl:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wide text-muted-foreground", children: t("Cart total", "የትዕዛዝ ድምር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 truncate font-display text-lg font-semibold", children: formatETB(subtotal) })
        ] })
      ] }),
      liveEvents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setFeedExpanded((open) => !open), className: "flex w-full items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-left text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "size-3.5 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate font-medium", children: [
            liveEvents[0]?.message,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              " · ",
              liveEvents[0]?.at
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: liveEvents.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `size-3.5 shrink-0 text-muted-foreground transition-transform ${feedExpanded ? "rotate-180" : ""}` })
        ] }),
        feedExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 flex gap-2 overflow-x-auto rounded-lg border border-border bg-card px-3 py-2 text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: liveEvents.slice(0, 8).map((event, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 rounded-full bg-surface-2 px-2.5 py-1", children: [
          event.message,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            " · ",
            event.at
          ] })
        ] }, `${event.at}-${event.type}-${index}`)) })
      ] }),
      addingToOrder ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3 rounded-lg border border-ember/30 bg-ember/10 px-3 py-2.5 text-sm lg:hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Adding to open bill", "ወደ ክፍት ሂሳብ በመጨመር ላይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate font-semibold", children: [
            addingToOrder.orderNo,
            " · ",
            addingToOrder.area,
            " · ",
            addingToOrder.tableNumber
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("Tap menu items, then Add below.", "የሜኑ እቃዎችን ይጫኑ፣ ከዚያ ከታች አክል ይጫኑ።") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelAddToOrder, className: "h-9 shrink-0 rounded-lg border border-border bg-card px-3 text-xs font-medium", children: t("Cancel", "ሰርዝ") })
      ] }) : null,
      lastSent && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3 rounded-lg bg-teff/10 px-3 py-2.5 text-sm text-teff", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 line-clamp-2", children: lastSent.status === "PENDING_CASHIER" ? `${lastSent.orderNo} ${t("sent to cashier for", "ለካሸር ተልኳል")} ${lastSent.area} ${lastSent.tableNumber}.` : `${lastSent.orderNo} ${t("sent to stations for", "ወደ ጣቢያዎች ተልኳል ለ")} ${lastSent.area} ${lastSent.tableNumber}.` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-1.5", children: [
          createsLiveOrder && !isWaiter && lastSent.status !== "PENDING_CASHIER" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openTicketPreview(lastSent), className: "inline-flex h-8 items-center gap-1.5 rounded-md border border-teff/30 bg-card px-2.5 text-xs font-semibold text-foreground hover:bg-surface-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-3.5" }),
            t("Print Bono", "ቦኖ አትም")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setLastSent(null), className: "grid size-8 shrink-0 place-items-center rounded-md hover:bg-teff/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] })
      ] }),
      itemClickPopup && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-x-4 bottom-24 z-[60] mx-auto max-w-sm rounded-xl border border-ember/30 bg-card/95 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-200 lg:inset-x-auto lg:bottom-auto lg:right-4 lg:top-20 lg:slide-in-from-top-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 place-items-center rounded-lg bg-ember/10 text-ember", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: t("Added to order", "ወደ ትዕዛዝ ታክሏል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 truncate text-xs text-muted-foreground", children: [
            itemClickPopup.name,
            " • ",
            formatOrderQty(itemClickPopup.qty, itemClickPopup.unitLabel)
          ] })
        ] })
      ] }) }),
      stockWarning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-x-4 bottom-24 z-[60] mx-auto max-w-sm rounded-xl border border-destructive/30 bg-card/95 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur-sm md:inset-x-auto md:right-4 lg:bottom-auto lg:top-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-destructive", children: t("Stock warning", "የክምችት ማስጠንቀቂያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-muted-foreground", children: stockWarning })
        ] })
      ] }) }),
      restockDialog && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Request stock", "ክምችት ጠይቅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: restockDialog.itemName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRestockDialog(null), className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 border border-border p-3 space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Department", "ክፍል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: restockDialog.department })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Store 1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: restockDialog.store1Qty })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Store 2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: restockDialog.store2Qty })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Source store", "የመነሻ ማከማቻ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: restockDialog.sourceStore })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs text-muted-foreground", children: [
            t("Requested quantity", "የተጠየቀ ብዛት"),
            " (",
            restockDialog.unit,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, value: restockQty, onChange: (event) => setRestockQty(Number(event.target.value)), className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRestockDialog(null), className: "flex-1 h-11 rounded-lg border border-border text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: submitRestockRequest, className: "flex-1 h-11 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Submit request", "ጥያቄ ላክ") })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] xl:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Waiter / waitress", "አስተናጋጅ / አስተናጋጅት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: selectedWaiter, onChange: (e) => {
                setWaiter(e.target.value);
                setStationFilter("All");
                setLetterFilter("All");
                setStockFilter("all");
                setSearch("");
                setTableNumber("");
              }, disabled: isWaiter || waiterOptions.length === 0, className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-70", children: isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: activeUserName }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Select waiter", "አስተናጋጅ ይምረጡ") }),
                waiterOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Assigned table", "የተመደበ ጠረጴዛ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: selectedAssignedTable?.id ?? "", onChange: (e) => {
                selectAssignedTable(e.target.value);
                setStationFilter("All");
                setLetterFilter("All");
                setStockFilter("all");
              }, disabled: !selectedWaiter || assignedTables.length === 0, className: "w-full mt-1 h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-70", children: !selectedWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Select waiter first", "መጀመሪያ አስተናጋጅ ይምረጡ") }) : assignedTables.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Select table", "ጠረጴዛ ይምረጡ") }),
                assignedTables.map((table) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: table.id, children: [
                  table.area,
                  " · ",
                  table.label,
                  " (",
                  table.status,
                  ")"
                ] }, table.id))
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("No tables assigned", "የተመደበ ጠረጴዛ የለም") }) })
            ] })
          ] }) }),
          !posSessionReady ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-dashed border-border py-14 text-center text-sm text-muted-foreground", children: t("Select waiter and table to continue", "ለመቀጠል አስተናጋጅ እና ጠረጴዛ ይምረጡ") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
                stationFilter === "All" ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: store.menuStations.map((station) => {
                  const tone = stationTone(station);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
                    setStationFilter(station);
                    setLetterFilter("All");
                    setStockFilter("all");
                  }, className: "h-10 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-medium text-muted-foreground transition-all hover:bg-surface-2 hover:text-foreground active:scale-95", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `size-2 rounded-full ${stationAccentClass(tone)}` }),
                    station
                  ] }, station);
                }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
                  setStationFilter("All");
                  setLetterFilter("All");
                  setStockFilter("all");
                }, className: "h-10 inline-flex items-center gap-2 rounded-full bg-ember px-4 text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)] transition-all active:scale-95", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `size-2 rounded-full ${stationAccentClass(stationTone(stationFilter))}` }),
                  stationFilter,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5 opacity-90" })
                ] }),
                stationFilter !== "All" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto relative w-full sm:w-auto sm:min-w-[240px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: search, onChange: (e) => setSearch(e.target.value), className: "h-10 w-full rounded-lg border border-border bg-card pl-9 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40", placeholder: t("Search menu...", "ምናሌ ፈልግ...") }),
                  search ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSearch(""), className: "absolute right-1.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-surface-2 hover:text-foreground", "aria-label": t("Clear search", "ፍለጋ አጽዳ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) }) : null
                ] }) : null
              ] }),
              stationFilter !== "All" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-1", children: letterFilter === "All" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setLetterFilter("All"), className: "h-7 min-w-7 rounded-md bg-foreground px-1.5 text-[11px] font-semibold text-background transition-transform active:scale-95", children: t("A–Z", "ሁሉም") }),
                  letterOptions.map((letter) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setLetterFilter(letter), className: "h-7 min-w-7 rounded-md border border-border bg-card px-1.5 text-[11px] font-bold text-muted-foreground transition-all hover:bg-surface-2 hover:text-foreground active:scale-95", "aria-label": t(`Filter by ${letter}`, `በ ${letter} አጣራ`), children: letter }, letter))
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setLetterFilter("All"), className: "h-7 inline-flex min-w-7 items-center gap-1 rounded-md bg-ember px-2 text-[11px] font-bold text-ember-foreground shadow-[var(--shadow-glow)] transition-transform active:scale-95", "aria-label": t("Clear letter filter", "የፊደል ማጣሪያ አጽዳ"), children: [
                  letterFilter,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3 opacity-90" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-2", children: stockFilter === "all" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "sr-only", htmlFor: "pos-stock-filter", children: t("Stock filter", "የክምችት ማጣሪያ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "pos-stock-filter", value: stockFilter, onChange: (e) => setStockFilter(e.target.value), className: "h-9 w-full max-w-xs rounded-lg border border-border bg-card px-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring/40 sm:w-auto sm:min-w-[9.5rem]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: t("All stock", "ሁሉም ክምችት") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "available", children: t("Available", "ይገኛል") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "low", children: t("Low", "ዝቅተኛ") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "out", children: t("Out", "አልቋል") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "in_cart", children: t("In cart", "በትዕዛዝ") })
                  ] })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setStockFilter("all"), className: "h-9 inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-semibold text-background transition-transform active:scale-95", children: [
                  stockFilter === "available" ? t("Available", "ይገኛል") : stockFilter === "low" ? t("Low", "ዝቅተኛ") : stockFilter === "out" ? t("Out", "አልቋል") : t("In cart", "በትዕዛዝ"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5 opacity-90" })
                ] }) })
              ] }) : null
            ] }),
            stationFilter === "All" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-dashed border-border py-14 text-center text-sm text-muted-foreground", children: t("Choose a station to browse items", "እቃዎችን ለማየት ጣቢያ ይምረጡ") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-2 sm:gap-3", children: pageItems.map((item) => {
                const station = stationForItem(item, store.menuStations);
                const displayPrice = itemPriceForArea(item, area);
                const cartSummary = cartItemSummary(cart, item);
                const inCart = cartSummary.qty > 0;
                const stockInfo = getRemainingStockForItem(item);
                const trackedStock = stockInfo.tracked && stockInfo.availableQty != null;
                const remainingQty = stockInfo.remainingQty ?? null;
                const {
                  behavior,
                  decision
                } = resolveSalePolicy(item, remainingQty, Boolean(trackedStock));
                const status = stockInfo.status;
                const outOfStock = trackedStock && !decision.allowed && (remainingQty ?? 0) <= 0;
                const softWarn = trackedStock && (remainingQty ?? 0) <= 0 && decision.allowed;
                const highCost = displayPrice > 0 && item.cost / displayPrice * 100 > FOOD_COST_WARN_THRESHOLD;
                const tone = stationTone(station);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openItem(item), disabled: outOfStock && (behavior === "block" || behavior === "auto_unavailable"), className: `group relative flex min-h-[132px] sm:min-h-[168px] lg:min-h-[188px] flex-col overflow-hidden rounded-xl border text-left shadow-sm transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-ember/35 active:scale-[0.97] ${outOfStock ? "cursor-not-allowed border-destructive/30 bg-card opacity-60" : softWarn ? "border-gold/40 bg-card hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[var(--shadow-lift)] active:translate-y-0 active:scale-[0.98]" : "border-border bg-card hover:-translate-y-0.5 hover:border-ember/40 hover:shadow-[var(--shadow-lift)] active:translate-y-0 active:scale-[0.98]"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-1 w-full shrink-0 rounded-t-xl ${stationAccentClass(tone)}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-ember/8 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-1 flex-col gap-2 sm:gap-3 p-2.5 sm:p-3.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-1.5 sm:gap-2", children: [
                      menuItemGlyph(item.emoji, lang) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 sm:size-11 lg:size-12 place-items-center rounded-xl bg-surface-2 text-xl sm:text-2xl transition-transform duration-200 group-hover:scale-110", children: menuItemGlyph(item.emoji, lang) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-col items-end gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-[3.5rem] sm:max-w-[4.5rem] truncate text-[9px] sm:text-[10px]", children: station }) }),
                        trackedStock && status ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: availabilityTone(status), children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] sm:text-[10px]", children: availabilityLabel(status, t) }) }) : null,
                        inCart ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] sm:text-[10px]", children: cartSummary.qty }) }) : null
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-0 flex-1 items-start", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 font-display text-sm sm:text-base lg:text-lg font-semibold leading-snug line-clamp-2 sm:line-clamp-3 break-words", children: itemLabel(item) }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex items-end justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-base sm:text-lg font-bold text-foreground leading-none", children: [
                          formatETB(displayPrice).replace("ETB ", ""),
                          highCost && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { title: t("High food cost", "ከፍተኛ የምግብ ወጪ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "ml-1 inline size-3 text-gold-foreground" }) })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[10px] sm:text-[11px] text-muted-foreground line-clamp-1 sm:line-clamp-2", children: itemUnitLabel(item, store.menuStations) }),
                        trackedStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `mt-1 text-[10px] sm:text-[11px] line-clamp-2 ${outOfStock ? "text-destructive" : "text-muted-foreground"}`, children: [
                          `${t("Sellable", "ሊሸጥ የሚችል")}${stockInfo.location ? ` (${stockInfo.location})` : ""}: ${formatOrderQty(Math.max(0, remainingQty ?? 0), item.unitLabel)}`,
                          stockInfo.reservedQty > 0 ? ` · ${t("Reserved", "ሪዘርቭ")}: ${formatOrderQty(stockInfo.reservedQty, item.unitLabel)}` : "",
                          stockInfo.bottleneckItemName ? ` · ${stockInfo.bottleneckItemName}` : ""
                        ] }) : null,
                        inCart ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-[10px] sm:text-[11px] font-medium text-teff line-clamp-1", children: [
                          t("In cart", "በትዕዛዝ"),
                          ": ",
                          formatETB(cartSummary.total)
                        ] }) : null
                      ] }),
                      (status === "Low" || status === "Out" || status === "Insufficient Ingredients") && stockInfo.stockItemId && canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "button", tabIndex: 0, onClick: (event) => {
                        event.stopPropagation();
                        openRestockDialog(item, stockInfo);
                      }, onKeyDown: (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          event.stopPropagation();
                          openRestockDialog(item, stockInfo);
                        }
                      }, className: "grid min-h-9 min-w-9 sm:min-h-10 sm:min-w-10 shrink-0 place-items-center self-end rounded-xl border border-border bg-card px-1.5 text-[9px] sm:text-[10px] font-semibold hover:bg-surface-2", children: t("Request", "ጠይቅ") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-8 sm:size-9 shrink-0 place-items-center self-end rounded-xl bg-ember/10 text-ember transition-all duration-200 group-hover:scale-110 group-hover:bg-ember group-hover:text-ember-foreground group-active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
                    ] })
                  ] })
                ] }, item.id);
              }) }),
              stockFilteredItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 text-center text-sm text-muted-foreground", children: t("No items match", "ምንም ዕቃ አልተገኘም") }) : totalPages > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 border-t border-border px-1 pt-4 sm:flex-row sm:items-center sm:justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                  t("Showing", "እያሳየ"),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                    startRow,
                    "-",
                    endRow
                  ] }),
                  " ",
                  t("of", "ከ"),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: stockFilteredItems.length })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPage((current) => Math.max(1, current - 1)), disabled: currentPage === 1, "aria-label": t("Previous page", "የቀደመው ገጽ"), className: "inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }) }),
                  pageSteps.map((step, index) => step === "ellipsis" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex size-10 items-center justify-center text-muted-foreground", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "size-4" }) }, `pos-page-ellipsis-${index}`) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPage(step), "aria-current": step === currentPage ? "page" : void 0, className: ["inline-flex size-10 items-center justify-center rounded-lg border text-sm transition-colors", step === currentPage ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-surface-2"].join(" "), children: step }, step)),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPage((current) => Math.min(totalPages, current + 1)), disabled: currentPage === totalPages, "aria-label": t("Next page", "የሚቀጥለው ገጽ"), className: "inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" }) })
                ] })
              ] }) : null
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-4", children: [
          canSendToStations && pendingCashierOrders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden ring-2 ring-ember/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-b border-border bg-ember/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold", children: t("Waiter orders waiting", "እየተጠበቁ ያሉ የአስተናጋጅ ትዕዛዞች") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Accept and print Bono", "ተቀብለህ ቦኖ አትም") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "ember", children: [
                pendingCashierOrders.length,
                " ",
                t("new", "አዲስ")
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 space-y-2 max-h-[260px] overflow-y-auto", children: pendingCashierOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: order.orderNo }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                    order.area,
                    " · ",
                    order.tableNumber
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-1", children: [
                    t("Waiter", "አስተናጋጅ"),
                    ": ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: order.waiter })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: formatETB(order.total) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground", children: [
                    t("Requested", "ተጠይቋል"),
                    " ",
                    order.requestedAt ?? order.sentAt
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void acceptWaiterOrder(order), className: "w-full h-10 mt-3 rounded-lg bg-ember text-ember-foreground text-xs font-semibold inline-flex items-center justify-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" }),
                " ",
                t("Accept and send", "ተቀብለህ ላክ")
              ] })
            ] }, order.id)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden space-y-4 self-start lg:block lg:sticky lg:top-14 lg:z-10 lg:max-h-[calc(100dvh-3.5rem)] lg:overflow-y-auto lg:overscroll-contain lg:pb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden flex flex-col max-h-[min(62dvh,calc(100dvh-14rem))]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 border-b border-border p-3", children: addingToOrder ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Adding to open bill", "ወደ ክፍት ሂሳብ በመጨመር ላይ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-base font-semibold break-words", children: [
                    addingToOrder.orderNo,
                    " · ",
                    addingToOrder.area,
                    " · ",
                    addingToOrder.tableNumber
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: addingToOrder.waiter })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelAddToOrder, className: "shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium hover:bg-surface-2", children: t("Cancel", "ሰርዝ") })
              ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("New order", "አዲስ ትዕዛዝ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-base font-semibold break-words", children: [
                  area,
                  " · ",
                  tableNumber || t("No table", "ጠረጴዛ የለም")
                ] }),
                isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[11px] text-muted-foreground", children: t("Items go to their stations automatically.", "እቃዎች በራስ-ሰር ወደ ጣቢያቸው ይሄዳሉ።") }) : null
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-3", children: [
                cart.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-8 text-center text-sm text-muted-foreground", children: addingToOrder ? t("Select items to add to this open bill.", "ለዚህ ክፍት ሂሳብ የሚጨመሩ እቃዎችን ይምረጡ።") : t("Select menu items for this waiter order.", "ለዚህ የአስተናጋጅ ትዕዛዝ የሜኑ እቃዎችን ይምረጡ።") }),
                cart.map((line) => {
                  const lineIssue = cartStockIssues.find((issue) => issue.item.id === line.item.id);
                  const station = stationForItem(line.item, store.menuStations);
                  const prepSummary = [...(line.preferences ?? []).map((value) => translateBonoPreference(value.toUpperCase(), lang)), line.note?.trim()].filter(Boolean).join(" · ");
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                    menuItemGlyph(line.item.emoji, lang) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl shrink-0", children: menuItemGlyph(line.item.emoji, lang) }) : null,
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: menuItemName(line.item, lang) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-[11px] text-muted-foreground", children: [
                        station,
                        " - ",
                        formatETB(line.unitPrice),
                        " ",
                        line.unitLabel ?? itemUnitLabel(line.item, store.menuStations)
                      ] }),
                      prepSummary ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-semibold uppercase text-foreground/80", children: prepSummary }) : null,
                      lineIssue && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-[11px] text-destructive", children: t("Exceeds stock", "ከክምችት በላይ") })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [
                      isBonoMenuItem(line.item, store.menuStations) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openPrepDraft(line.item, line), className: `${TOUCH_BTN} border border-border hover:bg-surface-2`, "aria-label": t("Extras", "ተጨማሪዎች"), children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "size-3.5" }),
                        t("Extras", "ተጨማሪዎች")
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(line), className: TOUCH_ICON_BTN, "aria-label": t("Decrease", "ቀንስ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-4" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-10 text-center text-sm font-semibold tabular-nums", children: formatLineQty(line) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => addToCart({
                        ...line,
                        qty: line.qtyStep
                      }), className: TOUCH_ICON_BTN, "aria-label": t("Increase", "ጨምር"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
                    ] })
                  ] }, cartLineKey(line));
                })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 space-y-2.5 border-t border-border bg-card p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Total amount", "ጠቅላላ መጠን") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(subtotal) })
                ] }),
                cartStations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: cartStations.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: station }, station)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void sendOrder(), disabled: sendDisabled, className: "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-ember text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)] disabled:opacity-40", children: [
                  sendBusy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
                  " ",
                  sendButtonLabel
                ] }),
                hasCartStockConflict && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 rounded-lg border border-destructive/25 bg-destructive/5 px-3 py-2 text-xs text-destructive", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("One or more items in the cart exceed available stock. Reduce quantity before sending.", "በጋሪው ውስጥ ያሉ አንዳንድ እቃዎች ካለው ክምችት በላይ ናቸው። ከመላክ በፊት መጠኑን ይቀንሱ።") }),
                  cartNeedsManagerOverride && !managerStockOverride && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setManagerStockOverride(true), className: "h-10 px-3 rounded-md border border-destructive/40 text-xs font-semibold text-destructive hover:bg-destructive/10", children: t("Manager override", "የአስተዳዳሪ ማለፍ") }),
                  managerStockOverride && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: t("Manager override active for this cart.", "ለዚህ ጋሪ የአስተዳዳሪ ማለፍ ንቁ ነው።") })
                ] }),
                cart.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  setCart([]);
                  setManagerStockOverride(false);
                }, className: "h-10 w-full rounded-lg border border-destructive/30 text-xs text-destructive hover:bg-destructive/5", children: t("Clear order", "ትዕዛዝ አጽዳ") })
              ] })
            ] }),
            canApproveReturns && pendingReturnOrders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-rose-500/40 bg-rose-500/10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-rose-800 dark:text-rose-200", children: t("Return requests need approval", "የመልስ ጥያቄዎች ማፅደቅ ያስፈልጋቸዋል") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "destructive", children: pendingReturnOrders.length })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingReturnOrders.map((order) => {
                const itemsSummary = summarizeReturnRequestedLines(order.items, order.returnRequestedLines);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-rose-500/30 bg-card p-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-semibold", children: order.orderNo }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                        order.area,
                        " · ",
                        order.tableNumber,
                        " · ",
                        order.waiter
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-xs font-medium text-rose-800 dark:text-rose-200", children: [
                        t("Requested by", "የጠየቀ"),
                        ": ",
                        order.returnRequestedBy,
                        order.returnReason ? ` — ${order.returnReason}` : ""
                      ] }),
                      itemsSummary ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: itemsSummary }) : null
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold", children: formatETB(order.total) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => rejectPendingReturn(order.id), className: "h-8 rounded-md border border-border px-3 text-xs font-semibold hover:bg-surface-2", children: t("Reject", "ውድቅ") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => openReturnOrder(order), className: "h-8 rounded-md bg-ember px-3 text-xs font-semibold text-ember-foreground", children: t("Review & approve", "ይገምግሙ እና ያፅድቁ") })
                  ] })
                ] }, order.id);
              }) })
            ] }) : null,
            canApproveTransfers && pendingTransferGroups.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display font-semibold", children: t("Pending bill transfers", "በመጠባበቅ ላይ ያሉ የሂሳብ ማስተላለፎች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingTransferGroups.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-amber-500/30 bg-amber-500/5 p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-medium", children: [
                  group.from,
                  " → ",
                  group.to
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: group.bills.map((bill) => `${bill.orderNo} (${bill.tableNumber})`).join(" · ") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => rejectPendingTransfer(group.orderIds), className: "h-8 rounded-md border border-border px-3 text-xs font-semibold hover:bg-surface-2", children: t("Reject", "ውድቅ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => approvePendingTransfer(group.from, group.to, group.orderIds), className: "h-8 rounded-md bg-ember px-3 text-xs font-semibold text-ember-foreground", children: t("Approve", "አፅድቅ") })
                ] })
              ] }, `${group.from}->${group.to}`)) })
            ] }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: canManageBills ? t("Open bills", "ክፍት ሂሳቦች") : t("My bills", "የእኔ ሂሳቦች") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: filteredOpenOrders.length === visibleOpenOrders.length ? visibleOpenOrders.length : `${filteredOpenOrders.length}/${visibleOpenOrders.length}` }),
                  canTransferBills ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: openBillTransfer, className: "inline-flex h-8 items-center gap-1 rounded-md border border-border px-2 text-[11px] font-semibold hover:bg-surface-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "size-3.5" }),
                    t("Transfer", "አስተላልፍ")
                  ] }) : null
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: openBillSearch, onChange: (e) => setOpenBillSearch(e.target.value), className: "h-9 w-full rounded-lg border border-border bg-card pl-8 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40", placeholder: t("Search table, order, waiter…", "ጠረጴዛ፣ ትዕዛዝ፣ አስተናጋጅ ፈልግ…") }),
                  openBillSearch ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setOpenBillSearch(""), className: "absolute right-1.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-surface-2", "aria-label": t("Clear search", "ፍለጋ አጽዳ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) }) : null
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: [["all", t("All", "ሁሉም")], ["pay", t("Ready to pay", "ለክፍያ ዝግጁ")], ["receipt", t("Need receipt", "ደረሰኝ ያስፈልጋል")], ["pending", t("Pending cashier", "ካሸር እየጠበቀ")], ["return", t("Returns", "መልሶች")]].map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setOpenBillQuickFilter(id), className: `h-7 rounded-md px-2 text-[11px] font-semibold transition-colors ${openBillQuickFilter === id ? "bg-foreground text-background" : "border border-border hover:bg-surface-2"}`, children: label }, id)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: openBillAreaFilter, onChange: (e) => setOpenBillAreaFilter(e.target.value), className: "h-8 min-w-0 flex-1 rounded-md border border-border bg-card px-2 text-xs", "aria-label": t("Filter by area", "በአካባቢ አጣራ"), children: openBillAreaOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option, children: option === "All" ? t("All areas", "ሁሉም አካባቢዎች") : option }, option)) }),
                  canManageBills ? /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: openBillWaiterFilter, onChange: (e) => setOpenBillWaiterFilter(e.target.value), className: "h-8 min-w-0 flex-1 rounded-md border border-border bg-card px-2 text-xs", "aria-label": t("Filter by waiter", "በአስተናጋጅ አጣራ"), children: openBillWaiterOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option, children: option === "All" ? t("All waiters", "ሁሉም አስተናጋጆች") : option }, option)) }) : null,
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: openBillSort, onChange: (e) => setOpenBillSort(e.target.value), className: "h-8 min-w-0 flex-1 rounded-md border border-border bg-card px-2 text-xs", "aria-label": t("Sort bills", "ሂሳቦችን ደርድር"), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: t("Newest", "አዲስ") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "table", children: t("Table", "ጠረጴዛ") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "amount", children: t("Amount", "መጠን") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "waiter", children: t("Waiter", "አስተናጋጅ") })
                  ] }),
                  openBillFiltersActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: clearOpenBillFilters, className: "inline-flex h-8 items-center gap-1 rounded-md border border-border px-2 text-[11px] font-semibold hover:bg-surface-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-3" }),
                    t("Reset", "መልስ")
                  ] }) : null
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-[min(42dvh,360px)] space-y-2 overflow-y-auto overscroll-contain pr-1", children: [
                filteredOpenOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg border bg-card p-3 ${canApproveReturns && canApproveReturnOrder(order) ? "border-rose-500/50 ring-1 ring-rose-500/20" : addingToOrder?.id === order.id ? "border-ember ring-1 ring-ember/20" : "border-border"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => focusOpenBillSeat(order), className: "flex w-full items-start justify-between gap-2 rounded-md text-left hover:bg-surface-2/60", title: t("Jump to this table", "ወደዚህ ጠረጴዛ ሂድ"), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-mono text-sm font-semibold", children: order.orderNo }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground line-clamp-2", children: [
                        order.area,
                        " · ",
                        order.tableNumber,
                        " · ",
                        order.waiter
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex flex-wrap gap-1", children: [
                        order.tableClearedAt ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-semibold text-foreground", children: t("Seat cleared · pay", "ጠረጴዛ ተፀድቷል · ክፈል") }) : null,
                        canApproveReturns && canApproveReturnOrder(order) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-rose-800 dark:text-rose-200", children: [
                          t("Return requested", "መልስ ተጠይቋል"),
                          " · ",
                          order.returnRequestedBy
                        ] }) : null
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${statusBadgeClass(order.status)}`, children: orderStatusLabel(order.status, lang) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${paymentBadgeClass(displayPaymentStatus(order))}`, children: displayPaymentStatus(order) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold", children: formatETB(order.total) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-1.5", children: [
                      order.status === "PENDING_CASHIER" ? canSendToStations ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void acceptWaiterOrder(order), className: `${TOUCH_BTN} bg-ember text-ember-foreground`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" }),
                        " ",
                        t("Accept", "ተቀበል")
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Waiting cashier", "ካሸር እየጠበቀ") }) : canManageBills && order.receipt && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setReceiptView({
                        order,
                        receipt: order.receipt
                      }), className: `${TOUCH_BTN} border border-border hover:bg-surface-2`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-3.5" }),
                        " ",
                        t("Preview", "ቅድመ እይታ")
                      ] }),
                      canAddItemsToOrder(order) && (canManageBills || assignedWaiterMatches(order.waiter, user)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => startAddToOrder(order), className: `${TOUCH_BTN} ${addingToOrder?.id === order.id ? "border-ember bg-ember/10 text-ember" : "border border-border hover:bg-surface-2"}`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
                        addingToOrder?.id === order.id ? t("Adding…", "በመጨመር…") : t("Add items", "እቃዎች አክል")
                      ] }),
                      canManageBills && order.status !== "PENDING_CASHIER" ? /* @__PURE__ */ jsxRuntimeExports.jsx(BonoStationActions, { order, compact: true, onPreview: () => openTicketPreview(order) }) : null,
                      canUseReturns && canRequestReturnOrder(order) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openReturnOrder(order), className: `${TOUCH_BTN} border border-border hover:bg-surface-2`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-3.5" }),
                        canApproveReturns ? t("Return", "መልስ") : t("Request return", "መልስ ጠይቅ")
                      ] }),
                      canApproveReturns && canApproveReturnOrder(order) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openReturnOrder(order), className: `${TOUCH_BTN} border border-gold/40 bg-gold/10`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3.5" }),
                        " ",
                        t("Approve return", "መልስ አፅድቅ")
                      ] }),
                      !canApproveReturns && order.returnRequestedBy && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${TOUCH_BTN} border border-gold/40 bg-gold/10 text-gold-foreground`, children: t("Return pending", "መልስ እየጠበቀ") }),
                      canManageBills && order.status !== "PENDING_CASHIER" && (order.receipt || canGenerateReceipt(order)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => openPayment(order), className: `${TOUCH_BTN} bg-foreground text-background`, children: [
                        order.receipt ? /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptText, { className: "size-3.5" }),
                        order.receipt ? t("Take payment", "ክፍያ ፈጽም") : t("Generate receipt", "ደረሰኝ ፍጠር")
                      ] }),
                      isWaiter && (assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)) && order.status !== "PENDING_CASHIER" && (order.receipt || canGenerateReceipt(order)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => generateOrShowReceipt(order), className: `${TOUCH_BTN} bg-foreground text-background`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "size-3.5" }),
                        order.receipt ? t("Show receipt", "ደረሰኝ አሳይ") : t("Generate receipt", "ደረሰኝ ፍጠር")
                      ] }),
                      canManageBills && order.status !== "PENDING_CASHIER" && !order.receipt && !canGenerateReceipt(order) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `${TOUCH_BTN} border border-border text-muted-foreground`, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-3.5" }),
                        " ",
                        t("Not ready", "አልተዘጋጀም")
                      ] }),
                      !canManageBills && order.status !== "PENDING_CASHIER" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/orders", className: "inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium hover:bg-surface-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "size-3.5" }),
                        " ",
                        t("View status", "ሁኔታ ይመልከቱ")
                      ] })
                    ] })
                  ] })
                ] }, order.id)),
                visibleOpenOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-6 text-center text-sm text-muted-foreground", children: canManageBills ? t("No open bills.", "ክፍት ሂሳቦች የሉም።") : t("No active orders assigned to you.", "ለእርስዎ የተመደቡ ንቁ ትዕዛዞች የሉም።") }) : filteredOpenOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 text-center text-sm text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("No open bills for today.", "ለዛሬ ክፍት ሂሳቦች የሉም።") }),
                  openBillFiltersActive ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: clearOpenBillFilters, className: "mt-2 text-xs font-semibold text-ember hover:underline", children: t("Clear filters", "ማጣሪያዎችን አጽዳ") }) : null
                ] }) : null
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold", children: canManageBills ? t("Open bills", "ክፍት ሂሳቦች") : t("My order updates", "የትዕዛዜ ማሻሻያዎች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: filteredOpenOrders.length === visibleOpenOrders.length ? visibleOpenOrders.length : `${filteredOpenOrders.length}/${visibleOpenOrders.length}` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: openBillSearch, onChange: (e) => setOpenBillSearch(e.target.value), className: "h-9 w-full rounded-lg border border-border bg-card pl-8 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40", placeholder: t("Search bills…", "ሂሳቦችን ፈልግ…") }),
                openBillSearch ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setOpenBillSearch(""), className: "absolute right-1.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-surface-2", "aria-label": t("Clear search", "ፍለጋ አጽዳ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) }) : null
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 overflow-x-auto pb-0.5", children: [["all", t("All", "ሁሉም")], ["pay", t("Pay", "ክፈል")], ["receipt", t("Receipt", "ደረሰኝ")], ["pending", t("Pending", "እየጠበቀ")], ["return", t("Return", "መልስ")]].map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setOpenBillQuickFilter(id), className: `h-7 shrink-0 rounded-md px-2.5 text-[11px] font-semibold ${openBillQuickFilter === id ? "bg-foreground text-background" : "border border-border"}`, children: label }, id)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: openBillAreaFilter, onChange: (e) => setOpenBillAreaFilter(e.target.value), className: "h-8 min-w-0 flex-1 rounded-md border border-border bg-card px-2 text-xs", children: openBillAreaOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option, children: option === "All" ? t("All areas", "ሁሉም አካባቢዎች") : option }, option)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: openBillSort, onChange: (e) => setOpenBillSort(e.target.value), className: "h-8 min-w-0 flex-1 rounded-md border border-border bg-card px-2 text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: t("Newest", "አዲስ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "table", children: t("Table", "ጠረጴዛ") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "amount", children: t("Amount", "መጠን") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "waiter", children: t("Waiter", "አስተናጋጅ") })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-72 space-y-2 overflow-y-auto pr-1", children: [
              filteredOpenOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg border bg-card p-2.5 ${addingToOrder?.id === order.id ? "border-ember ring-1 ring-ember/20" : "border-border"}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => focusOpenBillSeat(order), className: "flex w-full items-start justify-between gap-2 rounded-md text-left", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-mono text-sm font-semibold", children: order.orderNo }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground line-clamp-1", children: [
                      order.area,
                      " · ",
                      order.tableNumber,
                      " · ",
                      order.waiter
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold", children: formatETB(order.total) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-1.5", children: [
                  canAddItemsToOrder(order) && (canManageBills || assignedWaiterMatches(order.waiter, user)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => startAddToOrder(order), className: `${TOUCH_BTN} ${addingToOrder?.id === order.id ? "border-ember bg-ember/10 text-ember" : "border border-border hover:bg-surface-2"}`, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
                    addingToOrder?.id === order.id ? t("Adding…", "በመጨመር…") : t("Add", "አክል")
                  ] }),
                  canManageBills && order.status !== "PENDING_CASHIER" ? /* @__PURE__ */ jsxRuntimeExports.jsx(BonoStationActions, { order, compact: true, onPreview: () => openTicketPreview(order) }) : null,
                  canUseReturns && canRequestReturnOrder(order) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openReturnOrder(order), className: `${TOUCH_BTN} border border-border hover:bg-surface-2`, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "size-3.5" }),
                    canApproveReturns ? t("Return", "መልስ") : t("Request return", "መልስ ጠይቅ")
                  ] }),
                  canApproveReturns && canApproveReturnOrder(order) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openReturnOrder(order), className: `${TOUCH_BTN} border border-gold/40 bg-gold/10`, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-3.5" }),
                    " ",
                    t("Approve return", "መልስ አፅድቅ")
                  ] }),
                  !canApproveReturns && order.returnRequestedBy && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${TOUCH_BTN} border border-gold/40 bg-gold/10 text-gold-foreground`, children: t("Pending", "እየጠበቀ") }),
                  canManageBills && order.status !== "PENDING_CASHIER" && (order.receipt || canGenerateReceipt(order)) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => openPayment(order), className: `${TOUCH_BTN} flex-1 bg-foreground text-background`, children: order.receipt ? t("Pay", "ክፈል") : t("Receipt", "ደረሰኝ") }),
                  isWaiter && (assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user)) && order.status !== "PENDING_CASHIER" && (order.receipt || canGenerateReceipt(order)) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => generateOrShowReceipt(order), className: `${TOUCH_BTN} flex-1 bg-foreground text-background`, children: order.receipt ? t("Show", "አሳይ") : t("Receipt", "ደረሰኝ") }),
                  canManageBills && order.status !== "PENDING_CASHIER" && !order.receipt && !canGenerateReceipt(order) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${TOUCH_BTN} flex-1 border border-border text-muted-foreground`, children: t("Not ready", "አልተዘጋጀም") }),
                  order.status === "PENDING_CASHIER" && canSendToStations && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void acceptWaiterOrder(order), className: `${TOUCH_BTN} flex-1 bg-ember text-ember-foreground`, children: t("Accept", "ተቀበል") })
                ] })
              ] }, `m-${order.id}`)),
              visibleOpenOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-4 text-center text-sm text-muted-foreground", children: canManageBills ? t("No open bills.", "ክፍት ሂሳቦች የሉም።") : t("No active orders.", "ንቁ ትዕዛዞች የሉም።") }) : filteredOpenOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-4 text-center text-sm text-muted-foreground", children: t("No open bills for today.", "ለዛሬ ክፍት ሂሳቦች የሉም።") }) : null
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-lg items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app", "aria-label": t("Dashboard", "ዳሽቦርድ"), title: t("Back to dashboard", "ወደ ዳሽቦርድ ተመለስ"), className: "inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 active:scale-[0.98]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setMobileCartOpen(true), className: "flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-left active:scale-[0.99]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid size-9 shrink-0 place-items-center rounded-lg bg-ember/10 text-ember", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "size-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs text-muted-foreground", children: [
              addingToOrder ? `${addingToOrder.orderNo} · ${t("Adding items", "እቃዎች በመጨመር")}` : tableNumber ? `${area} · ${tableNumber}` : t("No table", "ጠረጴዛ የለም"),
              cart.length > 0 ? ` · ${cart.length} ${t("lines", "መስመሮች")}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-sm font-semibold tabular-nums", children: [
              formatOrderQty(cartLineCount),
              " · ",
              formatETB(subtotal)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "size-4 shrink-0 text-muted-foreground" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void sendOrder(), disabled: sendDisabled, className: "inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-ember px-4 text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)] disabled:opacity-40", children: [
          sendBusy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
          sendBusy ? t("Sending…", "በመላክ ላይ…") : addingToOrder ? t("Add", "አክል") : t("Send", "ላክ")
        ] })
      ] }) }),
      mobileCartOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 lg:hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "absolute inset-0 bg-foreground/40 backdrop-blur-sm", "aria-label": t("Close", "ዝጋ"), onClick: () => setMobileCartOpen(false) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col rounded-t-2xl border border-border bg-card shadow-[var(--shadow-lift)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: addingToOrder ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Adding to open bill", "ወደ ክፍት ሂሳብ በመጨመር ላይ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate font-display text-base font-semibold", children: [
                addingToOrder.orderNo,
                " · ",
                addingToOrder.area,
                " · ",
                addingToOrder.tableNumber
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Current order", "አሁን ያለ ትዕዛዝ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate font-display text-base font-semibold", children: [
                area,
                " · ",
                tableNumber || t("No table", "ጠረጴዛ የለም")
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              addingToOrder ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelAddToOrder, className: "h-10 rounded-lg border border-border px-3 text-xs font-medium hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setMobileCartOpen(false), className: "grid size-10 place-items-center rounded-lg border border-border hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-3", children: [
            cart.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 text-center text-sm text-muted-foreground", children: addingToOrder ? t("Select items to add to this open bill.", "ለዚህ ክፍት ሂሳብ የሚጨመሩ እቃዎችን ይምረጡ።") : t("Select menu items for this waiter order.", "ለዚህ የአስተናጋጅ ትዕዛዝ የሜኑ እቃዎችን ይምረጡ።") }),
            cart.map((line) => {
              const lineIssue = cartStockIssues.find((issue) => issue.item.id === line.item.id);
              const prepSummary = [...(line.preferences ?? []).map((value) => translateBonoPreference(value.toUpperCase(), lang)), line.note?.trim()].filter(Boolean).join(" · ");
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 rounded-xl border border-border/70 bg-surface-2/50 p-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-start gap-2.5", children: [
                  menuItemGlyph(line.item.emoji, lang) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl shrink-0", children: menuItemGlyph(line.item.emoji, lang) }) : null,
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium line-clamp-2", children: menuItemName(line.item, lang) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
                      formatETB(line.unitPrice),
                      " ",
                      line.unitLabel ?? itemUnitLabel(line.item, store.menuStations)
                    ] }),
                    prepSummary ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-semibold uppercase text-foreground/80", children: prepSummary }) : null,
                    lineIssue && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-[11px] text-destructive", children: t("Exceeds stock", "ከክምችት በላይ") })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1.5", children: [
                  isBonoMenuItem(line.item, store.menuStations) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openPrepDraft(line.item, line), className: `${TOUCH_BTN} border border-border hover:bg-surface-2`, "aria-label": t("Extras", "ተጨማሪዎች"), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "size-3.5" }),
                    t("Extras", "ተጨማሪዎች")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => dec(line), className: TOUCH_ICON_BTN, "aria-label": t("Decrease", "ቀንስ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-4" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-12 text-center text-sm font-semibold tabular-nums", children: formatLineQty(line) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => addToCart({
                    ...line,
                    qty: line.qtyStep
                  }), className: TOUCH_ICON_BTN, "aria-label": t("Increase", "ጨምር"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
                ] })
              ] }, `sheet-${cartLineKey(line)}`);
            })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 space-y-2 border-t border-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Total amount", "ጠቅላላ መጠን") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: formatETB(subtotal) })
            ] }),
            cartStations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: cartStations.map((station) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: station }, `m-${station}`)) }),
            hasCartStockConflict && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-destructive/25 bg-destructive/5 px-3 py-2 text-xs text-destructive", children: [
              t("Reduce cart quantities that exceed stock before sending.", "ከመላክ በፊት ከክምችት በላይ ያሉ መጠኖችን ይቀንሱ።"),
              cartNeedsManagerOverride && !managerStockOverride && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setManagerStockOverride(true), className: "mt-2 h-10 w-full rounded-md border border-destructive/40 text-xs font-semibold", children: t("Manager override", "የአስተዳዳሪ ማለፍ") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void sendOrder(), disabled: sendDisabled, className: "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ember text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)] disabled:opacity-40", children: [
              sendBusy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }),
              " ",
              sendButtonLabel
            ] }),
            cart.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
              setCart([]);
              setManagerStockOverride(false);
            }, className: "h-10 w-full rounded-lg border border-destructive/30 text-xs text-destructive", children: t("Clear order", "ትዕዛዝ አጽዳ") })
          ] })
        ] })
      ] }),
      prepDraft && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-h-[90vh] w-full max-w-md overflow-y-auto !p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: menuItemName(prepDraft.item, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: isButcherStation(stationForItem(prepDraft.item, store.menuStations)) ? t("Butcher extras", "የቡቸር ተጨማሪዎች") : t("Kitchen extras", "የኩሽና ተጨማሪዎች") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPrepDraft(null), className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2", "aria-label": t("Close", "ዝጋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs text-muted-foreground", children: t("Quantity", "ብዛት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPrepDraft((current) => current ? {
                ...current,
                qty: normalizeQty(Math.max(current.qtyStep, current.qty - current.qtyStep))
              } : current), className: "grid size-10 place-items-center rounded-lg border border-border hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: prepDraft.qtyStep, step: prepDraft.qtyStep, value: prepDraft.qty, onChange: (event) => setPrepDraft((current) => current ? {
                ...current,
                qty: normalizeQty(Math.max(current.qtyStep, Number(event.target.value) || current.qtyStep))
              } : current), className: "h-10 flex-1 rounded-lg border border-border bg-card px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPrepDraft((current) => current ? {
                ...current,
                qty: normalizeQty(current.qty + current.qtyStep)
              } : current), className: "grid size-10 place-items-center rounded-lg border border-border hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs text-muted-foreground", children: t("Select extras", "ተጨማሪዎችን ይምረጡ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: preferencesForStation(stationForItem(prepDraft.item, store.menuStations)).map((pref) => {
              const active = prepDraft.preferences.some((value) => value.toUpperCase() === pref);
              return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => togglePrepPreference(pref), className: `h-10 rounded-lg border px-3 text-xs font-bold ${lang === "am" ? "tracking-normal" : "uppercase tracking-wide"} ${active ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:bg-surface-2"}`, children: translateBonoPreference(pref, lang) }, pref);
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs text-muted-foreground", children: t("Special instruction", "ልዩ መመሪያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: prepDraft.note, onChange: (event) => setPrepDraft((current) => current ? {
              ...current,
              note: event.target.value
            } : current), placeholder: t("Optional custom note", "አማራጭ ማስታወሻ"), className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-ring/40" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setPrepDraft(null), className: "h-10 rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: confirmPrepDraft, className: "ml-auto h-10 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)]", children: prepDraft.editKey ? t("Save preferences", "ምርጫዎችን አስቀምጥ") : t("Add to order", "ወደ ትዕዛዝ አክል") })
          ] })
        ] })
      ] }) }),
      draftSelection && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: menuItemName(draftSelection.item, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: itemUnitLabel(draftSelection.item, store.menuStations) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDraftSelection(null), className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", "aria-label": t("Close", "ዝጋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-4", children: [
          isSpiritMenuItem(draftSelection.item) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setDraftSelection((current) => current ? {
              ...current,
              mode: "single"
            } : current), disabled: !spiritModeEnabled(draftSelection.item, "single"), className: `rounded-lg border px-3 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${draftSelection.mode === "single" ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-surface-2"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Single shot", "ነጠላ ሾት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: draftSelection.item.singlePrice != null ? formatETB(draftSelection.item.singlePrice) : t("Not set", "አልተዘጋጀም") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setDraftSelection((current) => current ? {
              ...current,
              mode: "double"
            } : current), disabled: !spiritModeEnabled(draftSelection.item, "double"), className: `rounded-lg border px-3 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${draftSelection.mode === "double" ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-surface-2"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Double shot", "ድርብ ሾት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: draftSelection.item.doublePrice != null ? formatETB(draftSelection.item.doublePrice) : t("Not set", "አልተዘጋጀም") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setDraftSelection((current) => current ? {
              ...current,
              mode: "half"
            } : current), disabled: !spiritModeEnabled(draftSelection.item, "half"), className: `rounded-lg border px-3 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${draftSelection.mode === "half" ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-surface-2"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Half bottle", "ግማሽ ጠርሙስ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: formatETB(getSpiritPrice(draftSelection.item, "half")) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setDraftSelection((current) => current ? {
              ...current,
              mode: "bottle"
            } : current), className: `rounded-lg border px-3 py-3 text-left transition-colors ${draftSelection.mode === "bottle" ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-surface-2"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Bottle price", "የጠርሙስ ዋጋ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold", children: formatETB(draftSelection.item.price) })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-surface-2 px-3 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Price", "ዋጋ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-lg font-semibold", children: formatETB(itemPriceForArea(draftSelection.item, area)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-2", children: t("Quantity", "ብዛት") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDraftSelection((current) => current ? {
                ...current,
                qty: normalizeQty(Math.max(1, current.qty - itemQtyStep(current.item, store.menuStations)))
              } : current), className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, step: 1, value: draftSelection.qty, onChange: (event) => setDraftSelection((current) => current ? {
                ...current,
                qty: normalizeQty(Math.max(1, Number(event.target.value) || 1))
              } : current), className: "h-9 flex-1 rounded-lg border border-border bg-card px-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDraftSelection((current) => current ? {
                ...current,
                qty: normalizeQty(current.qty + itemQtyStep(current.item, store.menuStations))
              } : current), className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDraftSelection(null), className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: confirmDraftSelection, disabled: !spiritModeEnabled(draftSelection.item, draftSelection.mode), className: "ml-auto h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold shadow-[var(--shadow-glow)] disabled:opacity-40", children: t("Add to order", "ወደ ትዕዛዝ አክል") })
          ] })
        ] })
      ] }) }),
      paymentOrder && canManageBills && /* @__PURE__ */ jsxRuntimeExports.jsx(BillDialog, { order: paymentOrder, cashierName, onClose: () => setPaymentOrder(null), onReceipt: (order, receipt, reprint) => setReceiptView({
        order,
        receipt,
        reprint
      }), onPaid: (order) => {
        if (order.receipt) setReceiptView({
          order,
          receipt: order.receipt
        });
        setPaymentOrder(null);
      }, onSkippedStock: (items) => setSkippedStockItems(items) }),
      receiptView && /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptDialog, { view: receiptView, onClose: () => setReceiptView(null) }),
      ticketPreview && /* @__PURE__ */ jsxRuntimeExports.jsx(StationTicketPreviewDialog, { view: ticketPreview, onClose: () => setTicketPreview(null) }),
      transferOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card w-full max-w-md space-y-4 !p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Transfer open bills", "ክፍት ሂሳቦችን አስተላልፍ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTransferOpen(false), className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2", "aria-label": t("Close", "ዝጋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Cashier or manager must approve before bills move.", "ሂሳቦቹ ከመዘዋወራቸው በፊት ካሸር ወይም ሥራ አስኪያጅ ማፅደቅ አለባቸው።") }) : null,
        isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
          t("From", "ከ"),
          ": ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: activeUserName })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("From waitress", "ከ አስተናጋጅት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: transferFrom, onChange: (event) => {
            const nextFrom = event.target.value;
            setTransferFrom(nextFrom);
            const bills = openBillsOwnedByWaiter(openOrders, nextFrom);
            setTransferSelectedIds(new Set(bills.map((order) => order.id)));
            if (assignedWaiterMatches(transferTo, nextFrom)) {
              setTransferTo(transferWaiterOptions.find((name) => !assignedWaiterMatches(name, nextFrom)) ?? "");
            }
          }, className: "mt-1 h-11 w-full rounded-lg border border-border bg-card px-3 text-sm", children: transferWaiterOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("To waitress", "ወደ አስተናጋጅት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: transferTo, onChange: (event) => setTransferTo(event.target.value), className: "mt-1 h-11 w-full rounded-lg border border-border bg-card px-3 text-sm", children: transferWaiterOptions.filter((name) => !assignedWaiterMatches(name, transferSourceWaiter)).map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-48 space-y-1 overflow-y-auto rounded-lg border border-border p-2", children: transferCandidateBills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-4 text-center text-sm text-muted-foreground", children: t("No open bills on this waitress.", "በዚህ አስተናጋጅት ላይ ክፍት ሂሳብ የለም።") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between gap-2 px-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("Select bills to transfer", "የሚተላለፉ ሂሳቦችን ይምረጡ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-[11px] font-semibold text-ember", onClick: () => {
              if (transferSelectedIds.size === transferCandidateBills.length) {
                setTransferSelectedIds(/* @__PURE__ */ new Set());
              } else {
                setTransferSelectedIds(new Set(transferCandidateBills.map((order) => order.id)));
              }
            }, children: transferSelectedIds.size === transferCandidateBills.length ? t("Clear", "አጽዳ") : t("Select all", "ሁሉንም ምረጥ") })
          ] }),
          transferCandidateBills.map((order) => {
            const checked = transferSelectedIds.has(order.id);
            const pending = Boolean(order.waiterTransferRequestedTo);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-2 ${pending ? "opacity-60" : ""}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked, disabled: pending, onChange: () => toggleTransferOrder(order.id), className: "size-4 accent-[var(--ember)]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate font-mono", children: [
                order.orderNo,
                " · ",
                order.tableNumber,
                pending ? ` · ${t("Pending", "እየጠበቀ")} → ${order.waiterTransferRequestedTo}` : ""
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: formatETB(order.total) })
            ] }, order.id);
          })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTransferOpen(false), className: "h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: submitBillTransfer, disabled: !transferTo || transferSelectedIds.size === 0, className: "ml-auto h-10 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground disabled:opacity-40", children: [
            isWaiter ? t("Request transfer", "ማስተላለፍ ጠይቅ") : t("Hand over bills", "ሂሳቦችን አስረክብ"),
            transferSelectedIds.size > 0 ? ` (${transferSelectedIds.size})` : ""
          ] })
        ] })
      ] }) }) : null,
      returnDialog && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card w-full max-w-md space-y-4 !p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-xl font-semibold", children: [
          canApproveReturns ? returnDialog.pending ? t("Approve return", "መልስ አፅድቅ") : t("Return order", "ትዕዛዝ መልስ") : t("Request return", "መልስ ጠይቅ"),
          " ",
          "— ",
          returnDialog.orderNo
        ] }),
        canApproveReturns && returnDialog.pending && returnDialog.requestedBy ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          t("Requested by", "የጠየቀ"),
          ": ",
          returnDialog.requestedBy
        ] }) : null,
        (() => {
          const returnOrder = store.orders.find((order) => order.id === returnDialog.orderId);
          if (!returnOrder?.items.length) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-medium text-muted-foreground", children: t("Items to return", "የሚመለሱ እቃዎች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-xs font-medium text-ember hover:underline", onClick: () => setReturnQtys(Object.fromEntries(returnOrder.items.map((line, index) => [index, line.qty]))), children: t("All", "ሁሉም") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-xs font-medium text-muted-foreground hover:underline", onClick: () => setReturnQtys({}), children: t("None", "ምንም") })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-56 space-y-1.5 overflow-y-auto rounded-lg border border-border p-2", children: returnOrder.items.map((line, index) => {
              const returnQty = returnQtys[index] ?? 0;
              const checked = returnQty > 0;
              const lineTotal = (line.unitPrice ?? 0) * (returnQty || line.qty);
              const step = Number.isInteger(line.qty) ? 1 : 0.1;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-md px-2 py-1.5 text-sm ${checked ? "bg-ember/5" : ""}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "size-4", checked, onChange: () => setReturnLineQty(index, checked ? 0 : line.qty, line.qty) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate", children: [
                    line.qty,
                    line.unitLabel ? ` ${line.unitLabel}` : "x",
                    " ",
                    line.name
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono text-xs text-muted-foreground", children: formatETB(lineTotal) })
                ] }),
                checked ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center justify-between gap-2 pl-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: t("Return qty", "የመመለሻ መጠን") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "inline-flex size-7 items-center justify-center rounded-md border border-border", onClick: () => setReturnLineQty(index, returnQty - step, line.qty), "aria-label": t("Decrease", "ቀንስ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "size-3.5" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: step, max: line.qty, step, value: returnQty, onChange: (e) => setReturnLineQty(index, Number(e.target.value) || 0, line.qty), className: "h-7 w-16 rounded-md border border-border bg-card px-1.5 text-center text-xs font-semibold tabular-nums" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "inline-flex size-7 items-center justify-center rounded-md border border-border", onClick: () => setReturnLineQty(index, returnQty + step, line.qty), "aria-label": t("Increase", "ጨምር"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                      "/ ",
                      line.qty,
                      line.unitLabel ? ` ${line.unitLabel}` : ""
                    ] })
                  ] })
                ] }) : null
              ] }, `${line.name}-${index}`);
            }) })
          ] });
        })(),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: returnReason, onChange: (e) => setReturnReason(e.target.value), rows: 3, className: "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm resize-none", placeholder: t("Reason for return", "የመልስ ምክንያት") }),
        canApproveReturns ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "mt-0.5", checked: restorePackagedStock, onChange: (e) => setRestorePackagedStock(e.target.checked) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Restore packaged stock to department (beer/bottle style returns)", "የታሸገ ክምችት ወደ ክፍል ይመለስ") })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("A manager must approve this return before stock and payment are reversed.", "ክምችት እና ክፍያ ከመመለሳቸው በፊት ሥራ አስኪያጅ ይህን መልስ ማጽደቅ አለበት።") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
            setReturnDialog(null);
            setReturnReason("");
            setReturnQtys({});
            setRestorePackagedStock(false);
          }, className: "h-10 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !returnReason.trim() || Object.keys(returnQtys).length === 0, onClick: submitReturnOrder, className: "h-10 rounded-lg bg-ember px-3 text-sm font-semibold text-ember-foreground disabled:opacity-40", children: canApproveReturns ? t("Confirm return", "መልስ አረጋግጥ") : t("Send request", "ጥያቄ ላክ") })
        ] })
      ] }) }),
      skippedStockItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-gold-foreground", children: t("Stock not deducted", "ክምችት አልተቀነሰም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: skippedStockItems.join(", ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSkippedStockItems([]), className: "size-6 grid place-items-center rounded-md hover:bg-gold/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) })
      ] }) })
    ] }) : null
  ] });
}
export {
  POS as component
};

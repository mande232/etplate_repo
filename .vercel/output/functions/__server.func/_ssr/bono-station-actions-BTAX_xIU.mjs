import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { ae as useT, c as useStore, u as useAuth, q as canApproveOrderVoids, L as isFinalOrderStatus, b9 as orderHasManualDeliveryStations, W as showSuccess, V as showError } from "./router-Dl6hUJaj.mjs";
import { aF as Ticket, au as Ban, X } from "../_libs/lucide-react.mjs";
const VOID_REASONS = [
  "CUSTOMER CANCELLED",
  "WRONG ORDER",
  "WAIT TOO LONG",
  "DO NOT PREPARE"
];
function BonoStationActions({
  order,
  onPreview,
  compact = false
}) {
  const t = useT();
  const store = useStore();
  const { user } = useAuth();
  const [voidOpen, setVoidOpen] = reactExports.useState(false);
  const [voidReason, setVoidReason] = reactExports.useState("CUSTOMER CANCELLED");
  const isCashier = user?.role === "Cashier";
  const canApproveVoids = canApproveOrderVoids(user?.role);
  const canManageBills = isCashier || canApproveVoids || user?.role === "Administrator" || user?.role === "Branch Manager";
  const alreadyPrinted = (order.bonoPrintCount ?? 0) > 0;
  const reprintPending = Boolean(order.bonoReprintRequestedBy);
  const canPrintDirect = Boolean(onPreview) && canManageBills && (canApproveVoids || !alreadyPrinted);
  const canRequestReprint = isCashier && !canApproveVoids && alreadyPrinted && !reprintPending && !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER";
  const showReprintPending = isCashier && !canApproveVoids && reprintPending && !isFinalOrderStatus(order.status);
  const canRequestVoid = isCashier && !canApproveVoids && !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER" && !order.voidRequestedBy;
  const canDirectVoid = canApproveVoids && !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER" && !order.voidRequestedBy && orderHasManualDeliveryStations(order);
  const showVoidPending = Boolean(order.voidRequestedBy) && !isFinalOrderStatus(order.status);
  if (!canPrintDirect && !canRequestReprint && !showReprintPending && !canRequestVoid && !canDirectVoid && !showVoidPending) {
    return null;
  }
  const btn = compact ? "h-10 min-h-10 px-3 rounded-lg text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-border bg-card hover:bg-surface-2" : "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface-2";
  function submitVoid() {
    const reason = voidReason.trim() || "CUSTOMER CANCELLED";
    const actor = user?.name ?? "Staff";
    if (canRequestVoid && !canDirectVoid) {
      store.requestVoidOrder(order.id, actor, reason);
      showSuccess(t("Void request sent to manager", "Void request sent to manager"));
      setVoidOpen(false);
      return;
    }
    const result = store.voidBonoStationTickets(order.id, actor, reason);
    if (!result.ok) {
      showError(result.error ?? t("Could not void Bono tickets", "Could not void Bono tickets"));
      return;
    }
    showSuccess(t("Bono voided. VOID ticket printed.", "Bono voided. VOID ticket printed."));
    setVoidOpen(false);
  }
  function submitReprintRequest() {
    const actor = user?.name ?? "Cashier";
    store.requestBonoReprint(order.id, actor);
    showSuccess(t("Reprint request sent to manager", "Reprint request sent to manager"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: compact ? "contents" : "flex w-full flex-wrap gap-1.5", children: [
      canPrintDirect ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onPreview, className: btn, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-3.5" }),
        t("Print bono", "Print bono"),
        alreadyPrinted ? ` · #${(order.bonoPrintCount ?? 0) + 1}` : "",
        reprintPending && canApproveVoids ? ` · ${t("requested", "requested")}` : ""
      ] }) : null,
      canRequestReprint ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: submitReprintRequest, className: btn, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "size-3.5" }),
        t("Print bono", "Print bono"),
        ` · #${(order.bonoPrintCount ?? 0) + 1}`
      ] }) : null,
      showReprintPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${btn} border-gold/40 bg-gold/10 text-gold-foreground`, children: t("Reprint pending", "Reprint pending") }) : null,
      canRequestVoid || canDirectVoid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setVoidReason("CUSTOMER CANCELLED");
            setVoidOpen(true);
          },
          className: `${btn} border-destructive/30 text-destructive hover:bg-destructive/10`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "size-3.5" }),
            canDirectVoid ? t("Void", "Void") : t("Request void", "Request void")
          ]
        }
      ) : null,
      showVoidPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${btn} border-destructive/30 bg-destructive/10 text-destructive`, children: t("Void pending", "Void pending") }) : null
    ] }),
    voidOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card w-full max-w-md space-y-4 !p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: canDirectVoid ? t("Void printed Bono", "Void printed Bono") : t("Request void", "Request void") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
            order.orderNo,
            " ·",
            " ",
            canDirectVoid ? t(
              "Stops this paper order. The waitress should not collect these items.",
              "Stops this paper order."
            ) : t(
              "Sends a void request to the manager for approval.",
              "Sends a void request to the manager for approval."
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setVoidOpen(false),
            className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
            "aria-label": t("Close", "Close"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: VOID_REASONS.map((reason) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setVoidReason(reason),
          className: `h-9 rounded-lg border px-3 text-xs font-bold uppercase ${voidReason.toUpperCase() === reason ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:bg-surface-2"}`,
          children: reason
        },
        reason
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: voidReason,
          onChange: (event) => setVoidReason(event.target.value),
          placeholder: t("Void reason", "Void reason"),
          className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm uppercase"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setVoidOpen(false),
            className: "h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2",
            children: t("Cancel", "Cancel")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: submitVoid,
            disabled: !voidReason.trim(),
            className: "ml-auto h-10 rounded-lg bg-destructive px-4 text-sm font-semibold text-destructive-foreground disabled:opacity-40",
            children: canDirectVoid ? t("Print VOID & stop", "Print VOID & stop") : t("Send request", "Send request")
          }
        )
      ] })
    ] }) }) : null
  ] });
}
export {
  BonoStationActions as B
};

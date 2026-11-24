import { useState } from "react";
import * as Icons from "lucide-react";
import { isFinalOrderStatus, type Order } from "@/lib/demo-data";
import { useT } from "@/lib/i18n";
import { orderHasManualDeliveryStations } from "@/lib/orders-ops";
import { canApproveOrderVoids, useAuth } from "@/lib/auth-context";
import { useStore } from "@/lib/store";
import { showError, showSuccess } from "@/lib/toast";

const VOID_REASONS = [
  "CUSTOMER CANCELLED",
  "WRONG ORDER",
  "WAIT TOO LONG",
  "DO NOT PREPARE",
] as const;

export function BonoStationActions({
  order,
  onPreview,
  compact = false,
}: {
  order: Order;
  onPreview?: () => void;
  compact?: boolean;
}) {
  const t = useT();
  const store = useStore();
  const { user } = useAuth();
  const [voidOpen, setVoidOpen] = useState(false);
  const [voidReason, setVoidReason] = useState("CUSTOMER CANCELLED");

  const isCashier = user?.role === "Cashier";
  const canApproveVoids = canApproveOrderVoids(user?.role);
  const canManageBills =
    isCashier ||
    canApproveVoids ||
    user?.role === "Administrator" ||
    user?.role === "Branch Manager";

  const alreadyPrinted = (order.bonoPrintCount ?? 0) > 0;
  const reprintPending = Boolean(order.bonoReprintRequestedBy);
  // Cashiers print the first Bono; later reprints require a manager request.
  const canPrintDirect =
    Boolean(onPreview) &&
    canManageBills &&
    (canApproveVoids || !alreadyPrinted);
  const canRequestReprint =
    isCashier &&
    !canApproveVoids &&
    alreadyPrinted &&
    !reprintPending &&
    !isFinalOrderStatus(order.status) &&
    order.status !== "PENDING_CASHIER";
  const showReprintPending =
    isCashier && !canApproveVoids && reprintPending && !isFinalOrderStatus(order.status);

  const canRequestVoid =
    isCashier &&
    !canApproveVoids &&
    !isFinalOrderStatus(order.status) &&
    order.status !== "PENDING_CASHIER" &&
    !order.voidRequestedBy;

  const canDirectVoid =
    canApproveVoids &&
    !isFinalOrderStatus(order.status) &&
    order.status !== "PENDING_CASHIER" &&
    !order.voidRequestedBy &&
    orderHasManualDeliveryStations(order);

  const showVoidPending = Boolean(order.voidRequestedBy) && !isFinalOrderStatus(order.status);

  if (
    !canPrintDirect &&
    !canRequestReprint &&
    !showReprintPending &&
    !canRequestVoid &&
    !canDirectVoid &&
    !showVoidPending
  ) {
    return null;
  }

  const btn = compact
    ? "h-10 min-h-10 px-3 rounded-lg text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-border bg-card hover:bg-surface-2"
    : "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface-2";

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

  return (
    <>
      <div className={compact ? "contents" : "flex w-full flex-wrap gap-1.5"}>
        {canPrintDirect ? (
          <button type="button" onClick={onPreview} className={btn}>
            <Icons.Ticket className="size-3.5" />
            {t("Print bono", "Print bono")}
            {alreadyPrinted ? ` · #${(order.bonoPrintCount ?? 0) + 1}` : ""}
            {reprintPending && canApproveVoids ? ` · ${t("requested", "requested")}` : ""}
          </button>
        ) : null}
        {canRequestReprint ? (
          <button type="button" onClick={submitReprintRequest} className={btn}>
            <Icons.Ticket className="size-3.5" />
            {t("Print bono", "Print bono")}
            {` · #${(order.bonoPrintCount ?? 0) + 1}`}
          </button>
        ) : null}
        {showReprintPending ? (
          <span className={`${btn} border-gold/40 bg-gold/10 text-gold-foreground`}>
            {t("Reprint pending", "Reprint pending")}
          </span>
        ) : null}
        {canRequestVoid || canDirectVoid ? (
          <button
            type="button"
            onClick={() => {
              setVoidReason("CUSTOMER CANCELLED");
              setVoidOpen(true);
            }}
            className={`${btn} border-destructive/30 text-destructive hover:bg-destructive/10`}
          >
            <Icons.Ban className="size-3.5" />
            {canDirectVoid ? t("Void", "Void") : t("Request void", "Request void")}
          </button>
        ) : null}
        {showVoidPending ? (
          <span className={`${btn} border-destructive/30 bg-destructive/10 text-destructive`}>
            {t("Void pending", "Void pending")}
          </span>
        ) : null}
      </div>

      {voidOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm">
          <div className="surface-card w-full max-w-md space-y-4 !p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold">
                  {canDirectVoid
                    ? t("Void printed Bono", "Void printed Bono")
                    : t("Request void", "Request void")}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {order.orderNo} ·{" "}
                  {canDirectVoid
                    ? t(
                        "Stops this paper order. The waitress should not collect these items.",
                        "Stops this paper order.",
                      )
                    : t(
                        "Sends a void request to the manager for approval.",
                        "Sends a void request to the manager for approval.",
                      )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVoidOpen(false)}
                className="grid size-8 place-items-center rounded-lg hover:bg-surface-2"
                aria-label={t("Close", "Close")}
              >
                <Icons.X className="size-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {VOID_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setVoidReason(reason)}
                  className={`h-9 rounded-lg border px-3 text-xs font-bold uppercase ${
                    voidReason.toUpperCase() === reason
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card hover:bg-surface-2"
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>

            <input
              value={voidReason}
              onChange={(event) => setVoidReason(event.target.value)}
              placeholder={t("Void reason", "Void reason")}
              className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm uppercase"
            />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setVoidOpen(false)}
                className="h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2"
              >
                {t("Cancel", "Cancel")}
              </button>
              <button
                type="button"
                onClick={submitVoid}
                disabled={!voidReason.trim()}
                className="ml-auto h-10 rounded-lg bg-destructive px-4 text-sm font-semibold text-destructive-foreground disabled:opacity-40"
              >
                {canDirectVoid
                  ? t("Print VOID & stop", "Print VOID & stop")
                  : t("Send request", "Send request")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

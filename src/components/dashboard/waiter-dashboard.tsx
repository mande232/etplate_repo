import { Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Card, Chip } from "@/components/ui-kit";
import {
  formatDashboardMoney,
  MoneyVisibilityToggle,
  useHideMoney,
} from "@/lib/dashboard-privacy";
import { isFinalOrderStatus, type Order } from "@/lib/demo-data";
import { formatETB } from "@/lib/ethiopic";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { useStore } from "@/lib/store";
import { EMPTY_MODULE_RECORDS, useModuleRecords } from "@/lib/module-records";
import { getNotificationsForUser } from "@/lib/notifications";
import { latestDashboardCutoff, resolveBranchDashboardPeriodStart, useStockManagementModule } from "@/lib/stock-management";
import { buildDashboardTodaySlice, dateKey } from "@/lib/sales-analytics";
import { showError, showSuccess } from "@/lib/toast";
import {
  WAITER_CLOSINGS_MODULE_KEY,
  buildWaiterClosingRecord,
  buildWaiterClosingSheet,
  hasWaiterClosedToday,
  isVoidedClosingOrder,
  summarizeWaiterDay,
  todayWaiterClosing,
  waiterClosingBlockers,
  waiterDayOpenBills,
  waiterDayOrders,
  type WaiterClosingRecord,
  type WaiterClosingSheet,
  type WaiterDaySummary,
} from "@/lib/waiter-ops";
import { orderOwnedBy, staffMatches } from "@/lib/waiter-identity";
import { canRequestReturnOrder } from "@/lib/orders-ops";

const EMPTY_POS_SEARCH = {
  table: undefined,
  area: undefined,
  waiter: undefined,
  orderId: undefined,
  mode: undefined,
} as const;

type QuickLink = {
  to: string;
  label: string;
  labelAm: string;
  icon: keyof typeof Icons;
  tone?: "ember" | "default";
  badge?: number;
};

function formatQty(qty: number) {
  return Number.isInteger(qty) ? String(qty) : qty.toLocaleString(undefined, { maximumFractionDigits: 3 });
}

function tableLabel(area: string, tableNumber: string) {
  const table = tableNumber.trim();
  const zone = area.trim();
  if (!zone || zone.toLowerCase() === table.toLowerCase()) return table || zone;
  return `${zone} ${table}`.trim();
}

function ModalShell({
  children,
  onClose,
}: {
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={onClose} />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-xl sm:rounded-xl">
        {children}
      </div>
    </div>
  );
}

export function WaiterClosingBillModal({
  restaurantName,
  branchName,
  waiterName,
  summary,
  sheet,
  frozen,
  hideMoney,
  onClose,
}: {
  restaurantName: string;
  branchName: string;
  waiterName: string;
  summary: WaiterDaySummary;
  sheet: WaiterClosingSheet;
  frozen: boolean;
  hideMoney: boolean;
  onClose: () => void;
}) {
  const lang = useLang();
  const t = (en: string, am: string) => (lang === "am" ? am : en);
  const money = (value: number) => (hideMoney ? "*****" : formatETB(value));
  const heading = restaurantName.trim() || "Ethio Plate";
  const voidedOrders = sheet.orders.filter(isVoidedClosingOrder);
  const tableGroups = sheet.tables.map((table) => {
    const label = tableLabel(table.area, table.tableNumber);
    const orders = sheet.orders.filter(
      (order) =>
        !isVoidedClosingOrder(order) &&
        order.area === table.area &&
        order.tableNumber === table.tableNumber,
    );
    const items = new Map<string, { name: string; qty: number; amount: number }>();
    for (const order of orders) {
      for (const line of order.items) {
        const key = line.name.trim().toLowerCase();
        const current = items.get(key) ?? { name: line.name, qty: 0, amount: 0 };
        current.qty += line.qty;
        current.amount += line.amount;
        items.set(key, current);
      }
    }
    return { key: `${table.area}-${table.tableNumber}`, label, total: table.total, items: [...items.values()] };
  });

  return (
    <ModalShell onClose={onClose}>
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <h2 className="font-display text-lg font-semibold">
            {frozen ? t("Closed day sheet", "የተዘጋ የቀን ሉህ") : t("Day sales sheet", "የቀን ሽያጭ ሉህ")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {waiterName} · {sheet.date}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="size-8 grid place-items-center rounded-lg hover:bg-surface-2"
        >
          <Icons.X className="size-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="text-center">
          <div className="text-sm font-semibold">{heading}</div>
          <div className="text-sm text-muted-foreground">{branchName}</div>
          <div className="mt-1 text-sm font-medium">
            {frozen ? t("Closed", "ተዘግቷል") : t("Live", "ቀጥታ")}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-surface-2 px-3 py-3">
            <div className="text-xs text-muted-foreground">{t("Collected", "የተሰበሰበ")}</div>
            <div className="mt-1 font-mono text-lg font-semibold">{money(summary.collectedSales)}</div>
          </div>
          <div className="rounded-xl bg-surface-2 px-3 py-3">
            <div className="text-xs text-muted-foreground">{t("Open bills", "ክፍት ሂሳቦች")}</div>
            <div className="mt-1 font-mono text-lg font-semibold">{money(summary.openBillValue)}</div>
            <div className="text-xs text-muted-foreground">{summary.openBills}</div>
          </div>
        </div>

        {tableGroups.length === 0 ? (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t("No sales yet.", "ገና ሽያጭ የለም።")}
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {tableGroups.map((group) => (
              <div key={group.key}>
                <div className="flex items-baseline justify-between gap-2 border-b border-border pb-1">
                  <div className="font-display text-base font-semibold">{group.label}</div>
                  <div className="font-mono text-base font-semibold">{money(group.total)}</div>
                </div>
                <div className="mt-2 space-y-1.5">
                  {group.items.map((line) => (
                    <div key={line.name} className="flex justify-between gap-3 text-sm">
                      <span className="min-w-0">
                        {formatQty(line.qty)} {line.name}
                      </span>
                      <span className="shrink-0 font-mono">{money(line.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {voidedOrders.length > 0 && (
          <section className="mt-6">
            <h3 className="mb-1.5 text-sm font-semibold text-muted-foreground">
              {t("Voided / cancelled", "የተሰረዙ / የተሻሩ")} ({voidedOrders.length})
            </h3>
            <div className="divide-y divide-border rounded-lg border border-border">
              {voidedOrders.map((order) => (
                <div key={order.id} className="px-3 py-2 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 truncate">
                      {order.orderNo} · {tableLabel(order.area, order.tableNumber)}
                    </span>
                    <span className="shrink-0 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
                      {order.status === "CANCELLED" ? t("Cancelled", "ተሰርዟል") : t("Void", "ውድቅ")}
                    </span>
                  </div>
                  {order.items.length > 0 && (
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {order.items.map((line) => `${formatQty(line.qty)} × ${line.name}`).join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={onClose}
          className="h-11 w-full rounded-xl border border-border text-sm font-semibold hover:bg-surface-2"
        >
          {t("Close", "ዝጋ")}
        </button>
      </div>
    </ModalShell>
  );
}

export function WaiterDashboard() {
  const { user, users } = useAuth();
  const lang = useLang();
  const t = (en: string, am: string) => (lang === "am" ? am : en);
  const store = useStore();
  const stockModule = useStockManagementModule();
  const { hidden: hideMoney, toggle: toggleHideMoney } = useHideMoney();
  const { records: waiterClosings, setRecords: setWaiterClosings } =
    useModuleRecords<WaiterClosingRecord>(WAITER_CLOSINGS_MODULE_KEY, EMPTY_MODULE_RECORDS);
  const [closingNote, setClosingNote] = useState("");
  const [closingBusy, setClosingBusy] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [transferTo, setTransferTo] = useState("");
  const [transferSelectedIds, setTransferSelectedIds] = useState<Set<string>>(new Set());
  const [transferBusy, setTransferBusy] = useState(false);
  const [closingBillOpen, setClosingBillOpen] = useState(false);
  const [returnOrder, setReturnOrder] = useState<Order | null>(null);
  const [returnReason, setReturnReason] = useState("");
  const [returnBusy, setReturnBusy] = useState(false);
  const [today, setToday] = useState(() => dateKey());

  useEffect(() => {
    const refreshDay = () => setToday(dateKey());
    const timer = window.setInterval(refreshDay, 30_000);
    window.addEventListener("focus", refreshDay);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshDay);
    };
  }, []);

  const todayClosing = useMemo(() => {
    if (!user) return null;
    return todayWaiterClosing(waiterClosings, user, today);
  }, [user, waiterClosings, today]);

  const closedToday = Boolean(user && hasWaiterClosedToday(waiterClosings, user, today));
  const branchPeriodStart = useMemo(
    () => resolveBranchDashboardPeriodStart(stockModule.closings),
    [stockModule.closings],
  );
  // Branch cash-up/closing resets every waiter's "today" KPIs; personal close still applies too.
  const sessionAfter = latestDashboardCutoff(
    branchPeriodStart,
    closedToday ? todayClosing?.closedAt : undefined,
  );

  const waiterSalesSlice = useMemo(() => {
    if (!user) {
      return buildDashboardTodaySlice([], [], [], stockModule.closings, { today });
    }
    const mine = store.salesRecords.filter(
      (row) =>
        row.qty > 0 &&
        row.revenue > 0 &&
        staffMatches(row.waiterId, row.waiter, user),
    );
    return buildDashboardTodaySlice(mine, [], [], stockModule.closings, { today });
  }, [stockModule.closings, store.salesRecords, user, today]);

  const waiterDay = useMemo(() => {
    if (!user) return null;
    const summary = summarizeWaiterDay(
      store.orders,
      store.salesRecords,
      user,
      today,
      sessionAfter,
    );
    // Collected sales always follow the shared cash-up cutoff (same as cashier dashboard).
    return {
      ...summary,
      date: waiterSalesSlice.today,
      collectedSales: waiterSalesSlice.summary.revenue,
      collectedReceipts: waiterSalesSlice.summary.receipts,
      itemsSold: waiterSalesSlice.summary.qty,
    };
  }, [store.orders, store.salesRecords, user, sessionAfter, waiterSalesSlice, today]);

  const liveSheet = useMemo(() => {
    if (!user || !waiterDay) return null;
    return buildWaiterClosingSheet(
      store.orders,
      user,
      waiterDay.date,
      sessionAfter,
      store.salesRecords,
      store.storedReceipts,
    );
  }, [store.orders, store.salesRecords, store.storedReceipts, user, waiterDay, sessionAfter]);

  // Orders after this waiter's own close (sessionAfter is the close time then).
  const afterCloseActivity = useMemo(
    () => Boolean(closedToday && user && waiterDayOrders(store.orders, user, today, sessionAfter).length > 0),
    [closedToday, store.orders, user, today, sessionAfter],
  );
  // Once the waiter keeps working after closing, the sheet is live again: the whole
  // day since the branch cash-up, before and after the personal close.
  const sheetFrozen = closedToday && !afterCloseActivity;

  const fullDaySummary = useMemo(() => {
    if (!user || !waiterDay || !afterCloseActivity) return null;
    return {
      ...summarizeWaiterDay(store.orders, store.salesRecords, user, today, branchPeriodStart ?? undefined),
      date: waiterDay.date,
      collectedSales: waiterDay.collectedSales,
      collectedReceipts: waiterDay.collectedReceipts,
      itemsSold: waiterDay.itemsSold,
    };
  }, [afterCloseActivity, store.orders, store.salesRecords, user, today, branchPeriodStart, waiterDay]);

  const displaySheet = useMemo(() => {
    if (afterCloseActivity && user && waiterDay) {
      return buildWaiterClosingSheet(
        store.orders,
        user,
        waiterDay.date,
        branchPeriodStart ?? undefined,
        store.salesRecords,
        store.storedReceipts,
      );
    }
    if (closedToday && todayClosing?.sheet) return todayClosing.sheet;
    if (closedToday && user && waiterDay) {
      // Closed-day view: full day snapshot (not the post-close empty session).
      return buildWaiterClosingSheet(
        store.orders,
        user,
        waiterDay.date,
        undefined,
        store.salesRecords,
        store.storedReceipts,
      );
    }
    return liveSheet;
  }, [
    afterCloseActivity,
    branchPeriodStart,
    closedToday,
    todayClosing,
    liveSheet,
    store.orders,
    store.salesRecords,
    store.storedReceipts,
    user,
    waiterDay,
  ]);

  const openBills = useMemo(() => {
    if (!user) return [];
    return waiterDayOpenBills(store.orders, user, today, sessionAfter);
  }, [store.orders, user, sessionAfter, today]);

  const todayOrders = useMemo(
    () => user ? waiterDayOrders(store.orders, user, today, sessionAfter) : [],
    [store.orders, user, today, sessionAfter],
  );

  const modalSummary: WaiterDaySummary | null = useMemo(() => {
    if (!waiterDay) return null;
    if (fullDaySummary) return fullDaySummary;
    if (closedToday && todayClosing) {
      return {
        waiter: todayClosing.waiter,
        date: todayClosing.date,
        ordersCreated: todayClosing.ordersCreated,
        openBills: todayClosing.openBillsAtClose,
        openBillValue: todayClosing.openBillValue,
        grossSales: todayClosing.grossSales,
        collectedSales: todayClosing.collectedSales,
        collectedReceipts: todayClosing.sheet?.servedCount ?? waiterDay.collectedReceipts,
        voidsReturns: todayClosing.voidsReturns,
        itemsSold: todayClosing.sheet?.items.reduce((sum, line) => sum + line.qty, 0) ?? waiterDay.itemsSold,
      };
    }
    return waiterDay;
  }, [closedToday, todayClosing, waiterDay, fullDaySummary]);

  const otherWaiters = useMemo(() => {
    if (!user) return [];
    return users
      .filter((staff) => staff.role === "Waiter" && staff.id !== user.id)
      .map((staff) => staff.name)
      .sort((a, b) => a.localeCompare(b));
  }, [user, users]);

  if (!user || !waiterDay) return null;

  const money = (value: number) => formatDashboardMoney(value, hideMoney);
  const firstName = user.name.split(" ")[0] ?? user.name;

  const notifications = getNotificationsForUser(
    user,
    todayOrders,
    stockModule.balances,
    stockModule.requests,
    stockModule.transfers,
    store.menuStations,
    store.menuItems,
    lang,
  );
  const alertCount = notifications.filter((item) => item.tone === "ember").length;

  const readyCount = todayOrders.filter(
    (order) =>
      !isFinalOrderStatus(order.status) &&
      (orderOwnedBy(order, user)) &&
      order.stationTickets.some((ticket) => ticket.status === "READY"),
  ).length;

  const quickLinks: QuickLink[] = [
    {
      to: "/app/tables",
      label: "Tables",
      labelAm: "ጠረጴዛዎች",
      icon: "LayoutGrid",
    },
    {
      to: "/app/orders",
      label: "Orders",
      labelAm: "ትዕዛዞች",
      icon: "ClipboardList",
      badge: openBills.length || undefined,
    },
    {
      to: "/app/staff-sales",
      label: "My sales",
      labelAm: "ሽያጬ",
      icon: "Wallet",
    },
    {
      to: "/app/notifications",
      label: "Alerts",
      labelAm: "ማሳወቂያ",
      icon: "BellRing",
      badge: alertCount || undefined,
      tone: alertCount > 0 ? "ember" : "default",
    },
    {
      to: "/app/qr-scanner",
      label: "QR scan",
      labelAm: "QR ስካን",
      icon: "ScanQrCode",
    },
    {
      to: "/app/reservations",
      label: "Reservations",
      labelAm: "ቦታ ማስያዝ",
      icon: "CalendarClock",
    },
  ];

  function submitWaiterClosing() {
    const blockers = waiterClosingBlockers(store.orders, user);
    if (blockers.length > 0) {
      showError(
        t(
          "Transfer or settle open bills before closing.",
          "ከመዝጋት በፊት ክፍት ሂሳቦችን ያስተላልፉ ወይም ይክፈሉ።",
        ),
      );
      return;
    }
    if (closedToday) {
      showError(t("Already closed for today.", "ለዛሬ አስቀድሞ ተዘግቷል።"));
      return;
    }
    setClosingBusy(true);
    try {
      const sheet = buildWaiterClosingSheet(
        store.orders,
        user,
        waiterDay.date,
        undefined,
        store.salesRecords,
        store.storedReceipts,
      );
      const record = buildWaiterClosingRecord(waiterDay, closingNote, sheet);
      setWaiterClosings((prev) => {
        const without = prev.filter((row) => row.id !== record.id);
        return [record, ...without];
      });
      setClosingNote("");
      showSuccess(t("Daily closing saved.", "ዕለታዊ መዝጊያ ተቀምጧል።"));
    } finally {
      setClosingBusy(false);
    }
  }

  function openBillTransfer() {
    setTransferTo(otherWaiters[0] ?? "");
    setTransferSelectedIds(new Set(openBills.map((order) => order.id)));
    setTransferOpen(true);
  }

  function toggleTransferOrder(orderId: string) {
    setTransferSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) next.delete(orderId);
      else next.add(orderId);
      return next;
    });
  }

  function submitBillTransfer() {
    if (!transferTo.trim()) {
      showError(t("Select a waiter.", "አስተናጋጅ ይምረጡ።"));
      return;
    }
    const selected = [...transferSelectedIds];
    if (selected.length === 0) {
      showError(t("Select at least one bill.", "ቢያንስ አንድ ሂሳብ ይምረጡ።"));
      return;
    }
    setTransferBusy(true);
    try {
      const result = store.requestWaiterBillTransfer(user.name, transferTo, user.name, selected);
      if (!result.ok) {
        showError(result.error ?? t("Could not request transfer.", "ማስተላለፍ መጠየቅ አልተቻለም።"));
        return;
      }
      showSuccess(
        t(
          `${result.requested} bill(s) sent for cashier/manager approval.`,
          `${result.requested} ሂሳብ ለካሸር/ሥራ አስኪያጅ ማፅደቂያ ተልኳል።`,
        ),
      );
      setTransferOpen(false);
    } finally {
      setTransferBusy(false);
    }
  }

  function openReturn(order: Order) {
    if (!canRequestReturnOrder(order)) return;
    setReturnOrder(order);
    setReturnReason("");
  }

  function submitReturn() {
    if (!user || !returnOrder) return;
    if (!returnReason.trim()) {
      showError(t("Enter a return reason.", "የመልስ ምክንያት ያስገቡ።"));
      return;
    }
    setReturnBusy(true);
    try {
      const returnLines = returnOrder.items.map((line, index) => ({ index, qty: line.qty }));
      store.requestReturnOrder(returnOrder.id, user.name, returnReason.trim(), returnLines);
      showSuccess(t("Return request sent to manager.", "የመልስ ጥያቄ ለሥራ አስኪያጅ ተልኳል።"));
      setReturnOrder(null);
      setReturnReason("");
    } finally {
      setReturnBusy(false);
    }
  }

  const openBillCount = openBills.length;

  return (
    <div className="mx-auto min-w-0 max-w-6xl space-y-3 pb-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-semibold leading-tight tracking-normal">{firstName}</h1>
          <p className="text-xs text-muted-foreground">{user.branch}</p>
        </div>
        <MoneyVisibilityToggle hidden={hideMoney} onToggle={toggleHideMoney} t={t} className="!w-auto shrink-0" />
      </div>

      {/* Mobile: one column. Large screens: actions left, bills + end of shift right. */}
      <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
      <div className="min-w-0 space-y-3">
      <div className="rounded-2xl border border-ember/30 bg-ember/10 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">{t("Gross amount", "ጠቅላላ መጠን")}</span>
          {closedToday ? <Chip tone="teff">{t("Day closed", "ቀኑ ተዘግቷል")}</Chip> : null}
        </div>
        <div className="mt-1 break-words font-mono text-3xl font-semibold leading-tight">
          {money(waiterDay.openBillValue)}
        </div>
        <div className="mt-3 flex items-start justify-between gap-2 border-t border-ember/20 pt-3">
          <div className="min-w-0">
            <div className="text-xs font-medium text-muted-foreground">{t("Today's sales", "የዛሬ ሽያጭ")}</div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              {waiterDay.collectedReceipts} {t("paid bills", "የተከፈሉ ሂሳቦች")}
            </div>
          </div>
          <span className="break-words font-mono text-lg font-semibold">{money(waiterDay.collectedSales)}</span>
        </div>
        <button
          type="button"
          onClick={() => setClosingBillOpen(true)}
          className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-ember/40 bg-card text-sm font-semibold text-ember transition hover:bg-ember/5 active:scale-[0.99]"
        >
          <Icons.FileText className="size-4" />
          {t("Day sales sheet", "የቀን ሽያጭ ሉህ")}
        </button>
      </div>

      <Link
        to="/app/pos"
        search={EMPTY_POS_SEARCH}
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ember px-4 text-base font-semibold text-ember-foreground shadow-[var(--shadow-glow)] transition active:scale-[0.99]"
      >
        <Icons.PlusCircle className="size-5" />
        {t("New order", "አዲስ ትዕዛዝ")}
      </Link>

      <div className="grid grid-cols-2 gap-2">
        <Link
          to="/app/pos"
          search={EMPTY_POS_SEARCH}
          className="rounded-2xl border border-border bg-card p-3 transition hover:bg-surface-2 active:scale-[0.99]"
        >
          <div className="text-[11px] text-muted-foreground">{t("Open bills", "ክፍት ሂሳቦች")}</div>
          <div className="mt-1 font-display text-2xl font-semibold leading-none">{openBillCount}</div>
        </Link>
        <Link
          to="/app/orders"
          className={`rounded-2xl border p-3 transition hover:bg-surface-2 active:scale-[0.99] ${
            readyCount > 0 ? "border-teff/40 bg-teff/10" : "border-border bg-card"
          }`}
        >
          <div className="text-[11px] text-muted-foreground">{t("Ready to serve", "ለማቅረብ ዝግጁ")}</div>
          <div className={`mt-1 font-display text-2xl font-semibold leading-none ${readyCount > 0 ? "text-teff" : ""}`}>
            {readyCount}
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {quickLinks.map((link) => {
          const Icon = Icons[link.icon] as ComponentType<{ className?: string }>;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`relative flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-3 text-center transition hover:bg-surface-2 ${
                link.tone === "ember" ? "border-ember/30 bg-ember/10 text-ember" : "border-border bg-card"
              }`}
            >
              {link.badge ? (
                <span className="absolute right-1.5 top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ember px-1.5 text-[10px] font-semibold text-ember-foreground">
                  {link.badge}
                </span>
              ) : null}
              <Icon className="size-5" />
              <span className="text-[11px] font-medium leading-tight">{t(link.label, link.labelAm)}</span>
            </Link>
          );
        })}
      </div>

      </div>

      <div className="min-w-0 space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-4">
          <h2 className="font-display text-base font-semibold">{t("My open bills", "የእኔ ክፍት ሂሳቦች")}</h2>
          {openBillCount > 0 && otherWaiters.length > 0 ? (
            <button
              type="button"
              onClick={openBillTransfer}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-medium hover:bg-surface-2"
            >
              <Icons.ArrowRightLeft className="size-3.5" />
              {t("Transfer", "አስተላልፍ")}
            </button>
          ) : null}
        </div>
        <div className="divide-y divide-border">
          {openBills.slice(0, 8).map((order) => {
            const ready = order.stationTickets.some((ticket) => ticket.status === "READY");
            return (
              <div key={order.id} className="flex items-center gap-3 px-3 py-3 sm:px-4">
                <Link
                  to="/app/pos"
                  search={{ ...EMPTY_POS_SEARCH, orderId: order.id }}
                  className="flex min-w-0 flex-1 items-center gap-3 transition hover:opacity-90"
                >
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 font-display text-sm font-semibold">
                    {order.tableNumber}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{order.area}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                      {ready ? <Chip tone="teff">{t("Ready", "ዝግጁ")}</Chip> : null}
                      {order.returnRequestedBy ? <Chip tone="gold">{t("Return pending", "መልስ እየጠበቀ")}</Chip> : null}
                      {!ready && !order.returnRequestedBy ? <span className="font-mono">{order.orderNo}</span> : null}
                    </div>
                  </div>
                  <div className="shrink-0 font-mono text-sm font-semibold">{money(order.total)}</div>
                </Link>
                {canRequestReturnOrder(order) ? (
                  <button
                    type="button"
                    onClick={() => openReturn(order)}
                    aria-label={t("Return", "መልስ")}
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-border hover:bg-surface-2"
                  >
                    <Icons.RotateCcw className="size-4" />
                  </button>
                ) : null}
              </div>
            );
          })}
          {openBillCount === 0 && (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground sm:px-4">
              {t("No open bills.", "ክፍት ሂሳብ የለም።")}
            </div>
          )}
        </div>
        {openBillCount > 8 ? (
          <div className="border-t border-border p-2">
            <Link
              to="/app/orders"
              className="flex h-10 items-center justify-center rounded-lg text-sm font-medium text-ember hover:bg-ember/5"
            >
              {t("View all", "ሁሉንም ይመልከቱ")} ({openBillCount})
            </Link>
          </div>
        ) : null}
      </Card>

      {/* End of shift */}
      {closedToday && todayClosing ? (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-teff/30 bg-teff/10 p-3 text-sm">
          <span className="font-medium text-teff">{t("Your day is closed", "ቀንዎ ተዘግቷል")}</span>
          <span className="font-mono text-xs text-muted-foreground">
            {new Date(todayClosing.closedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
          </span>
        </div>
      ) : (
        <Card className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold">{t("End of shift", "የሽፍት መጨረሻ")}</h2>
            {openBillCount > 0 ? (
              <span className="text-xs text-muted-foreground">
                {t(`Settle or transfer ${openBillCount} bill(s) first`, `መጀመሪያ ${openBillCount} ሂሳብ(ዎች) ይክፈሉ ወይም ያስተላልፉ`)}
              </span>
            ) : null}
          </div>
          <input
            value={closingNote}
            onChange={(event) => setClosingNote(event.target.value)}
            placeholder={t("Optional note", "አማራጭ ማስታወሻ")}
            className="h-11 w-full rounded-xl border border-border bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
          <button
            type="button"
            onClick={submitWaiterClosing}
            disabled={closingBusy || openBillCount > 0}
            className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-ember px-3 text-sm font-semibold text-ember-foreground disabled:opacity-40"
          >
            <Icons.Lock className="size-4" />
            {t("Close my day", "ቀኔን ዝጋ")}
          </button>
        </Card>
      )}
      </div>
      </div>

      {transferOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm">
          <div className="surface-card w-full max-w-md space-y-4 !p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold">
                {t("Transfer open bills", "ክፍት ሂሳቦችን አስተላልፍ")}
              </h3>
              <button
                type="button"
                onClick={() => setTransferOpen(false)}
                className="grid size-8 place-items-center rounded-lg hover:bg-surface-2"
                aria-label={t("Close", "ዝጋ")}
              >
                <Icons.X className="size-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              {t(
                "This sends a transfer request to the cashier or manager. Bills stay with you until they approve.",
                "ይህ የማስተላለፊያ ጥያቄ ለካሸር ወይም ሥራ አስኪያጅ ይልካል። እስኪያፀድቁ ድረስ ሂሳቦቹ ከእርስዎ ጋር ይቆያሉ።",
              )}
            </p>
            <div className="text-sm">
              {t("From", "ከ")}: <span className="font-semibold">{user.name}</span>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">{t("To waiter", "ወደ አስተናጋጅ")}</label>
              <select
                value={transferTo}
                onChange={(event) => setTransferTo(event.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm"
              >
                {otherWaiters.length === 0 ? (
                  <option value="">{t("No other waiters", "ሌላ አስተናጋጅ የለም")}</option>
                ) : (
                  otherWaiters.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))
                )}
              </select>
            </div>
            <div className="max-h-48 space-y-1 overflow-y-auto rounded-xl border border-border p-2">
              {openBills.length === 0 ? (
                <div className="py-4 text-center text-sm text-muted-foreground">
                  {t("No open bills.", "ክፍት ሂሳብ የለም።")}
                </div>
              ) : (
                <>
                  <div className="mb-1 flex items-center justify-between gap-2 px-1">
                    <span className="text-xs text-muted-foreground">
                      {t("Select bills to transfer", "የሚተላለፉ ሂሳቦችን ይምረጡ")}
                    </span>
                    <button
                      type="button"
                      className="text-[11px] font-semibold text-ember"
                      onClick={() => {
                        if (transferSelectedIds.size === openBills.length) {
                          setTransferSelectedIds(new Set());
                        } else {
                          setTransferSelectedIds(new Set(openBills.map((order) => order.id)));
                        }
                      }}
                    >
                      {transferSelectedIds.size === openBills.length
                        ? t("Clear", "አጽዳ")
                        : t("Select all", "ሁሉንም ምረጥ")}
                    </button>
                  </div>
                  {openBills.map((order) => {
                    const checked = transferSelectedIds.has(order.id);
                    const pending = Boolean(order.waiterTransferRequestedTo);
                    return (
                      <label
                        key={order.id}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-2 ${
                          pending ? "opacity-60" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={pending}
                          onChange={() => toggleTransferOrder(order.id)}
                          className="size-4"
                        />
                        <span className="min-w-0 flex-1 truncate font-mono">
                          {order.orderNo} · {order.tableNumber}
                          {pending
                            ? ` · ${t("Pending", "እየጠበቀ")} → ${order.waiterTransferRequestedTo}`
                            : ""}
                        </span>
                        <span className="font-mono text-xs">{money(order.total)}</span>
                      </label>
                    );
                  })}
                </>
              )}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTransferOpen(false)}
                className="h-11 flex-1 rounded-xl border border-border text-sm font-medium hover:bg-surface-2"
              >
                {t("Cancel", "ሰርዝ")}
              </button>
              <button
                type="button"
                onClick={submitBillTransfer}
                disabled={transferBusy || !transferTo || transferSelectedIds.size === 0}
                className="h-11 flex-1 rounded-xl bg-ember text-sm font-semibold text-ember-foreground disabled:opacity-40"
              >
                {t("Request transfer", "ማስተላለፍ ጠይቅ")}
                {transferSelectedIds.size > 0 ? ` (${transferSelectedIds.size})` : ""}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {returnOrder ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm">
          <div className="surface-card w-full max-w-md space-y-4 !p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold">
                {t("Return order", "ትዕዛዝ መልስ")} · {returnOrder.orderNo}
              </h3>
              <button
                type="button"
                onClick={() => setReturnOrder(null)}
                className="grid size-8 place-items-center rounded-lg hover:bg-surface-2"
                aria-label={t("Close", "ዝጋ")}
              >
                <Icons.X className="size-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              {t(
                "This sends a return request to the manager. The bill stays until they approve.",
                "ይህ የመልስ ጥያቄ ለሥራ አስኪያጅ ይልካል። እስኪያፀድቁ ድረስ ሂሳቡ ይቆያል።",
              )}
            </p>
            <div>
              <label className="text-xs text-muted-foreground">{t("Reason", "ምክንያት")}</label>
              <textarea
                value={returnReason}
                onChange={(event) => setReturnReason(event.target.value)}
                rows={3}
                className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
                placeholder={t("Why is this order being returned?", "ይህ ትዕዛዝ ለምን ይመለሳል?")}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setReturnOrder(null)}
                className="h-11 flex-1 rounded-xl border border-border text-sm font-medium hover:bg-surface-2"
              >
                {t("Cancel", "ሰርዝ")}
              </button>
              <button
                type="button"
                onClick={submitReturn}
                disabled={returnBusy || !returnReason.trim()}
                className="h-11 flex-1 rounded-xl bg-ember text-sm font-semibold text-ember-foreground disabled:opacity-40"
              >
                {t("Request return", "መልስ ጠይቅ")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {closingBillOpen && modalSummary ? (
        <WaiterClosingBillModal
          restaurantName={store.restaurantProfile?.name ?? ""}
          branchName={user.branch}
          waiterName={user.name}
          summary={modalSummary}
          sheet={
            displaySheet ??
            buildWaiterClosingSheet(
              store.orders,
              user,
              waiterDay.date,
              sessionAfter,
              store.salesRecords,
              store.storedReceipts,
            )
          }
          frozen={sheetFrozen}
          hideMoney={hideMoney}
          onClose={() => setClosingBillOpen(false)}
        />
      ) : null}
    </div>
  );
}

import assert from "node:assert/strict";
import test from "node:test";
import type { Order } from "./demo-data.ts";
import {
  isOrderToday,
  parseOrderDayKey,
  filterOrdersForDashboardToday,
  matchesOpenBillDayScope,
  isOpenBillInCurrentServicePeriod,
  hasLiveBillBlockingSeat,
  mergeOrderPreferringSettlement,
  preferSettledOrder,
  buildOrderTimeline,
  orderLineClockLabel,
  remainingOrderItemsAfterSelection,
  resolveOrderLineSelections,
} from "./orders-ops.ts";

function order(partial: Partial<Order> & Pick<Order, "id" | "sentAt">): Order {
  return {
    id: partial.id,
    orderNo: partial.orderNo ?? partial.id,
    source: partial.source ?? "Dine-in",
    ref: partial.ref ?? partial.id,
    area: partial.area ?? "Hall",
    tableNumber: partial.tableNumber ?? "1",
    orderedByWaiter: partial.orderedByWaiter ?? "Waiter",
    waiter: partial.waiter ?? "Waiter",
    enteredByCashier: partial.enteredByCashier ?? "Cashier",
    items: partial.items ?? [],
    stationTickets: partial.stationTickets ?? [],
    sentAt: partial.sentAt,
    requestedAt: partial.requestedAt,
    createdAtIso: partial.createdAtIso,
    cashierAcceptedAt: partial.cashierAcceptedAt,
    status: partial.status ?? "NEW",
    paymentStatus: partial.paymentStatus ?? "Unpaid",
    openedMin: partial.openedMin ?? 0,
    total: partial.total ?? 100,
  };
}

test("parseOrderDayKey uses local calendar day from createdAtIso (not UTC)", () => {
  // 2026-09-12 01:30 Addis (UTC+3) == 2026-09-11T22:30:00.000Z
  const row = order({
    id: "o1",
    sentAt: "1:30 AM",
    createdAtIso: "2026-09-11T22:30:00.000Z",
  });
  assert.equal(parseOrderDayKey(row), "2026-09-12");
});

test("parseOrderDayKey keeps open day when receipt/payment is later", () => {
  const row = order({
    id: "cross",
    sentAt: "10:00 PM",
    createdAtIso: "2026-10-02T18:00:00+03:00",
    receiptGeneratedAt: "2026-10-03T01:15:00+03:00",
    paymentReceivedAt: "2026-10-03T01:20:00+03:00",
  });
  assert.equal(parseOrderDayKey(row), "2026-10-02");
});

test("parseOrderDayKey prefers business day over wrong payment.reportDate", () => {
  const row = order({
    id: "late-pay",
    sentAt: "9:00 PM",
    createdAtIso: "2026-10-01T20:00:00+03:00",
    payment: {
      totalAmount: 100,
      method: "Cash",
      collectedByWaiter: "Emebet",
      receivedByCashier: "Hanna",
      amountReceived: 100,
      changeAmount: 0,
      receiptNumber: "R-1",
      paymentReceivedAt: "2026-10-02T22:00:00+03:00",
      closedByCashier: "Hanna",
      closedAt: "2026-10-02T22:00:00+03:00",
      // Mistakenly stamped with cashier day — must not win over open day.
      reportDate: "2026-10-02",
    },
  });
  assert.equal(parseOrderDayKey(row), "2026-10-01");
});

test("isOrderToday does not treat clock-only sentAt as today", () => {
  const row = order({ id: "o2", sentAt: "10:00 AM" });
  assert.equal(parseOrderDayKey(row), null);
  assert.equal(isOrderToday(row, new Date("2026-09-12T12:00:00+03:00")), false);
});

test("isOrderToday matches local business today", () => {
  const row = order({
    id: "o3",
    sentAt: "10:00 AM",
    createdAtIso: "2026-09-12T07:00:00.000Z",
  });
  assert.equal(isOrderToday(row, new Date("2026-09-12T12:00:00+03:00")), true);
  assert.equal(isOrderToday(row, new Date("2026-09-11T12:00:00+03:00")), false);
});

test("filterOrdersForDashboardToday excludes past days and pre-closing orders", () => {
  const rows = [
    order({ id: "old", sentAt: "noon", createdAtIso: "2026-09-11T10:00:00.000Z" }),
    order({ id: "pre", sentAt: "morning", createdAtIso: "2026-09-12T06:00:00.000Z" }),
    order({ id: "post", sentAt: "afternoon", createdAtIso: "2026-09-12T14:00:00.000Z" }),
    order({ id: "nodate", sentAt: "9:00 AM" }),
  ];
  const today = filterOrdersForDashboardToday(rows, {
    now: new Date("2026-09-12T18:00:00+03:00"),
    periodStart: "2026-09-12T12:00:00.000Z",
  });
  assert.deepEqual(
    today.map((row) => row.id),
    ["post"],
  );
});

test("matchesOpenBillDayScope keeps today clean and parks prior/undated", async () => {
  const today = "2026-09-12";
  const live = order({ id: "live", sentAt: "noon", createdAtIso: "2026-09-12T10:00:00.000Z" });
  const old = order({ id: "old", sentAt: "noon", createdAtIso: "2026-09-11T10:00:00.000Z" });
  const undated = order({ id: "nodate", sentAt: "9:00 AM" });
  assert.equal(matchesOpenBillDayScope(live, "today", today), true);
  assert.equal(matchesOpenBillDayScope(old, "today", today), false);
  assert.equal(matchesOpenBillDayScope(undated, "today", today), false);
  assert.equal(matchesOpenBillDayScope(old, "prior", today), true);
  assert.equal(matchesOpenBillDayScope(undated, "prior", today), true);
  assert.equal(matchesOpenBillDayScope(live, "all", today), true);
});

test("open bills reset after cash-up so a new service period can start", () => {
  const today = "2026-09-12";
  const cashUpAt = "2026-09-12T12:00:00.000Z";
  const beforeClose = order({
    id: "pre",
    sentAt: "morning",
    createdAtIso: "2026-09-12T08:00:00.000Z",
  });
  const afterClose = order({
    id: "post",
    sentAt: "afternoon",
    createdAtIso: "2026-09-12T13:00:00.000Z",
  });
  const yesterday = order({
    id: "old",
    sentAt: "noon",
    createdAtIso: "2026-09-11T18:00:00.000Z",
  });
  assert.equal(
    isOpenBillInCurrentServicePeriod(beforeClose, { today, periodStart: cashUpAt }),
    false,
  );
  assert.equal(
    isOpenBillInCurrentServicePeriod(afterClose, { today, periodStart: cashUpAt }),
    true,
  );
  assert.equal(
    isOpenBillInCurrentServicePeriod(yesterday, { today, periodStart: cashUpAt }),
    false,
  );
  assert.equal(hasLiveBillBlockingSeat(beforeClose, today, cashUpAt), false);
  assert.equal(hasLiveBillBlockingSeat(afterClose, today, cashUpAt), true);
});

test("mergeOrderPreferringSettlement keeps added lines when a stale first-send arrives", () => {
  const original = order({
    id: "ord-1350",
    sentAt: "noon",
    status: "NEW",
    items: [{ menuItemId: "w", name: "0.5 Liter Water", qty: 1, station: "Main Bar", unitPrice: 60, done: false }],
    stationTickets: [{ id: "t1", station: "Main Bar", status: "NEW", sentAt: "noon", items: [] }],
    total: 60,
  });
  const withAdd = {
    ...original,
    items: [
      ...original.items,
      { menuItemId: "t", name: "Tea", qty: 1, station: "Coffee House", unitPrice: 40, done: false },
    ],
    stationTickets: [
      ...original.stationTickets,
      { id: "t2", station: "Coffee House", status: "NEW" as const, sentAt: "12:05", items: [] },
    ],
    total: 100,
  };
  const kept = mergeOrderPreferringSettlement(withAdd, original);
  assert.equal(kept.items.length, 2);
  assert.equal(kept.total, 100);
  const fromRemote = mergeOrderPreferringSettlement(original, withAdd);
  assert.equal(fromRemote.items.length, 2);
  assert.equal(fromRemote.total, 100);
});

test("mergeOrderPreferringSettlement keeps approved return/void reductions", () => {
  const open = order({
    id: "ord-ret",
    sentAt: "noon",
    status: "RECEIPT_GENERATED",
    paymentStatus: "Paid",
    items: [
      { menuItemId: "t", name: "Tibs", qty: 2, station: "Kitchen", unitPrice: 200, done: false },
      { menuItemId: "w", name: "Water", qty: 1, station: "Main Bar", unitPrice: 40, done: false },
    ],
    total: 440,
    returnRequestedBy: "Abebe",
  });
  const reduced = {
    ...open,
    items: [{ menuItemId: "w", name: "Water", qty: 1, station: "Main Bar" as const, unitPrice: 40, done: false }],
    total: 40,
    returnRequestedBy: undefined,
    returnRequestedLines: undefined,
    linesUpdatedAt: "2026-10-14T12:00:00.000Z",
  };
  const waiterView = mergeOrderPreferringSettlement(open, reduced);
  assert.equal(waiterView.items.length, 1);
  assert.equal(waiterView.total, 40);
  assert.equal(waiterView.returnRequestedBy, undefined);
  const staleEcho = mergeOrderPreferringSettlement(reduced, open);
  assert.equal(staleEcho.items.length, 1);
  assert.equal(staleEcho.total, 40);
});

test("order detail clock and timeline keep a later add-on stamp", () => {
  const created = "2026-10-12T18:40:00.000Z";
  const added = "2026-10-12T18:41:30.000Z";
  const row = order({
    id: "ord-1001",
    sentAt: "9:40 PM",
    createdAtIso: created,
    waiter: "Emebet",
    enteredByCashier: "Fasil",
    items: [
      {
        name: "0.5 Liter Water",
        qty: 1,
        station: "Main Bar",
        unitPrice: 60,
        sentAt: "9:40 PM",
        addedAt: created,
      },
      {
        name: "1 Liter Water",
        qty: 1,
        station: "Main Bar",
        unitPrice: 80,
        sentAt: "9:41 PM",
        addedAt: added,
      },
    ],
    stationTickets: [
      { id: "t1", station: "Main Bar", status: "NEW", sentAt: "9:40 PM", items: [] },
      { id: "t2", station: "Main Bar", status: "NEW", sentAt: "9:41 PM", items: [] },
    ],
  });
  assert.equal(orderLineClockLabel(row.items[0], row), "9:40 PM");
  assert.equal(orderLineClockLabel(row.items[1], row), "9:41 PM");
  const labels = buildOrderTimeline(row).map((event) => event.label);
  assert.ok(labels.some((label) => label.includes("1 Liter Water")));
  assert.ok(!labels.some((label) => label.includes("Items added") && label.includes("0.5 Liter Water")));
});

test("preferSettledOrder does not reopen a closed bill from a stale unpaid row", () => {
  const closed = order({
    id: "bill",
    sentAt: "noon",
    status: "CLOSED",
    paymentStatus: "Paid",
  });
  const staleUnpaid = order({
    id: "bill",
    sentAt: "noon",
    status: "RECEIPT_GENERATED",
    paymentStatus: "Unpaid",
  });
  const kept = preferSettledOrder(closed, staleUnpaid);
  assert.equal(kept.status, "CLOSED");
  assert.equal(kept.paymentStatus, "Paid");
  const upgraded = preferSettledOrder(staleUnpaid, closed);
  assert.equal(upgraded.status, "CLOSED");
  assert.equal(upgraded.paymentStatus, "Paid");
});

test("resolveOrderLineSelections keeps only picked item qty", () => {
  const items = [
    { name: "Tibs", qty: 2 },
    { name: "Water", qty: 3 },
  ];
  const selected = resolveOrderLineSelections(items, { lines: [{ index: 1, qty: 1 }] });
  assert.equal(selected.length, 1);
  assert.equal(selected[0]?.name ?? selected[0]?.line.name, "Water");
  assert.equal(selected[0]?.qty, 1);
});

test("remainingOrderItemsAfterSelection voids one item and leaves the rest", () => {
  const items = [
    { name: "Tibs", qty: 2 },
    { name: "Water", qty: 1 },
  ];
  const remaining = remainingOrderItemsAfterSelection(items, [{ index: 0, qty: 1 }]);
  assert.equal(remaining.length, 2);
  assert.equal(remaining[0]?.qty, 1);
  assert.equal(remaining[0]?.name, "Tibs");
  assert.equal(remaining[1]?.name, "Water");
});

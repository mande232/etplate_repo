import assert from "node:assert/strict";
import test from "node:test";
import type { Order, OrderLine } from "./demo-data.ts";
import {
  buildOrdersByStatusReport,
  operationalLifecycle,
  operationalPaymentLabel,
} from "./orders-by-status-report.ts";
function filters(partial: Record<string, string> = {}) {
  return {
    preset: "custom" as const,
    fromDate: "2026-10-02",
    toDate: "2026-10-02",
    branch: "All",
    shift: "All",
    cashier: "All",
    waiter: "All",
    department: "All",
    station: "All",
    area: "All",
    table: "All",
    category: "All",
    paymentMethod: "All",
    paymentStatus: "All",
    orderStatus: "All",
    inventoryLocation: "All",
    search: "",
    ...partial,
  };
}

function line(name: string, qty = 1, price = 100): OrderLine {
  return { name, qty, done: false, station: "Kitchen", unitPrice: price };
}

function order(partial: Partial<Order> & Pick<Order, "id" | "orderNo" | "status" | "paymentStatus">): Order {
  const items = partial.items ?? [line("Tibs", 2, 350)];
  return {
    source: "Dine-in",
    ref: "Main Hall 1",
    area: "Main Hall",
    tableNumber: "1",
    orderedByWaiter: "Emebet",
    waiter: "Emebet",
    enteredByCashier: "Hanna",
    server: "Emebet",
    stationTickets: [],
    sentAt: "8:00 PM",
    openedMin: 0,
    total: items.reduce((sum, item) => sum + (item.unitPrice ?? 0) * item.qty, 0),
    createdAtIso: "2026-09-22T17:00:00.000Z",
    items,
    ...partial,
  };
}

test("operational labels map NEW to Open and separate payment", () => {
  const open = order({ id: "1", orderNo: "ORD-1", status: "NEW", paymentStatus: "Unpaid" });
  const receipt = order({
    id: "2",
    orderNo: "ORD-2",
    status: "RECEIPT_GENERATED",
    paymentStatus: "Unpaid",
    receiptGeneratedAt: "2026-09-22T18:00:00.000Z",
  });
  assert.equal(operationalLifecycle(open), "Open");
  assert.equal(operationalLifecycle(receipt), "Receipt Generated");
  assert.equal(operationalPaymentLabel(open), "Unpaid");
});

test("buildOrdersByStatusReport prioritizes open unpaid and tracks outstanding", () => {
  const openUnpaid = order({
    id: "o1",
    orderNo: "ORD-1680",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-09-22T17:42:00.000Z",
    items: [line("Habesha", 4, 120)],
  });
  const closedPaid = order({
    id: "o2",
    orderNo: "ORD-1600",
    status: "CLOSED",
    paymentStatus: "Paid",
    createdAtIso: "2026-09-22T12:00:00.000Z",
    paymentReceivedAt: "2026-09-22T12:10:00.000Z",
    receipt: {
      receiptNumber: "R1",
      generatedAt: "2026-09-22T12:05:00.000Z",
      generatedBy: "Hanna",
      restaurantName: "Test",
      branchName: "HQ",
      subtotal: 600,
      vat: 0,
      vatRate: 0,
      serviceChargeEnabled: false,
      serviceCharge: 0,
      grandTotal: 600,
      printCount: 1,
    },
    payment: {
      method: "Cash",
      amountDue: 600,
      amountReceived: 600,
      changeDue: 0,
      receiptNumber: "R1",
      receivedByCashier: "Hanna",
      paymentReceivedAt: "2026-09-22T12:10:00.000Z",
      closedAt: "2026-09-22T12:10:00.000Z",
    },
    items: [line("Coffee", 4, 150)],
  });

  const report = buildOrdersByStatusReport({
    orders: [closedPaid, openUnpaid],
    filters: {
      ...filters({
        fromDate: "2026-09-22",
        toDate: "2026-09-22",
      }),
    },
  });

  assert.equal(report.orders[0]?.orderNo, "ORD-1680");
  assert.equal(report.openCount, 1);
  assert.equal(report.closedCount, 1);
  assert.ok(report.outstanding >= 480);
  assert.equal(report.lifecycleCounts.Open, 1);
  assert.equal(report.byWaiter[0]?.waiter, "Emebet");
});

test("buildOrdersByStatusReport attributes an order to one business day only", () => {
  // Opened yesterday; cashier/receipt activity today must not move it into Today.
  const priorDay = order({
    id: "old-1",
    orderNo: "ORD-1427",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-10-03T14:00:00+03:00",
    cashierAcceptedAt: "2026-10-04T10:26:00+03:00",
    receiptGeneratedAt: "2026-10-04T10:30:00+03:00",
    items: [line("Water", 1, 2000)],
  });
  const todayOrder = order({
    id: "new-1",
    orderNo: "ORD-1793",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-10-04T10:31:00+03:00",
    items: [line("Beer", 1, 1200)],
  });

  const today = buildOrdersByStatusReport({
    orders: [priorDay, todayOrder],
    filters: filters({ fromDate: "2026-10-04", toDate: "2026-10-04" }),
  });
  const yesterday = buildOrdersByStatusReport({
    orders: [priorDay, todayOrder],
    filters: filters({ fromDate: "2026-10-03", toDate: "2026-10-03" }),
  });

  assert.equal(today.totalOrders, 1);
  assert.equal(today.orders[0]?.orderNo, "ORD-1793");
  assert.equal(yesterday.totalOrders, 1);
  assert.equal(yesterday.orders[0]?.orderNo, "ORD-1427");
});

test("buildOrdersByStatusReport excludes cancelled orders from total value", () => {
  const openUnpaid = order({
    id: "o1",
    orderNo: "ORD-1",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-09-22T17:00:00.000Z",
    items: [line("Water", 1, 60)],
  });
  const cancelled = order({
    id: "o2",
    orderNo: "ORD-2",
    status: "CANCELLED",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-09-22T17:05:00.000Z",
    items: [line("Beer", 1, 120)],
  });

  const report = buildOrdersByStatusReport({
    orders: [openUnpaid, cancelled],
    filters: filters({ fromDate: "2026-09-22", toDate: "2026-09-22" }),
  });

  assert.equal(report.totalOrders, 1);
  assert.equal(report.openCount, 1);
  assert.equal(report.lifecycleCounts.Cancelled, 1);
  assert.equal(report.totalValue, 60);
  assert.equal(report.outstanding, 60);
  assert.equal(report.byWaiter[0]?.sales, 60);
});

test("buildOrdersByStatusReport KPIs equal operational row sums", () => {
  const openUnpaid = order({
    id: "o1",
    orderNo: "ORD-A",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-10-02T10:00:00+03:00",
    items: [line("Water", 1, 300)],
  });
  const closedPaid = order({
    id: "o2",
    orderNo: "ORD-B",
    status: "CLOSED",
    paymentStatus: "Paid",
    createdAtIso: "2026-10-02T11:00:00+03:00",
    payment: {
      totalAmount: 500,
      method: "Cash",
      collectedByWaiter: "Emebet",
      receivedByCashier: "Hanna",
      amountReceived: 500,
      changeAmount: 0,
      receiptNumber: "R-B",
      paymentReceivedAt: "2026-10-02T12:00:00+03:00",
      closedByCashier: "Hanna",
      closedAt: "2026-10-02T12:00:00+03:00",
      reportDate: "2026-10-02",
    },
    receipt: {
      receiptNumber: "R-B",
      generatedAt: "2026-10-02T11:30:00+03:00",
      generatedBy: "Hanna",
      restaurantName: "Test",
      branchName: "HQ",
      subtotal: 500,
      vat: 0,
      vatRate: 0,
      serviceChargeEnabled: false,
      serviceCharge: 0,
      discount: 0,
      grandTotal: 500,
      paymentStatus: "Paid",
      orderStatusAtGeneration: "RECEIPT_GENERATED",
      printCount: 1,
    },
    items: [line("Beer", 1, 500)],
  });

  const report = buildOrdersByStatusReport({
    orders: [openUnpaid, closedPaid],
    filters: filters({ fromDate: "2026-10-02", toDate: "2026-10-02" }),
  });

  assert.equal(report.totalOrders, 2);
  assert.equal(report.openCount, 1);
  assert.equal(report.closedCount, 1);
  assert.equal(report.totalValue, 800);
  assert.equal(report.outstanding, 300);
  const paidSum = report.orders.reduce((sum, row) => sum + row.paid, 0);
  const balanceSum = report.orders.reduce((sum, row) => sum + row.balance, 0);
  assert.equal(paidSum + balanceSum, report.totalValue);
});

test("buildOrdersByStatusReport keeps late-paid prior-day bill off Oct 2", () => {
  const priorOpenedLatePaid = order({
    id: "o-prior",
    orderNo: "ORD-PRIOR",
    status: "CLOSED",
    paymentStatus: "Paid",
    createdAtIso: "2026-10-01T19:00:00+03:00",
    payment: {
      totalAmount: 420,
      method: "Cash",
      collectedByWaiter: "Emebet",
      receivedByCashier: "Hanna",
      amountReceived: 420,
      changeAmount: 0,
      receiptNumber: "R-P",
      paymentReceivedAt: "2026-10-02T21:00:00+03:00",
      closedByCashier: "Hanna",
      closedAt: "2026-10-02T21:00:00+03:00",
      reportDate: "2026-10-02",
    },
    receipt: {
      receiptNumber: "R-P",
      generatedAt: "2026-10-01T20:00:00+03:00",
      generatedBy: "Hanna",
      restaurantName: "Test",
      branchName: "HQ",
      subtotal: 420,
      vat: 0,
      vatRate: 0,
      serviceChargeEnabled: false,
      serviceCharge: 0,
      discount: 0,
      grandTotal: 420,
      paymentStatus: "Paid",
      orderStatusAtGeneration: "RECEIPT_GENERATED",
      printCount: 1,
    },
    items: [line("Beer", 1, 420)],
  });
  const fridayOpen = order({
    id: "o-fri",
    orderNo: "ORD-FRI",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-10-02T08:25:00+03:00",
    items: [line("Platter", 1, 7770)],
  });

  const friday = buildOrdersByStatusReport({
    orders: [priorOpenedLatePaid, fridayOpen],
    filters: filters({ fromDate: "2026-10-02", toDate: "2026-10-02" }),
  });

  assert.equal(friday.totalOrders, 1);
  assert.equal(friday.orders[0]?.orderNo, "ORD-FRI");
  assert.equal(friday.totalValue, 7770);
  assert.equal(friday.outstanding, 7770);
});

test("buildOrdersByStatusReport groups orders by station", () => {
  const mixed = order({
    id: "mix",
    orderNo: "ORD-MIX",
    status: "NEW",
    paymentStatus: "Unpaid",
    createdAtIso: "2026-10-02T10:00:00+03:00",
    items: [
      { name: "Tibs", qty: 1, done: false, station: "Kitchen", unitPrice: 400 },
      { name: "Beer", qty: 2, done: false, station: "Main Bar", unitPrice: 120 },
    ],
  });
  const kitchenOnly = order({
    id: "kit",
    orderNo: "ORD-KIT",
    status: "CLOSED",
    paymentStatus: "Paid",
    createdAtIso: "2026-10-02T11:00:00+03:00",
    items: [{ name: "Platter", qty: 1, done: false, station: "Kitchen", unitPrice: 800 }],
    receipt: {
      receiptNumber: "R-K",
      generatedAt: "2026-10-02T11:10:00+03:00",
      generatedBy: "Hanna",
      restaurantName: "Test",
      branchName: "HQ",
      subtotal: 800,
      vat: 0,
      vatRate: 0,
      serviceChargeEnabled: false,
      serviceCharge: 0,
      grandTotal: 800,
      printCount: 1,
    },
    payment: {
      method: "Cash",
      amountDue: 800,
      amountReceived: 800,
      changeDue: 0,
      receiptNumber: "R-K",
      receivedByCashier: "Hanna",
      paymentReceivedAt: "2026-10-02T11:15:00+03:00",
      closedAt: "2026-10-02T11:15:00+03:00",
    },
  });

  const report = buildOrdersByStatusReport({
    orders: [mixed, kitchenOnly],
    filters: filters({ fromDate: "2026-10-02", toDate: "2026-10-02" }),
  });

  const kitchen = report.byStation.find((row) => row.station === "Kitchen");
  const bar = report.byStation.find((row) => row.station === "Main Bar");
  assert.equal(kitchen?.totalOrders, 2);
  assert.equal(kitchen?.openOrders, 1);
  assert.equal(kitchen?.sales, 1200);
  assert.equal(bar?.totalOrders, 1);
  assert.equal(bar?.sales, 240);

  const kitchenOnlyReport = buildOrdersByStatusReport({
    orders: [mixed, kitchenOnly],
    filters: filters({ fromDate: "2026-10-02", toDate: "2026-10-02" }),
    stationFilter: "Main Bar",
  });
  assert.equal(kitchenOnlyReport.orders.length, 1);
  assert.equal(kitchenOnlyReport.orders[0]?.orderNo, "ORD-MIX");

  const kitchenItems = report.items.filter((row) => row.station === "Kitchen");
  const barItems = report.items.filter((row) => row.station === "Main Bar");
  assert.equal(kitchenItems.find((row) => row.product === "Tibs")?.qty, 1);
  assert.equal(kitchenItems.find((row) => row.product === "Tibs")?.sales, 400);
  assert.equal(kitchenItems.find((row) => row.product === "Platter")?.sales, 800);
  assert.equal(barItems[0]?.product, "Beer");
  assert.equal(barItems[0]?.qty, 2);
  assert.equal(barItems[0]?.sales, 240);
  assert.equal(barItems[0]?.category, "Uncategorized");
  assert.equal(report.itemsSoldQty, 4);
  assert.equal(report.itemsSales, 1440);
});

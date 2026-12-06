import assert from "node:assert/strict";
import test from "node:test";
import type { Order, SalesRecord } from "./demo-data.ts";
import type { StoredReceipt } from "./stored-receipts.ts";
import { buildWaiterClosingSheet, isVoidedClosingOrder, summarizeWaiterDay, waiterDayOpenBills } from "./waiter-ops.ts";
import { openBillsOwnedByWaiter } from "./waiter-bill-transfer.ts";

function sale(partial: Partial<SalesRecord> & Pick<SalesRecord, "date" | "time" | "revenue" | "waiter">): SalesRecord {
  return {
    id: partial.id ?? `sale-${partial.date}-${partial.time}`,
    date: partial.date,
    month: partial.date.slice(0, 7),
    time: partial.time,
    receiptNumber: partial.receiptNumber ?? `R-${partial.date}`,
    productName: partial.productName ?? "Item",
    category: partial.category ?? "Food",
    station: partial.station ?? "Kitchen",
    qty: partial.qty ?? 1,
    unitPrice: partial.unitPrice ?? partial.revenue,
    unitCost: partial.unitCost ?? 0,
    revenue: partial.revenue,
    expense: partial.expense ?? 0,
    profit: partial.profit ?? partial.revenue,
    area: partial.area ?? "Hall",
    tableNumber: partial.tableNumber ?? "1",
    waiter: partial.waiter,
    cashier: partial.cashier ?? "Cashier",
    paymentMethod: partial.paymentMethod ?? "Cash",
  };
}

test("waiter collected sales reset after branch cash-up cutoff", () => {
  const sales = [
    sale({
      date: "2026-09-14",
      time: "2026-09-14T08:00:00.000Z",
      revenue: 200,
      waiter: "Abebe",
    }),
    sale({
      date: "2026-09-14",
      time: "2026-09-14T14:00:00.000Z",
      revenue: 75,
      waiter: "Abebe",
    }),
  ];
  const summary = summarizeWaiterDay(
    [],
    sales,
    "Abebe",
    "2026-09-14",
    "2026-09-14T12:00:00.000Z",
  );
  assert.equal(summary.collectedSales, 75);
  assert.equal(summary.collectedReceipts, 1);
});

test("waiter collected sales drop clock-time rows before cash-up", () => {
  const sales = [
    sale({ date: "2026-09-14", time: "09:30", revenue: 120, waiter: "Abebe" }),
    sale({ date: "2026-09-14", time: "15:10", revenue: 40, waiter: "Abebe" }),
  ];
  const summary = summarizeWaiterDay(
    [],
    sales,
    "Abebe",
    "2026-09-14",
    "2026-09-14T12:00:00.000Z",
  );
  assert.equal(summary.collectedSales, 40);
});

function openBill(partial: Partial<Order> & Pick<Order, "id" | "createdAtIso">): Order {
  return {
    orderNo: partial.id.toUpperCase(),
    source: "Dine-in",
    ref: "Main Hall 1",
    area: "Main Hall",
    tableNumber: "1",
    orderedByWaiter: "Abebe",
    waiter: "Abebe",
    enteredByCashier: "Cashier",
    items: [],
    stationTickets: [],
    sentAt: partial.createdAtIso,
    openedMin: 0,
    paymentStatus: "Unpaid",
    total: 80,
    status: "NEW",
    ...partial,
  };
}

test("waiter open bills reset after cashier cash-up", () => {
  const orders = [
    openBill({ id: "old-bill", createdAtIso: "2026-09-13T18:00:00.000Z" }),
    openBill({ id: "new-bill", createdAtIso: "2026-09-14T13:00:00.000Z", tableNumber: "4" }),
  ];
  const summary = summarizeWaiterDay(orders, [], "Abebe", "2026-09-14", "2026-09-14T12:00:00.000Z");
  assert.equal(summary.openBills, 1);
  assert.equal(summary.openBillValue, 80);
});

test("open bills keep server timestamps (\"2026-12-06 07:24:31+00\", clock \"10:25 AM\") after a cash-up", () => {
  // The API sends Postgres-style created_at (space, "+00") and a 12-hour clock in sentAt.
  const bill = openBill({
    id: "pg-bill",
    createdAtIso: "2026-12-06 07:24:31.541306+00",
    sentAt: "10:25 AM",
  });
  assert.equal(waiterDayOpenBills([bill], "Abebe", "2026-12-06", "2026-12-06T04:54:23.857Z").length, 1);
  assert.equal(waiterDayOpenBills([bill], "Abebe", "2026-12-06", "2026-12-06T08:00:00.000Z").length, 0);
  // Only a 12-hour clock: still a valid time, so a morning cash-up does not hide it.
  const clockOnly = openBill({ id: "clock-bill", createdAtIso: undefined, sentAt: "11:59 PM" });
  assert.equal(openBillsOwnedByWaiter([clockOnly], "Abebe", { afterIso: new Date(new Date().setHours(1, 0, 0, 0)).toISOString() }).length, 1);
});

for (const cutoff of [undefined, "2026-12-01T12:00:00.000Z"]) {
  test(`waiter dashboard excludes yesterday's bills with ${cutoff ? "an old" : "no"} cash-up`, () => {
    const orders = [
      openBill({ id: "yesterday-1", createdAtIso: "2026-12-02T13:00:00.000Z", total: 7445 }),
      openBill({ id: "yesterday-2", createdAtIso: "2026-12-02T14:00:00.000Z", total: 86565 }),
      openBill({ id: "today", createdAtIso: "2026-12-03T10:00:00.000Z", total: 50 }),
    ];
    const summary = summarizeWaiterDay(orders, [], "Abebe", "2026-12-03", cutoff);
    assert.equal(summary.openBills, 1);
    assert.equal(summary.openBillValue, 50);
    assert.equal(summary.ordersCreated, 1);
    assert.equal(summary.grossSales, 50);
    assert.equal(summary.collectedSales, 0);
    assert.deepEqual(waiterDayOpenBills(orders, "Abebe", "2026-12-03", cutoff).map((row) => row.id), ["today"]);
    const sheet = buildWaiterClosingSheet(orders, "Abebe", "2026-12-03", cutoff);
    assert.deepEqual(sheet.orders.map((row) => row.id), ["today"]);
    assert.equal(sheet.tables.reduce((sum, row) => sum + row.total, 0), 50);
    // Hiding old bills on the dashboard must not erase them from operational records.
    assert.equal(openBillsOwnedByWaiter(orders, "Abebe").length, 3);
  });
}

test("day sheet excludes yesterday's bills when today's paid sales are present", () => {
  const orders = [openBill({ id: "yesterday", createdAtIso: "2026-12-02T14:00:00.000Z" })];
  const sales = [
    sale({ date: "2026-12-02", time: "14:00", revenue: 900, waiter: "Abebe" }),
    sale({ date: "2026-12-03", time: "14:00", revenue: 100, waiter: "Abebe" }),
  ];
  const summary = summarizeWaiterDay(orders, sales, "Abebe", "2026-12-03");
  assert.equal(summary.openBills, 0);
  assert.equal(summary.openBillValue, 0);
  assert.equal(summary.collectedSales, 100);
  const sheet = buildWaiterClosingSheet(orders, "Abebe", "2026-12-03", undefined, sales);
  assert.equal(sheet.orders.length, 1);
  assert.equal(sheet.orders[0].status, "CLOSED");
  assert.equal(sheet.tables.reduce((sum, row) => sum + row.total, 0), 100);
});

test("dashboard day change drops all of the previous day's bills", () => {
  const orders = [openBill({ id: "bill", createdAtIso: "2026-12-03T14:00:00.000Z" })];
  assert.equal(waiterDayOpenBills(orders, "Abebe", "2026-12-03").length, 1);
  assert.equal(waiterDayOpenBills(orders, "Abebe", "2026-12-04").length, 0);
  assert.equal(buildWaiterClosingSheet(orders, "Abebe", "2026-12-04").orders.length, 0);
});

test("waiter collected sales drop after approved return deduction", () => {
  const sales = [
    sale({
      id: "sr-ord-9-0",
      date: "2026-09-14",
      time: "2026-09-14T14:00:00.000Z",
      revenue: 0,
      qty: 0,
      waiter: "Abebe",
    }),
    sale({
      date: "2026-09-14",
      time: "2026-09-14T15:00:00.000Z",
      revenue: 55,
      qty: 1,
      waiter: "Abebe",
    }),
  ];
  sales[0].orderId = "ord-9";
  const summary = summarizeWaiterDay([], sales, "Abebe", "2026-09-14", "2026-09-14T12:00:00.000Z");
  assert.equal(summary.collectedSales, 55);
  assert.equal(summary.collectedReceipts, 1);
});

function voidSlip(
  partial: Partial<StoredReceipt> & Pick<StoredReceipt, "id" | "orderId">,
  status = "NEW",
): StoredReceipt {
  const at = "2026-09-14T14:30:00.000Z";
  return {
    orderNo: partial.orderId.toUpperCase(),
    ref: "Main Hall 1",
    area: "Main Hall",
    tableNumber: "1",
    waiter: "Abebe",
    items: [{ name: "Tibs", qty: 1, unitPrice: 30, station: "Kitchen" }],
    receipt: {
      receiptNumber: `VOID-${partial.orderId}-1`,
      generatedAt: at,
      generatedBy: "Manager",
      restaurantName: "",
      branchName: "",
      subtotal: 30,
      vat: 0,
      vatRate: 0,
      serviceChargeEnabled: false,
      serviceCharge: 0,
      discount: 0,
      grandTotal: 30,
      paymentStatus: "Unpaid",
      orderStatusAtGeneration: status as StoredReceipt["receipt"]["orderStatusAtGeneration"],
      printCount: 0,
    },
    paymentStatus: "Unpaid",
    returnReason: "Void: wrong item",
    storedAt: at,
    updatedAt: at,
    ...partial,
  };
}

test("day sheet lists cancelled orders and partial voids but keeps them out of sales", () => {
  const paid = sale({
    date: "2026-09-14",
    time: "2026-09-14T13:00:00.000Z",
    revenue: 100,
    waiter: "Abebe",
  });
  paid.orderId = "paid-1";
  const cancelled = openBill({
    id: "cxl-1",
    createdAtIso: "2026-09-14T13:10:00.000Z",
    status: "CANCELLED",
    cancelledAt: "2026-09-14T13:20:00.000Z",
    tableNumber: "2",
    total: 50,
    items: [],
  });
  const stillOpen = openBill({
    id: "open-1",
    createdAtIso: "2026-09-14T13:15:00.000Z",
    tableNumber: "3",
  });
  const slips = [
    voidSlip({ id: "VOID-open-1", orderId: "open-1" }),
    // Full-cancel slip for an order already listed as CANCELLED: must not duplicate.
    voidSlip({ id: "VOID-cxl-1", orderId: "cxl-1" }, "CANCELLED"),
    // Another waiter's void is not ours.
    voidSlip({ id: "VOID-x", orderId: "x", waiter: "Kebede" }),
  ];

  const sheet = buildWaiterClosingSheet(
    [cancelled, stillOpen],
    "Abebe",
    "2026-09-14",
    undefined,
    [paid],
    slips,
  );
  const voided = sheet.orders.filter(isVoidedClosingOrder);
  assert.deepEqual(voided.map((row) => row.status).sort(), ["CANCELLED", "VOIDED"]);
  assert.equal(voided.find((row) => row.status === "VOIDED")?.total, 30);
  assert.equal(
    sheet.tables.reduce((sum, table) => sum + table.total, 0),
    100 + 80,
  );
  assert.ok(!sheet.tables.some((table) => table.tableNumber === "2"));
  assert.ok(!sheet.items.some((line) => line.name === "Tibs"));
});

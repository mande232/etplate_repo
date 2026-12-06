import assert from "node:assert/strict";
import test from "node:test";
import type { Order, OrderLine } from "./demo-data.ts";
import { mergeLines, mergeOrder3, sameValue, takeRemoteOrder } from "./order-merge.ts";

function line(lineId: string, partial: Partial<OrderLine> = {}): OrderLine {
  return {
    lineId,
    name: lineId,
    qty: 1,
    unitPrice: 100,
    station: "Kitchen",
    ...partial,
  } as OrderLine;
}

function order(partial: Partial<Order> = {}): Order {
  return {
    id: "o1",
    version: 1,
    orderNo: "ORD-1001",
    source: "Dine-in",
    ref: "T1",
    area: "Main",
    tableNumber: "1",
    orderedByWaiter: "Abebe",
    waiter: "Abebe",
    enteredByCashier: "",
    items: [line("tibs", { unitPrice: 450, qty: 2 })],
    stationTickets: [],
    sentAt: "10:00",
    status: "NEW",
    paymentStatus: "Unpaid",
    openedMin: 0,
    total: 900,
    ...partial,
  } as Order;
}

test("lines added on two devices are both kept, and totals add up", () => {
  const base = order();
  const waiterA = order({ items: [...base.items, line("shiro", { unitPrice: 200 })], total: 1100 });
  const waiterB = order({
    version: 2,
    items: [...base.items, line("beer", { unitPrice: 80, qty: 3 })],
    total: 1140,
  });
  const merged = mergeOrder3(base, waiterA, waiterB);
  assert.deepEqual(
    merged.items.map((l) => l.lineId),
    ["tibs", "beer", "shiro"],
  );
  assert.equal(merged.total, 1340);
  assert.equal(merged.version, 2, "the merge is based on the server's version");
});

test("a discount and an added line on different devices both survive", () => {
  const base = order();
  const cashier = order({ total: 800, managerAuthorizedChangesBy: "Sara" });
  const waiter = order({
    version: 2,
    items: [...base.items, line("shiro", { unitPrice: 200 })],
    total: 1100,
  });
  const merged = mergeOrder3(base, cashier, waiter);
  assert.equal(merged.items.length, 2);
  assert.equal(merged.managerAuthorizedChangesBy, "Sara");
  // Discounts live on the receipt; the order total is always the sum of its lines.
  assert.equal(merged.total, 1100);
});

test("an echo of this device's own added line is not counted twice", () => {
  // Waiter added 1 water (80) to a 1-water order; the server already has it.
  const water = (id: string) => line(id, { name: "1 Liter Water", unitPrice: 80 });
  const base = order({ items: [water("w1")], total: 80 });
  const local = order({ items: [water("w1"), water("w2")], total: 160 });
  const remote = order({ version: 2, items: [water("w1"), water("w2")], total: 160 });
  assert.equal(mergeOrder3(base, local, remote).total, 160);
});

test("a drifted stored total is corrected from the lines", () => {
  const water = (id: string) => line(id, { unitPrice: 80 });
  const base = order({ items: [water("w1")], total: 80 });
  const local = order({ items: [water("w1"), water("w2")], total: 160 });
  const remote = order({ version: 2, items: [water("w1")], total: 480 });
  assert.equal(mergeOrder3(base, local, remote).total, 160);
});

test("a kitchen status update and a waiter's new line merge per line", () => {
  const base = order();
  const kitchen = order({
    items: [line("tibs", { unitPrice: 450, qty: 2, readyAt: "10:12", done: true })],
  });
  const waiter = order({ version: 2, items: [...base.items, line("shiro")], total: 1000 });
  const merged = mergeOrder3(base, kitchen, waiter);
  assert.equal(merged.items[0]!.readyAt, "10:12");
  assert.equal(merged.items[0]!.done, true);
  assert.equal(merged.items[1]!.lineId, "shiro");
});

test("a line voided on one device stays removed", () => {
  const base = order({ items: [line("tibs"), line("shiro")] });
  const manager = order({ items: [line("tibs")] });
  const kitchen = order({ version: 2, items: [line("tibs"), line("shiro", { readyAt: "10:12" })] });
  assert.deepEqual(
    mergeOrder3(base, manager, kitchen).items.map((l) => l.lineId),
    ["tibs"],
  );
  // Same the other way round.
  assert.deepEqual(
    mergeOrder3(base, kitchen, { ...manager, version: 2 }).items.map((l) => l.lineId),
    ["tibs"],
  );
});

test("a stale copy never reopens a paid bill", () => {
  const base = order({ status: "RECEIPT_GENERATED" });
  const waiter = order({ status: "READY TO SERVE" });
  const cashier = order({ version: 2, status: "CLOSED", paymentStatus: "Paid" });
  const merged = mergeOrder3(base, waiter, cashier);
  assert.equal(merged.status, "CLOSED");
  assert.equal(merged.paymentStatus, "Paid");
});

test("a field only this device changed is kept; one only the server changed is taken", () => {
  const base = order();
  const local = order({ customerName: "Hana" });
  const remote = order({ version: 2, waiter: "Kebede" });
  const merged = mergeOrder3(base, local, remote);
  assert.equal(merged.customerName, "Hana");
  assert.equal(merged.waiter, "Kebede");
});

test("the server's order number always wins", () => {
  const base = order({ orderNo: "ORD-1001" });
  const local = order({ orderNo: "ORD-1001", customerName: "Hana" });
  const remote = order({ version: 2, orderNo: "ORD-1044" });
  assert.equal(mergeOrder3(base, local, remote).orderNo, "ORD-1044");
});

test("ticket lines merge like order lines", () => {
  const ticket = (items: OrderLine[], extra = {}) => ({
    id: "t1",
    station: "Kitchen",
    status: "NEW",
    sentAt: "10:00",
    items,
    ...extra,
  });
  const base = order({ stationTickets: [ticket([line("tibs")])] as Order["stationTickets"] });
  const local = order({
    stationTickets: [ticket([line("tibs")], { bonoPrinted: true })] as Order["stationTickets"],
  });
  const remote = order({
    version: 2,
    stationTickets: [ticket([line("tibs"), line("shiro")])] as Order["stationTickets"],
  });
  const [merged] = mergeOrder3(base, local, remote).stationTickets;
  assert.equal(merged!.bonoPrinted, true);
  assert.equal(merged!.items.length, 2);
});

test("lines without a lineId (older orders) match by item and time added", () => {
  const old = (name: string, qty = 1): OrderLine =>
    ({
      name,
      menuItemId: name,
      qty,
      addedAt: "2026-11-30T10:00:00Z",
      station: "Kitchen",
    }) as OrderLine;
  const merged = mergeLines([old("tibs")], [old("tibs", 2)], [old("tibs"), line("new")]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0]!.qty, 2);
});

test("without a base (edit from before versions) it falls back to the richer copy", () => {
  const local = order({ version: undefined, items: [line("tibs"), line("shiro")], total: 1000 });
  const remote = order({ version: 3 });
  const merged = mergeOrder3(undefined, local, remote);
  assert.equal(merged.items.length, 2);
  assert.equal(merged.version, 3);
});

test("takeRemoteOrder keeps fields the server does not store", () => {
  const current = order({ customerPhone: "0911" });
  const remote = order({ version: 2, status: "READY TO SERVE" });
  const next = takeRemoteOrder(current, remote);
  assert.equal(next.customerPhone, "0911");
  assert.equal(next.status, "READY TO SERVE");
});

test("sameValue treats null and undefined alike and compares deeply", () => {
  assert.ok(sameValue(null, undefined));
  assert.ok(sameValue({ a: [1, { b: null }] }, { a: [1, {}] }));
  assert.ok(!sameValue({ a: 1 }, { a: 2 }));
});

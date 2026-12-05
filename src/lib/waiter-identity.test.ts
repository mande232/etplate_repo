import assert from "node:assert/strict";
import test from "node:test";
import {
  assignedWaiterMatches,
  canonicalWaiterName,
  waiterCanAccessAssignedTable,
  waiterCannotUseTableReason,
} from "./waiter-identity.ts";

test("assignedWaiterMatches accepts exact name or email only", () => {
  assert.equal(assignedWaiterMatches("Hanna Tadesse", { name: "Hanna Tadesse" }), true);
  assert.equal(assignedWaiterMatches("  hanna   tadesse ", { name: "Hanna Tadesse" }), true);
  assert.equal(assignedWaiterMatches("hanna.tadesse@example.com", { email: "hanna.tadesse@example.com" }), true);
  assert.equal(assignedWaiterMatches("Hanna", { name: "Hanna Tadesse" }), false);
  assert.equal(assignedWaiterMatches("Hanna Tadesse", { name: "Hanna" }), false);
  assert.equal(assignedWaiterMatches("Hanna M Tadesse", { name: "Hanna Tadesse" }), false);
  assert.equal(assignedWaiterMatches("Other Waiter", { name: "Hanna Tadesse" }), false);
});

test("numbered staff with the same first name are different waiters", () => {
  assert.equal(assignedWaiterMatches("Fasika", { name: "Fasika 1" }), false);
  assert.equal(assignedWaiterMatches("Fasika 1", { name: "Fasika" }), false);
  assert.equal(assignedWaiterMatches("Fasika 1", { name: "Fasika 3" }), false);
  assert.equal(assignedWaiterMatches("Eden 2", { name: "Eden" }), false);
  assert.equal(assignedWaiterMatches("Fasika", { name: "Fasika 1", email: "fasika@example.com" }), false);
  assert.equal(assignedWaiterMatches("Fasika 1", { name: "Fasika 1" }), true);
});

test("canonicalWaiterName resolves to staff account name", () => {
  const waiters = [
    { name: "Hanna Tadesse", email: "hanna@example.com" },
    { name: "Abel Kebede", email: "abel@example.com" },
  ];
  assert.equal(canonicalWaiterName("hanna tadesse", waiters), "Hanna Tadesse");
  assert.equal(canonicalWaiterName("Hanna", waiters), "Hanna");
  assert.equal(
    canonicalWaiterName("Fasika 1", [{ name: "Fasika" }, { name: "Fasika 1" }]),
    "Fasika 1",
  );
  assert.equal(canonicalWaiterName("hanna@example.com", waiters), "Hanna Tadesse");
  assert.equal(canonicalWaiterName("Unknown", waiters), "Unknown");
});

test("waiterCanAccessAssignedTable requires assignment or own bill", () => {
  assert.equal(
    waiterCanAccessAssignedTable("Fasika", { area: "Main Hall", label: "5", server: "Fasika" }),
    true,
  );
  assert.equal(
    waiterCanAccessAssignedTable("Kal", { area: "Main Hall", label: "5", server: "Fasika" }),
    false,
  );
  assert.equal(
    waiterCanAccessAssignedTable("Kal", { area: "Main Hall", label: "5", server: undefined }),
    false,
  );
  assert.equal(
    waiterCanAccessAssignedTable("Kal", { area: "Main Hall", label: "5", server: undefined }, [
      { area: "Main Hall", tableNumber: "5", waiter: "Kal", status: "NEW" },
    ]),
    true,
  );
});

test("waiterCannotUseTableReason requires assignment for empty seats", () => {
  assert.equal(
    waiterCannotUseTableReason({
      waiter: "Fasika",
      table: { area: "Main Hall", label: "5", server: "Fasika" },
    }),
    null,
  );

  const otherAssigned = waiterCannotUseTableReason({
    waiter: "Kal Eshetu",
    table: { area: "Main Hall", label: "5", server: "Fasika" },
  });
  assert.match(otherAssigned ?? "", /assigned to Fasika/i);

  const unassigned = waiterCannotUseTableReason({
    waiter: "Kal Eshetu",
    table: { area: "Main Hall", label: "5", server: undefined, status: "Available" },
  });
  assert.match(unassigned ?? "", /not assigned/i);

  // Cashier may claim unassigned empty seat when creating for a waiter.
  assert.equal(
    waiterCannotUseTableReason({
      waiter: "Kal Eshetu",
      table: { area: "Main Hall", label: "5", server: undefined, status: "Available" },
      allowUnassignedClaim: true,
    }),
    null,
  );

  // Available floor status does NOT bypass a foreign assignment.
  const availableForeign = waiterCannotUseTableReason({
    waiter: "Kal Eshetu",
    table: { area: "Main Hall", label: "5", server: "Fasika", status: "Available" },
    occupyingOrder: { waiter: "Fasika", orderNo: "ORD-1001", status: "NEW" },
  });
  assert.match(availableForeign ?? "", /Fasika/i);

  // Paid bill awaiting clear does not block own/cashier claim if assigned or allowUnassigned.
  assert.equal(
    waiterCannotUseTableReason({
      waiter: "Fasika",
      table: { area: "Main Hall", label: "5", server: "Fasika", status: "Bill" },
      occupyingOrder: { waiter: "Fasika", orderNo: "ORD-1001", paymentStatus: "Paid" },
    }),
    null,
  );

  const occupiedConflict = waiterCannotUseTableReason({
    waiter: "Kal Eshetu",
    table: { area: "Main Hall", label: "5", server: undefined, status: "Occupied" },
    occupyingOrder: { waiter: "Fasika", orderNo: "ORD-1001", status: "NEW" },
  });
  assert.match(occupiedConflict ?? "", /Fasika/i);

  assert.equal(
    waiterCannotUseTableReason({
      waiter: "Fasika",
      table: { area: "Main Hall", label: "5", status: "Occupied" },
      occupyingOrder: { waiter: "Fasika", orderNo: "ORD-1001", status: "NEW" },
    }),
    null,
  );
});

test("staffMatches prefers profile ids over names", async () => {
  const { staffMatches, orderOwnedBy, tableAssignedTo } = await import("./waiter-identity.ts");
  const edenA = { id: "id-eden-a", name: "Eden" };
  const edenB = { id: "id-eden-b", name: "Eden" };
  // Same name, different people: only the id decides.
  assert.equal(staffMatches("id-eden-a", "Eden", edenA), true);
  assert.equal(staffMatches("id-eden-a", "Eden", edenB), false);
  // Legacy record without an id: exact name.
  assert.equal(staffMatches(undefined, "Eden", edenB), true);
  assert.equal(staffMatches(undefined, "Fasika", { id: "x", name: "Fasika 1" }), false);
  assert.equal(
    orderOwnedBy({ waiter: "Eden", waiterId: "id-eden-b", orderedByWaiter: "Eden", orderedByWaiterId: "id-eden-b" }, edenA),
    false,
  );
  assert.equal(tableAssignedTo({ server: "Eden", serverId: "id-eden-a" }, edenA), true);
  assert.equal(tableAssignedTo({ server: "Eden", serverId: "id-eden-a" }, edenB), false);
});

test("reconcileOrderStaffIds re-points the id when a screen changes only the name", async () => {
  const { reconcileOrderStaffIds } = await import("./waiter-identity.ts");
  const accounts = [
    { id: "id-fasika", name: "Fasika" },
    { id: "id-fasika-1", name: "Fasika 1" },
    { id: "id-eden-a", name: "Eden" },
    { id: "id-eden-b", name: "Eden" },
  ];
  const before = { waiter: "Fasika 1", waiterId: "id-fasika-1" };
  // Transfer approved: name changed, id left behind -> follows the new name.
  assert.deepEqual(reconcileOrderStaffIds({ ...before, waiter: "Fasika" }, before, accounts), {
    waiter: "Fasika",
    waiterId: "id-fasika",
  });
  // Ambiguous new name: id cleared for the server to settle (no guessing)...
  assert.equal(reconcileOrderStaffIds({ ...before, waiter: "Eden" }, before, accounts).waiterId, undefined);
  // ...unless the acting user is one of them.
  assert.equal(
    reconcileOrderStaffIds({ ...before, waiter: "Eden" }, before, accounts, { id: "id-eden-b", name: "Eden" }).waiterId,
    "id-eden-b",
  );
  // An id set together with the name (picked from the staff list) is kept.
  assert.equal(
    reconcileOrderStaffIds({ waiter: "Eden", waiterId: "id-eden-a" }, before, accounts).waiterId,
    "id-eden-a",
  );
  // Nothing changed: same object.
  assert.equal(reconcileOrderStaffIds(before, before, accounts), before);
});

test("waiter day + closings keep same-name waiters apart by id", async () => {
  const { summarizeWaiterDay, buildWaiterClosingRecord, hasWaiterClosedToday } = await import("./waiter-ops.ts");
  const today = "2026-12-05";
  const order = (id: string, waiterId: string) =>
    ({
      id,
      orderNo: id,
      source: "Dine-in",
      ref: "T1",
      area: "Main Hall",
      tableNumber: "1",
      orderedByWaiter: "Eden",
      orderedByWaiterId: waiterId,
      waiter: "Eden",
      waiterId,
      enteredByCashier: "",
      items: [],
      stationTickets: [],
      sentAt: "10:00",
      createdAtIso: `${today}T07:00:00.000Z`,
      status: "NEW",
      paymentStatus: "Unpaid",
      openedMin: 0,
      total: 100,
    }) as never;
  const orders = [order("o-a", "id-eden-a"), order("o-b1", "id-eden-b"), order("o-b2", "id-eden-b")];
  const a = summarizeWaiterDay(orders, [], { id: "id-eden-a", name: "Eden" }, today);
  const b = summarizeWaiterDay(orders, [], { id: "id-eden-b", name: "Eden" }, today);
  assert.equal(a.openBills, 1);
  assert.equal(b.openBills, 2);
  const closing = buildWaiterClosingRecord(a);
  assert.match(closing.id, /id-eden-a/);
  assert.equal(hasWaiterClosedToday([closing], { id: "id-eden-a", name: "Eden" }, today), true);
  assert.equal(hasWaiterClosedToday([closing], { id: "id-eden-b", name: "Eden" }, today), false);
});

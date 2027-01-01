import test from "node:test";
import assert from "node:assert/strict";
import { buildLocationBalances, type StockManagedItem } from "./stock-management.ts";
import { buildSetQuantityEntry, canSetStockQuantityDirectly } from "./stock-quantity-set.ts";

const item = {
  id: "stk-gold",
  name: "Gold",
  category: "Whisky",
  baseUnit: "bottle",
  purchasePrice: 100,
  sellingPrice: 200,
  reorderLevel: 0,
  preferredLocation: "VIP Bar",
  currentStock: 0,
  conversions: [],
  trackBatchExpiry: false,
  createdAt: "2026-12-01T00:00:00.000Z",
  updatedAt: "2026-12-01T00:00:00.000Z",
} as unknown as StockManagedItem;

const opening = {
  id: "ob-1", type: "OPENING_BALANCE" as const, date: "2026-12-01", itemId: "stk-gold", itemName: "Gold",
  location: "VIP Bar" as const, quantity: 10, unit: "bottle" as const, totalCost: 0, enteredBy: "x",
};

const qtyAt = (ledger: Parameters<typeof buildLocationBalances>[1], location: string) =>
  buildLocationBalances([item], ledger).filter((b) => b.itemId === "stk-gold" && b.location === location)
    .reduce((sum, b) => sum + b.quantity, 0);

test("only Administrator and Branch Manager may set quantities directly", () => {
  assert.equal(canSetStockQuantityDirectly("Administrator"), true);
  assert.equal(canSetStockQuantityDirectly("Branch Manager"), true);
  for (const role of ["Supervisor", "Storekeeper", "Cashier", "Waiter", undefined]) {
    assert.equal(canSetStockQuantityDirectly(role), false, String(role));
  }
});

test("raising the quantity posts an incoming entry that lands on the target", () => {
  const entry = buildSetQuantityEntry({ item, location: "VIP Bar", currentQty: 10, targetQty: 25, reason: "recount", enteredBy: "Fasil" })!;
  assert.equal(entry.quantity, 15);
  assert.equal(qtyAt([opening, entry], "VIP Bar"), 25);
});

test("lowering the quantity lands on the target even if the reason says 'address' or '+'", () => {
  const entry = buildSetQuantityEntry({ item, location: "VIP Bar", currentQty: 10, targetQty: 4, reason: "wrong address + breakage", enteredBy: "Fasil" })!;
  assert.equal(entry.type, "MANUAL_ADJUSTMENT");
  assert.equal(qtyAt([opening, entry], "VIP Bar"), 4);
});

test("setting stock at a location other than the item's home only changes that location", () => {
  const entry = buildSetQuantityEntry({ item, location: "Store 1", currentQty: 0, targetQty: 6, reason: "reserve", enteredBy: "Fasil" })!;
  assert.equal(qtyAt([opening, entry], "Store 1"), 6);
  assert.equal(qtyAt([opening, entry], "VIP Bar"), 10);
});

test("no change posts nothing; a negative quantity or missing reason is refused", () => {
  assert.equal(buildSetQuantityEntry({ item, location: "VIP Bar", currentQty: 10, targetQty: 10, reason: "", enteredBy: "Fasil" }), null);
  assert.throws(() => buildSetQuantityEntry({ item, location: "VIP Bar", currentQty: 10, targetQty: -1, reason: "x", enteredBy: "Fasil" }));
  assert.throws(() => buildSetQuantityEntry({ item, location: "VIP Bar", currentQty: 10, targetQty: 3, reason: "  ", enteredBy: "Fasil" }));
});

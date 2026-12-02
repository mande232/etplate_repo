import test from "node:test";
import assert from "node:assert/strict";

import type { MenuItem } from "./demo-data.ts";
import {
  isMenuFullyLinked,
  planPosStockIntegration,
  stockIdForMenuItem,
} from "./pos-stock-integration.ts";
import type { StockLocationBalance, StockManagedItem } from "./stock-management.ts";

const now = "2026-12-02T10:00:00.000Z";

const menu = (id: string, name: string, extra: Partial<MenuItem> = {}): MenuItem => ({
  id,
  name_en: name,
  name_am: "",
  category: "Mains",
  price: 200,
  cost: 80,
  station: "Kitchen",
  emoji: "",
  ...extra,
});

const stock = (
  id: string,
  name: string,
  extra: Partial<StockManagedItem> = {},
): StockManagedItem => ({
  id,
  name,
  category: "Kitchen",
  baseUnit: "pcs",
  purchasePrice: 80,
  sellingPrice: 200,
  reorderLevel: 10,
  currentStock: 0,
  preferredLocation: "Store 1",
  conversions: [],
  createdAt: now,
  updatedAt: now,
  ...extra,
});

const balance = (itemId: string, location: string, quantity: number): StockLocationBalance =>
  ({ itemId, location, quantity }) as unknown as StockLocationBalance;

test("links a menu item to its stk-<id> stock item", () => {
  const plan = planPosStockIntegration(
    [menu("tibs", "Tibs")],
    [stock("stk-tibs", "Beef Tibs")],
    [],
    now,
  );
  assert.equal(plan.create.length, 0);
  assert.equal(plan.link.length, 1);
  assert.equal(plan.link[0]!.stockSku, "stk-tibs");
  assert.equal(plan.link[0]!.stockDeductionRule, "direct");
});

test("matches by exact name but never by partial name", () => {
  const plan = planPosStockIntegration(
    [menu("m10", "Dish 10"), menu("m1", "Dish 1")],
    [stock("stk-dish-one", "Dish 1")],
    [],
    now,
  );
  const byMenu = new Map(plan.link.map((item) => [item.id, item.stockSku]));
  assert.equal(byMenu.get("m1"), "stk-dish-one");
  assert.equal(byMenu.get("m10"), "stk-m10", "Dish 10 gets its own new stock item");
  assert.deepEqual(
    plan.create.map((item) => item.id),
    ["stk-m10"],
  );
});

test("creates missing stock items at zero, in Store 1, with a unit that fits the station", () => {
  const plan = planPosStockIntegration(
    [menu("beer-1", "Habesha", { category: "Beer", station: "Main Bar" }), menu("kitfo", "Kitfo")],
    [],
    [],
    now,
  );
  const beer = plan.create.find((item) => item.id === "stk-beer-1")!;
  assert.equal(beer.currentStock, 0);
  assert.equal(beer.preferredLocation, "Store 1");
  assert.equal(beer.baseUnit, "bottle");
  assert.equal(beer.category, "Beer");
  assert.equal(plan.create.find((item) => item.id === "stk-kitfo")!.baseUnit, "pcs");
});

test("already linked items are left alone; running it again changes nothing", () => {
  const menus = [menu("tibs", "Tibs", { stockSku: "stk-tibs" }), menu("kitfo", "Kitfo")];
  const items = [stock("stk-tibs", "Tibs")];
  const first = planPosStockIntegration(menus, items, [], now);
  assert.equal(first.alreadyLinked, 1);
  assert.equal(first.link.length, 1);

  const linkedMenus = menus.map((m) => first.link.find((l) => l.id === m.id) ?? m);
  const second = planPosStockIntegration(linkedMenus, [...items, ...first.create], [], now);
  assert.equal(second.create.length, 0);
  assert.equal(second.link.length, 0);
  assert.equal(second.alreadyLinked, 2);
  assert.ok(isMenuFullyLinked(linkedMenus, [...items, ...first.create]));
});

test("a stale stockSku is replaced by a working link", () => {
  const plan = planPosStockIntegration(
    [menu("tibs", "Tibs", { stockSku: "stk-deleted" })],
    [stock("stk-tibs", "Tibs")],
    [],
    now,
  );
  assert.equal(plan.link[0]!.stockSku, "stk-tibs");
});

test("reports items with nothing on hand where the POS sells them", () => {
  const plan = planPosStockIntegration(
    [menu("tibs", "Tibs"), menu("water", "Water", { category: "Water", station: "Main Bar" })],
    [stock("stk-tibs", "Tibs"), stock("stk-water", "Water", { baseUnit: "bottle" })],
    [balance("stk-tibs", "Kitchen", 12), balance("stk-water", "Store 1", 50)],
    now,
  );
  assert.deepEqual(plan.noStockAtSellingPoint, [
    { menuItemId: "water", name: "Water", location: "Main Bar" },
  ]);
});

test("Kikl is skipped (the POS never deducts it)", () => {
  const plan = planPosStockIntegration([menu("kikl", "Kikl")], [], [], now);
  assert.equal(plan.skipped, 1);
  assert.equal(plan.create.length + plan.link.length, 0);
});

test("stock ids are slugged and keep the stk- prefix", () => {
  assert.equal(stockIdForMenuItem("Special Tibs!"), "stk-special-tibs");
  assert.equal(stockIdForMenuItem("stk-water"), "stk-water");
});

import type { MenuItem } from "./demo-data.ts";
import {
  isPosStockDisconnectedMenuItem,
  mapMenuCategoryToStockCategory,
  resolveMenuItemStockItemCandidates,
  resolveMenuStockLocation,
  stationToOperationalLocation,
  type StockLocationBalance,
  type StockManagedItem,
  type StockUnitType,
} from "./stock-management.ts";

/**
 * "Integrate with POS" on the Stock page: link every menu item to a stock item
 * so the POS deducts stock when it sells it.
 *
 * - A menu item already pointing at an existing stock item stays as it is.
 * - Otherwise it is matched to a stock item by id (stk-<menu id>, …) or by
 *   exact name. Soft name matching is deliberately not used here: "Dish 1"
 *   must never be linked to "Dish 10".
 * - With no match, a stock item is created (id stk-<menu id>, kept in Store 1,
 *   starting at 0: quantities only ever come from the ledger).
 */
/** Roles that may change POS settings (Settings → POS), and so may run the integration. */
export const POS_STOCK_INTEGRATION_ROLES: readonly string[] = ["Administrator", "Branch Manager"];

export type PosStockIntegrationPlan = {
  /** Stock items to create. */
  create: StockManagedItem[];
  /** Menu items whose stockSku changes (new or corrected link). */
  link: MenuItem[];
  /** Menu items already linked to an existing stock item. */
  alreadyLinked: number;
  /** Menu items the POS never deducts (e.g. Kikl). */
  skipped: number;
  /**
   * Linked menu items with nothing on hand where the POS sells them: they
   * need a receipt or transfer before the POS can deduct them.
   */
  noStockAtSellingPoint: { menuItemId: string; name: string; location: string }[];
};

const normalizeName = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Stock item id for a menu item. Must start with "stk-" (see pos-backend menu row mapping). */
export function stockIdForMenuItem(menuItemId: string) {
  const slug = menuItemId
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug.startsWith("stk-") ? slug : `stk-${slug || "item"}`;
}

function sellingLocation(menuItem: MenuItem, stockItem?: StockManagedItem) {
  return (
    resolveMenuStockLocation({
      station: menuItem.station,
      stockDeductionLocation: menuItem.stockDeductionLocation,
      menuCategory: menuItem.category,
      stockPreferredLocation: stockItem?.preferredLocation,
    }) ??
    stationToOperationalLocation(menuItem.station) ??
    "Kitchen"
  );
}

function baseUnitFor(location: string, category: string): StockUnitType {
  if (location === "Main Bar" || location === "VIP Bar") return "bottle";
  if (location === "Butcher" || category === "Meat") return "kg";
  return "pcs";
}

export function newStockItemForMenuItem(
  menuItem: MenuItem,
  now = new Date().toISOString(),
): StockManagedItem {
  const location = sellingLocation(menuItem);
  const category = mapMenuCategoryToStockCategory(menuItem.category, location);
  return {
    id: stockIdForMenuItem(menuItem.id),
    name: menuItem.name_en,
    category,
    baseUnit: baseUnitFor(location, category),
    purchasePrice: Number(menuItem.cost) || 0,
    sellingPrice: Number(menuItem.price) || 0,
    vipSellingPrice: menuItem.vipPrice,
    vvipSellingPrice: menuItem.vvipPrice,
    reorderLevel: 10,
    currentStock: 0,
    preferredLocation: "Store 1",
    conversions: [],
    trackBatchExpiry: false,
    notes: "Created by POS integration",
    createdAt: now,
    updatedAt: now,
  };
}

export function planPosStockIntegration(
  menuItems: readonly MenuItem[],
  stockItems: readonly StockManagedItem[],
  balances: readonly StockLocationBalance[] = [],
  now = new Date().toISOString(),
): PosStockIntegrationPlan {
  const byId = new Map(stockItems.map((item) => [item.id, item]));
  const byName = new Map<string, StockManagedItem>();
  for (const item of stockItems) {
    const key = normalizeName(item.name);
    if (key && !byName.has(key)) byName.set(key, item);
  }

  const plan: PosStockIntegrationPlan = {
    create: [],
    link: [],
    alreadyLinked: 0,
    skipped: 0,
    noStockAtSellingPoint: [],
  };

  for (const menuItem of menuItems) {
    if (isPosStockDisconnectedMenuItem(menuItem.id, menuItem.name_en)) {
      plan.skipped++;
      continue;
    }

    let stockItem: StockManagedItem | undefined;
    for (const candidate of resolveMenuItemStockItemCandidates(menuItem)) {
      stockItem = byId.get(candidate);
      if (stockItem) break;
    }
    stockItem ??= byName.get(normalizeName(menuItem.name_en));

    if (!stockItem) {
      stockItem = newStockItemForMenuItem(menuItem, now);
      // Two menu items can slug to the same id; the second one links to it too.
      if (!byId.has(stockItem.id)) {
        plan.create.push(stockItem);
        byId.set(stockItem.id, stockItem);
        byName.set(normalizeName(stockItem.name), stockItem);
      } else {
        stockItem = byId.get(stockItem.id)!;
      }
    }

    if (menuItem.stockSku === stockItem.id) {
      plan.alreadyLinked++;
    } else {
      plan.link.push({
        ...menuItem,
        stockSku: stockItem.id,
        stockDeductionRule: menuItem.stockDeductionRule ?? "direct",
      });
    }

    const location = sellingLocation(menuItem, stockItem);
    const onHand = balances
      .filter((row) => row.itemId === stockItem.id && row.location === location)
      .reduce((sum, row) => sum + row.quantity, 0);
    if (onHand <= 0) {
      plan.noStockAtSellingPoint.push({
        menuItemId: menuItem.id,
        name: menuItem.name_en,
        location,
      });
    }
  }

  return plan;
}

/** True when every menu item the POS can deduct is linked to an existing stock item. */
export function isMenuFullyLinked(
  menuItems: readonly MenuItem[],
  stockItems: readonly StockManagedItem[],
) {
  const plan = planPosStockIntegration(menuItems, stockItems);
  return plan.create.length === 0 && plan.link.length === 0;
}

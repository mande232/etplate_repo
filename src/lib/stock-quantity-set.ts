import type { StockLedgerEntry, StockLocation, StockManagedItem } from "./stock-management.ts";

/** Roles that may set a stock quantity directly, without a purchase or approval document. */
export const DIRECT_STOCK_QUANTITY_ROLES: readonly string[] = ["Administrator", "Branch Manager"];

export function canSetStockQuantityDirectly(role: string | null | undefined) {
  return Boolean(role && DIRECT_STOCK_QUANTITY_ROLES.includes(role));
}

const round = (value: number) => Math.round(value * 1000) / 1000;

/**
 * The ledger entry that moves an item's quantity at one location from
 * `currentQty` to `targetQty`, or null when nothing changes. Quantities are
 * never edited in place: the change is posted as an immutable entry, so the
 * stock history shows who set it, when, and why.
 *
 * Increases are a "Count correction" adjustment (its notes start with
 * "increase", which is what makes it count as incoming); decreases are a
 * MANUAL_ADJUSTMENT, which is always outgoing whatever the reason text says.
 */
export function buildSetQuantityEntry(input: {
  item: StockManagedItem;
  location: StockLocation;
  currentQty: number;
  targetQty: number;
  reason: string;
  enteredBy: string;
  now?: Date;
}): StockLedgerEntry | null {
  const { item, location } = input;
  const target = round(input.targetQty);
  if (!Number.isFinite(target) || target < 0) throw new Error("Enter a quantity of 0 or more.");
  const diff = round(target - round(input.currentQty));
  if (diff === 0) return null;
  const reason = input.reason.trim();
  if (!reason) throw new Error("Enter a reason for the change.");

  const now = input.now ?? new Date();
  const amount = Math.abs(diff);
  const increase = diff > 0;
  const stamp = now.getTime();
  return {
    id: `sled-setqty-${stamp}-${item.id}`,
    type: increase ? "ADJUSTMENT" : "MANUAL_ADJUSTMENT",
    ...(increase ? { reason: "Count correction" } : { reason: "Quantity set by manager" }),
    date: now.toISOString().slice(0, 10),
    itemId: item.id,
    itemName: item.name,
    category: item.category,
    location,
    quantity: amount,
    unit: item.baseUnit,
    unitPrice: item.purchasePrice,
    totalCost: round(amount * (item.purchasePrice || 0)),
    enteredBy: input.enteredBy,
    approvedBy: input.enteredBy,
    notes: `${increase ? "increase" : "decrease"} from ${round(input.currentQty)} to ${target}: ${reason}`,
    referenceNo: `SETQTY-${stamp}`,
    transactionAt: now.toISOString(),
    quantityIn: increase ? amount : 0,
    quantityOut: increase ? 0 : amount,
  };
}

import type { MenuItem } from "./demo-data.ts";

/** Price tier a table's seating area sells at. */
export type PriceTier = "regular" | "vip" | "vvip";
export type SpiritMode = "bottle" | "half" | "single" | "double";

/** "VVIP" contains "vip", so it must be checked first. */
export function seatingTier(area: string | null | undefined): PriceTier {
  const key = (area ?? "").trim().toLowerCase();
  if (key.includes("vvip")) return "vvip";
  if (key.includes("vip")) return "vip";
  return "regular";
}

export function isSpiritMenuItem(item: Pick<MenuItem, "category">) {
  const category = item.category.trim().toLowerCase();
  return category.includes("spirit") || category.includes("whisky") || category.includes("whiskey");
}

function half(value: number) {
  return Math.round((value / 2) * 100) / 100;
}

/**
 * Price of a non-spirit item for a tier. VVIP falls back to VIP, then regular;
 * VIP falls back to regular. Spirits use spiritPourPrice instead.
 */
export function itemPriceForTier(item: MenuItem, tier: PriceTier): number {
  if (tier === "vvip") return item.vvipPrice ?? item.vipPrice ?? item.price;
  if (tier === "vip") return item.vipPrice ?? item.price;
  return item.price;
}

function regularPourPrice(item: MenuItem, mode: SpiritMode): number | null {
  if (mode === "single") return item.singlePrice ?? null;
  if (mode === "double") return item.doublePrice ?? null;
  if (mode === "half") {
    if (item.halfBottlePrice != null) return item.halfBottlePrice;
    return item.price > 0 ? half(item.price) : null;
  }
  return item.price;
}

/**
 * Spirit pour price for a tier, or null when that pour is not sold.
 * Only VVIP has its own spirit prices; each pour falls back to the regular one.
 * A VVIP half bottle without its own price is half the VVIP bottle price.
 */
export function spiritPourPrice(item: MenuItem, mode: SpiritMode, tier: PriceTier = "regular"): number | null {
  if (tier === "vvip") {
    if (mode === "single" && item.vvipSinglePrice != null) return item.vvipSinglePrice;
    if (mode === "double" && item.vvipDoublePrice != null) return item.vvipDoublePrice;
    if (mode === "half") {
      if (item.vvipHalfBottlePrice != null) return item.vvipHalfBottlePrice;
      if (item.vvipPrice != null && item.vvipPrice > 0) return half(item.vvipPrice);
    }
    if (mode === "bottle" && item.vvipPrice != null) return item.vvipPrice;
  }
  return regularPourPrice(item, mode);
}

export function spiritModeFromUnitLabel(unitLabel: string | undefined): SpiritMode {
  const key = (unitLabel ?? "").trim().toLowerCase();
  if (key.startsWith("single")) return "single";
  if (key.startsWith("double")) return "double";
  if (key.startsWith("half")) return "half";
  return "bottle";
}

/** Unit price for an item sold at a seating area (spirits need the pour mode). */
export function menuPriceForArea(item: MenuItem, area: string, mode: SpiritMode = "bottle"): number {
  const tier = seatingTier(area);
  if (isSpiritMenuItem(item)) return spiritPourPrice(item, mode, tier) ?? item.price;
  return itemPriceForTier(item, tier);
}

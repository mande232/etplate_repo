import test from "node:test";
import assert from "node:assert/strict";

import type { MenuItem } from "./demo-data.ts";
import {
  itemPriceForTier,
  menuPriceForArea,
  seatingTier,
  spiritModeFromUnitLabel,
  spiritPourPrice,
} from "./seating-price.ts";

function item(overrides: Partial<MenuItem>): MenuItem {
  return { id: "m1", name_en: "Item", name_am: "", category: "Mains", price: 100, cost: 0, station: "Kitchen", emoji: "", ...overrides };
}

test("seatingTier checks VVIP before VIP", () => {
  assert.equal(seatingTier("VVIP"), "vvip");
  assert.equal(seatingTier(" vvip lounge "), "vvip");
  assert.equal(seatingTier("VIP"), "vip");
  assert.equal(seatingTier("Main Hall"), "regular");
  assert.equal(seatingTier(undefined), "regular");
});

test("item VVIP price falls back to VIP, then regular", () => {
  const full = item({ vipPrice: 150, vvipPrice: 200 });
  assert.equal(itemPriceForTier(full, "regular"), 100);
  assert.equal(itemPriceForTier(full, "vip"), 150);
  assert.equal(itemPriceForTier(full, "vvip"), 200);
  assert.equal(itemPriceForTier(item({ vipPrice: 150 }), "vvip"), 150);
  assert.equal(itemPriceForTier(item({}), "vvip"), 100);
  assert.equal(menuPriceForArea(full, "VVIP"), 200);
  assert.equal(menuPriceForArea(full, "VIP"), 150);
});

test("spirit VVIP pour prices fall back to regular pours", () => {
  const spirit = item({
    category: "Spirits",
    price: 4000,
    singlePrice: 200,
    doublePrice: 380,
    halfBottlePrice: 2100,
    vvipPrice: 5000,
    vvipDoublePrice: 450,
  });
  assert.equal(spiritPourPrice(spirit, "bottle", "vvip"), 5000);
  assert.equal(spiritPourPrice(spirit, "double", "vvip"), 450);
  assert.equal(spiritPourPrice(spirit, "single", "vvip"), 200);
  assert.equal(spiritPourPrice(spirit, "half", "vvip"), 2500, "half of VVIP bottle when no VVIP half price");
  assert.equal(spiritPourPrice({ ...spirit, vvipHalfBottlePrice: 2600 }, "half", "vvip"), 2600);
  // VIP and regular seating keep regular spirit prices.
  assert.equal(spiritPourPrice(spirit, "bottle", "vip"), 4000);
  assert.equal(spiritPourPrice(spirit, "double", "vip"), 380);
  assert.equal(menuPriceForArea(spirit, "VVIP", "double"), 450);
  assert.equal(menuPriceForArea(spirit, "Main Hall", "double"), 380);
});

test("spirit pours that are not sold stay unavailable at VVIP", () => {
  const spirit = item({ category: "Whisky", price: 4000 });
  assert.equal(spiritPourPrice(spirit, "single", "vvip"), null);
  assert.equal(spiritPourPrice({ ...spirit, vvipSinglePrice: 250 }, "single", "vvip"), 250);
});

test("spiritModeFromUnitLabel reads POS line labels", () => {
  assert.equal(spiritModeFromUnitLabel("Single Shot"), "single");
  assert.equal(spiritModeFromUnitLabel("Double Shot"), "double");
  assert.equal(spiritModeFromUnitLabel("Half Bottle"), "half");
  assert.equal(spiritModeFromUnitLabel("Bottle"), "bottle");
  assert.equal(spiritModeFromUnitLabel(undefined), "bottle");
});

import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_RESTAURANT_PROFILE, normalizeRestaurantProfile } from "./brand.ts";

test("restaurant profiles keep explicitly chosen logo URLs, including former default images", () => {
  for (const logoUrl of [
    "https://res.cloudinary.com/djwboszae/image/upload/v1782558349/Picsart_25-05-01_16-26-33-344_dfrbac.jpg",
    "https://res.cloudinary.com/djwboszae/image/upload/v1782221636/TA_qrmf8d.png",
    "https://example.com/my-restaurant.png",
    "data:image/png;base64,aW1hZ2U=",
  ]) {
    const saved = normalizeRestaurantProfile({ name: "TAL", logoUrl: ` ${logoUrl} ` });
    assert.equal(saved.logoUrl, logoUrl);
    // The profile is normalized again when read by the public login page.
    assert.equal(normalizeRestaurantProfile(JSON.parse(JSON.stringify(saved))).logoUrl, logoUrl);
  }
});

test("new restaurants start without a logo and an explicit empty value removes it", () => {
  assert.equal(DEFAULT_RESTAURANT_PROFILE.logoUrl, "");
  assert.equal(normalizeRestaurantProfile({ name: "New restaurant" }).logoUrl, "");
  assert.equal(normalizeRestaurantProfile({ logoUrl: "   " }).logoUrl, "");
});

import assert from "node:assert/strict";
import test from "node:test";
import type { AuthUser } from "./auth-context.ts";
import { getNotificationsForUser, type PurchaseApprovalSource } from "./notifications.ts";

const manager = {
  id: "m1",
  name: "Manager Hana",
  email: "hana@example.com",
  role: "Branch Manager",
  branch: "Bole",
  avatar: "MH",
} as AuthUser;

function purchase(id: string, status: string) {
  return {
    id,
    documentNumber: `DP-${id}`,
    purchasedBy: "Purchaser Abel",
    supplierName: "Merkato Veg",
    destinationStore: "Store 1",
    subtotal: 1200,
    status,
    submittedAt: "2026-12-05T08:00:00.000Z",
    createdAt: "2026-12-05T07:00:00.000Z",
    updatedAt: "2026-12-05T08:00:00.000Z",
  };
}

const notify = (user: AuthUser, source: PurchaseApprovalSource) =>
  getNotificationsForUser(user, [], [], [], [], undefined, [], "en", [], source).filter(
    (item) => item.kind === "purchase-approval",
  );

test("a manager who can approve is notified of each submitted purchase request", () => {
  const items = notify(manager, {
    canApprove: true,
    purchases: [purchase("1", "Submitted"), purchase("2", "Draft"), purchase("3", "Approved"), purchase("4", "Submitted")],
  });
  assert.deepEqual(items.map((item) => item.orderNo), ["DP-1", "DP-4"]);
  assert.equal(items[0]!.href, "/app/purchases");
  assert.match(items[0]!.detail, /Purchaser Abel · DP-1 · Merkato Veg · Store 1/);
  assert.equal(items[0]!.total, 1200);
});

test("users who cannot approve purchases get no purchase notifications", () => {
  const items = notify({ ...manager, role: "Procurement Officer" } as AuthUser, {
    canApprove: false,
    purchases: [purchase("1", "Submitted")],
  });
  assert.deepEqual(items, []);
});

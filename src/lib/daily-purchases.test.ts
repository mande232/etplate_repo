import test from "node:test";
import assert from "node:assert/strict";
import {
  applyDailyPurchaseApproval,
  approveDailyPurchase,
  buildDailyPurchaseReport,
  buildExpenseRecordsFromDailyPurchase,
  buildGrvFromDailyPurchase,
  canApproveDailyPurchases,
  canManagePettyCash,
  closeCashAdvance,
  createDailyPurchase,
  documentTotal,
  lineTotal,
  recordSupplierLoanRepayment,
  rejectDailyPurchase,
  seedOrTopUpPettyCash,
  submitDailyPurchase,
  summarizeDailyPurchases,
  summarizePettyCashWithSales,
  updateDailyPurchaseDraft,
  type DailyPurchaseDocument,
  type DailyPurchaseLine,
} from "./daily-purchases.ts";
import type { StockManagedItem } from "./stock-management.ts";

function stockItem(): StockManagedItem {
  return {
    id: "stk-oil",
    name: "Cooking Oil",
    category: "Kitchen",
    baseUnit: "liter",
    purchasePrice: 180,
    sellingPrice: 220,
    reorderLevel: 4,
    currentStock: 8,
    preferredLocation: "Store 1",
    conversions: [],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

function stockLine(overrides: Partial<DailyPurchaseLine> = {}): DailyPurchaseLine {
  return {
    id: "dpl-1",
    itemId: "stk-oil",
    itemName: "Cooking Oil",
    category: "Regular Inventory",
    quantity: 2,
    unit: "liter",
    unitPrice: 180,
    totalAmount: 360,
    ...overrides,
  };
}

function miscLine(overrides: Partial<DailyPurchaseLine> = {}): DailyPurchaseLine {
  return {
    id: "dpl-2",
    itemName: "Detergent",
    category: "Miscellaneous / Other",
    quantity: 3,
    unit: "pcs",
    unitPrice: 40,
    totalAmount: 120,
    ...overrides,
  };
}

function draftPurchase(overrides: Partial<DailyPurchaseDocument> = {}): DailyPurchaseDocument {
  return createDailyPurchase({
    purchasedBy: "Keeper 1",
    destinationStore: "Store 1",
    purchaseDate: "2026-10-12",
    lines: [stockLine(), miscLine()],
    ...overrides,
  });
}

function seededPettyCash(amount = 10_000) {
  return seedOrTopUpPettyCash({
    funds: [],
    purchaser: "Keeper 1",
    destinationStore: "Store 1",
    amount,
    date: "2026-10-01",
    createdBy: "Manager",
    role: "Branch Manager",
  }).fund;
}

test("line and document totals round to ETB cents", () => {
  assert.equal(lineTotal(2, 180.555), 361.12);
  assert.equal(documentTotal([stockLine({ quantity: 2, unitPrice: 180.555 }), miscLine()]), 481.12);
});

test("regular inventory lines require a stock master item", () => {
  assert.throws(
    () =>
      createDailyPurchase({
        purchasedBy: "Keeper 1",
        destinationStore: "Store 1",
        lines: [stockLine({ itemId: undefined })],
      }),
    /Stock Master/,
  );
});

test("miscellaneous lines do not require a stock master item", () => {
  const doc = createDailyPurchase({
    purchasedBy: "Keeper 1",
    destinationStore: "Store 1",
    lines: [miscLine()],
  });
  assert.equal(doc.status, "Draft");
  assert.equal(doc.subtotal, 120);
});

test("approval workflow is Draft → Submitted → Approved or Rejected", () => {
  const draft = draftPurchase();
  const submitted = submitDailyPurchase(draft, "Keeper 1");
  assert.equal(submitted.status, "Submitted");
  assert.throws(() => submitDailyPurchase(submitted, "Keeper 1"), /already been submitted/);

  const rejected = rejectDailyPurchase(submitted, "Manager", "Wrong price");
  assert.equal(rejected.status, "Rejected");
  const corrected = updateDailyPurchaseDraft(rejected, { notes: "Corrected" });
  assert.equal(corrected.status, "Draft");
  const resubmitted = submitDailyPurchase(corrected, "Keeper 1");
  const approved = approveDailyPurchase(resubmitted, "Manager", "Branch Manager");
  assert.equal(approved.status, "Approved");
  assert.throws(() => updateDailyPurchaseDraft(approved, { notes: "nope" }), /read-only/);
});

test("storekeepers cannot approve and creators cannot self-approve", () => {
  assert.equal(canApproveDailyPurchases("Storekeeper"), false);
  assert.equal(canApproveDailyPurchases("Branch Manager"), true);
  const submitted = submitDailyPurchase(draftPurchase(), "Keeper 1");
  assert.throws(() => approveDailyPurchase(submitted, "Keeper 1", "Inventory Administrator"), /own daily purchases/);
  assert.throws(() => approveDailyPurchase(submitted, "Manager", "Storekeeper"), /not authorized/);
});

test("branch managers and administrators can approve their own purchases", () => {
  const submitted = submitDailyPurchase(draftPurchase(), "Boss");
  assert.equal(approveDailyPurchase(submitted, "Boss", "Branch Manager").status, "Approved");
  assert.equal(approveDailyPurchase(submitted, "Boss", "Administrator").status, "Approved");
  assert.throws(() => approveDailyPurchase(submitted, "Manager", "Storekeeper"), /not authorized/);
});

test("approval posts regular inventory to a draft GRV and miscellaneous to expenses", () => {
  const submitted = submitDailyPurchase(draftPurchase(), "Keeper 1");
  const result = applyDailyPurchaseApproval({
    document: submitted,
    actedBy: "Manager",
    role: "Branch Manager",
    items: [stockItem()],
    pettyCashFunds: [seededPettyCash()],
    payments: [],
    purchases: [],
  });
  assert.equal(result.purchase.status, "Approved");
  assert.ok(result.grv);
  assert.equal(result.grv?.status, "Draft");
  assert.equal(result.grv?.lines.length, 1);
  assert.equal(result.grv?.lines[0]?.itemId, "stk-oil");
  assert.equal(result.expenseRecords.length, 1);
  assert.equal(result.expenseRecords[0]?.source, "Purchase");
  assert.equal(result.expenseRecords[0]?.amount, 120);
  assert.equal(result.ledgerEntries.length, 1);
  assert.equal(result.ledgerEntries[0]?.type, "EXPENSE");
  assert.equal(result.ledgerEntries[0]?.totalCost, 120);
});

test("regular inventory GRV is not created for miscellaneous-only purchases", () => {
  const submitted = submitDailyPurchase(draftPurchase({ lines: [miscLine()] }), "Keeper 1");
  const result = applyDailyPurchaseApproval({
    document: submitted,
    actedBy: "Manager",
    role: "Store Manager",
    items: [stockItem()],
    pettyCashFunds: [seededPettyCash()],
    payments: [],
    purchases: [],
  });
  assert.equal(result.grv, null);
  assert.equal(result.expenseRecords.length, 1);
});

test("duplicate approval posting is rejected", () => {
  const submitted = submitDailyPurchase(draftPurchase({ lines: [miscLine()] }), "Keeper 1");
  const first = applyDailyPurchaseApproval({
    document: submitted,
    actedBy: "Manager",
    role: "Branch Manager",
    items: [],
    pettyCashFunds: [seededPettyCash()],
    payments: [],
    purchases: [],
  });
  assert.throws(
    () =>
      applyDailyPurchaseApproval({
        document: first.purchase,
        actedBy: "Supervisor",
        role: "Supervisor",
        items: [],
        pettyCashFunds: [seededPettyCash()],
        payments: [],
        purchases: [first.purchase],
      }),
    /already approved|already been posted/,
  );
});

test("supplier loan purchases require a supplier name", () => {
  assert.throws(
    () =>
      createDailyPurchase({
        purchasedBy: "Keeper 1",
        destinationStore: "Store 1",
        fundingSource: "Supplier Loan",
        lines: [miscLine()],
      }),
    /Supplier is required/,
  );
});

test("daily and monthly purchase summaries exclude rejected documents", () => {
  const kept = draftPurchase({ purchaseDate: "2026-10-12" });
  const rejected = rejectDailyPurchase(submitDailyPurchase(draftPurchase({ purchaseDate: "2026-10-12", lines: [miscLine()] }), "Keeper 1"), "Manager", "Duplicate");
  const summary = summarizeDailyPurchases([kept, rejected], "2026-10-12");
  assert.equal(summary.todayTotal, 480);
  assert.equal(summary.itemCount, 2);
  assert.equal(summary.miscellaneousTotal, 120);
  assert.equal(summary.monthTotal, 480);

  const report = buildDailyPurchaseReport([kept, rejected], "2026-10-01", "2026-10-31");
  assert.equal(report.total, 480);
  assert.equal(report.miscellaneousTotal, 120);
  assert.equal(report.byCategory.find((row) => row.category === "Regular Inventory")?.total, 360);
});

test("supplier loan is created on approval and repaid by manager", () => {
  const submitted = submitDailyPurchase(
    draftPurchase({
      fundingSource: "Supplier Loan",
      supplierName: "Merkato Foods",
      lines: [miscLine()],
    }),
    "Keeper 1",
  );
  const result = applyDailyPurchaseApproval({
    document: submitted,
    actedBy: "Manager",
    role: "Branch Manager",
    items: [],
  });
  assert.equal(result.advance?.supplierName, "Merkato Foods");
  assert.equal(result.advance?.amount, 120);
  assert.equal(result.advance?.remainingBalance, 120);
  assert.equal(result.purchase.cashAdvanceId, result.advance?.id);

  assert.throws(
    () => recordSupplierLoanRepayment(result.advance!, 50, "Cashier", "Cashier"),
    /Only managers/,
  );

  const repaid = recordSupplierLoanRepayment(result.advance!, 70, "Manager", "Branch Manager");
  assert.equal(repaid.returnedAmount, 70);
  assert.equal(repaid.remainingBalance, 50);
  const fullyPaid = recordSupplierLoanRepayment(repaid, 50, "Manager", "Store Manager");
  assert.equal(fullyPaid.remainingBalance, 0);
  const closed = closeCashAdvance(fullyPaid, "Manager");
  assert.equal(closed.status, "Closed");
});

test("managers can seed and top up petty cash for a purchaser", () => {
  assert.equal(canManagePettyCash("Branch Manager"), true);
  assert.equal(canManagePettyCash("Cashier"), false);

  const opening = seedOrTopUpPettyCash({
    funds: [],
    purchaser: "Fasil",
    destinationStore: "Store 1",
    amount: 1000,
    date: "2026-10-17",
    createdBy: "Manager",
    role: "Branch Manager",
  });
  assert.equal(opening.entry.type, "Opening");
  assert.equal(opening.fund.balance, 1000);
  assert.equal(opening.entry.balanceAfter, 1000);

  const topUp = seedOrTopUpPettyCash({
    funds: [opening.fund],
    purchaser: "fasil",
    destinationStore: "Store 1",
    amount: 250,
    date: "2026-10-18",
    createdBy: "Manager",
    role: "Store Manager",
  });
  assert.equal(topUp.entry.type, "TopUp");
  assert.equal(topUp.fund.id, opening.fund.id);
  assert.equal(topUp.fund.balance, 1250);
  assert.equal(topUp.entry.balanceAfter, 1250);

  assert.throws(
    () =>
      seedOrTopUpPettyCash({
        funds: [],
        purchaser: "Fasil",
        destinationStore: "Store 1",
        amount: 100,
        createdBy: "Cashier",
        role: "Cashier",
      }),
    /Only managers/,
  );
  assert.throws(
    () =>
      seedOrTopUpPettyCash({
        funds: [],
        purchaser: "Fasil",
        destinationStore: "Store 1",
        amount: 0,
        createdBy: "Manager",
        role: "Branch Manager",
      }),
    /greater than zero/,
  );
});

test("petty cash available total includes cash sales from the start day", () => {
  const opening = seedOrTopUpPettyCash({
    funds: [],
    purchaser: "Fasil",
    destinationStore: "Store 1",
    amount: 500,
    date: "2026-10-17",
    createdBy: "Manager",
    role: "Branch Manager",
  });
  assert.equal(opening.fund.startedOn, "2026-10-17");

  const summary = summarizePettyCashWithSales(
    [opening.fund],
    [
      { method: "Cash", status: "Settled", amount: 200, reportDate: "2026-10-16" },
      { method: "Cash", status: "Settled", amount: 150, reportDate: "2026-10-17" },
      { method: "Cash", status: "Settled", amount: 80, reportDate: "2026-10-18" },
      { method: "Bank", status: "Settled", amount: 90, reportDate: "2026-10-18" },
      { method: "Cash", status: "Void", amount: 40, reportDate: "2026-10-18" },
    ],
    [],
    "2026-10-18",
  );

  assert.equal(summary.startedOn, "2026-10-17");
  assert.equal(summary.seededTotal, 500);
  assert.equal(summary.salesTotal, 230);
  assert.equal(summary.purchasesTotal, 0);
  assert.equal(summary.availableTotal, 730);
  assert.equal(summary.byDay.length, 2);
  assert.equal(summary.byDay.find((row) => row.date === "2026-10-17")?.salesTotal, 150);
});

test("direct payment purchases deduct from available petty cash and cannot exceed it", () => {
  const fund = seedOrTopUpPettyCash({
    funds: [],
    purchaser: "Keeper 1",
    destinationStore: "Store 1",
    amount: 200,
    date: "2026-10-12",
    createdBy: "Manager",
    role: "Branch Manager",
  }).fund;

  const firstSubmitted = submitDailyPurchase(
    draftPurchase({ lines: [miscLine({ quantity: 2, unitPrice: 50 })] }),
    "Keeper 1",
  );
  const first = applyDailyPurchaseApproval({
    document: firstSubmitted,
    actedBy: "Manager",
    role: "Branch Manager",
    items: [],
    pettyCashFunds: [fund],
    payments: [{ method: "Cash", status: "Settled", amount: 100, reportDate: "2026-10-12" }],
    purchases: [],
  });
  assert.equal(first.purchase.status, "Approved");

  const afterFirst = summarizePettyCashWithSales(
    [fund],
    [{ method: "Cash", status: "Settled", amount: 100, reportDate: "2026-10-12" }],
    [first.purchase],
    "2026-10-12",
  );
  // 200 seed + 100 sales - 100 purchase = 200
  assert.equal(afterFirst.purchasesTotal, 100);
  assert.equal(afterFirst.availableTotal, 200);

  const tooLarge = submitDailyPurchase(
    draftPurchase({ lines: [miscLine({ quantity: 5, unitPrice: 50 })] }),
    "Keeper 1",
  );
  assert.throws(
    () =>
      applyDailyPurchaseApproval({
        document: tooLarge,
        actedBy: "Manager",
        role: "Branch Manager",
        items: [],
        pettyCashFunds: [fund],
        payments: [{ method: "Cash", status: "Settled", amount: 100, reportDate: "2026-10-12" }],
        purchases: [first.purchase],
      }),
    /exceeds available petty cash/,
  );
});

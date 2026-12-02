import assert from "node:assert/strict";
import test from "node:test";
import type { AuthUser } from "./auth-context.ts";
import { getNotificationsForUser } from "./notifications.ts";
import { failedJobReprintRequest, isUnprintedFailedJob, type PrintJob } from "./print-jobs.ts";

function job(overrides: Partial<PrintJob> = {}): PrintJob {
  return {
    id: "PJ-1",
    gatewayId: "gw-1",
    jobType: "TEST",
    status: "FAILED",
    payload: { text: "hello" },
    attemptCount: 1,
    maxAttempts: 5,
    idempotencyKey: "k1",
    createdAt: "2026-10-12T19:00:00.000Z",
    updatedAt: "2026-10-12T19:00:00.000Z",
    ...overrides,
  };
}

test("failedJobReprintRequest ignores printed jobs and jobs without a request", () => {
  assert.equal(failedJobReprintRequest(job({ status: "PRINTED" })), null);
  assert.equal(failedJobReprintRequest(job({ status: "QUEUED" })), null);
  assert.equal(failedJobReprintRequest(job()), null);
});

test("offline queued jobs count as failed prints; printed jobs do not", () => {
  assert.equal(isUnprintedFailedJob(job({ status: "FAILED" }), true), true);
  assert.equal(isUnprintedFailedJob(job({ status: "QUEUED" }), false), true);
  assert.equal(isUnprintedFailedJob(job({ status: "QUEUED" }), true), false);
  assert.equal(isUnprintedFailedJob(job({ status: "PRINTED" }), false), false);
  assert.equal(isUnprintedFailedJob(job({ status: "QUEUED", errorMessage: "timeout" }), true), true);
});

test("managers see failed print reprint requests; cashiers do not", () => {
  const reprintJob = job({
    payload: {
      text: "hello",
      orderNo: "ORD-1350",
      meta: {
        reprintRequestedBy: "Cashier Amina",
        reprintRequestedAt: "2026-10-12T19:10:00.000Z",
      },
    },
  });
  const manager: AuthUser = {
    id: "m1",
    name: "Branch Boss",
    role: "Branch Manager",
    branch: "Bole",
    avatar: "BB",
    password: "x",
  };
  const cashier: AuthUser = { ...manager, id: "c1", name: "Cashier Amina", role: "Cashier", avatar: "CA" };
  const managerNotes = getNotificationsForUser(manager, [], [], [], [], [], [], "en", [reprintJob]);
  const cashierNotes = getNotificationsForUser(cashier, [], [], [], [], [], [], "en", [reprintJob]);
  assert.equal(managerNotes.some((item) => item.kind === "print-reprint-request"), true);
  assert.equal(cashierNotes.some((item) => item.kind === "print-reprint-request"), false);
});

test("failedJobReprintRequest reads staff reprint requests on failed jobs", () => {
  const request = failedJobReprintRequest(
    job({
      payload: {
        text: "hello",
        meta: {
          reprintRequestedBy: "Cashier Amina",
          reprintRequestedAt: "2026-10-12T19:10:00.000Z",
          reprintRequestedReason: "Printer was offline",
        },
      },
    }),
  );
  assert.deepEqual(request, {
    by: "Cashier Amina",
    at: "2026-10-12T19:10:00.000Z",
    reason: "Printer was offline",
  });
});

test("reprints and receipts get a new key per tap; fresh bono tickets keep a stable key", async () => {
  const { bonoPrintKey, receiptPrintKey, printRequestNonce } = await import("./print-jobs.ts");
  const base = { orderId: "o1", ticketId: "t1", station: "Kitchen", text: "x", batchKey: "2026-12-02T10:00" };
  const a = printRequestNonce();
  const b = printRequestNonce();
  assert.notEqual(a, b);
  assert.equal(bonoPrintKey(base, a), bonoPrintKey(base, b));
  assert.notEqual(bonoPrintKey({ ...base, unique: true }, a), bonoPrintKey({ ...base, unique: true }, b));
  assert.notEqual(receiptPrintKey("o1", 1, a), receiptPrintKey("o1", 1, b));
});

import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server-Cd4ylmLA.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType, n as numberType, e as enumType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const verifyPayloadSchema = objectType({
  bank: enumType(["cbe", "boa", "telebirr", "mpesa", "cbebirr", "dashen", "awash", "siinqee", "kaafiebirr"]),
  reference: stringType().trim().min(3).max(80),
  accountSuffix: stringType().trim().regex(/^\d{8}$/).optional(),
  phoneNumber: stringType().trim().optional(),
  settlementAccount: stringType().trim().optional(),
  expectedAmount: numberType().nonnegative().optional(),
  orderNo: stringType().trim().optional()
});
function getVerifyEtApiKey() {
  return (process.env.VERIFY_ET_API_KEY || process.env.VITE_VERIFY_ET_API_KEY || "").trim();
}
function getDefaultSettlementAccount() {
  return (process.env.VERIFY_ET_SETTLEMENT_ACCOUNT || "").trim() || void 0;
}
function buildUpstreamBody(data) {
  const body = {
    bank: data.bank
  };
  const reference = data.reference.trim();
  if (data.bank === "telebirr" || data.bank === "mpesa") {
    body.transactionNumber = reference;
  } else if (data.bank === "cbe" || data.bank === "boa" || data.bank === "dashen") {
    body.referenceNumber = reference;
    if (data.bank === "cbe" && data.accountSuffix) {
      body.accountSuffix = data.accountSuffix;
      body.suffix = data.accountSuffix;
    }
  } else if (data.bank === "cbebirr") {
    body.receiptNumber = reference;
    if (data.phoneNumber) body.phoneNumber = data.phoneNumber;
  } else {
    body.reference = reference;
  }
  if (data.phoneNumber && (data.bank === "telebirr" || data.bank === "mpesa" || data.bank === "kaafiebirr")) {
    body.phoneNumber = data.phoneNumber;
  }
  const settlement = data.settlementAccount || getDefaultSettlementAccount();
  if (settlement) body.settlementAccount = settlement;
  return body;
}
async function pollVerificationStatus(apiKey, requestId, attempts = 6) {
  for (let i = 0; i < attempts; i++) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const response = await fetch(`https://verify.et/api/verify/${requestId}`, {
      headers: {
        "x-api-key": apiKey
      }
    });
    const json = await response.json();
    const processing = json.data?.processingStatus;
    if (processing === "completed" || json.data?.verified) {
      return json;
    }
    if (processing === "failed" || json.data?.status === "failed") {
      return json;
    }
  }
  return null;
}
function normalizeResult(envelope, expectedAmount) {
  const requestId = envelope.requestId || envelope.verification?.requestId;
  const rows = Array.isArray(envelope.data) ? envelope.data : [];
  const first = rows[0] ?? null;
  if (first?.verified || first?.status === "success" || envelope.verification?.verified) {
    const amount = first?.amount != null ? Number(first.amount) : void 0;
    if (expectedAmount != null && amount != null && Number.isFinite(amount) && Math.abs(amount - expectedAmount) > 1) {
      return {
        status: "failed",
        requestId,
        bank: first?.bank,
        amount,
        currency: first?.currency,
        senderName: first?.senderName,
        receiverName: first?.receiverName,
        referenceNumber: first?.referenceNumber || first?.transactionNumber || first?.receiptNumber,
        message: `Verified amount ${amount} does not match bill ${expectedAmount}.`,
        settlementMatched: first?.settlementAccountMatch?.matched,
        verifiedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
    }
    return {
      status: "verified",
      requestId,
      bank: first?.bank,
      amount,
      currency: first?.currency,
      senderName: first?.senderName,
      receiverName: first?.receiverName,
      referenceNumber: first?.referenceNumber || first?.transactionNumber || first?.receiptNumber,
      message: envelope.message || "Transaction verified successfully.",
      settlementMatched: first?.settlementAccountMatch?.matched,
      verifiedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  return {
    status: "failed",
    requestId,
    message: envelope.message || "Verification did not succeed."
  };
}
const verifyBankPayment_createServerFn_handler = createServerRpc({
  id: "a32ce9be68d8a911d71f72797e314ada86d20d8983190fe5ab0350b6f4a5dafa",
  name: "verifyBankPayment",
  filename: "src/lib/api/verify-et.functions.ts"
}, (opts) => verifyBankPayment.__executeServer(opts));
const verifyBankPayment = createServerFn({
  method: "POST"
}).validator(verifyPayloadSchema).handler(verifyBankPayment_createServerFn_handler, async ({
  data
}) => {
  const apiKey = getVerifyEtApiKey();
  if (!apiKey) {
    return {
      status: "unavailable",
      message: "Verify.ET API key is not configured (VERIFY_ET_API_KEY). Record the receipt number without live verification.",
      referenceNumber: data.reference
    };
  }
  const body = buildUpstreamBody(data);
  const idempotencyKey = `ethioplate-${data.orderNo || "order"}-${data.bank}-${data.reference}`.slice(0, 120);
  try {
    const response = await fetch("https://verify.et/api/verify?waitMs=8000", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify(body)
    });
    const json = await response.json();
    if (response.status === 202 && json.requestId) {
      const polled = await pollVerificationStatus(apiKey, json.requestId);
      if (polled) {
        return normalizeResult({
          ...polled,
          requestId: json.requestId,
          data: Array.isArray(polled.data) ? polled.data : json.data
        }, data.expectedAmount);
      }
      return {
        status: "failed",
        requestId: json.requestId,
        message: json.message || "Verification is still pending. Try again shortly."
      };
    }
    if (!response.ok) {
      return {
        status: "failed",
        requestId: json.requestId,
        message: json.message || `Verify.ET error (${response.status}).`,
        referenceNumber: data.reference
      };
    }
    return normalizeResult(json, data.expectedAmount);
  } catch (error) {
    return {
      status: "failed",
      message: error instanceof Error ? error.message : "Verify.ET request failed.",
      referenceNumber: data.reference
    };
  }
});
export {
  verifyBankPayment_createServerFn_handler
};

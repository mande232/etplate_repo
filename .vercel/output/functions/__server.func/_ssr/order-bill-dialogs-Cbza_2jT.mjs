import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as useStore, u as useAuth, ae as useT, a as useLang, b8 as canGenerateReceipt, X as formatETB, Q as Chip, ba as PAYMENT_METHODS, c_ as BANK_PAYMENT_METHODS, h as useCalendar, cZ as DEFAULT_RESTAURANT_PROFILE, a3 as orderLineName, V as showError, o as formatEthiopic, c$ as translateBonoUnit, bw as loadPosPrinterSettings, ce as resolvedPrinterMode, d0 as enqueueCustomerReceiptJob, W as showSuccess, d1 as printPosText } from "./router-Dl6hUJaj.mjs";
import { a as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-CmLFZvB9.mjs";
import { X, aE as ReceiptText, aS as Clock, E as Eye, ao as Printer, a_ as LockOpen, aC as ShieldCheck, ak as CircleCheck } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType, n as numberType, e as enumType } from "../_libs/zod.mjs";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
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
const verifyBankPayment = createServerFn({
  method: "POST"
}).validator(verifyPayloadSchema).handler(createSsrRpc("a32ce9be68d8a911d71f72797e314ada86d20d8983190fe5ab0350b6f4a5dafa"));
const BANK_FIELD_CONFIG = {
  cbe: {
    referenceLabel: "Reference number",
    referenceAmLabel: "የማጣቀሻ ቁጥር",
    referencePlaceholder: "e.g. FT1234567890",
    accountSuffix: {
      label: "Account suffix (last 8 digits)",
      amLabel: "የመለያ መጨረሻ (8 አሃዝ)",
      maxLength: 8,
      placeholder: "12345678"
    }
  },
  telebirr: {
    referenceLabel: "Transaction number",
    referenceAmLabel: "የግብይት ቁጥር",
    referencePlaceholder: "e.g. DET8FJGUJ4"
  },
  dashen: {
    referenceLabel: "Reference number",
    referenceAmLabel: "የማጣቀሻ ቁጥር",
    referencePlaceholder: "e.g. DSH123456"
  },
  boa: {
    referenceLabel: "Reference number",
    referenceAmLabel: "የማጣቀሻ ቁጥር",
    referencePlaceholder: "e.g. BOA789012"
  },
  cbebirr: {
    referenceLabel: "Receipt number",
    referenceAmLabel: "የደረሰኝ ቁጥር",
    referencePlaceholder: "e.g. CB1234567",
    phone: {
      label: "Phone (251XXXXXXXXX)",
      amLabel: "ስልክ (251XXXXXXXXX)",
      placeholder: "251XXXXXXXXX"
    }
  },
  awash: {
    referenceLabel: "Receipt URL or token",
    referenceAmLabel: "የደረሰኝ URL ወይም ቶከን",
    referencePlaceholder: "e.g. AWH-TOKEN-123"
  },
  mpesa: {
    referenceLabel: "Transaction number",
    referenceAmLabel: "የግብይት ቁጥር",
    referencePlaceholder: "e.g. SG12ABC456"
  },
  siinqee: {
    referenceLabel: "Receipt URL or token",
    referenceAmLabel: "የደረሰኝ URL ወይም ቶከን",
    referencePlaceholder: "e.g. SQ-TOKEN-789"
  },
  kaafiebirr: {
    referenceLabel: "Receipt URL or token",
    referenceAmLabel: "የደረሰኝ URL ወይም ቶከን",
    referencePlaceholder: "e.g. KE-TOKEN-456",
    phone: {
      label: "Phone (optional)",
      amLabel: "ስልክ (አማራጭ)",
      placeholder: "09xxxxxxxx"
    }
  }
};
const PAYMENT_TO_BANK = {
  CBE: "cbe",
  Telebirr: "telebirr",
  "CBE Birr": "cbebirr",
  Dashen: "dashen",
  BOA: "boa",
  Awash: "awash",
  MPESA: "mpesa",
  Siinqee: "siinqee",
  "Kaafi Ebirr": "kaafiebirr"
};
function paymentMethodRequiresBankReceipt(method) {
  return method in PAYMENT_TO_BANK;
}
function mapPaymentMethodToVerifyBank(method) {
  return PAYMENT_TO_BANK[method] ?? null;
}
function getBankFieldConfig(method) {
  const bank = PAYMENT_TO_BANK[method];
  return bank ? BANK_FIELD_CONFIG[bank] : null;
}
function isBankVerifyReady(method, reference, accountSuffix = "") {
  if (!reference.trim()) return false;
  const cfg = getBankFieldConfig(method);
  if (cfg?.accountSuffix) {
    return accountSuffix.replace(/\D/g, "").length === cfg.accountSuffix.maxLength;
  }
  return true;
}
const verifiedReferenceKeys = /* @__PURE__ */ new Set();
const VERIFIED_REFS_STORAGE_KEY = "ethioplate.verified-bank-refs";
function readPersistedVerifiedRefs() {
  if (typeof window === "undefined") return /* @__PURE__ */ new Set();
  try {
    const raw = window.localStorage.getItem(VERIFIED_REFS_STORAGE_KEY);
    if (!raw) return /* @__PURE__ */ new Set();
    const rows = JSON.parse(raw);
    return new Set(Array.isArray(rows) ? rows : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function rememberVerifiedReferenceKey(key) {
  verifiedReferenceKeys.add(key);
  if (typeof window === "undefined") return;
  const persisted = readPersistedVerifiedRefs();
  persisted.add(key);
  window.localStorage.setItem(VERIFIED_REFS_STORAGE_KEY, JSON.stringify([...persisted]));
}
function normalizeBankPaymentReference(reference) {
  return reference.trim().replace(/\s+/g, "").toUpperCase();
}
function bankPaymentReferenceKey(method, reference) {
  const bank = mapPaymentMethodToVerifyBank(method);
  const normalized = normalizeBankPaymentReference(reference);
  if (!bank || !normalized) return null;
  return `${bank}:${normalized}`;
}
function markBankReferenceVerified(method, reference) {
  const key = bankPaymentReferenceKey(method, reference);
  if (key) rememberVerifiedReferenceKey(key);
}
function findUsedBankPaymentReference(orders, method, reference, excludeOrderId) {
  const key = bankPaymentReferenceKey(method, reference);
  if (!key) return null;
  if (verifiedReferenceKeys.has(key) || readPersistedVerifiedRefs().has(key)) {
    return { source: "verified_session", method };
  }
  for (const order of orders) {
    if (excludeOrderId && order.id === excludeOrderId) continue;
    if (order.paymentStatus !== "Paid" || !order.payment) continue;
    const entries = order.payment.mixedBankPayments?.length ? order.payment.mixedBankPayments.map((entry) => ({
      method: entry.method,
      reference: entry.bankPaymentReference
    })) : order.payment.bankPaymentReference && order.payment.method !== "Cash" ? [{ method: order.payment.method, reference: order.payment.bankPaymentReference }] : [];
    for (const entry of entries) {
      if (bankPaymentReferenceKey(entry.method, entry.reference) === key) {
        return {
          source: "paid_order",
          method: entry.method,
          orderId: order.id,
          orderNo: order.orderNo
        };
      }
    }
  }
  return null;
}
function formatOrderQty(qty, unitLabel, lang = "en") {
  const value = qty.toLocaleString(void 0, { maximumFractionDigits: 3 });
  if (!unitLabel) return value;
  const unit = lang === "am" ? translateBonoUnit(unitLabel.trim().toUpperCase(), "am") : unitLabel;
  return `${value} ${unit}`;
}
function formatReceiptAmount(value) {
  return value.toFixed(2);
}
const RECEIPT_LABELS = {
  en: {
    reprint: "REPRINT",
    order: "ORDER",
    table: "TABLE",
    date: "DATE",
    total: "TOTAL",
    paid: "PAID",
    change: "CHANGE",
    tip: "TIP",
    waiter: "WAITER",
    unpaid: "UNPAID"
  },
  am: {
    reprint: "ድግግሞሽ",
    order: "ትዕዛዝ",
    table: "ጠረጴዛ",
    date: "ቀን",
    total: "ጠቅላላ",
    paid: "የተከፈለ",
    change: "ምላሽ",
    tip: "ጉርሻ",
    waiter: "አስተናጋጅ",
    unpaid: "ያልተከፈለ"
  }
};
function centerOnRule(value, ruleLength) {
  return value.padStart(Math.floor((ruleLength + value.length) / 2));
}
function customerReceiptText(order, receipt, options = {}) {
  const lang = options.lang === "am" ? "am" : "en";
  const label = RECEIPT_LABELS[lang];
  const rule = "------------------------------------------";
  const heading = receipt.restaurantName?.trim() || DEFAULT_RESTAURANT_PROFILE.name;
  const lines = [
    rule,
    centerOnRule(heading, rule.length),
    options.reprint ? centerOnRule(label.reprint, rule.length) : "",
    rule,
    `${label.order}: ${order.orderNo}`,
    `${label.table}: ${order.area} ${order.tableNumber}`,
    `${label.date}: ${receipt.generatedAt}`,
    rule
  ].filter(Boolean);
  for (const item of order.items) {
    const name = orderLineName(item, options.menuItems ?? [], lang);
    lines.push(
      `${formatOrderQty(item.qty, item.unitLabel, lang)} ${lang === "am" ? name : name.toUpperCase()}`
    );
    lines.push(`  ${formatReceiptAmount((item.unitPrice ?? 0) * item.qty)}`);
  }
  lines.push(rule, `${label.total}: ${formatReceiptAmount(receipt.grandTotal)}`);
  if (order.payment) {
    lines.push(`${label.paid}: ${formatReceiptAmount(order.payment.amountReceived)}`);
    if (order.payment.changeAmount > 0) {
      lines.push(`${label.change}: ${formatReceiptAmount(order.payment.changeAmount)}`);
    }
    if ((order.payment.tipAmount ?? 0) > 0) {
      lines.push(`${label.tip}: ${formatReceiptAmount(order.payment.tipAmount ?? 0)}`);
    }
    if (order.payment.collectedByWaiter) {
      lines.push(`${label.waiter}: ${order.payment.collectedByWaiter.toUpperCase()}`);
    }
  } else {
    lines.push(label.unpaid);
  }
  lines.push(rule);
  return lines.join("\n");
}
function escapeReceiptHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function printCustomerReceiptDocument(text, paperWidth = "80mm") {
  if (typeof window === "undefined") return;
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.position = "fixed";
  frame.style.left = "-10000px";
  frame.style.top = "0";
  frame.style.width = paperWidth;
  frame.style.height = "297mm";
  frame.style.border = "0";
  frame.srcdoc = `<!doctype html>
<html>
  <head>
    <title>Receipt</title>
    <style>
      @page { size: ${paperWidth} auto; margin: 0; }
      html, body {
        width: ${paperWidth};
        margin: 0;
        padding: 0;
        background: #fff;
        color: #000;
        font-family: "Noto Sans Ethiopic", "Nyala", "Abyssinica SIL", "Courier New", ui-monospace, Consolas, monospace;
        font-size: 14pt;
        line-height: 1.35;
      }
      pre { margin: 0; padding: 4mm 3mm; white-space: pre-wrap; font-family: inherit; }
    </style>
  </head>
  <body><pre>${escapeReceiptHtml(text)}</pre></body>
</html>`;
  let done = false;
  function printFrame() {
    if (done) return;
    const view = frame.contentWindow;
    if (!view) return;
    done = true;
    view.focus();
    view.print();
    window.setTimeout(() => frame.remove(), 1e3);
  }
  frame.addEventListener("load", printFrame);
  document.body.appendChild(frame);
  window.setTimeout(printFrame, 400);
}
async function sendReceiptToPrinter(args) {
  const text = customerReceiptText(args.order, args.receipt, {
    reprint: args.reprint,
    lang: args.lang,
    menuItems: args.menuItems
  });
  const settings = loadPosPrinterSettings();
  const mode = resolvedPrinterMode(settings);
  if (mode === "gateway") {
    const queued = await enqueueCustomerReceiptJob({
      orderId: args.order.id,
      orderNo: args.order.orderNo,
      tableNumber: args.order.tableNumber,
      area: args.order.area,
      text,
      printCount: args.receipt.printCount ?? 1,
      requestedBy: args.requestedBy,
      branch: void 0
    });
    if (!queued.ok) {
      showError(
        queued.error ? `Could not queue receipt: ${queued.error}` : "Could not queue receipt for the printer."
      );
      return;
    }
    showSuccess(args.reprint ? "Reprint queued." : "Receipt queued for printing.");
    return;
  }
  if (mode === "bluetooth" || mode === "network") {
    try {
      await printPosText(text);
    } catch (error) {
      showError(
        error instanceof Error ? error.message : "Receipt printing failed. Check Printer Settings."
      );
    }
    return;
  }
  printCustomerReceiptDocument(text);
}
function parseStoredDateTime(value) {
  if (!value) return null;
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(.+)$/);
  if (!match) return null;
  const [, day, month, year, time] = match;
  const parsed = /* @__PURE__ */ new Date(`${year}-${month}-${day}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return { date: parsed, time };
}
function formatReceiptDateTime(value, lang, calendar) {
  const parsed = parseStoredDateTime(value);
  if (!parsed) return value;
  const dateLabel = calendar === "ethiopian" ? formatEthiopic(parsed.date, lang) : parsed.date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  return `${dateLabel} ${parsed.time}`;
}
function uniqueNames(names) {
  const seen = /* @__PURE__ */ new Set();
  return names.reduce((items, name) => {
    const value = name.trim();
    const key = value.toLowerCase();
    if (!value || seen.has(key)) return items;
    seen.add(key);
    return [...items, value];
  }, []);
}
const PAYMENT_AM_LABELS = {
  Cash: "ጥሬ ገንዘብ",
  Mixed: "ቅልቅል",
  Telebirr: "ቴሌብር",
  "CBE Birr": "ሲቢኢ ብር"
};
function paymentMethodLabel(method, t) {
  return t(method, PAYMENT_AM_LABELS[method] ?? method);
}
function bankVerificationStatus(verification) {
  return verification?.status === "verified" ? "verified" : "recorded_unverified";
}
function duplicateReferenceMessage(conflict, t) {
  if (conflict.source === "verified_session") {
    return t(
      "This reference was already verified in this session.",
      "ይህ ማጣቀሻ ቁጥር በዚህ ክፍለ ጊዜ ቀድሞ ተረጋግጧል።"
    );
  }
  return t(
    `This reference is already used on paid order ${conflict.orderNo ?? conflict.orderId ?? ""}.`,
    `ይህ ማጣቀሻ ቁጥር በ${conflict.orderNo ?? conflict.orderId ?? "ተከፍሎ"} ትዕዛዝ ላይ ቀድሞ ጥቅም ላይ ውሏል።`
  );
}
function BillDialog({
  order,
  cashierName,
  onClose,
  onReceipt,
  onPaid,
  onSkippedStock
}) {
  const store = useStore();
  const { users } = useAuth();
  const t = useT();
  const lang = useLang();
  const currentOrder = store.orders.find((item) => item.id === order.id) ?? order;
  const receipt = currentOrder.receipt;
  const amountDue = receipt?.grandTotal ?? currentOrder.total;
  const receiptReady = canGenerateReceipt(currentOrder);
  const managerOptions = reactExports.useMemo(
    () => uniqueNames(
      users.filter((staffUser) => staffUser.role === "Branch Manager").map((staffUser) => staffUser.name)
    ).sort((a, b) => a.localeCompare(b)),
    [users]
  );
  const waiterPaymentOptions = reactExports.useMemo(
    () => uniqueNames([
      currentOrder.waiter,
      ...users.filter((staffUser) => staffUser.role === "Waiter").map((staffUser) => staffUser.name)
    ]).sort((a, b) => a.localeCompare(b)),
    [currentOrder.waiter, users]
  );
  const [method, setMethod] = reactExports.useState("Cash");
  const [collectedByWaiter, setCollectedByWaiter] = reactExports.useState(currentOrder.waiter);
  const [receivedByCashier, setReceivedByCashier] = reactExports.useState(cashierName);
  const [amountReceived, setAmountReceived] = reactExports.useState(Math.ceil(amountDue / 10) * 10);
  const [manualTipAmount, setManualTipAmount] = reactExports.useState(0);
  const [keepAsTip, setKeepAsTip] = reactExports.useState(false);
  const [managerName, setManagerName] = reactExports.useState(managerOptions[0] ?? cashierName);
  const [bankPaymentReference, setBankPaymentReference] = reactExports.useState("");
  const [accountSuffix, setAccountSuffix] = reactExports.useState("");
  const [payerPhone, setPayerPhone] = reactExports.useState("");
  const [verification, setVerification] = reactExports.useState(null);
  const [verifying, setVerifying] = reactExports.useState(false);
  const [verifyError, setVerifyError] = reactExports.useState(null);
  const freshEntry = () => ({
    reference: "",
    accountSuffix: "",
    phone: "",
    verification: null,
    verifying: false,
    verifyError: null
  });
  const [mixedEntries, setMixedEntries] = reactExports.useState({});
  const mixedSelected = Object.keys(mixedEntries);
  const extraAmount = Math.max(0, amountReceived - amountDue);
  const requestedTip = Math.max(0, manualTipAmount);
  const tip = keepAsTip ? extraAmount : Math.min(requestedTip, extraAmount);
  const change = Math.max(0, extraAmount - tip);
  const requiredAmount = amountDue + (keepAsTip ? 0 : requestedTip);
  const isMixed = method === "Mixed";
  const needsBankReceipt = isMixed ? mixedSelected.length > 0 : paymentMethodRequiresBankReceipt(method);
  const bankConfig = !isMixed ? getBankFieldConfig(method) : null;
  reactExports.useEffect(() => {
    if (!managerOptions.includes(managerName)) {
      setManagerName(managerOptions[0] ?? cashierName);
    }
  }, [cashierName, managerName, managerOptions]);
  reactExports.useEffect(() => {
    setVerification(null);
    setVerifyError(null);
  }, [method, bankPaymentReference, accountSuffix, payerPhone]);
  reactExports.useEffect(() => {
    setBankPaymentReference("");
    setAccountSuffix("");
    setPayerPhone("");
    setVerification(null);
    setVerifyError(null);
    if (!isMixed) setMixedEntries({});
  }, [method]);
  function toggleMixedBank(bm) {
    setMixedEntries((prev) => {
      if (bm in prev) {
        const next = { ...prev };
        delete next[bm];
        return next;
      }
      return { ...prev, [bm]: freshEntry() };
    });
  }
  function referenceAlreadyUsed(method2, reference) {
    return findUsedBankPaymentReference(store.orders, method2, reference, currentOrder.id);
  }
  function updateMixedEntry(bm, patch) {
    setMixedEntries((prev) => {
      const entry = prev[bm];
      if (!entry) return prev;
      const updated = { ...entry, ...patch };
      if (patch.reference !== void 0 || patch.accountSuffix !== void 0 || patch.phone !== void 0) {
        updated.verification = null;
        updated.verifyError = null;
      }
      return { ...prev, [bm]: updated };
    });
  }
  function updateTipAmount(value) {
    const next = Math.max(0, Number.isFinite(value) ? value : 0);
    setKeepAsTip(false);
    setManualTipAmount(next);
    setAmountReceived((current) => Math.max(current, amountDue + next));
    setVerification(null);
    setVerifyError(null);
    setMixedEntries(
      (current) => Object.fromEntries(
        Object.entries(current).map(([key, entry]) => [
          key,
          { ...entry, verification: null, verifyError: null }
        ])
      )
    );
  }
  async function verifyPaymentReceipt(bankMethod) {
    if (isMixed && bankMethod) {
      const entry = mixedEntries[bankMethod];
      if (!entry || !isBankVerifyReady(bankMethod, entry.reference, entry.accountSuffix)) return;
      if (entry.verification?.status === "verified") return;
      const conflict2 = referenceAlreadyUsed(bankMethod, entry.reference);
      if (conflict2) {
        updateMixedEntry(bankMethod, {
          verifyError: duplicateReferenceMessage(conflict2, t)
        });
        return;
      }
      const bank2 = mapPaymentMethodToVerifyBank(bankMethod);
      if (!bank2) return;
      const suffix2 = entry.accountSuffix.replace(/\D/g, "");
      updateMixedEntry(bankMethod, { verifying: true, verifyError: null });
      try {
        const result = await verifyBankPayment({
          data: {
            bank: bank2,
            reference: entry.reference.trim(),
            accountSuffix: suffix2 || void 0,
            phoneNumber: entry.phone.trim() || void 0,
            expectedAmount: requiredAmount,
            orderNo: currentOrder.orderNo
          }
        });
        if (result.status === "unavailable") {
          updateMixedEntry(bankMethod, {
            verifying: false,
            verification: { ...result, status: "recorded_unverified", referenceNumber: entry.reference.trim() }
          });
        } else if (result.status === "verified") {
          markBankReferenceVerified(bankMethod, entry.reference);
          updateMixedEntry(bankMethod, { verifying: false, verification: result });
        } else {
          updateMixedEntry(bankMethod, {
            verifying: false,
            verification: result,
            verifyError: result.message || "Verification failed."
          });
        }
      } catch (error) {
        updateMixedEntry(bankMethod, {
          verifying: false,
          verification: null,
          verifyError: error instanceof Error ? error.message : "Verification failed."
        });
      }
      return;
    }
    if (!needsBankReceipt || !isBankVerifyReady(method, bankPaymentReference, accountSuffix)) return;
    if (verification?.status === "verified") return;
    const conflict = referenceAlreadyUsed(method, bankPaymentReference);
    if (conflict) {
      setVerifyError(duplicateReferenceMessage(conflict, t));
      return;
    }
    const bank = mapPaymentMethodToVerifyBank(method);
    if (!bank) return;
    const suffix = accountSuffix.replace(/\D/g, "");
    setVerifying(true);
    setVerifyError(null);
    try {
      const result = await verifyBankPayment({
        data: {
          bank,
          reference: bankPaymentReference.trim(),
          accountSuffix: suffix || void 0,
          phoneNumber: payerPhone.trim() || void 0,
          expectedAmount: requiredAmount,
          orderNo: currentOrder.orderNo
        }
      });
      if (result.status === "unavailable") {
        setVerification({
          ...result,
          status: "recorded_unverified",
          referenceNumber: bankPaymentReference.trim(),
          message: result.message || "Live verification unavailable. Receipt number will be saved with the payment."
        });
        setVerifyError(null);
      } else if (result.status === "verified") {
        markBankReferenceVerified(method, bankPaymentReference);
        setVerification(result);
        if (result.amount != null && Number.isFinite(result.amount)) {
          setAmountReceived(Math.max(requiredAmount, Number(result.amount)));
        }
      } else {
        setVerification(result);
        setVerifyError(result.message || "Verification failed.");
      }
    } catch (error) {
      setVerification(null);
      setVerifyError(error instanceof Error ? error.message : "Verification failed.");
    } finally {
      setVerifying(false);
    }
  }
  function generateReceipt() {
    const generated = store.generateReceipt(currentOrder.id, { generatedBy: cashierName }, currentOrder);
    if (!generated) {
      showError(
        t(
          "Could not generate a receipt for this bill.",
          "ለዚህ ሂሳብ ደረሰኝ መፍጠር አልተቻለም።"
        )
      );
      return;
    }
    const viewOrder = {
      ...currentOrder,
      status: "RECEIPT_GENERATED",
      paymentStatus: "Unpaid",
      receipt: generated,
      receiptNumber: generated.receiptNumber,
      receiptGeneratedAt: generated.generatedAt,
      receiptGeneratedBy: generated.generatedBy,
      lockedForEditing: true,
      total: generated.grandTotal
    };
    setAmountReceived(Math.ceil(generated.grandTotal / 10) * 10);
    onReceipt(viewOrder, generated);
  }
  function previewReceipt() {
    if (!receipt) return;
    onReceipt(currentOrder, receipt);
  }
  async function printReceipt() {
    const result = store.recordReceiptPrint(currentOrder.id);
    if (!result) return;
    const viewOrder = { ...currentOrder, receipt: result.receipt };
    onReceipt(viewOrder, result.receipt, result.reprint);
    try {
      await sendReceiptToPrinter({
        order: viewOrder,
        receipt: result.receipt,
        reprint: result.reprint,
        lang,
        menuItems: store.menuItems,
        requestedBy: cashierName
      });
    } catch (error) {
      showError(
        error instanceof Error ? error.message : "Could not print receipt."
      );
    }
  }
  async function closeBill() {
    if (!receipt) return;
    if (!(amountReceived >= requiredAmount && collectedByWaiter.trim() && receivedByCashier.trim())) return;
    if (isMixed && mixedSelected.length > 0) {
      const mixedPayments = mixedSelected.map((m) => {
        const e = mixedEntries[m];
        return {
          method: m,
          bankPaymentReference: e.reference.trim(),
          bankAccountSuffix: e.accountSuffix.trim() || void 0,
          bankPaymentPhone: e.phone.trim() || void 0,
          verificationStatus: bankVerificationStatus(e.verification),
          verificationRequestId: e.verification?.requestId,
          verificationBank: e.verification?.bank,
          verificationAmount: e.verification?.amount,
          verificationMessage: e.verification?.message,
          verifiedAt: e.verification?.verifiedAt
        };
      });
      const first = mixedPayments[0];
      const result2 = store.closeOrderPayment(
        currentOrder.id,
        {
          method: "Mixed",
          collectedByWaiter,
          receivedByCashier,
          amountReceived,
          keepAsTip,
          tipAmount: tip,
          closedByCashier: receivedByCashier,
          bankPaymentReference: first?.bankPaymentReference,
          bankAccountSuffix: first?.bankAccountSuffix,
          bankPaymentPhone: first?.bankPaymentPhone,
          verificationStatus: first?.verificationStatus,
          verificationRequestId: first?.verificationRequestId,
          verificationBank: first?.verificationBank,
          verificationAmount: first?.verificationAmount,
          verificationMessage: first?.verificationMessage,
          verifiedAt: first?.verifiedAt,
          mixedBankPayments: mixedPayments
        },
        currentOrder
      );
      if (result2 && receipt) {
        const { payment, skippedItems } = result2;
        if (skippedItems.length > 0) onSkippedStock(skippedItems);
        const paidReceipt = { ...receipt, paymentStatus: "Paid" };
        const paidOrder = {
          ...currentOrder,
          status: "CLOSED",
          paymentStatus: "Paid",
          receipt: paidReceipt,
          payment
        };
        onPaid(paidOrder);
      } else {
        showError(t("Could not close this bill.", "ይህን ሂሳብ መዝጋት አልተቻለም።"));
      }
      return;
    }
    const verificationStatus = needsBankReceipt ? bankVerificationStatus(verification) : "skipped";
    const result = store.closeOrderPayment(
      currentOrder.id,
      {
        method,
        collectedByWaiter,
        receivedByCashier,
        amountReceived,
        keepAsTip,
        tipAmount: tip,
        closedByCashier: receivedByCashier,
        bankPaymentReference: needsBankReceipt ? bankPaymentReference.trim() : void 0,
        bankAccountSuffix: needsBankReceipt ? accountSuffix.trim() || void 0 : void 0,
        bankPaymentPhone: needsBankReceipt ? payerPhone.trim() || void 0 : void 0,
        verificationStatus,
        verificationRequestId: verification?.requestId,
        verificationBank: verification?.bank,
        verificationAmount: verification?.amount,
        verificationMessage: verification?.message,
        verifiedAt: verification?.verifiedAt
      },
      currentOrder
    );
    if (result && receipt) {
      const { payment, skippedItems } = result;
      if (skippedItems.length > 0) onSkippedStock(skippedItems);
      const paidReceipt = { ...receipt, paymentStatus: "Paid" };
      const paidOrder = {
        ...currentOrder,
        status: "CLOSED",
        paymentStatus: "Paid",
        receipt: paidReceipt,
        payment,
        paymentReceivedAt: payment.paymentReceivedAt,
        closedByCashier: payment.closedByCashier
      };
      onPaid(paidOrder);
    } else {
      showError(t("Could not close this bill.", "ይህን ሂሳብ መዝጋት አልተቻለም።"));
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-2xl w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Order bill", "የትዕዛዝ ሂሳብ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-surface-2 p-4 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
        order.orderNo,
        " · ",
        order.area,
        " · ",
        order.tableNumber
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-semibold mt-1", children: formatETB(amountDue) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 mt-3 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          t("Ordered by", "ያዘዘው"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: currentOrder.orderedByWaiter })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          t("Entered by", "ያስገባው"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: currentOrder.enteredByCashier === "Pending cashier" ? t("Pending cashier", "ካሸር እየተጠበቀ") : currentOrder.enteredByCashier })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold", children: t("Receipt generation", "የደረሰኝ መፍጠር") }) }),
        receipt ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Generated", "ተፈጥሯል") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Unpaid", "ያልተከፈለ") })
      ] }),
      receipt ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid sm:grid-cols-2 gap-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-muted-foreground", children: t("Receipt number", "የደረሰኝ ቁጥር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: receipt.receiptNumber })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-muted-foreground", children: t("Generated", "ተፈጥሯል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            receipt.generatedAt,
            " by ",
            receipt.generatedBy
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-muted-foreground", children: t("Payment status", "የክፍያ ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(
            currentOrder.paymentStatus,
            currentOrder.paymentStatus === "Unpaid" ? "ያልተከፈለ" : "ተከፍሏል"
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-muted-foreground", children: t("Editing lock", "የማስተካከያ መቆለፊያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: currentOrder.lockedForEditing === false ? t("Manager authorized", "በሥራ አስኪያጅ ተፈቅዷል") : t("Locked after receipt", "ከደረሰኙ በኋላ ተቆልፏል") })
        ] })
      ] }) : receiptReady ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: generateReceipt,
          className: "mt-4 h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-2 shadow-[var(--shadow-glow)]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptText, { className: "size-4" }),
            " ",
            t("Generate Receipt", "ደረሰኝ ፍጠር")
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          disabled: true,
          className: "mt-4 h-10 px-4 rounded-lg bg-muted text-muted-foreground text-sm font-semibold inline-flex items-center gap-2 cursor-not-allowed",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-4" }),
            " ",
            t("Order not processed", "ትዕዛዝ አልተከናወነም")
          ]
        }
      ),
      receipt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: previewReceipt,
            className: "h-9 px-3 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-4" }),
              " ",
              t("Preview receipt", "የደረሰኝ ቅድመ እይታ")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: printReceipt,
            className: "h-9 px-3 rounded-lg bg-foreground text-background text-sm font-medium inline-flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
              " ",
              receipt.printCount > 0 ? t("Reprint receipt", "ደረሰኙን እንደገና አትም") : t("Print receipt", "ደረሰኙን አትም")
            ]
          }
        ),
        currentOrder.lockedForEditing !== false ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: managerName,
              onChange: (e) => setManagerName(e.target.value),
              className: "h-9 px-3 rounded-lg border border-border bg-card text-xs focus:outline-none",
              children: (managerOptions.length ? managerOptions : [managerName]).map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => store.authorizeReceiptChanges(currentOrder.id, managerName),
              className: "h-9 px-3 rounded-lg border border-border text-xs font-medium inline-flex items-center gap-1.5 hover:bg-surface-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LockOpen, { className: "size-3.5" }),
                " ",
                t("Manager authorize", "በሥራ አስኪያጅ አስፈቅድ")
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto h-9 px-3 rounded-lg bg-teff/10 text-teff text-xs font-medium inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LockOpen, { className: "size-3.5" }),
          " ",
          t("Authorized by", "ያስፈቀደው"),
          " ",
          currentOrder.managerAuthorizedChangesBy
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-2", children: t("Payment method", "የክፍያ ዘዴ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: PAYMENT_METHODS.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setMethod(option),
          disabled: !receipt,
          className: `h-10 rounded-xl border text-xs font-medium transition-colors disabled:opacity-40 ${method === option ? "border-ember bg-ember/10 text-ember" : "border-border bg-card hover:bg-surface-2"}`,
          children: paymentMethodLabel(option, t)
        },
        option
      )) })
    ] }),
    isMixed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 mb-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-sm", children: t("Mixed payment — Cash + Bank", "ቅልቅል ክፍያ — ጥሬ ገንዘብ + ባንክ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: BANK_PAYMENT_METHODS.map((bm) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => toggleMixedBank(bm),
          className: `h-9 rounded-lg border text-xs font-medium transition-colors ${bm in mixedEntries ? "border-ember bg-ember/10 text-ember" : "border-border bg-surface-2 hover:bg-surface-2/80"}`,
          children: paymentMethodLabel(bm, t)
        },
        bm
      )) })
    ] }),
    isMixed && mixedSelected.map((bm) => {
      const entry = mixedEntries[bm];
      const cfg = getBankFieldConfig(bm);
      if (!entry || !cfg) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 mb-3 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-sm", children: paymentMethodLabel(bm, t) }),
          entry.verification?.status === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Verified", "ተረጋግጧል") }),
          entry.verification?.status === "recorded_unverified" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Saved", "ተመዝግቧል") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t(cfg.referenceLabel, cfg.referenceAmLabel) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: entry.reference,
              disabled: !receipt,
              onChange: (e) => updateMixedEntry(bm, { reference: e.target.value }),
              placeholder: cfg.referencePlaceholder,
              className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
            }
          )
        ] }),
        cfg.accountSuffix && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t(cfg.accountSuffix.label, cfg.accountSuffix.amLabel) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: entry.accountSuffix,
              disabled: !receipt,
              maxLength: cfg.accountSuffix.maxLength,
              onChange: (e) => updateMixedEntry(bm, {
                accountSuffix: e.target.value.replace(/\D/g, "").slice(0, cfg.accountSuffix.maxLength)
              }),
              placeholder: cfg.accountSuffix.placeholder,
              className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
            }
          )
        ] }),
        cfg.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t(cfg.phone.label, cfg.phone.amLabel) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: entry.phone,
              disabled: !receipt,
              onChange: (e) => updateMixedEntry(bm, { phone: e.target.value }),
              placeholder: cfg.phone.placeholder,
              className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: !receipt || !isBankVerifyReady(bm, entry.reference, entry.accountSuffix) || entry.verifying || entry.verification?.status === "verified" || Boolean(referenceAlreadyUsed(bm, entry.reference)),
              onClick: () => void verifyPaymentReceipt(bm),
              className: "h-9 px-3 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2 disabled:opacity-40",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
                entry.verifying ? t("Verifying…", "እየተረጋገጠ…") : t("Verify (optional)", "አረጋግጥ (አማራጭ)")
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => toggleMixedBank(bm),
              className: "h-9 px-3 rounded-lg border border-border text-xs font-medium inline-flex items-center gap-1.5 hover:bg-surface-2 text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }),
                " ",
                t("Remove", "አስወግድ")
              ]
            }
          )
        ] }),
        entry.verification?.status === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-teff/10 text-teff px-3 py-2 text-xs space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: entry.verification.message }),
          entry.verification.amount != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            t("Verified amount", "የተረጋገጠ መጠን"),
            ": ",
            formatETB(entry.verification.amount),
            entry.verification.senderName ? ` · ${entry.verification.senderName}` : ""
          ] })
        ] }),
        (entry.verifyError || entry.verification?.status === "failed" || referenceAlreadyUsed(bm, entry.reference)) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-destructive/10 text-destructive px-3 py-2 text-xs", children: entry.verifyError || entry.verification?.message || duplicateReferenceMessage(referenceAlreadyUsed(bm, entry.reference), t) })
      ] }, bm);
    }),
    !isMixed && needsBankReceipt && bankConfig && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 mb-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold", children: t("Bank payment receipt", "የባንክ ክፍያ ደረሰኝ") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t(bankConfig.referenceLabel, bankConfig.referenceAmLabel) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: bankPaymentReference,
            disabled: !receipt,
            onChange: (e) => setBankPaymentReference(e.target.value),
            placeholder: bankConfig.referencePlaceholder,
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
          }
        )
      ] }),
      bankConfig.accountSuffix && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t(bankConfig.accountSuffix.label, bankConfig.accountSuffix.amLabel) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: accountSuffix,
            disabled: !receipt,
            maxLength: bankConfig.accountSuffix.maxLength,
            onChange: (e) => setAccountSuffix(
              e.target.value.replace(/\D/g, "").slice(0, bankConfig.accountSuffix.maxLength)
            ),
            placeholder: bankConfig.accountSuffix.placeholder,
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
          }
        )
      ] }),
      bankConfig.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t(bankConfig.phone.label, bankConfig.phone.amLabel) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: payerPhone,
            disabled: !receipt,
            onChange: (e) => setPayerPhone(e.target.value),
            placeholder: bankConfig.phone.placeholder,
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            disabled: !receipt || !isBankVerifyReady(method, bankPaymentReference, accountSuffix) || verifying || verification?.status === "verified" || Boolean(referenceAlreadyUsed(method, bankPaymentReference)),
            onClick: () => void verifyPaymentReceipt(),
            className: "h-9 px-3 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2 disabled:opacity-40",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
              verifying ? t("Verifying…", "እየተረጋገጠ…") : t("Verify (optional)", "አረጋግጥ (አማራጭ)")
            ]
          }
        ),
        verification?.status === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Verified", "ተረጋግጧል") }),
        verification?.status === "recorded_unverified" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Saved without live verify", "ያለ ቀጥተኛ ማረጋገጫ ተመዝግቧል") })
      ] }),
      verification?.status === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-teff/10 text-teff px-3 py-2 text-xs space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: verification.message }),
        verification.amount != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          t("Verified amount", "የተረጋገጠ መጠን"),
          ": ",
          formatETB(verification.amount),
          verification.senderName ? ` · ${verification.senderName}` : ""
        ] }),
        verification.requestId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono opacity-80", children: [
          "ID ",
          verification.requestId
        ] })
      ] }),
      (verifyError || verification?.status === "failed" || referenceAlreadyUsed(method, bankPaymentReference)) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-destructive/10 text-destructive px-3 py-2 text-xs", children: verifyError || verification?.message || duplicateReferenceMessage(referenceAlreadyUsed(method, bankPaymentReference), t) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Collected by waiter", "በአስተናጋጅ የተሰበሰበ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: collectedByWaiter,
            onChange: (e) => setCollectedByWaiter(e.target.value),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none",
            children: waiterPaymentOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Received by cashier", "በካሸር የተቀበለ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: receivedByCashier,
            onChange: (e) => setReceivedByCashier(e.target.value),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Amount received", "የተቀበለው መጠን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            min: 0,
            value: amountReceived,
            disabled: !receipt,
            onChange: (e) => setAmountReceived(Number(e.target.value)),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Add waiter tip", "የአስተናጋጅ ጥቅማጥቅም ጨምር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            min: 0,
            step: 1,
            value: manualTipAmount,
            disabled: !receipt || keepAsTip,
            onChange: (e) => updateTipAmount(Number(e.target.value)),
            className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 flex gap-1", children: [5, 10, 15].map((percent) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            disabled: !receipt,
            onClick: () => updateTipAmount(Math.round(amountDue * percent) / 100),
            className: "h-7 flex-1 rounded-md border border-border bg-card text-[11px] font-semibold hover:bg-surface-2 disabled:opacity-40",
            children: [
              percent,
              "%"
            ]
          },
          percent
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Payment time", "የክፍያ ሰዓት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full mt-1 h-10 px-3 rounded-lg border border-border bg-surface-2 text-sm flex items-center", children: t("Recorded on confirmation", "በማረጋገጫ ተመዝግቧል") })
      ] })
    ] }),
    extraAmount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mb-3 flex items-start gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "checkbox",
          className: "mt-0.5",
          checked: keepAsTip,
          onChange: (e) => {
            setKeepAsTip(e.target.checked);
            if (e.target.checked) setManualTipAmount(0);
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(
        "Keep extra as waiter tip (do not return change)",
        "ተጨማሪውን እንደ የአስተናጋጅ ጥቅማጥቅም ያቆዩ (ተመላሽ አይመልሱ)"
      ) })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-3 mb-4 space-y-1 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Grand total", "ጠቅላላ ድምር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(amountDue) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Amount received", "የተቀበለው መጠን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(amountReceived) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Change amount", "ተመላሽ መጠን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(change) })
      ] }),
      tip > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold text-gold-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Waiter tip", "የአስተናጋጅ ጥቅማጥቅም") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(tip) })
      ] }) : null
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => void closeBill(),
        disabled: !receipt || amountReceived < requiredAmount || !collectedByWaiter.trim() || !receivedByCashier.trim(),
        className: "w-full h-11 rounded-lg bg-ember text-ember-foreground font-semibold shadow-[var(--shadow-glow)] inline-flex items-center justify-center gap-2 disabled:opacity-40",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4" }),
          " ",
          t("Record payment and close bill", "ክፍያውን መዝግብ እና ሂሳቡን ዝጋ")
        ]
      }
    )
  ] }) });
}
function ReceiptDialog({ view, onClose }) {
  const { order: initialOrder, reprint } = view;
  const t = useT();
  const lang = useLang();
  const calendar = useCalendar();
  const store = useStore();
  const { user } = useAuth();
  const [printing, setPrinting] = reactExports.useState(false);
  const liveOrder = store.orders.find((row) => row.id === initialOrder.id) ?? initialOrder;
  const order = liveOrder;
  const receipt = liveOrder.receipt ?? view.receipt;
  const displayReceiptDate = formatReceiptDateTime(receipt.generatedAt, lang, calendar);
  const unpaid = !order.payment || order.paymentStatus === "Unpaid";
  async function printReceipt() {
    const result = store.recordReceiptPrint(order.id);
    if (!result) return;
    setPrinting(true);
    try {
      await sendReceiptToPrinter({
        order: { ...order, receipt: result.receipt },
        receipt: result.receipt,
        reprint: result.reprint,
        lang,
        menuItems: store.menuItems,
        requestedBy: user?.name ?? t("Waiter", "አስተናጋጅ")
      });
    } catch (error) {
      showError(error instanceof Error ? error.message : t("Could not print receipt.", "ደረሰኝ ማተም አልተቻለም።"));
    } finally {
      setPrinting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: t("Customer receipt", "የደንበኛ ደረሰኝ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("Show this bill to the customer.", "ይህን ሂሳብ ለደንበኛው ያሳዩ።") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-[13px] leading-5 bg-white text-black rounded-xl border-2 border-dashed border-black/40 p-5 shadow-inner max-w-[320px] mx-auto [font-family:'Noto_Sans_Ethiopic','Nyala','Abyssinica_SIL',ui-monospace,Consolas,monospace]", children: [
      (reprint || (receipt.printCount ?? 0) > 1) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center border border-black py-1 mb-3 font-bold tracking-widest text-[11px]", children: t("REPRINT", "እንደገና አትም") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center border-b-2 border-black pb-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-black text-lg tracking-wide", children: receipt.restaurantName?.trim() || DEFAULT_RESTAURANT_PROFILE.name }),
        receipt.branchName ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[11px]", children: receipt.branchName }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 text-[12px] mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Order", "ትዕዛዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: order.orderNo })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Table", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
            order.area,
            " · ",
            order.tableNumber
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: order.waiter })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Date", "ቀን") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: displayReceiptDate })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_40px_72px] gap-2 border-y border-dashed border-black py-1 font-semibold text-[11px] uppercase tracking-wide", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Item", "እቃ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: t("Qty", "ብዛት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: t("Price", "ዋጋ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 py-2", children: order.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-[1fr_40px_72px] gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-words", children: orderLineName(item, store.menuItems, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: formatOrderQty(item.qty, item.unitLabel, lang) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right font-semibold", children: formatReceiptAmount((item.unitPrice ?? 0) * item.qty) })
          ]
        },
        `${item.menuItemId ?? item.name}-${item.station}-${index}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex justify-between gap-4 border-t-2 border-black pt-3 font-black text-base", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("TOTAL", "ጠቅላላ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatReceiptAmount(receipt.grandTotal) })
      ] }),
      order.payment ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-0.5 border-t border-dashed border-black pt-2 text-[12px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Paid", "ተከፍሏል") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatReceiptAmount(order.payment.amountReceived) })
        ] }),
        order.payment.changeAmount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Change", "ተመላሽ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatReceiptAmount(order.payment.changeAmount) })
        ] }) : null,
        (order.payment.tipAmount ?? 0) > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Tip", "ጥቅማጥቅም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatReceiptAmount(order.payment.tipAmount ?? 0) })
        ] }) : null,
        order.payment.collectedByWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: order.payment.collectedByWaiter })
        ] }) : null
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 border-t border-dashed border-black pt-2 text-center text-[11px] font-semibold uppercase tracking-wide", children: t("Unpaid", "ያልተከፈለ") })
    ] }),
    unpaid ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-xs text-muted-foreground", children: t("Take this to the cashier for payment.", "ክፍያውን ለካሸር ይውሰዱ።") }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => void printReceipt(),
          disabled: printing,
          className: "h-10 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
            printing ? t("Printing…", "በማተም…") : t("Print for customer", "ለደንበኛ አትም")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold",
          children: t("Done", "ተጠናቋል")
        }
      )
    ] })
  ] }) });
}
export {
  BillDialog as B,
  ReceiptDialog as R
};

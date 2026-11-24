import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useAuth, u as useStore, l as useStockManagementModule, a6 as useT, dP as buildInventoryAccessContext, dQ as buildInventoryActorContext, dM as isManagerInventoryRole, dR as resolveEffectiveWorkspace, P as PageHeader, ab as RealtimeBadge, cQ as CENTRAL_STOCK_LOCATIONS, dG as stockLocationLabel, G as Chip, D as Stat, L as formatETB, F as Card, J as showError, dS as approvePurchaseOrderAsActor, K as showSuccess, dT as approvePurchaseRequisitionAsActor, p as dateKey, dU as convertPurchaseRequisitionToPurchaseOrderAsActor, dV as confirmGoodsReceivingVoucherAsActor, di as appendImmutableLedgerEntries, dN as validateInventoryDocumentApproval, dg as nextInventoryDocumentNumber, dO as monthKey$1 } from "./router-Vb911OjB.mjs";
import "../_libs/sonner.mjs";
import { ae as UserPlus, k as Plus, X } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/react-day-picker.mjs";
import "../_libs/date-fns__tz.mjs";
import "../_libs/date-fns.mjs";
const FINANCE_PAY_ROLES = /* @__PURE__ */ new Set([
  "Administrator",
  "Inventory Administrator",
  "Branch Manager",
  "Supervisor",
  "Store Manager",
  "Accountant"
]);
function canPaySupplier(role) {
  return FINANCE_PAY_ROLES.has(role);
}
function assertPurchaseOrderReceivable(order) {
  if (!["Approved", "Partially Received"].includes(order.status)) {
    throw new Error("Goods can only be received against approved purchase orders.");
  }
}
function buildPurchaseRequisitionFromSupplierRequest(input) {
  const requisitionNumber = nextInventoryDocumentNumber(
    "PR",
    input.existingRequisitionNumbers ?? []
  );
  const now = (/* @__PURE__ */ new Date()).toISOString();
  return {
    id: `pr-${Date.now()}`,
    documentType: "Purchase Requisition",
    documentNumber: requisitionNumber,
    requisitionNumber,
    status: "Submitted",
    createdAt: now,
    createdBy: input.requestedBy,
    requestingStore: input.requestingStore,
    requiredDate: input.requiredDate,
    requestedBy: input.requestedBy,
    notes: input.notes,
    approvalHistory: [{ id: `hist-${Date.now()}`, action: "Submitted", actedBy: input.requestedBy, actedAt: now }],
    lines: [
      {
        id: `pr-line-${Date.now()}`,
        itemId: input.item.id,
        itemName: input.item.name,
        currentStock: input.currentStockAtStore ?? 0,
        reorderLevel: input.item.reorderLevel,
        requestedQuantity: input.requestedQuantity,
        approvedQuantity: 0,
        unit: input.item.baseUnit,
        reason: input.reason?.trim() || "Supplier procurement request"
      }
    ]
  };
}
function applyPurchaseOrderPricing(order, unitPrices) {
  const lines = order.lines.map((line) => {
    const unitPrice = unitPrices[line.itemId] ?? line.unitPrice ?? 0;
    const totalCost = Math.round(line.orderedQuantity * unitPrice * 100) / 100;
    return { ...line, unitPrice, totalCost };
  });
  return { ...order, lines };
}
function buildGoodsReceivingVoucherDraft(input) {
  assertPurchaseOrderReceivable(input.purchaseOrder);
  const line = input.purchaseOrder.lines.find((row) => row.itemId === input.itemId);
  if (!line) throw new Error("Purchase order line not found for selected item.");
  const voucherNo = nextInventoryDocumentNumber("GRV", input.existingGrvNumbers ?? []);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  return {
    id: `grv-${Date.now()}`,
    documentType: "Goods Receiving Voucher",
    documentNumber: voucherNo,
    grvNumber: voucherNo,
    status: "Draft",
    createdAt: now,
    createdBy: input.createdBy,
    purchaseOrderReference: input.purchaseOrder.purchaseOrderNumber,
    supplier: input.purchaseOrder.supplier,
    destinationStore: input.purchaseOrder.destinationStore,
    receivingDate: input.receivingDate,
    receivedBy: input.receivedBy,
    approvalHistory: [{ id: `hist-${Date.now()}`, action: "Created", actedBy: input.createdBy, actedAt: now }],
    lines: [
      {
        id: `grv-line-${Date.now()}`,
        itemId: line.itemId,
        itemName: line.itemName,
        orderedQuantity: line.orderedQuantity,
        receivedQuantity: input.receivedQuantity,
        rejectedQuantity: input.rejectedQuantity ?? 0,
        freeQuantity: input.freeQuantity ?? 0,
        unit: line.unit,
        unitCost: input.unitCost,
        batchNumber: input.batchNumber?.trim() || void 0,
        expiryDate: input.expiryDate || void 0
      }
    ]
  };
}
function canActorApproveRequisition(actor, requisition) {
  return validateInventoryDocumentApproval(actor, requisition, "approve", requisition.requestingStore).ok;
}
function canActorConvertRequisition(actor, requisition) {
  return validateInventoryDocumentApproval(actor, requisition, "post", requisition.requestingStore).ok;
}
function canActorApprovePurchaseOrder(actor, order) {
  return validateInventoryDocumentApproval(actor, order, "approve", order.destinationStore).ok;
}
function canActorReceiveGrv(actor, destinationStore) {
  const synthetic = {
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    createdBy: actor.userName,
    receivingDate: dateKey(),
    receivedBy: actor.userName,
    approvalHistory: []
  };
  return validateInventoryDocumentApproval(actor, synthetic, "receive", destinationStore).ok;
}
function buildProcurementQueueRows(input) {
  const rows = [];
  const storeMatches = (store) => input.storeFilter === "all" || input.storeFilter === store;
  for (const requisition of input.requisitions) {
    if (!storeMatches(requisition.requestingStore)) continue;
    if (["Converted to Purchase Order", "Rejected", "Cancelled"].includes(requisition.status)) continue;
    const line = requisition.lines[0];
    if (!line) continue;
    let nextAction = "none";
    let pendingHint = "";
    if (["Submitted", "Under Review"].includes(requisition.status)) {
      if (canActorApproveRequisition(input.actor, requisition)) {
        nextAction = "approve_requisition";
      } else {
        pendingHint = "Awaiting approval by a different authorized user";
      }
    } else if (["Approved", "Partially Approved"].includes(requisition.status)) {
      if (canActorConvertRequisition(input.actor, requisition)) {
        nextAction = "create_po";
      } else {
        pendingHint = "Approved. Awaiting PO creation by an authorized user";
      }
    }
    rows.push({
      id: requisition.id,
      kind: "requisition",
      documentNumber: requisition.requisitionNumber,
      supplier: "-",
      store: requisition.requestingStore,
      itemName: line.itemName,
      itemId: line.itemId,
      quantity: line.requestedQuantity,
      unit: line.unit,
      status: requisition.status,
      totalCost: 0,
      createdAt: requisition.createdAt,
      createdBy: requisition.requestedBy,
      nextAction,
      pendingHint,
      requisition
    });
  }
  for (const order of input.purchaseOrders) {
    if (!storeMatches(order.destinationStore)) continue;
    const line = order.lines[0];
    if (!line) continue;
    let nextAction = "none";
    let pendingHint = "";
    if (["Draft", "Submitted"].includes(order.status)) {
      if (canActorApprovePurchaseOrder(input.actor, order)) {
        nextAction = "approve_po";
      } else {
        pendingHint = `Awaiting PO approval by a user other than ${order.preparedBy}`;
      }
    } else if (["Approved", "Partially Received"].includes(order.status)) {
      if (canActorReceiveGrv(input.actor, order.destinationStore)) {
        nextAction = "receive_grv";
      } else {
        pendingHint = `Approved. Awaiting GRV by ${order.destinationStore} staff`;
      }
    }
    rows.push({
      id: order.id,
      kind: "purchase_order",
      documentNumber: order.purchaseOrderNumber,
      supplier: order.supplier,
      store: order.destinationStore,
      itemName: line.itemName,
      itemId: line.itemId,
      quantity: line.orderedQuantity,
      unit: line.unit,
      status: order.status,
      totalCost: order.lines.reduce((sum, row) => sum + row.totalCost, 0),
      createdAt: order.createdAt,
      createdBy: order.preparedBy,
      nextAction,
      pendingHint,
      purchaseOrder: order
    });
  }
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
function supplierPayableExpenseId(grvNumber) {
  return `exp-grv-${grvNumber}`;
}
function buildSupplierPayableExpense(input) {
  const receivedAt = input.receivedAt ?? /* @__PURE__ */ new Date();
  const amount = Math.round(
    input.grv.lines.reduce(
      (sum, line) => sum + line.receivedQuantity * line.unitCost,
      0
    ) * 100
  ) / 100;
  return {
    id: supplierPayableExpenseId(input.grv.grvNumber),
    date: dateKey(receivedAt),
    month: monthKey$1(receivedAt),
    category: "Purchase",
    label: `${input.grv.lines.map((line) => line.itemName).join(", ")} from ${input.supplierName} (${input.grv.destinationStore})`,
    amount,
    source: "Purchase"
  };
}
function supplierHasProcurementRecords(input) {
  const key = input.supplierName.trim().toLowerCase();
  if (!key) return false;
  if ((input.legacyPurchaseOrders ?? []).some((row) => row.supplier.trim().toLowerCase() === key)) return true;
  if ((input.purchaseOrders ?? []).some((row) => row.supplier.trim().toLowerCase() === key)) return true;
  return false;
}
function canManageSuppliers(role) {
  return role === "Administrator" || role === "Branch Manager" || role === "Inventory Administrator" || role === "Store Manager" || role === "Supervisor" || role === "Storekeeper" || role === "Inventory Staff" || role === "Procurement Officer";
}
function canCreateSupplierPurchaseRequest(role) {
  return canManageSuppliers(role) || isManagerInventoryRole(role);
}
function cleanNumber(value) {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}
function stockItemFromManagedItem(item) {
  return {
    sku: item.id,
    name: item.name,
    unit: item.baseUnit,
    onHand: item.currentStock,
    value: Math.round(item.currentStock * item.purchasePrice * 100) / 100,
    supplier: item.supplierName
  };
}
function resolveRecordStore(store) {
  return store === "Store 2" ? "Store 2" : "Store 1";
}
function supplierIdFromName(name, store) {
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || String(Date.now());
  return `sup-${store === "Store 2" ? "s2" : "s1"}-${slug}`;
}
function normalizeSupplier(supplier) {
  const name = supplier.name.trim();
  const store = resolveRecordStore(supplier.store);
  return {
    id: supplier.id || supplierIdFromName(name, store),
    name,
    contact: supplier.contact.trim(),
    category: supplier.category.trim() || "Other",
    outstanding: cleanNumber(supplier.outstanding),
    status: supplier.status.trim() || "Active",
    store
  };
}
function upsertSupplier(suppliers, supplier) {
  const next = normalizeSupplier(supplier);
  const existingIndex = suppliers.findIndex((item) => item.id === next.id || item.name.toLowerCase() === next.name.toLowerCase() && resolveRecordStore(item.store) === resolveRecordStore(next.store));
  if (existingIndex === -1) return [next, ...suppliers];
  return suppliers.map((item, index) => index === existingIndex ? {
    ...next,
    id: item.id
  } : item);
}
function matchesStoreFilter(recordStore, filter) {
  if (filter === "all") return true;
  return resolveRecordStore(recordStore) === filter;
}
function Suppliers() {
  const {
    user
  } = useAuth();
  const store = useStore();
  const stockModule = useStockManagementModule();
  const t = useT();
  const access = reactExports.useMemo(() => user ? buildInventoryAccessContext(user) : null, [user]);
  const actorContext = reactExports.useMemo(() => access ? buildInventoryActorContext(access) : {
    userName: "System",
    role: "Unknown"
  }, [access]);
  const canViewAllStores = Boolean(user && isManagerInventoryRole(user.role));
  const defaultStore = reactExports.useMemo(() => {
    const workspace = access ? resolveEffectiveWorkspace(access) : "Store 1";
    if (workspace === "Store 1" || workspace === "Store 2") return workspace;
    return "Store 1";
  }, [access]);
  const [storeFilter, setStoreFilter] = reactExports.useState(canViewAllStores ? "all" : defaultStore);
  const effectiveStoreFilter = canViewAllStores ? storeFilter : defaultStore;
  const activeStore = effectiveStoreFilter === "all" ? defaultStore : effectiveStoreFilter;
  const suppliers = reactExports.useMemo(() => store.suppliers.filter((s) => matchesStoreFilter(s.store, effectiveStoreFilter)), [store.suppliers, effectiveStoreFilter]);
  const stockItems = reactExports.useMemo(() => stockModule.items.map((item) => stockItemFromManagedItem(item)), [stockModule.items]);
  const procurementRows = reactExports.useMemo(() => buildProcurementQueueRows({
    requisitions: stockModule.purchaseRequisitions,
    purchaseOrders: stockModule.purchaseOrders,
    storeFilter: effectiveStoreFilter,
    actor: actorContext
  }), [stockModule.purchaseRequisitions, stockModule.purchaseOrders, effectiveStoreFilter, actorContext]);
  const canCreatePurchaseRequest = stockModule.items.length > 0 && Boolean(user && canCreateSupplierPurchaseRequest(user.role));
  const canPay = Boolean(user && canPaySupplier(user.role));
  const canManageSupplierRecords = Boolean(user && canManageSuppliers(user.role));
  const [tab, setTab] = reactExports.useState("suppliers");
  const [showRequest, setShowRequest] = reactExports.useState(null);
  const [showAddSupplier, setShowAddSupplier] = reactExports.useState(false);
  const [createPoFor, setCreatePoFor] = reactExports.useState(null);
  const [receiveFor, setReceiveFor] = reactExports.useState(null);
  const orderedSuppliers = reactExports.useMemo(() => [...suppliers].sort((a, b) => a.name.localeCompare(b.name)), [suppliers]);
  const payable = suppliers.reduce((sum, row) => sum + row.outstanding, 0);
  const openProcurement = procurementRows.filter((row) => row.nextAction !== "none").length;
  const pendingApproval = procurementRows.filter((row) => row.nextAction === "approve_requisition" || row.nextAction === "approve_po").length;
  const activeSupplier = orderedSuppliers.find((supplier) => supplier.status === "Active") ?? null;
  function submitPurchaseRequest(input) {
    try {
      const item = stockModule.items.find((row) => row.id === input.sku);
      if (!item) throw new Error(t("Selected stock item was not found.", "የተመረጠው የክምችት እቃ አልተገኘም።"));
      const currentQty = stockModule.balances.find((row) => row.itemId === item.id && row.location === input.store)?.quantity ?? 0;
      const requisition = buildPurchaseRequisitionFromSupplierRequest({
        item,
        requestingStore: input.store,
        requestedQuantity: input.qty,
        requestedBy: user?.name ?? "System",
        requiredDate: dateKey(),
        currentStockAtStore: currentQty,
        reason: `Supplier request: ${input.supplier.name}`,
        notes: `Unit cost quote ${input.unitCost} ETB`,
        existingRequisitionNumbers: stockModule.purchaseRequisitions.map((row) => row.requisitionNumber)
      });
      stockModule.savePurchaseRequisition(requisition);
      setTab("procurement");
      showSuccess(t("Purchase requisition submitted. A different authorized user must approve before PO creation.", "የግዢ ጥያቄ ተልኳል። PO ከመፍጠር በፊት ሌላ የተፈቀደ ተጠቃሚ ማፅደቅ አለበት።"));
    } catch (err) {
      showError(err instanceof Error ? err.message : t("Could not submit purchase requisition.", "የግዢ ጥያቄ ሊቀርብ አልቻለም።"));
    }
  }
  function approveRequisition(requisition) {
    try {
      const approved = approvePurchaseRequisitionAsActor(requisition, actorContext, requisition.lines.map((line) => ({
        lineId: line.id,
        approvedQuantity: line.requestedQuantity
      })));
      stockModule.savePurchaseRequisition(approved);
      showSuccess(t("Purchase requisition approved.", "የግዢ ጥያቄ ተፈቅዷል።"));
    } catch (err) {
      showError(err instanceof Error ? err.message : t("Could not approve requisition.", "ጥያቄው ሊፈቀድ አልቻለም።"));
    }
  }
  function createPurchaseOrder(requisition, supplierName, unitCost) {
    try {
      const po = convertPurchaseRequisitionToPurchaseOrderAsActor(requisition, supplierName, actorContext);
      const priced = applyPurchaseOrderPricing(po, Object.fromEntries(po.lines.map((line) => [line.itemId, unitCost])));
      stockModule.savePurchaseOrder(priced);
      stockModule.savePurchaseRequisition({
        ...requisition,
        status: "Converted to Purchase Order",
        approvalHistory: [{
          id: `hist-${Date.now()}`,
          action: "Converted",
          actedBy: user?.name ?? "System",
          actedAt: (/* @__PURE__ */ new Date()).toISOString(),
          notes: priced.purchaseOrderNumber
        }, ...requisition.approvalHistory]
      });
      showSuccess(t("Purchase order created. A different authorized user must approve it before GRV.", "የግዢ ትዕዛዝ ተፈጥሯል። ከGRV በፊት ሌላ ተጠቃሚ ማፅደቅ አለበት።"));
    } catch (err) {
      showError(err instanceof Error ? err.message : t("Could not create purchase order.", "የግዢ ትዕዛዝ ሊፈጠር አልቻለም።"));
    }
  }
  function approvePurchaseOrder(order) {
    try {
      const approved = approvePurchaseOrderAsActor(order, actorContext);
      stockModule.savePurchaseOrder(approved);
      showSuccess(t("Purchase order approved. Store can now confirm GRV.", "የግዢ ትዕዛዝ ተፈቅዷል። ስቶር አሁን GRV መረጋገጥ ይችላል።"));
    } catch (err) {
      showError(err instanceof Error ? err.message : t("Could not approve purchase order.", "የግዢ ትዕዛዝ ሊፈቀድ አልቻለም።"));
    }
  }
  function confirmGrv(order, input) {
    try {
      const voucher = buildGoodsReceivingVoucherDraft({
        purchaseOrder: order,
        itemId: input.itemId,
        receivedQuantity: input.receivedQuantity,
        rejectedQuantity: input.rejectedQuantity,
        freeQuantity: input.freeQuantity,
        unitCost: input.unitCost,
        receivingDate: dateKey(),
        receivedBy: user?.name ?? "System",
        createdBy: user?.name ?? "System",
        batchNumber: input.batchNumber,
        expiryDate: input.expiryDate,
        existingGrvNumbers: stockModule.goodsReceivingVouchers.map((row) => row.grvNumber)
      });
      const result = confirmGoodsReceivingVoucherAsActor(voucher, stockModule.items, stockModule.ledger, stockModule.purchaseOrders, actorContext, {
        settings: stockModule.settings,
        lots: stockModule.lots
      });
      stockModule.setItems(result.items);
      stockModule.setLedger((prev) => appendImmutableLedgerEntries(prev, result.ledgerEntries));
      stockModule.setPurchaseOrders(result.purchaseOrders);
      stockModule.saveLots(result.lots);
      stockModule.saveGoodsReceivingVoucher(result.voucher);
      const expense = buildSupplierPayableExpense({
        grv: result.voucher,
        supplierName: order.supplier
      });
      store.setExpenseRecords((prev) => prev.some((row) => row.id === expense.id) ? prev : [expense, ...prev]);
      const supplier = suppliers.find((row) => row.name === order.supplier);
      if (supplier) {
        store.updateSupplier({
          ...supplier,
          outstanding: Math.round((supplier.outstanding + expense.amount) * 100) / 100
        });
      }
      showSuccess(t("Goods receiving voucher confirmed and supplier payable recorded.", "የዕቃ መቀበያ ቫውቸር ተረጋግጧል እና የአቅራቢ መክፈያ ተመዝግቧል።"));
    } catch (err) {
      showError(err instanceof Error ? err.message : t("Could not confirm GRV.", "GRV ሊረጋገጥ አልቻለም።"));
    }
  }
  function paySupplier(id) {
    if (!canPay) {
      showError(t("Only manager or finance roles can clear supplier payables.", "የአቅራቢ መክፈያ ለማጽዳት የማኔጅመንት ወይም የፋይናንስ ሚናዎች ብቻ ነው።"));
      return;
    }
    const supplier = suppliers.find((row) => row.id === id);
    if (supplier) store.updateSupplier({
      ...supplier,
      outstanding: 0
    });
  }
  function deleteSupplier(id) {
    const supplier = suppliers.find((row) => row.id === id);
    if (!supplier) return;
    const hasRecords = supplierHasProcurementRecords({
      supplierName: supplier.name,
      legacyPurchaseOrders: store.purchaseOrders,
      purchaseOrders: stockModule.purchaseOrders
    });
    if (hasRecords) {
      showError(t("This supplier has purchase orders and cannot be deleted yet.", "ይህ አቅራቢ የግዢ ትዕዛዞች አሉት፣ አሁን መሰረዝ አይቻልም።"));
      return;
    }
    if (!window.confirm(t(`Delete supplier "${supplier.name}"?`, `አቅራቢ "${supplier.name}" ይሰረዝ?`))) return;
    store.removeSupplier(id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Suppliers & Procurement", "አቅራቢዎች እና ግዢ"), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      canViewAllStores ? /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: storeFilter, onChange: (e) => setStoreFilter(e.target.value), className: "h-10 px-3 rounded-lg border border-border bg-card text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: t("All stores", "ሁሉም ስቶሮች") }),
        CENTRAL_STOCK_LOCATIONS.map((location) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: location, children: stockLocationLabel(location) }, location))
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { children: stockLocationLabel(defaultStore) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAddSupplier(true), className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
        " ",
        t("Add supplier", "አቅራቢ ያክሉ")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { disabled: !activeSupplier || !canCreatePurchaseRequest, onClick: () => activeSupplier && setShowRequest(activeSupplier), className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " ",
        t("New purchase request", "አዲስ የግዢ ጥያቄ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Active suppliers", "ንቁ አቅራቢዎች"), value: `${suppliers.filter((row) => row.status === "Active").length}`, icon: "Users" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Open procurement", "ክፍት ግዢ"), value: `${openProcurement}`, tone: "ember", icon: "FileText" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Awaiting approval", "ማፅደቅን ይጠብቃል"), value: `${pendingApproval}`, tone: "gold", icon: "PackageCheck" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Total payable", "ጠቅላላ የሚከፈል"), value: formatETB(payable), tone: "teff", icon: "Wallet" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-5 flex-wrap", children: [["suppliers", t("Suppliers", "አቅራቢዎች")], ["procurement", t("Procurement", "ግዢ")]].map(([tabKey, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(tabKey), className: `h-9 px-4 rounded-full text-sm font-medium ${tab === tabKey ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`, children: label }, tabKey)) }),
    tab === "suppliers" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Supplier", "አቅራቢ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Store", "ስቶር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Category", "ምድብ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Contact", "መገናኛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: t("Outstanding", "የቀረ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orderedSuppliers.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: s.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: stockLocationLabel(resolveRecordStore(s.store)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: s.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: s.contact }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: formatETB(s.outstanding) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: s.status === "Active" ? "teff" : "destructive", children: s.status }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-end", children: [
            s.outstanding > 0 && canPay && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => paySupplier(s.id), className: "h-7 px-2 rounded-md bg-teff/10 text-teff text-xs font-medium hover:bg-teff/20 transition-colors", children: t("Pay", "ክፈል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: !canCreatePurchaseRequest || s.status !== "Active", onClick: () => setShowRequest(s), className: "h-7 px-2 rounded-md text-xs text-ember hover:underline disabled:opacity-40 disabled:no-underline", children: t("Request purchase", "ግዢ ጠይቅ") }),
            canManageSupplierRecords && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => deleteSupplier(s.id), className: "h-7 px-2 rounded-md text-xs text-destructive hover:bg-destructive/10 transition-colors", children: t("Delete", "ሰርዝ") })
          ] }) })
        ] }, s.id)) })
      ] }),
      orderedSuppliers.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border py-12 text-center text-sm text-muted-foreground", children: t("No suppliers", "አቅራቢዎች የሉም") })
    ] }),
    tab === "procurement" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Document", "ሰነድ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Type", "አይነት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Supplier", "አቅራቢ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Store", "ስቶር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Item", "እቃ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: t("Qty", "ብዛት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Status", "ሁኔታ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: procurementRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProcurementRowActions, { row, t, onApproveRequisition: approveRequisition, onCreatePo: (requisition) => setCreatePoFor(requisition), onApprovePo: approvePurchaseOrder, onReceive: (order) => setReceiveFor(order) }, row.id)) })
      ] }),
      procurementRows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border py-12 text-center text-sm text-muted-foreground", children: t("No procurement documents", "የግዢ ሰነዶች የሉም") })
    ] }),
    showRequest && /* @__PURE__ */ jsxRuntimeExports.jsx(NewPurchaseRequestModal, { supplier: showRequest, stock: stockItems, store: resolveRecordStore(showRequest.store), onClose: () => setShowRequest(null), onSave: (input) => {
      submitPurchaseRequest({
        ...input,
        supplier: showRequest
      });
      setShowRequest(null);
    } }),
    createPoFor && /* @__PURE__ */ jsxRuntimeExports.jsx(CreatePoModal, { requisition: createPoFor, suppliers: orderedSuppliers, defaultSupplier: orderedSuppliers[0]?.name ?? "", onClose: () => setCreatePoFor(null), onSave: (supplierName, unitCost) => {
      createPurchaseOrder(createPoFor, supplierName, unitCost);
      setCreatePoFor(null);
    } }),
    receiveFor && /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiveGrvModal, { order: receiveFor, onClose: () => setReceiveFor(null), onSave: (input) => {
      confirmGrv(receiveFor, input);
      setReceiveFor(null);
    } }),
    showAddSupplier && /* @__PURE__ */ jsxRuntimeExports.jsx(AddSupplierModal, { store: activeStore, canChooseStore: canViewAllStores, onClose: () => setShowAddSupplier(false), onSave: (s) => {
      store.setSuppliers((prev) => upsertSupplier(prev, s));
      if (canViewAllStores && s.store) setStoreFilter(resolveRecordStore(s.store));
      setShowAddSupplier(false);
    } })
  ] });
}
function ProcurementRowActions({
  row,
  t,
  onApproveRequisition,
  onCreatePo,
  onApprovePo,
  onReceive
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: row.documentNumber }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: row.kind === "requisition" ? t("Requisition", "ጥያቄ") : t("PO", "PO") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: row.supplier }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: stockLocationLabel(row.store) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: row.itemName }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-mono", children: [
      row.quantity,
      " ",
      row.unit
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: row.status }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right", children: [
      row.nextAction === "approve_requisition" && row.requisition && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onApproveRequisition(row.requisition), className: "h-7 px-2 rounded-md bg-ember/10 text-ember text-xs font-medium", children: t("Approve", "አጽድቅ") }),
      row.nextAction === "create_po" && row.requisition && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onCreatePo(row.requisition), className: "h-7 px-2 rounded-md bg-ember/10 text-ember text-xs font-medium", children: t("Create PO", "PO ፍጠር") }),
      row.nextAction === "approve_po" && row.purchaseOrder && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onApprovePo(row.purchaseOrder), className: "h-7 px-2 rounded-md bg-ember/10 text-ember text-xs font-medium", children: t("Approve PO", "PO አጽድቅ") }),
      row.nextAction === "receive_grv" && row.purchaseOrder && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onReceive(row.purchaseOrder), className: "h-7 px-2 rounded-md bg-teff/10 text-teff text-xs font-medium", children: t("Confirm GRV", "GRV አረጋግጥ") }),
      row.nextAction === "none" && row.pendingHint && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground italic", children: row.pendingHint })
    ] })
  ] });
}
function NewPurchaseRequestModal({
  supplier,
  stock,
  store,
  onClose,
  onSave
}) {
  const t = useT();
  const [sku, setSku] = reactExports.useState(stock[0]?.sku ?? "");
  const [qty, setQty] = reactExports.useState(10);
  const [unitCost, setUnitCost] = reactExports.useState(stock[0] ? Math.max(stock[0].value / Math.max(stock[0].onHand, 1), 0) : 0);
  const stockItem = stock.find((row) => row.sku === sku);
  const canSubmit = Boolean(stockItem && qty > 0 && unitCost >= 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { title: `${t("New purchase request", "አዲስ የግዢ ጥያቄ")} — ${supplier.name}`, onClose, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Receive into", "ወደ"), value: stockLocationLabel(store) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectField, { label: t("Item", "እቃ"), value: sku, onChange: setSku, options: stock.map((row) => ({
        value: row.sku,
        label: `${row.name} - ${row.sku}`
      })) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: `${t("Quantity", "ብዛት")} (${stockItem?.unit ?? t("unit", "እቃ")})`, value: qty, onChange: setQty }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: t("Unit cost (ETB)", "የአንዱ ዋጋ (ብር)"), value: unitCost, onChange: setUnitCost })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Request total", "ጠቅላላ ጥያቄ"), value: formatETB(cleanNumber(qty) * cleanNumber(unitCost)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ModalActions, { onClose, onSubmit: () => canSubmit && onSave({
      sku,
      qty,
      unitCost,
      store
    }), submitLabel: t("Submit requisition", "ጥያቄ አስገባ"), disabled: !canSubmit })
  ] });
}
function CreatePoModal({
  requisition,
  suppliers,
  defaultSupplier,
  onClose,
  onSave
}) {
  const t = useT();
  const line = requisition.lines[0];
  const [supplier, setSupplier] = reactExports.useState(defaultSupplier);
  const [unitCost, setUnitCost] = reactExports.useState(0);
  const canSubmit = Boolean(supplier && unitCost >= 0 && line);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { title: t("Create purchase order", "የግዢ ትዕዛዝ ፍጠር"), onClose, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Requisition", "ጥያቄ"), value: requisition.requisitionNumber }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Item", "እቃ"), value: line ? `${line.itemName} · ${line.approvedQuantity || line.requestedQuantity} ${line.unit}` : "-" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectField, { label: t("Supplier", "አቅራቢ"), value: supplier, onChange: setSupplier, options: suppliers.map((row) => ({
        value: row.name,
        label: row.name
      })) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: t("Unit cost (ETB)", "የአንዱ ዋጋ (ብር)"), value: unitCost, onChange: setUnitCost })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ModalActions, { onClose, onSubmit: () => canSubmit && onSave(supplier, unitCost), submitLabel: t("Create PO", "PO ፍጠር"), disabled: !canSubmit })
  ] });
}
function ReceiveGrvModal({
  order,
  onClose,
  onSave
}) {
  const t = useT();
  const line = order.lines[0];
  const [receivedQuantity, setReceivedQuantity] = reactExports.useState(line?.orderedQuantity ?? 0);
  const [rejectedQuantity, setRejectedQuantity] = reactExports.useState(0);
  const [freeQuantity, setFreeQuantity] = reactExports.useState(0);
  const [unitCost, setUnitCost] = reactExports.useState(line?.unitPrice ?? 0);
  const [batchNumber, setBatchNumber] = reactExports.useState("");
  const [expiryDate, setExpiryDate] = reactExports.useState("");
  const canSubmit = Boolean(line && receivedQuantity > 0 && unitCost >= 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { title: t("Confirm GRV", "GRV አረጋግጥ"), onClose, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Purchase order", "የግዢ ትዕዛዝ"), value: order.purchaseOrderNumber }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Supplier", "አቅራቢ"), value: order.supplier }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Item", "እቃ"), value: line ? `${line.itemName} · ${line.orderedQuantity} ${line.unit}` : "-" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: t("Received qty", "የተቀበለ ብዛት"), value: receivedQuantity, onChange: setReceivedQuantity }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: t("Rejected qty", "የተቀደመ ብዛት"), value: rejectedQuantity, onChange: setRejectedQuantity }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: t("Free qty", "ነጻ ብዛት"), value: freeQuantity, onChange: setFreeQuantity }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NumberField, { label: t("Unit cost", "የአንዱ ዋጋ"), value: unitCost, onChange: setUnitCost })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: t("Batch number", "ባች ቁጥር"), value: batchNumber, onChange: setBatchNumber }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: t("Expiry date", "ጊዜው የሚያልፍበት"), value: expiryDate, onChange: setExpiryDate })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ModalActions, { onClose, onSubmit: () => line && canSubmit && onSave({
      itemId: line.itemId,
      receivedQuantity,
      rejectedQuantity,
      freeQuantity,
      unitCost,
      batchNumber,
      expiryDate
    }), submitLabel: t("Confirm GRV", "GRV አረጋግጥ"), disabled: !canSubmit })
  ] });
}
function AddSupplierModal({
  store: defaultStore,
  canChooseStore,
  onClose,
  onSave
}) {
  const t = useT();
  const [form, setForm] = reactExports.useState({
    name: "",
    contact: "",
    category: "Other",
    outstanding: 0,
    status: "Active",
    store: defaultStore
  });
  function submit() {
    if (!form.name) return;
    onSave(normalizeSupplier({
      id: supplierIdFromName(form.name, form.store),
      ...form
    }));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { title: t("Add Supplier", "አቅራቢ ያክሉ"), onClose, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: t("Name", "ስም"), value: form.name, onChange: (value) => setForm({
        ...form,
        name: value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: t("Contact / Phone", "መገናኛ / ስልክ"), value: form.contact, onChange: (value) => setForm({
        ...form,
        contact: value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: t("Category", "ምድብ"), value: form.category, onChange: (value) => setForm({
        ...form,
        category: value
      }) }),
      canChooseStore ? /* @__PURE__ */ jsxRuntimeExports.jsx(SelectField, { label: t("Store", "ስቶር"), value: form.store, onChange: (value) => setForm({
        ...form,
        store: value
      }), options: CENTRAL_STOCK_LOCATIONS.map((location) => ({
        value: location,
        label: stockLocationLabel(location)
      })) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(InfoBox, { label: t("Store", "ስቶር"), value: stockLocationLabel(form.store) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ModalActions, { onClose, onSubmit: submit, submitLabel: t("Add", "አክል"), disabled: !form.name.trim() })
  ] });
}
function ModalShell({
  title,
  onClose,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    children
  ] }) });
}
function ModalActions({
  onClose,
  onSubmit,
  submitLabel,
  disabled
}) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled, onClick: onSubmit, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold disabled:opacity-40", children: submitLabel })
  ] });
}
function InfoBox({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 px-3 py-2 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
      label,
      ": "
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: value })
  ] });
}
function SelectField({
  label,
  value,
  onChange,
  options
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value, onChange: (e) => onChange(e.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: options.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option.value, children: option.label }, option.value)) })
  ] });
}
function NumberField({
  label,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value, onChange: (e) => onChange(Number(e.target.value)), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
  ] });
}
function TextField({
  label,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value, onChange: (e) => onChange(e.target.value), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
  ] });
}
export {
  Suppliers as component
};

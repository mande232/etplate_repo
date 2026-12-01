import { aN as defaultProductionStations, aO as vipBarStation, aP as mainBarStation, q as canApproveOrderVoids, L as isFinalOrderStatus, aI as selectText, aG as summarizeReturnRequestedLines, aJ as failedJobReprintRequest, k as canApproveOrderReturns, aK as canApproveReturnOrder, aL as canApproveWaiterBillTransfers, aM as ordersWithPendingWaiterTransfer, a3 as orderLineName, K as assignedWaiterMatches, Z as resolveUserAssignedLocations, aQ as findStation } from "./router-Dl6hUJaj.mjs";
function stationByKeywords(stations, keywords) {
  return stations.find((station) => {
    const key = station.toLowerCase();
    return keywords.some((keyword) => key.includes(keyword));
  });
}
function roleStation(stations, preferred, keywords) {
  const exact = findStation(preferred, stations);
  const keyword = stationByKeywords(stations, keywords);
  const target = exact ?? keyword;
  return target ? [target] : [];
}
function isVipSeatingArea(area) {
  return area?.trim().toLowerCase().includes("vip") ?? false;
}
function barScopeFromUser(user) {
  const locations = resolveUserAssignedLocations(user);
  const hasVip = locations.includes("VIP Bar");
  const hasMain = locations.includes("Main Bar");
  if (hasVip && !hasMain) return "vip";
  if (hasMain && !hasVip) return "main";
  if (user.role === "Bartender") return "vip";
  if (user.role === "Bar Staff") return "main";
  return "all";
}
function orderMatchesBarScope(order, scope, ticketStation) {
  if (scope === "all") return true;
  const stationKey = ticketStation?.trim().toLowerCase() ?? "";
  const vipTicket = stationKey.includes("vip") && stationKey.includes("bar");
  const vipOrder = isVipSeatingArea(order.area) || vipTicket;
  return scope === "vip" ? vipOrder : !vipOrder;
}
function stationsForRole(role, configuredStations = defaultProductionStations()) {
  const stations = configuredStations.length > 0 ? configuredStations : defaultProductionStations();
  if (role === "Bartender") {
    const vipBar = vipBarStation(stations);
    if (vipBar) return [vipBar];
    const sharedBar = mainBarStation(stations);
    return sharedBar ? [sharedBar] : [];
  }
  if (role === "Bar Staff") {
    const mainBar = mainBarStation(stations);
    if (mainBar) return [mainBar];
    return roleStation(stations, "Main Bar", ["main"]);
  }
  if (role === "Butcher House Staff" || role === "Butcher Staff")
    return roleStation(stations, "Butcher House", ["butcher", "meat", "grill"]);
  if (role === "Coffee House Staff")
    return roleStation(stations, "Coffee House", ["coffee", "buna"]);
  if (role === "Kitchen Staff") return roleStation(stations, "Kitchen", ["kitchen"]);
  if (role === "Chef")
    return stations.filter(
      (station) => !["bar", "drink", "beverage"].some((keyword) => station.toLowerCase().includes(keyword))
    );
  return [];
}
function isOperationalDashboardRole(role) {
  return [
    "Waiter",
    "Kitchen Staff",
    "Bartender",
    "Bar Staff",
    "Storekeeper",
    "Inventory Staff",
    "Procurement Officer",
    "Store Manager",
    "Inventory Administrator",
    "Butcher House Staff",
    "Butcher Staff",
    "Coffee House Staff",
    "Chef"
  ].includes(role);
}
function waiterTitle(order, lang) {
  if (order.status === "PENDING_CASHIER") return selectText(lang, "Waiting for cashier", "ካሸርን እየጠበቀ");
  if (order.status === "READY TO SERVE") return selectText(lang, "Ready to serve", "ለማቅረብ ዝግጁ");
  if (order.status === "PARTIALLY READY") return selectText(lang, "Partially ready", "በከፊል ዝግጁ");
  if (order.paymentStatus === "Paid") return selectText(lang, "Bill paid, still open", "ተከፍሏል፣ ሂሳቡ ክፍት ነው");
  return selectText(lang, "Open bill", "ክፍት ሂሳብ");
}
function waiterTone(order) {
  if (order.status === "PENDING_CASHIER") return "gold";
  if (order.status === "READY TO SERVE") return "teff";
  if (order.status === "PARTIALLY READY") return "gold";
  if (order.paymentStatus === "Paid") return "teff";
  return "ember";
}
function formatLineQty(qty, unitLabel) {
  const value = qty.toLocaleString(void 0, { maximumFractionDigits: 3 });
  return unitLabel ? `${value} ${unitLabel}` : `${value}x`;
}
function sameLocation(a, b) {
  return a?.trim().toLowerCase() === b?.trim().toLowerCase();
}
function formatTransferCounterparty(request) {
  if ("requestingDepartment" in request) {
    return `${request.requestedSourceStore} → ${request.requestingDepartment}`;
  }
  return `${request.sourceLocation} → ${request.destinationLocation}`;
}
function isStockManagerRole(role) {
  return ["Administrator", "Inventory Administrator", "Branch Manager", "Store Manager", "Supervisor", "Accountant", "Auditor"].includes(role);
}
function locationsForRoleStations(role, configuredStations) {
  return stationsForRole(role, configuredStations).map((station) => {
    const key = station.toLowerCase();
    if (key.includes("vip")) return "VIP Bar";
    if (key.includes("bar")) return "Main Bar";
    if (key.includes("kitchen")) return "Kitchen";
    if (key.includes("butcher")) return "Butcher";
    if (key.includes("coffee")) return "Coffee House";
    return null;
  }).filter((loc) => Boolean(loc));
}
function resolveNotificationLocations(user, configuredStations) {
  const assignedLocations = resolveUserAssignedLocations(user);
  const stationLocations = locationsForRoleStations(user.role, configuredStations);
  const scopedLocations = assignedLocations.length > 0 ? assignedLocations : [...stationLocations];
  return {
    canSeeAllAssigned: isStockManagerRole(user.role),
    scopedLocations,
    allowedLocations: isStockManagerRole(user.role) ? null : scopedLocations.length > 0 ? new Set(scopedLocations) : /* @__PURE__ */ new Set()
  };
}
function requestAudienceMatch(user, request, allowedLocations) {
  if (isStockManagerRole(user.role)) return true;
  return sameLocation(user.name, request.requestedBy) || sameLocation(user.name, request.reviewedBy) || allowedLocations?.has(request.requestingDepartment) || allowedLocations?.has(request.requestedSourceStore);
}
const ACTIONABLE_STOCK_REQUEST_STATUSES = /* @__PURE__ */ new Set([
  "Submitted",
  "Under Review"
]);
const ACTIONABLE_STOCK_TRANSFER_STATUSES = /* @__PURE__ */ new Set([
  "Pending Approval",
  "Approved",
  "Partially Approved",
  "Prepared",
  "Dispatched",
  "Partially Received"
]);
function transferAudienceMatch(user, transfer, allowedLocations) {
  if (isStockManagerRole(user.role)) return true;
  return sameLocation(user.name, transfer.requestedBy) || sameLocation(user.name, transfer.approvedBy) || sameLocation(user.name, transfer.sentBy) || sameLocation(user.name, transfer.receivedBy) || allowedLocations?.has(transfer.sourceLocation) || allowedLocations?.has(transfer.destinationLocation);
}
function getNotificationsForUser(user, orders, stock = [], requests = [], transfers = [], configuredStations = defaultProductionStations(), menuItems = [], lang = "en", printJobs = []) {
  const notifications = [];
  const role = user.role;
  const isManager = role === "Branch Manager";
  const isCashier = role === "Cashier" || isManager;
  if (canApproveOrderVoids(role)) {
    orders.filter((order) => order.voidRequestedBy && !isFinalOrderStatus(order.status)).forEach((order) => {
      notifications.push({
        id: `void-${order.id}`,
        kind: "void-request",
        title: selectText(lang, "Void order requested", "ትዕዛዝ መሰረዝ ተጠይቋል"),
        detail: selectText(
          lang,
          `${order.voidRequestedBy} requested to void ${summarizeReturnRequestedLines(order.items, order.voidRequestedLines) || `order ${order.orderNo}`} (${order.area} ${order.tableNumber})${order.voidReason ? `: "${order.voidReason}"` : "."}`,
          `${order.voidRequestedBy} ${summarizeReturnRequestedLines(order.items, order.voidRequestedLines) || `ትዕዛዝ ${order.orderNo}`} (${order.area} ${order.tableNumber}) እንዲሰረዝ ጠይቋል${order.voidReason ? `፦ "${order.voidReason}"` : "።"}`
        ),
        time: order.voidRequestedAt ?? order.sentAt,
        tone: "ember",
        orderId: order.id,
        orderNo: order.orderNo,
        area: order.area,
        tableNumber: order.tableNumber,
        waiter: order.waiter,
        total: order.total,
        href: "/app/orders",
        actionLabel: selectText(lang, "Review & approve", "ይገምግሙ እና ያፅድቁ"),
        voidReason: order.voidReason
      });
    });
    orders.filter(
      (order) => order.bonoReprintRequestedBy && !isFinalOrderStatus(order.status) && (order.bonoPrintCount ?? 0) > 0
    ).forEach((order) => {
      notifications.push({
        id: `bono-reprint-${order.id}`,
        kind: "bono-reprint-request",
        title: selectText(lang, "Bono reprint requested", "የቦኖ ድግግሞሽ ተጠይቋል"),
        detail: selectText(
          lang,
          `${order.bonoReprintRequestedBy} requested to reprint Bono for ${order.orderNo} (${order.area} ${order.tableNumber}).`,
          `${order.bonoReprintRequestedBy} ለ ${order.orderNo} (${order.area} ${order.tableNumber}) ቦኖ እንደገና እንዲታተም ጠይቋል።`
        ),
        time: order.bonoReprintRequestedAt ?? order.sentAt,
        tone: "gold",
        orderId: order.id,
        orderNo: order.orderNo,
        area: order.area,
        tableNumber: order.tableNumber,
        waiter: order.waiter,
        total: order.total,
        href: "/app/pos",
        actionLabel: selectText(lang, "Print Bono", "ቦኖ አትም")
      });
    });
    printJobs.forEach((job) => {
      const request = failedJobReprintRequest(job);
      if (!request) return;
      const orderNo = job.payload.orderNo?.trim() || job.id;
      notifications.push({
        id: `print-reprint-${job.id}`,
        kind: "print-reprint-request",
        title: selectText(lang, "Failed print reprint requested", "ያልተሳካ ህትመት እንደገና እንዲታተም ተጠይቋል"),
        detail: selectText(
          lang,
          `${request.by} requested to reprint failed ${job.jobType === "STATION_BONO" ? "Bono" : job.jobType === "CUSTOMER_RECEIPT" ? "receipt" : "print"} ${orderNo}.`,
          `${request.by} ያልተሳካውን ${orderNo} እንደገና እንዲታተም ጠይቋል።`
        ),
        time: request.at,
        tone: "gold",
        orderId: job.orderId ?? job.id,
        orderNo,
        area: job.payload.area ?? "",
        tableNumber: job.payload.tableNumber ?? "",
        waiter: request.by,
        total: 0,
        href: "/app/pos",
        actionLabel: selectText(lang, "Print failed job", "ያልተሳካውን አትም"),
        printJobId: job.id
      });
    });
  }
  if (canApproveOrderReturns(role)) {
    orders.filter((order) => canApproveReturnOrder(order)).forEach((order) => {
      const itemSummary = summarizeReturnRequestedLines(order.items, order.returnRequestedLines);
      notifications.push({
        id: `return-${order.id}`,
        kind: "return-request",
        title: selectText(lang, "Order return requested", "የትዕዛዝ መልስ ተጠይቋል"),
        detail: selectText(
          lang,
          `${order.returnRequestedBy} requested to return ${order.orderNo} (${order.area} ${order.tableNumber})${itemSummary ? ` — ${itemSummary}` : ""}${order.returnReason ? `: "${order.returnReason}"` : "."}`,
          `${order.returnRequestedBy} ${order.orderNo} (${order.area} ${order.tableNumber}) እንዲመለስ ጠይቋል${itemSummary ? ` — ${itemSummary}` : ""}${order.returnReason ? `፦ "${order.returnReason}"` : "።"}`
        ),
        time: order.returnRequestedAt ?? order.sentAt,
        tone: "ember",
        orderId: order.id,
        orderNo: order.orderNo,
        area: order.area,
        tableNumber: order.tableNumber,
        waiter: order.waiter,
        total: order.total,
        href: "/app/orders",
        actionLabel: selectText(lang, "Review & approve", "ይገምግሙ እና ያፅድቁ"),
        returnReason: order.returnReason
      });
    });
  }
  if (canApproveWaiterBillTransfers(role)) {
    const pending = ordersWithPendingWaiterTransfer(orders);
    const groups = /* @__PURE__ */ new Map();
    for (const order of pending) {
      const from = order.waiter.trim();
      const to = order.waiterTransferRequestedTo?.trim() || "";
      const key = `${from.toLowerCase()}=>${to.toLowerCase()}`;
      const list = groups.get(key) ?? [];
      list.push(order);
      groups.set(key, list);
    }
    for (const [key, group] of groups) {
      const [from, to] = key.split("=>");
      const first = group[0];
      if (!first || !from || !to) continue;
      notifications.push({
        id: `transfer-${key}`,
        kind: "transfer-request",
        title: selectText(lang, "Bill transfer requested", "የሂሳብ ማስተላለፍ ተጠይቋል"),
        detail: selectText(
          lang,
          `${first.waiterTransferRequestedBy || first.waiter} requested ${group.length} open bill(s) from ${first.waiter} to ${first.waiterTransferRequestedTo}.`,
          `${first.waiterTransferRequestedBy || first.waiter} ${group.length} ክፍት ሂሳብ ከ ${first.waiter} ወደ ${first.waiterTransferRequestedTo} እንዲተላለፍ ጠይቋል።`
        ),
        time: first.waiterTransferRequestedAt ?? first.sentAt,
        tone: "ember",
        orderId: first.id,
        orderNo: first.orderNo,
        area: first.area,
        tableNumber: first.tableNumber,
        waiter: first.waiter,
        total: group.reduce((sum, order) => sum + order.total, 0),
        href: "/app/orders",
        actionLabel: selectText(lang, "Review & approve", "ይገምግሙ እና ያፅድቁ")
      });
    }
  }
  if (isCashier) {
    orders.filter((order) => order.status === "PENDING_CASHIER").forEach((order) => {
      notifications.push({
        id: `cashier-${order.id}`,
        kind: "cashier-request",
        title: selectText(lang, "Waiter order waiting", "የአስተናጋጅ ትዕዛዝ እየተጠበቀ"),
        detail: selectText(
          lang,
          `${order.waiter} sent ${order.items.length} item${order.items.length === 1 ? "" : "s"} for cashier acceptance.`,
          `${order.waiter} ${order.items.length} እቃ${order.items.length === 1 ? "" : "ዎች"} ለካሸር ማረጋገጫ ላከ።`
        ),
        time: order.requestedAt ?? order.sentAt,
        tone: "ember",
        orderId: order.id,
        orderNo: order.orderNo,
        area: order.area,
        tableNumber: order.tableNumber,
        waiter: order.waiter,
        total: order.total,
        href: "/app/pos",
        actionLabel: selectText(lang, "Accept and send", "ተቀብለህ ላክ")
      });
    });
  }
  if (["Storekeeper", "Inventory Staff", "Procurement Officer", "Accountant", "Branch Manager", "Administrator", "Inventory Administrator", "Store Manager", "Supervisor", "Chef", "Cashier", "Kitchen Staff", "Bartender", "Bar Staff", "Butcher House Staff", "Butcher Staff", "Coffee House Staff"].includes(role)) {
    const { allowedLocations } = resolveNotificationLocations(user, configuredStations);
    stock.filter((item) => item.quantity <= item.reorderLevel).filter((item) => {
      if (!allowedLocations) return true;
      return allowedLocations.has(item.location);
    }).forEach((item) => {
      notifications.push({
        id: `stock-${item.itemId}-${item.location}`,
        kind: "stock-alert",
        title: selectText(lang, "Low stock alert", "ዝቅተኛ ክምችት ማስጠንቀቂያ"),
        detail: selectText(
          lang,
          `${item.itemName} at ${item.location} has ${item.availableQuantity ?? item.quantity} ${item.unit} sellable (reorder ${item.reorderLevel}). Store request from POS.`,
          `${item.itemName} በ ${item.location} ${item.availableQuantity ?? item.quantity} ${item.unit} ሊሸጥ የሚችል ቀርቷል (መደገፊያ ${item.reorderLevel}). ከPOS ጥያቄ ይላኩ።`
        ),
        time: selectText(lang, "Inventory", "ክምችት"),
        tone: item.quantity <= 0 ? "ember" : "gold",
        orderId: "",
        orderNo: item.itemId,
        area: item.location,
        tableNumber: item.unit,
        waiter: "-",
        total: item.inventoryValue,
        href: role === "Cashier" || role === "Waiter" ? "/app/pos" : "/app/stock-management",
        actionLabel: selectText(lang, "Open stock", "ክምችት ክፈት")
      });
    });
    requests.filter((request) => ACTIONABLE_STOCK_REQUEST_STATUSES.has(request.status)).filter((request) => requestAudienceMatch(user, request, allowedLocations)).forEach((request) => {
      const submitted = request.status === "Submitted";
      notifications.push({
        id: `stock-request-${request.id}-${request.status}`,
        kind: "stock-request",
        title: submitted ? selectText(lang, "Department stock request submitted", "የክፍል ክምችት ጥያቄ ቀርቧል") : selectText(lang, "Department stock request needs review", "የክፍል ክምችት ጥያቄ ግምገማ ይፈልጋል"),
        detail: selectText(
          lang,
          `${request.requestedBy} · ${request.requestNumber} · ${formatTransferCounterparty(request)} · ${request.status}.`,
          `${request.requestedBy} · ${request.requestNumber} · ${formatTransferCounterparty(request)} · ${request.status}.`
        ),
        time: request.updatedAt ?? request.createdAt,
        tone: "ember",
        orderId: request.id,
        orderNo: request.requestNumber,
        area: request.requestingDepartment,
        tableNumber: request.requestedSourceStore,
        waiter: request.requestedBy,
        total: request.lines.reduce((sum, line) => sum + line.requestedQuantity, 0),
        href: "/app/stock-management",
        actionLabel: selectText(lang, "Review request", "ጥያቄውን ይመልከቱ")
      });
    });
    transfers.filter((transfer) => ACTIONABLE_STOCK_TRANSFER_STATUSES.has(transfer.status)).filter((transfer) => transferAudienceMatch(user, transfer, allowedLocations)).forEach((transfer) => {
      const isPending = ["Pending Approval", "Approved", "Partially Approved", "Prepared"].includes(transfer.status);
      const isMoving = ["Dispatched", "Partially Received"].includes(transfer.status);
      notifications.push({
        id: `stock-transfer-${transfer.id}-${transfer.status}`,
        kind: "stock-transfer",
        title: isPending ? selectText(lang, "Stock transfer waiting action", "የክምችት ዝውውር እርምጃ ይጠብቃል") : isMoving ? selectText(lang, "Stock transfer in progress", "የክምችት ዝውውር በሂደት ላይ ነው") : selectText(lang, "Stock transfer needs action", "የክምችት ዝውውር እርምጃ ይፈልጋል"),
        detail: selectText(
          lang,
          `${transfer.transferNumber} · ${formatTransferCounterparty(transfer)} · ${transfer.status}.`,
          `${transfer.transferNumber} · ${formatTransferCounterparty(transfer)} · ${transfer.status}.`
        ),
        time: transfer.receivedAt ?? transfer.dispatchedAt ?? transfer.sourceReservedAt ?? transfer.transferDate,
        tone: isPending ? "gold" : "ember",
        orderId: transfer.id,
        orderNo: transfer.transferNumber,
        area: transfer.sourceLocation,
        tableNumber: transfer.destinationLocation,
        waiter: transfer.sentBy || transfer.requestedBy || "-",
        total: transfer.lines.reduce((sum, line) => sum + line.sentQuantity + line.requestedQuantity, 0),
        href: "/app/stock-management",
        actionLabel: selectText(lang, "Open transfer", "ዝውውሩን ክፈት")
      });
    });
  }
  const stationRoles = stationsForRole(role, configuredStations);
  if (stationRoles.length > 0) {
    const barScope = barScopeFromUser(user);
    orders.filter((order) => !isFinalOrderStatus(order.status) && order.status !== "PENDING_CASHIER").forEach((order) => {
      order.stationTickets.filter(
        (ticket) => (ticket.status === "NEW" || ticket.status === "PREPARING") && stationRoles.some((station) => station.toLowerCase() === ticket.station.toLowerCase()) && orderMatchesBarScope(order, barScope, ticket.station)
      ).forEach((ticket) => {
        notifications.push({
          id: `station-${order.id}-${ticket.id}-${ticket.status}`,
          kind: "station-ticket",
          title: ticket.status === "NEW" ? selectText(lang, `New ${ticket.station} ticket`, `አዲስ ${ticket.station} ቲኬት`) : selectText(lang, `${ticket.station} preparing`, `${ticket.station} እየተዘጋጀ`),
          detail: `${order.orderNo} · ${order.area} ${order.tableNumber} · ${ticket.items.map((item) => `${formatLineQty(item.qty, item.unitLabel)} ${orderLineName(item, menuItems, lang)}`).join(", ")}`,
          time: ticket.sentAt,
          tone: ticket.status === "NEW" ? "ember" : "gold",
          orderId: order.id,
          orderNo: order.orderNo,
          area: order.area,
          tableNumber: order.tableNumber,
          waiter: order.waiter,
          total: order.total,
          href: "/app/kds",
          actionLabel: selectText(lang, "Open station tickets", "የጣቢያ ቲኬቶችን ክፈት")
        });
      });
    });
  }
  if (role === "Waiter") {
    orders.filter(
      (order) => !isFinalOrderStatus(order.status) && (assignedWaiterMatches(order.waiter, user) || assignedWaiterMatches(order.orderedByWaiter, user))
    ).forEach((order) => {
      notifications.push({
        id: `waiter-${order.id}-${order.status}`,
        kind: "waiter-update",
        title: waiterTitle(order, lang),
        detail: `${order.area} ${order.tableNumber} - ${order.items.map((item) => `${formatLineQty(item.qty, item.unitLabel)} ${orderLineName(item, menuItems, lang)}`).join(", ")}`,
        time: order.status === "PENDING_CASHIER" ? order.requestedAt ?? order.sentAt : order.stationSentAt ?? order.sentAt,
        tone: waiterTone(order),
        orderId: order.id,
        orderNo: order.orderNo,
        area: order.area,
        tableNumber: order.tableNumber,
        waiter: order.waiter,
        total: order.total,
        href: "/app/pos"
      });
    });
  }
  return notifications.sort((a, b) => {
    const rank = (item) => {
      if (item.kind === "return-request") return 0;
      if (item.kind === "transfer-request" || item.kind === "void-request" || item.kind === "bono-reprint-request" || item.kind === "print-reprint-request") {
        return 1;
      }
      if (item.tone === "ember") return 2;
      return 3;
    };
    const byKind = rank(a) - rank(b);
    if (byKind !== 0) return byKind;
    return a.time.localeCompare(b.time);
  });
}
export {
  barScopeFromUser as b,
  getNotificationsForUser as g,
  isOperationalDashboardRole as i,
  orderMatchesBarScope as o,
  stationsForRole as s
};

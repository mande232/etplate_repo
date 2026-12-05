/** Normalize staff display names / emails for waiter↔table assignment matching. */
export function normalizePersonKey(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[_./\\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function namesEqual(left?: string | null, right?: string | null) {
  const a = left?.trim();
  const b = right?.trim();
  if (!a || !b) return false;
  return normalizePersonKey(a) === normalizePersonKey(b);
}

function identityCandidates(identity: { name?: string | null; email?: string | null } | string | null | undefined) {
  const identityObj =
    typeof identity === "string" || identity == null
      ? { name: identity ?? "", email: undefined }
      : identity;

  return [identityObj.name, identityObj.email].filter((value): value is string => Boolean(value?.trim()));
}

/**
 * True when a table.server (or order.waiter) value refers to this signed-in staff member.
 * Matches the full name (ignoring case, spacing and punctuation) or the full email only.
 * No partial-name matching: "Fasika" and "Fasika 1" are different staff, as are
 * "Hanna" and "Hanna Tadesse".
 */
export function assignedWaiterMatches(
  assigned: string | null | undefined,
  identity: { name?: string | null; email?: string | null } | string | null | undefined,
) {
  const server = typeof assigned === "string" ? assigned.trim() : "";
  if (!server) return false;

  const candidates = identityCandidates(identity);
  if (candidates.length === 0) return false;

  return candidates.some((candidate) => namesEqual(candidate, server));
}

// ---------------------------------------------------------------------------
// Staff ids
//
// The server stores the profile id beside every staff name on orders and tables
// (orders.waiter_id, dining_tables.server_id, ...) and settles it on save. Matching
// prefers the id: two accounts may share a name, an id is one person. Records saved
// before ids existed fall back to the exact-name match above.
// ---------------------------------------------------------------------------

/** A person: signed-in user, staff account, or just a name (legacy / free text). */
export type StaffIdentity = { id?: string | null; name?: string | null; email?: string | null };
export type StaffRef = StaffIdentity | string | null | undefined;

export type StaffAccount = { id: string; name: string; email?: string | null };

function identityId(identity: StaffRef) {
  return typeof identity === "object" && identity ? identity.id?.trim() || undefined : undefined;
}

/**
 * True when a recorded staff field (profile id + display name) refers to `identity`.
 * When both sides carry an id, only ids are compared.
 */
export function staffMatches(id: string | null | undefined, name: string | null | undefined, identity: StaffRef) {
  const wanted = identityId(identity);
  if (id && wanted) return id === wanted;
  return assignedWaiterMatches(name, identity);
}

/** True when this person is the order's current waiter (bill owner). */
export function orderWaiterIs(
  order: { waiter?: string | null; waiterId?: string | null } | null | undefined,
  identity: StaffRef,
) {
  return Boolean(order) && staffMatches(order!.waiterId, order!.waiter, identity);
}

/** True when this person owns the order: its current waiter or the waiter who opened it. */
export function orderOwnedBy(
  order:
    | {
        waiter?: string | null;
        waiterId?: string | null;
        orderedByWaiter?: string | null;
        orderedByWaiterId?: string | null;
      }
    | null
    | undefined,
  identity: StaffRef,
) {
  if (!order) return false;
  return (
    staffMatches(order.waiterId, order.waiter, identity) ||
    staffMatches(order.orderedByWaiterId, order.orderedByWaiter, identity)
  );
}

/** True when this person is the waiter assigned to the table. */
export function tableAssignedTo(
  table: { server?: string | null; serverId?: string | null } | null | undefined,
  identity: StaffRef,
) {
  if (!table?.server?.trim()) return false;
  return staffMatches(table.serverId, table.server, identity);
}

/**
 * The profile id for a name just written on a record: the only account with that
 * exact name, or the acting user when several share it. Undefined otherwise — the
 * server then settles it (and never guesses between two people).
 */
export function resolveStaffId(
  name: string | null | undefined,
  accounts: readonly StaffAccount[],
  actor?: StaffIdentity | null,
) {
  const label = name?.trim();
  if (!label) return undefined;
  const matches = accounts.filter((account) => account.id && namesEqual(account.name, label));
  if (matches.length === 1) return matches[0]!.id;
  if (matches.length > 1 && actor?.id && matches.some((account) => account.id === actor.id)) return actor.id;
  return undefined;
}

type StaffIdPair = readonly [nameKey: string, idKey: string];

const ORDER_STAFF_PAIRS: readonly StaffIdPair[] = [
  ["waiter", "waiterId"],
  ["orderedByWaiter", "orderedByWaiterId"],
  ["enteredByCashier", "enteredByCashierId"],
  ["receiptGeneratedBy", "receiptGeneratedById"],
  ["closedByCashier", "closedByCashierId"],
  ["waiterTransferRequestedTo", "waiterTransferRequestedToId"],
];
const TABLE_STAFF_PAIRS: readonly StaffIdPair[] = [["server", "serverId"]];

/**
 * When a staff name on a record changes but its id was left as it was (most screens
 * only set the name), point the id at the new person — or clear it for the server to
 * settle. Returns the same object when nothing changes.
 */
function reconcilePairs<T extends object>(
  next: T,
  previous: T | null | undefined,
  pairs: readonly StaffIdPair[],
  accounts: readonly StaffAccount[],
  actor?: StaffIdentity | null,
): T {
  let out: Record<string, unknown> | null = null;
  const record = next as Record<string, unknown>;
  const before = (previous ?? null) as Record<string, unknown> | null;
  for (const [nameKey, idKey] of pairs) {
    const name = typeof record[nameKey] === "string" ? (record[nameKey] as string) : "";
    const id = record[idKey] as string | undefined | null;
    const nameChanged = !before || !namesEqual(String(before[nameKey] ?? ""), name) || !name.trim();
    const idUntouched = !before || (before[idKey] ?? undefined) === (id ?? undefined);
    if (!nameChanged || !idUntouched) continue;
    if (id && accounts.some((account) => account.id === id && namesEqual(account.name, name))) continue;
    const resolved = name.trim() ? resolveStaffId(name, accounts, actor) : undefined;
    if ((resolved ?? undefined) !== (id ?? undefined)) {
      out ??= { ...record };
      out[idKey] = resolved;
    }
  }
  return (out as T | null) ?? next;
}

export function reconcileOrderStaffIds<T extends object>(
  next: T,
  previous: T | null | undefined,
  accounts: readonly StaffAccount[],
  actor?: StaffIdentity | null,
): T {
  return reconcilePairs(next, previous, ORDER_STAFF_PAIRS, accounts, actor);
}

export function reconcileTableStaffIds<T extends object>(
  next: T,
  previous: T | null | undefined,
  accounts: readonly StaffAccount[],
  actor?: StaffIdentity | null,
): T {
  return reconcilePairs(next, previous, TABLE_STAFF_PAIRS, accounts, actor);
}

/** Resolve a free-typed waiter label to the canonical staff account name when possible. */
export function canonicalWaiterName(
  value: string | null | undefined,
  waiters: readonly { name: string; email?: string | null }[],
) {
  const raw = value?.trim() || "";
  if (!raw) return "";
  const match = waiters.find((waiter) => assignedWaiterMatches(raw, waiter));
  return match?.name?.trim() || raw;
}

type WaiterTableSeat = {
  area?: string | null;
  label?: string | null;
  server?: string | null;
  serverId?: string | null;
  status?: string | null;
};

type WaiterOccupyingOrder = {
  area?: string | null;
  tableNumber?: string | null;
  waiter?: string | null;
  waiterId?: string | null;
  orderedByWaiter?: string | null;
  orderedByWaiterId?: string | null;
  orderNo?: string | null;
  status?: string | null;
  paymentStatus?: string | null;
  tableClearedAt?: string | null;
};

function namesMatchSeat(left?: string | null, right?: string | null) {
  const a = left?.trim().toLowerCase();
  const b = right?.trim().toLowerCase();
  return Boolean(a && b && a === b);
}

/** True when this waiter owns a live (today) unpaid bill on the seat. */
export function waiterOwnsLiveBillOnSeat(
  identity: StaffRef,
  table: WaiterTableSeat,
  orders: readonly WaiterOccupyingOrder[],
) {
  const area = table.area?.trim() || "";
  const label = table.label?.trim() || "";
  if (!area || !label) return false;
  return orders.some((order) => {
    if (!namesMatchSeat(order.area, area) || !namesMatchSeat(order.tableNumber, label)) return false;
    if (order.tableClearedAt) return false;
    if (order.paymentStatus === "Paid") return false;
    if (order.status === "CLOSED" || order.status === "CANCELLED" || order.status === "RETURNED") {
      return false;
    }
    return orderOwnedBy(order, identity);
  });
}

/**
 * Waiters only see / use seats assigned to them (`table.server`),
 * plus seats where they already have a live open bill.
 * Unassigned empty tables are NOT claimable from the floor or POS.
 */
export function waiterCanAccessAssignedTable(
  identity: StaffRef,
  table: WaiterTableSeat,
  orders: readonly WaiterOccupyingOrder[] = [],
) {
  if (tableAssignedTo(table, identity)) return true;
  return waiterOwnsLiveBillOnSeat(identity, table, orders);
}

/**
 * Returns an error message when `waiter` must not send/order on this seat.
 * Waiters need an explicit assignment (`table.server`) or their own live bill.
 */
export function waiterCannotUseTableReason(input: {
  waiter: string | null | undefined;
  /** Profile id of `waiter` when known (matches by id, not name). */
  waiterId?: string | null;
  table?: WaiterTableSeat | null;
  area?: string;
  tableNumber?: string;
  occupyingOrder?: WaiterOccupyingOrder | null;
  /** When true (cashier/manager creating for a waiter), skip assignment gate if seat is free. */
  allowUnassignedClaim?: boolean;
}): string | null {
  const waiter = input.waiter?.trim() || "";
  if (!waiter) return "Select a waiter before sending an order.";
  const identity: StaffIdentity = { id: input.waiterId ?? undefined, name: waiter };

  const seatLabel = [
    input.table?.area?.trim() || input.area?.trim() || "",
    input.table?.label?.trim() || input.tableNumber?.trim() || "",
  ]
    .filter(Boolean)
    .join(" ");

  const occupying = input.occupyingOrder;
  const paymentStatus = occupying?.paymentStatus;
  const status = occupying?.status;
  const completed =
    !occupying ||
    status === "CLOSED" ||
    paymentStatus === "Paid" ||
    Boolean(occupying.tableClearedAt);

  if (occupying && !completed) {
    const occupyingOwner =
      occupying.waiter?.trim() || occupying.orderedByWaiter?.trim() || "";
    if (occupyingOwner && !orderOwnedBy(occupying, identity)) {
      const orderNo = occupying.orderNo?.trim();
      return seatLabel
        ? `Table ${seatLabel} already has an open order${orderNo ? ` (${orderNo})` : ""} for ${occupyingOwner}.`
        : `This table already has an open order for ${occupyingOwner}.`;
    }
    // Own live bill — allowed even if server name drifted.
    return null;
  }

  const assigned = input.table?.server?.trim() || "";
  if (tableAssignedTo(input.table, identity)) return null;

  if (input.allowUnassignedClaim && !assigned) return null;

  if (assigned) {
    return seatLabel
      ? `Table ${seatLabel} is assigned to ${assigned}. Ask a cashier to reassign it.`
      : `This table is assigned to ${assigned}. Ask a cashier to reassign it.`;
  }

  return seatLabel
    ? `Table ${seatLabel} is not assigned to you. Ask a cashier to assign tables.`
    : "This table is not assigned to you. Ask a cashier to assign tables.";
}

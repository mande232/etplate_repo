/**
 * Three-way merge of one order, for saving from many devices at once.
 *
 * Every order on the server has a version. A device remembers the server copy
 * its edit started from (the base). When the server says the order changed in
 * the meantime (a conflict), or a newer copy arrives live, the device merges:
 *
 *   base   = server copy the local edit started from
 *   local  = this device's edited copy (not yet saved)
 *   remote = current server copy
 *
 * Whatever only one side changed is kept. So a waiter adding Shiro and a
 * cashier applying a discount at the same time both survive, and two waiters
 * adding lines to one table get all their lines.
 *
 * - Lines are matched by `lineId` (older lines without one by item + time added).
 *   Lines added on either side are kept; lines removed on either side are removed.
 * - Station tickets are matched by id, and their lines merge the same way.
 * - `total`: recomputed from the merged lines (never added up from deltas).
 * - Status / payment status: when both changed, the more settled side wins, so a
 *   stale copy can never reopen a paid bill.
 * - Any other field both sides changed: the local edit wins (it is the newest intent).
 */
import type { Order, OrderLine, StationTicket } from "./demo-data.ts";
import { mergeOrderPreferringSettlement, orderLinesTotal, orderSettlementRank } from "./orders-ops.ts";

type Obj = Record<string, unknown>;

/** Deep equality for JSON-shaped values; null and undefined are the same. */
export function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a == null || b == null) return a == null && b == null;
  if (typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    const bb = b as unknown[];
    return a.length === bb.length && a.every((value, index) => sameValue(value, bb[index]));
  }
  const ao = a as Obj;
  const bo = b as Obj;
  const keys = new Set([...Object.keys(ao), ...Object.keys(bo)]);
  for (const key of keys) if (!sameValue(ao[key], bo[key])) return false;
  return true;
}

/** Field-by-field merge of plain objects (local wins where both changed). */
function mergeFields<T extends object>(
  baseIn: T | undefined,
  localIn: T,
  remoteIn: T,
  skip: Set<string>,
): T {
  if (!baseIn) return { ...remoteIn, ...localIn };
  const base = baseIn as Obj;
  const local = localIn as Obj;
  const remote = remoteIn as Obj;
  const out: Obj = {};
  const keys = new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)]);
  for (const key of keys) {
    if (skip.has(key)) continue;
    const b = base[key];
    const l = local[key];
    const r = remote[key];
    if (sameValue(l, b)) out[key] = r;
    else if (sameValue(r, b)) out[key] = l;
    else out[key] = l;
  }
  return out as T;
}

/** Stable identity of a line across copies of the same order. */
function lineKeys(lines: readonly OrderLine[]): string[] {
  const seen = new Map<string, number>();
  return lines.map((line) => {
    if (line.lineId) return `id:${line.lineId}`;
    const stem = `${line.menuItemId ?? line.name}@${line.addedAt ?? line.sentAt ?? ""}`;
    const n = seen.get(stem) ?? 0;
    seen.set(stem, n + 1);
    return `${stem}#${n}`;
  });
}

const NO_SKIP = new Set<string>();

/**
 * Lines in remote order, then lines only this device added. A line removed on
 * either side stays removed (a void wins over a concurrent status change).
 */
export function mergeLines(
  base: readonly OrderLine[],
  local: readonly OrderLine[],
  remote: readonly OrderLine[],
): OrderLine[] {
  const index = (lines: readonly OrderLine[]) => {
    const keys = lineKeys(lines);
    return new Map(keys.map((key, i) => [key, lines[i]!] as const));
  };
  const b = index(base);
  const l = index(local);
  const r = index(remote);
  const out: OrderLine[] = [];
  for (const [key, remoteLine] of r) {
    const localLine = l.get(key);
    const baseLine = b.get(key);
    if (localLine) out.push(mergeFields(baseLine, localLine, remoteLine, NO_SKIP));
    else if (!baseLine) out.push(remoteLine); // added on another device
    // else: removed on this device
  }
  for (const [key, localLine] of l) {
    if (r.has(key)) continue;
    if (!b.has(key)) out.push(localLine); // added on this device
    // else: removed on another device
  }
  return out;
}

const TICKET_SKIP = new Set(["items"]);

export function mergeTickets(
  base: readonly StationTicket[],
  local: readonly StationTicket[],
  remote: readonly StationTicket[],
): StationTicket[] {
  const b = new Map(base.map((t) => [t.id, t] as const));
  const l = new Map(local.map((t) => [t.id, t] as const));
  const out: StationTicket[] = [];
  const merge = (
    baseTicket: StationTicket | undefined,
    localTicket: StationTicket,
    remoteTicket: StationTicket,
  ) => ({
    ...mergeFields(baseTicket, localTicket, remoteTicket, TICKET_SKIP),
    items: mergeLines(baseTicket?.items ?? [], localTicket.items ?? [], remoteTicket.items ?? []),
  });
  const remoteIds = new Set<string>();
  for (const remoteTicket of remote) {
    remoteIds.add(remoteTicket.id);
    const localTicket = l.get(remoteTicket.id);
    const baseTicket = b.get(remoteTicket.id);
    if (localTicket) out.push(merge(baseTicket, localTicket, remoteTicket));
    else if (!baseTicket) out.push(remoteTicket);
  }
  for (const localTicket of local) {
    if (!remoteIds.has(localTicket.id) && !b.has(localTicket.id)) out.push(localTicket);
  }
  return out;
}

function mergeTotal(base: number, local: number, remote: number) {
  if (sameValue(local, base)) return remote;
  if (sameValue(remote, base)) return local;
  // Both changed (e.g. lines added on two devices): apply both changes.
  return Math.round((remote + (local - base)) * 100) / 100;
}

const ORDER_SKIP = new Set([
  "items",
  "stationTickets",
  "total",
  "version",
  "status",
  "paymentStatus",
]);

/**
 * Merge this device's unsaved edit onto the current server copy. Without a base
 * (an edit from before versions existed) it falls back to the older
 * richer-copy heuristic.
 */
export function mergeOrder3(base: Order | undefined, local: Order, remote: Order): Order {
  if (!base) return { ...mergeOrderPreferringSettlement(local, remote), version: remote.version };

  const merged = mergeFields(base, local, remote, ORDER_SKIP);

  const localStatusChanged =
    !sameValue(local.status, base.status) || !sameValue(local.paymentStatus, base.paymentStatus);
  const remoteStatusChanged =
    !sameValue(remote.status, base.status) || !sameValue(remote.paymentStatus, base.paymentStatus);
  let statusSource: Order = remote;
  if (localStatusChanged && !remoteStatusChanged) statusSource = local;
  else if (localStatusChanged && remoteStatusChanged) {
    statusSource = orderSettlementRank(local) > orderSettlementRank(remote) ? local : remote;
  }

  const result: Order = {
    ...merged,
    id: remote.id,
    // The server owns order numbers.
    orderNo: remote.orderNo || local.orderNo,
    status: statusSource.status,
    paymentStatus: statusSource.paymentStatus,
    items: mergeLines(base.items ?? [], local.items ?? [], remote.items ?? []),
    stationTickets: mergeTickets(
      base.stationTickets ?? [],
      local.stationTickets ?? [],
      remote.stationTickets ?? [],
    ),
    version: remote.version,
  };
  // The total always follows the merged lines. Adding up deltas double-counted
  // a change both copies already had (e.g. an echo of this device's own save).
  return {
    ...result,
    total:
      orderLinesTotal(result.items) ??
      mergeTotal(Number(base.total || 0), Number(local.total || 0), Number(remote.total || 0)),
  };
}

/**
 * Apply a newer server copy to an order with no unsaved local edit: server
 * fields come from the server; fields the server does not store (e.g. customer
 * phone kept on this device) are kept.
 */
export function takeRemoteOrder(current: Order | undefined, remote: Order): Order {
  return current ? { ...current, ...remote } : remote;
}

let lineIdCounter = 0;
/** A unique id for a new order line, so edits on several devices merge per line. */
export function newOrderLineId() {
  const random = globalThis.crypto?.randomUUID?.();
  if (random) return random;
  lineIdCounter += 1;
  return `ln-${Date.now().toString(36)}-${lineIdCounter.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

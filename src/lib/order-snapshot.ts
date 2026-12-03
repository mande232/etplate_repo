/**
 * A live feed omits old settled orders. Resolve missing cached ids separately
 * before treating them as deleted. A failed lookup rejects the snapshot so an
 * outage cannot be mistaken for deletion.
 */
export async function resolveOrderSnapshot<T extends { id: string }>(
  live: readonly T[],
  knownIds: readonly string[],
  lookup: (ids: string[]) => Promise<T[]>,
) {
  const rows = new Map(live.map((row) => [row.id, row]));
  const missing = [...new Set(knownIds)].filter((id) => !rows.has(id));
  for (let start = 0; start < missing.length; start += 200) {
    for (const row of await lookup(missing.slice(start, start + 200))) rows.set(row.id, row);
  }
  return {
    rows: [...rows.values()],
    deletedIds: missing.filter((id) => !rows.has(id)),
  };
}

/** Keep pending writes and rows received/created after the snapshot began. */
export function pruneDeletedOrders<T extends { id: string }>(
  current: readonly T[],
  deletedIds: readonly string[],
  pendingIds: ReadonlySet<string>,
) {
  const deleted = new Set(deletedIds);
  return current.filter((order) => !deleted.has(order.id) || pendingIds.has(order.id));
}

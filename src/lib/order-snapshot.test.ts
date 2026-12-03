import assert from "node:assert/strict";
import test from "node:test";
import { pruneDeletedOrders, resolveOrderSnapshot } from "./order-snapshot.ts";

test("an empty database clears cached orders after verifying their absence", async () => {
  const cached = [{ id: "deleted-open" }, { id: "deleted-closed" }];
  const snapshot = await resolveOrderSnapshot([], cached.map((row) => row.id), async (ids) => {
    assert.deepEqual(ids, ["deleted-open", "deleted-closed"]);
    return [];
  });
  assert.deepEqual(snapshot.deletedIds, ["deleted-open", "deleted-closed"]);
  assert.deepEqual(pruneDeletedOrders(cached, snapshot.deletedIds, new Set()), []);
});

test("old history omitted from the live feed survives while deleted orders are removed", async () => {
  const live = [{ id: "live", total: 100 }];
  const history = { id: "old-paid", total: 200 };
  const snapshot = await resolveOrderSnapshot(live, ["live", "old-paid", "deleted"], async (ids) => {
    assert.deepEqual(ids, ["old-paid", "deleted"]);
    return [history];
  });
  assert.deepEqual(snapshot.rows, [...live, history]);
  assert.deepEqual(snapshot.deletedIds, ["deleted"]);
});

test("pending orders and concurrent updates survive a stale absence check", () => {
  const current = [{ id: "deleted" }, { id: "pending" }, { id: "updated" }, { id: "just-created" }];
  const next = pruneDeletedOrders(
    current,
    ["deleted", "pending", "updated"],
    new Set(["pending", "updated"]),
  );
  assert.deepEqual(next.map((row) => row.id), ["pending", "updated", "just-created"]);
  assert.equal(current.length, 4, "the cached input is not mutated");
});

test("failed lookups cannot produce a deletion result", async () => {
  await assert.rejects(
    resolveOrderSnapshot([], ["cached"], async () => { throw new Error("offline"); }),
    /offline/,
  );
});

test("missing ids are deduplicated and looked up in bounded batches", async () => {
  const known = Array.from({ length: 405 }, (_, i) => `order-${i}`);
  const sizes: number[] = [];
  const snapshot = await resolveOrderSnapshot([], [...known, ...known], async (ids) => {
    sizes.push(ids.length);
    return ids.map((id) => ({ id }));
  });
  assert.deepEqual(sizes, [200, 200, 5]);
  assert.equal(snapshot.rows.length, 405);
  assert.deepEqual(snapshot.deletedIds, []);
});

test("a failure in a later lookup batch does not publish partial deletions", async () => {
  let calls = 0;
  await assert.rejects(
    resolveOrderSnapshot([], Array.from({ length: 201 }, (_, i) => String(i)), async () => {
      if (++calls === 2) throw new Error("request failed");
      return [];
    }),
    /request failed/,
  );
});

test("no extra lookup is needed when the live feed contains every cached id", async () => {
  const live = [{ id: "existing" }];
  const snapshot = await resolveOrderSnapshot(live, ["existing"], async () => {
    assert.fail("unexpected lookup");
  });
  assert.deepEqual(snapshot.rows, live);
  assert.deepEqual(snapshot.deletedIds, []);
});

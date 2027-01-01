import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SYSTEM_SETTINGS,
  appendAuditEntry,
  changedSettingsFields,
  mergeSystemSettings,
  type SystemSettingsState,
} from "./system-settings.ts";

function shared(): SystemSettingsState {
  const disconnected = {
    ...DEFAULT_SYSTEM_SETTINGS,
    pos: { ...DEFAULT_SYSTEM_SETTINGS.pos, disconnectPosMenuFromStock: true },
  };
  return appendAuditEntry(disconnected, {
    section: "pos",
    settingName: "pos",
    previousValue: "false",
    newValue: "true",
    changedBy: "Manager",
    changedByRole: "Branch Manager",
    branch: "Main",
  });
}

test("a printer audit from a device with an old copy keeps POS disconnected from stock", () => {
  const server = shared();
  // The cashier device never got the change: default copy, stock connected.
  const oldDevice = appendAuditEntry(DEFAULT_SYSTEM_SETTINGS, {
    section: "devices-printers",
    settingName: "pos-printer:test_print",
    previousValue: "—",
    newValue: "Cashier print gateway",
    changedBy: "Cashier",
    changedByRole: "Cashier",
    branch: "Main",
  });
  const merged = mergeSystemSettings(server, oldDevice, {});
  assert.equal(merged.pos.disconnectPosMenuFromStock, true);
  assert.equal(merged.auditLog.length, 2, "both change-log entries are kept");
  assert.ok(merged.sectionMeta.pos && merged.sectionMeta["devices-printers"]);
});

test("a settings save writes only the fields that were edited", () => {
  const server = shared();
  const pageCopy = DEFAULT_SYSTEM_SETTINGS.pos; // page opened before the change
  const edited = { ...pageCopy, showMenuImages: false };
  const merged = mergeSystemSettings(server, DEFAULT_SYSTEM_SETTINGS, {
    pos: changedSettingsFields(pageCopy, edited),
  });
  assert.equal(merged.pos.showMenuImages, false);
  assert.equal(merged.pos.disconnectPosMenuFromStock, true);
});

test("switching stock deduction on still works when it is the edited field", () => {
  const merged = mergeSystemSettings(shared(), shared(), { pos: { disconnectPosMenuFromStock: false } });
  assert.equal(merged.pos.disconnectPosMenuFromStock, false);
});

test("stock-connected locations: only the listed locations touch stock", async () => {
  const { isPosStockLocationConnected } = await import("./system-settings.ts");
  const withPos = (pos: Partial<SystemSettingsState["pos"]>) =>
    ({ ...DEFAULT_SYSTEM_SETTINGS, pos: { ...DEFAULT_SYSTEM_SETTINGS.pos, ...pos } }) as SystemSettingsState;
  const vipOnly = withPos({ disconnectPosMenuFromStock: false, posStockLocations: ["VIP Bar"] });
  assert.equal(isPosStockLocationConnected("VIP Bar", vipOnly), true);
  assert.equal(isPosStockLocationConnected("Main Bar", vipOnly), false);
  assert.equal(isPosStockLocationConnected(undefined, vipOnly), false);
  const all = withPos({ disconnectPosMenuFromStock: false, posStockLocations: [] });
  assert.equal(isPosStockLocationConnected("Main Bar", all), true);
  const off = withPos({ disconnectPosMenuFromStock: true, posStockLocations: ["VIP Bar"] });
  assert.equal(isPosStockLocationConnected("VIP Bar", off), false, "disconnect still switches everything off");
});

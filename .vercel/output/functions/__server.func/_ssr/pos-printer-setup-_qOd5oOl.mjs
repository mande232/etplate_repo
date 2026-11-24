import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a6 as useT, a as useAuth, bo as loadPosPrinterSettings, bq as loadPosPrinterVerification, c1 as savePosPrinterSettings, c2 as loadStoredBluetoothPrinter, br as isPosPrinterVerifiedForOrdering, F as Card, G as Chip, c5 as bluetoothPrintingSupported, c4 as canUseNetworkPrintAgent, c3 as isLocalPosOrigin, b_ as DEFAULT_POS_PRINTER_SETTINGS, c7 as canUnlockPosPrinter, J as showError, ci as clearPosPrinterLockForManager, K as showSuccess, cd as buildPosPrinterSnapshot, cj as savePosPrinterVerification, cc as pairPosBluetoothPrinter, c8 as clearStoredBluetoothPrinter, bN as runPosPrinterTestPrint, ck as verifyPosPrinterAfterTest, ce as getPosTerminalId, aU as getModuleRecordsSnapshot, cf as setModuleRecordsSnapshot, a8 as loadSystemSettings, cg as appendAuditEntry, ch as saveSystemSettings } from "./router-Vb911OjB.mjs";
import { aQ as Bluetooth, al as Printer, az as ShieldCheck, aS as RefreshCw, aT as UserCog } from "../_libs/lucide-react.mjs";
const POS_PRINTER_AUDIT_MODULE_KEY = "pos-printer-audit";
function printerLabelFrom(snapshot) {
  return snapshot?.printerLabel?.trim() || snapshot?.mode || "—";
}
function newAuditId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `ppa-${crypto.randomUUID()}`;
  }
  return `ppa-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function appendPosPrinterAudit(input) {
  const previous = input.previous ?? null;
  const next = input.next ?? loadPosPrinterVerification();
  const previousLabel = input.previousPrinter ?? printerLabelFrom(previous?.snapshot) ?? printerLabelFrom(buildPosPrinterSnapshot());
  const newLabel = input.newPrinter ?? printerLabelFrom(next.snapshot) ?? printerLabelFrom(
    buildPosPrinterSnapshot(loadPosPrinterSettings(), loadStoredBluetoothPrinter())
  );
  const entry = {
    id: newAuditId(),
    action: input.action,
    actor: input.actor.trim() || "Staff",
    actorRole: input.actorRole.trim() || "Staff",
    branch: input.branch?.trim() || "Main",
    terminalId: getPosTerminalId(),
    testPrintOk: input.testPrintOk,
    previousPrinter: previousLabel,
    newPrinter: newLabel,
    mode: input.mode || next.snapshot?.mode || loadPosPrinterSettings().mode,
    reason: input.reason,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
  const existing = getModuleRecordsSnapshot(POS_PRINTER_AUDIT_MODULE_KEY, []);
  setModuleRecordsSnapshot(POS_PRINTER_AUDIT_MODULE_KEY, [entry, ...existing].slice(0, 200));
  try {
    const settings = loadSystemSettings();
    const nextSettings = appendAuditEntry(settings, {
      section: "devices-printers",
      settingName: `pos-printer:${input.action}`,
      previousValue: previousLabel,
      newValue: newLabel,
      changedBy: entry.actor,
      changedByRole: entry.actorRole,
      branch: entry.branch,
      reason: [
        `terminal=${entry.terminalId}`,
        entry.mode ? `mode=${entry.mode}` : null,
        typeof entry.testPrintOk === "boolean" ? `test=${entry.testPrintOk}` : null,
        entry.reason || null
      ].filter(Boolean).join("; ")
    });
    saveSystemSettings(nextSettings);
  } catch {
  }
  return entry;
}
function resolvePrinterConnectionLabel(mode) {
  if (mode === "bluetooth") return "Bluetooth";
  if (mode === "network") return "Network";
  if (mode === "gateway") return "Cashier print gateway";
  return "USB / Browser";
}
function defaultWaiterPosPrinterSettings(current = loadPosPrinterSettings()) {
  return {
    ...current,
    mode: "gateway",
    gatewayCode: current.gatewayCode?.trim() || DEFAULT_POS_PRINTER_SETTINGS.gatewayCode || "CASHIER-LAPTOP-01"
  };
}
function PosPrinterUnavailablePanel({
  reason,
  onRetry,
  onTest,
  onRequestManager,
  busy
}) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-destructive", children: t("Printer unavailable", "አታሚ አይገኝም") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: reason?.trim() || t(
      "Send / Print Bono is disabled until the connection is restored. You cannot switch printers without a manager.",
      "ግንኙነቱ እስኪመለስ ድረስ Send / Print Bono ተሰናክሏል። ያለ ሥራ አስኪያጅ አታሚ መቀየር አይችሉም።"
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          disabled: busy,
          onClick: onRetry,
          className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold disabled:opacity-50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "size-3.5" }),
            t("Retry Connection", "ግንኙነት እንደገና ሞክር")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          disabled: busy,
          onClick: onTest,
          className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold disabled:opacity-50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5" }),
            t("Test Printer", "አታሚ ሞክር")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onRequestManager,
          className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-semibold text-background",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserCog, { className: "size-3.5" }),
            t("Request Manager Assistance", "የሥራ አስኪያጅ እርዳታ ጠይቅ")
          ]
        }
      )
    ] })
  ] });
}
function PosPrinterSetup({
  forced = false,
  onVerified,
  onVerificationChange,
  onStartTakingOrders,
  readOnlySummary = false
}) {
  const t = useT();
  const auth = useAuth();
  const branch = auth.user?.branch?.trim() || "Main";
  const actorName = auth.user?.name?.trim() || (auth.user?.email?.includes("@") ? auth.user.email.split("@")[0] : auth.user?.email) || "Staff";
  const actorRole = auth.user?.role || "Staff";
  const isWaiter = actorRole === "Waiter";
  const canUnlock = canUnlockPosPrinter(actorRole);
  const [settings, setSettings] = reactExports.useState(() => {
    const loaded = loadPosPrinterSettings();
    const verification2 = loadPosPrinterVerification();
    if (isWaiter && verification2.status === "unconfigured" && loaded.mode === "browser") {
      const next = defaultWaiterPosPrinterSettings(loaded);
      savePosPrinterSettings(next);
      return next;
    }
    return loaded;
  });
  const [savedPrinter, setSavedPrinter] = reactExports.useState(
    () => loadStoredBluetoothPrinter()
  );
  const [verification, setVerification] = reactExports.useState(
    () => loadPosPrinterVerification()
  );
  const [printerName, setPrinterName] = reactExports.useState(
    () => loadPosPrinterVerification().snapshot?.printerLabel || loadStoredBluetoothPrinter()?.name || (isWaiter ? "Cashier print gateway" : "")
  );
  const [busy, setBusy] = reactExports.useState(false);
  const [testMessage, setTestMessage] = reactExports.useState(null);
  const verified = isPosPrinterVerifiedForOrdering(verification);
  const locked = verification.locked && !canUnlock;
  const editable = !locked && (!verified || !verification.locked || canUnlock);
  reactExports.useEffect(() => {
    let loaded = loadPosPrinterSettings();
    const currentVerification = loadPosPrinterVerification();
    if (isWaiter && currentVerification.status === "unconfigured" && loaded.mode === "browser") {
      loaded = defaultWaiterPosPrinterSettings(loaded);
      savePosPrinterSettings(loaded);
    }
    setSettings(loaded);
    setSavedPrinter(loadStoredBluetoothPrinter());
    setVerification(currentVerification);
  }, [isWaiter]);
  const connectionStatus = reactExports.useMemo(() => {
    if (verification.status === "verified") return t("Verified", "ተረጋግጧል");
    if (verification.status === "unavailable") return t("Unavailable", "አይገኝም");
    if (verification.lastTestPrintOk) return t("Test print OK — save to verify", "ሙከራ ተሳክቷል — ለማረጋገጥ ያስቀምጡ");
    if (verification.status === "configured") return t("Configured — test print required", "ተዋቅሯል — ሙከራ ያስፈልጋል");
    return t("Not configured", "አልተዋቀረም");
  }, [t, verification]);
  function persistSettings(next) {
    savePosPrinterSettings(next);
    setSettings(next);
  }
  function update(key, value) {
    if (!editable) return;
    const prev = loadPosPrinterVerification();
    const next = { ...settings, [key]: value };
    persistSettings(next);
    if (prev.locked && canUnlock) {
      const unlocked = clearPosPrinterLockForManager(actorName);
      setVerification(unlocked);
      appendPosPrinterAudit({
        action: "change",
        actor: actorName,
        actorRole,
        branch,
        previous: prev,
        next: unlocked,
        reason: `Changed ${String(key)}`
      });
    } else if (prev.lastTestPrintOk || prev.status === "configured") {
      const refreshed = {
        ...prev,
        lastTestPrintOk: false,
        status: "configured",
        snapshot: buildPosPrinterSnapshot(next, savedPrinter, printerName)
      };
      savePosPrinterVerification(refreshed);
      setVerification(refreshed);
    }
  }
  async function pairBluetooth() {
    if (!editable) return;
    setBusy(true);
    try {
      const printer = await pairPosBluetoothPrinter();
      setSavedPrinter(printer);
      if (!printerName.trim()) setPrinterName(printer.name);
      showSuccess(t(`${printer.name} paired.`, `${printer.name} ተጣምሯል።`));
    } catch (error) {
      if (error.name === "NotFoundError") {
        showError(t("No Bluetooth printer was selected.", "ምንም የብሉቱዝ አታሚ አልተመረጠም።"));
      } else {
        showError(error.message || t("Bluetooth pairing failed.", "የብሉቱዝ ማጣመር አልተሳካም።"));
      }
    } finally {
      setBusy(false);
    }
  }
  function forgetBluetooth() {
    if (!editable) return;
    clearStoredBluetoothPrinter();
    setSavedPrinter(null);
    showSuccess(t("Bluetooth printer removed.", "የብሉቱዝ አታሚ ተወግዷል።"));
  }
  async function handleTestPrint() {
    setBusy(true);
    setTestMessage(null);
    try {
      persistSettings({
        ...settings,
        networkHost: settings.networkHost?.trim() || DEFAULT_POS_PRINTER_SETTINGS.networkHost,
        networkPort: settings.networkPort || DEFAULT_POS_PRINTER_SETTINGS.networkPort,
        networkAgentUrl: (settings.networkAgentUrl || DEFAULT_POS_PRINTER_SETTINGS.networkAgentUrl || "").replace(
          /\/$/,
          ""
        ),
        gatewayCode: (settings.gatewayCode || DEFAULT_POS_PRINTER_SETTINGS.gatewayCode || "").trim().toUpperCase()
      });
      const previous = loadPosPrinterVerification();
      const result = await runPosPrinterTestPrint({
        branch,
        requestedBy: actorName,
        printerLabel: printerName.trim() || void 0
      });
      setVerification(result.verification);
      appendPosPrinterAudit({
        action: "test_print",
        actor: actorName,
        actorRole,
        branch,
        testPrintOk: result.ok,
        previous,
        next: result.verification,
        reason: result.error
      });
      if (!result.ok) {
        setTestMessage(result.error || t("Test print failed.", "የሙከራ ህትመት አልተሳካም።"));
        showError(result.error || t("Test print failed.", "የሙከራ ህትመት አልተሳካም።"));
        return;
      }
      setTestMessage(t("Test print succeeded.", "የሙከራ ህትመት ተሳክቷል።"));
      showSuccess(t("Test print succeeded.", "የሙከራ ህትመት ተሳክቷል።"));
    } finally {
      setBusy(false);
    }
  }
  function handleSaveAndVerify() {
    setBusy(true);
    try {
      const previous = loadPosPrinterVerification();
      const next = verifyPosPrinterAfterTest(actorName, printerName.trim() || void 0);
      setVerification(next);
      appendPosPrinterAudit({
        action: "verify",
        actor: actorName,
        actorRole,
        branch,
        testPrintOk: true,
        previous,
        next
      });
      showSuccess(t("Printer verified on this terminal.", "አታሚው በዚህ ተርሚናል ላይ ተረጋግጧል።"));
      onVerified?.(next);
      onVerificationChange?.(next);
    } catch (error) {
      showError(error.message || t("Could not verify printer.", "አታሚን ማረጋገጥ አልተቻለም።"));
    } finally {
      setBusy(false);
    }
  }
  function handleUnlock() {
    if (!canUnlock) {
      showError(
        t(
          "Ask a manager or administrator to unlock printer settings.",
          "የአታሚ ቅንብሮችን ለመክፈት ሥራ አስኪያጅ ወይም አስተዳዳሪ ይጠይቁ።"
        )
      );
      return;
    }
    const previous = loadPosPrinterVerification();
    const next = clearPosPrinterLockForManager(actorName);
    setVerification(next);
    appendPosPrinterAudit({
      action: "unlock",
      actor: actorName,
      actorRole,
      branch,
      previous,
      next
    });
    onVerificationChange?.(next);
    showSuccess(t("Printer settings unlocked. Re-test and verify after changes.", "የአታሚ ቅንብሮች ተከፍተዋል። ከለውጥ በኋላ እንደገና ይሞክሩ እና ያረጋግጡ።"));
  }
  if (readOnlySummary && verified) {
    const snap = verification.snapshot;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border bg-card px-3 py-2.5 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wide text-muted-foreground", children: t("Printer", "አታሚ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-semibold", children: snap?.printerLabel || t("Printer", "አታሚ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          resolvePrinterConnectionLabel(snap?.mode || settings.mode),
          " · ",
          t("Connected", "ተገናኝቷል"),
          " ·",
          " ",
          t("Verified", "ተረጋግጧል")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[11px] text-muted-foreground", children: t("Printer settings managed by this terminal", "የአታሚ ቅንብሮች በዚህ ተርሚናል ይተዳደራሉ") })
      ] }),
      canUnlock ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: handleUnlock,
          className: "h-8 shrink-0 rounded-lg border border-border px-2.5 text-xs font-medium hover:bg-surface-2",
          children: t("Unlock", "ክፈት")
        }
      ) : null
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: forced ? "mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center gap-4 px-1 py-6" : "space-y-4",
      children: [
        forced ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-destructive", children: t(
            "Printer not configured Complete printer setup before taking orders.",
            "አታሚ አልተዋቀረም ትዕዛዝ ከመውሰድዎ በፊት የአታሚ ቅንብርን ያጠናቅቁ።"
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: t(
            "This terminal must pass a Test Print and be verified once. You will not be asked again until the printer changes.",
            "ይህ ተርሚናል አንድ ጊዜ Test Print ማለፍ እና መረጋገጥ አለበት። አታሚው እስኪቀየር ድረስ እንደገና አይጠየቁም።"
          ) })
        ] }) : null,
        verified && verification.locked ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Printer", "አታሚ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm font-medium", children: verification.snapshot?.printerLabel || printerName || t("Printer", "አታሚ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                resolvePrinterConnectionLabel(verification.snapshot?.mode || settings.mode),
                " ·",
                " ",
                t("Connected", "ተገናኝቷል"),
                " · ",
                t("Verified", "ተረጋግጧል")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: t("Printer settings managed by this terminal", "የአታሚ ቅንብሮች በዚህ ተርሚናል ይተዳደራሉ") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Verified", "ተረጋግጧል") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            canUnlock ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleUnlock,
                className: "h-10 rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-surface-2",
                children: t("Change printer (manager)", "አታሚ ቀይር (ሥራ አስኪያጅ)")
              }
            ) : isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t(
              "Changing the printer requires a manager or administrator on this device.",
              "አታሚን ለመቀየር በዚህ መሣሪያ ላይ ሥራ አስኪያጅ ወይም አስተዳዳሪ ያስፈልጋል።"
            ) }) : null,
            forced ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onStartTakingOrders?.(),
                className: "h-10 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)]",
                children: t("Start Taking Orders", "ትዕዛዝ መውሰድ ጀምር")
              }
            ) : null
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Printer Setup", "የአታሚ ቅንብር") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
                t("Status", "ሁኔታ"),
                ": ",
                connectionStatus
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: verification.lastTestPrintOk ? "teff" : "muted", children: resolvePrinterConnectionLabel(settings.mode) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Printer name", "የአታሚ ስም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: printerName,
                disabled: !editable,
                onChange: (e) => setPrinterName(e.target.value),
                placeholder: "XPrinter XP-Q200",
                className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm disabled:opacity-60"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs text-muted-foreground", children: t("Connection type", "የግንኙነት አይነት") }),
            isWaiter ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs text-muted-foreground", children: t(
              "Waiter phones queue tickets to the cashier laptop print gateway. Keep the cashier print agent running.",
              "የአስተናጋጅ ስልኮች ትኬቶችን ወደ የካሸር ላፕቶፕ print gateway ይሰልፋሉ። የካሸር print agent እንዲሰራ ያድርጉ።"
            ) }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid grid-cols-2 gap-2 ${isWaiter ? "sm:grid-cols-2" : "sm:grid-cols-4"}`, children: (isWaiter ? [
              ["gateway", t("Cashier print gateway", "የካሸር ህትመት ጌትዌይ")],
              ["bluetooth", t("Bluetooth", "ብሉቱዝ")]
            ] : [
              ["bluetooth", t("Bluetooth", "ብሉቱዝ")],
              ["browser", t("USB / Browser", "USB / አሳሽ")],
              ["network", t("Network", "ኔትወርክ")],
              ["gateway", t("Cashier print gateway", "የካሸር ህትመት ጌትዌይ")]
            ]).map(([mode, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                disabled: !editable,
                onClick: () => update("mode", mode),
                className: `min-h-10 rounded-lg border px-2 py-2 text-sm font-medium disabled:opacity-60 ${settings.mode === mode ? "border-ember bg-ember/10 text-ember" : "border-border bg-card text-muted-foreground hover:bg-surface-2"}`,
                children: label
              },
              mode
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs text-muted-foreground", children: t("Paper size", "የወረቀት መጠን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: ["58mm", "80mm"].map((width) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                disabled: !editable,
                onClick: () => update("paperWidth", width),
                className: `h-10 rounded-lg border text-sm font-medium disabled:opacity-60 ${settings.paperWidth === width ? "border-ember bg-ember/10 text-ember" : "border-border bg-card text-muted-foreground hover:bg-surface-2"}`,
                children: width
              },
              width
            )) })
          ] }),
          settings.mode === "bluetooth" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-lg border border-border bg-surface-2 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: t("Available printer", "ያለ አታሚ") }),
            savedPrinter ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: savedPrinter.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[11px] text-muted-foreground", children: savedPrinter.id })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("Not paired", "አልተጣመረም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  disabled: !editable || busy || !bluetoothPrintingSupported(),
                  onClick: () => void pairBluetooth(),
                  className: "inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-3 text-sm font-semibold text-background disabled:opacity-50",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bluetooth, { className: "size-4" }),
                    t("Select / Pair", "ምረጥ / አጣምር")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: !editable || !savedPrinter || busy,
                  onClick: forgetBluetooth,
                  className: "h-10 rounded-lg border border-border px-3 text-sm disabled:opacity-50",
                  children: t("Forget", "አስወግድ")
                }
              )
            ] })
          ] }) : null,
          settings.mode === "network" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1 text-sm sm:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Printer host", "የአታሚ አድራሻ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: settings.networkHost ?? "",
                  disabled: !editable,
                  onChange: (e) => update("networkHost", e.target.value),
                  className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm disabled:opacity-60"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Port", "ፖርት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: settings.networkPort ?? 9100,
                  disabled: !editable,
                  onChange: (e) => update("networkPort", Number(e.target.value) || 9100),
                  className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm disabled:opacity-60"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1 text-sm sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Print agent URL", "Print agent URL") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: settings.networkAgentUrl ?? "",
                  disabled: !editable,
                  onChange: (e) => update("networkAgentUrl", e.target.value),
                  className: "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm disabled:opacity-60"
                }
              )
            ] }),
            !canUseNetworkPrintAgent(settings) && !isLocalPosOrigin() ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive sm:col-span-2", children: t(
              "This browser cannot reach a loopback print agent. Use a LAN agent URL or Print Gateway.",
              "ይህ አሳሽ loopback print agent ማግኘት አይችልም። የ LAN agent URL ወይም Print Gateway ይጠቀሙ።"
            ) }) : null
          ] }) : null,
          settings.mode === "gateway" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Gateway code", "የጌትዌይ ኮድ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: settings.gatewayCode ?? "",
                disabled: !editable,
                onChange: (e) => update("gatewayCode", e.target.value.toUpperCase()),
                placeholder: "CASHIER-LAPTOP-01",
                className: "h-10 w-full rounded-lg border border-border bg-card px-3 font-mono text-sm disabled:opacity-60"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t(
              "Must match the cashier laptop print agent code. Test Print queues a ticket for that laptop.",
              "ከካሸር ላፕቶፕ print agent ኮድ ጋር መመሳሰል አለበት። Test Print ትኬት ወደዚያ ላፕቶፕ ይሰልፋል።"
            ) })
          ] }) : null,
          settings.mode === "browser" ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t(
            "USB printers use the system print dialog. Run Test Print and choose your receipt printer.",
            "የ USB አታሚዎች የስርዓት ማተሚያ መስኮትን ይጠቀማሉ። Test Print ያሂዱ እና የደረሰኝ አታሚዎን ይምረጡ።"
          ) }) : null,
          testMessage ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: testMessage }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                disabled: busy || !editable,
                onClick: () => void handleTestPrint(),
                className: "inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-50",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
                  t("Test Print", "ሙከራ አትም")
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                disabled: busy || !editable || !verification.lastTestPrintOk,
                onClick: handleSaveAndVerify,
                className: "inline-flex h-10 items-center gap-2 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground shadow-[var(--shadow-glow)] disabled:opacity-50",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4" }),
                  t("Save & Verify", "አስቀምጥ እና አረጋግጥ")
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  PosPrinterSetup as P,
  PosPrinterUnavailablePanel as a,
  appendPosPrinterAudit as b
};

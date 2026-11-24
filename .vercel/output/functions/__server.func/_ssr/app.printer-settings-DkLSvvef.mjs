import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a6 as useT, a as useAuth, bZ as isPosPrinterLockedForRole, i as useModuleRecords, B as BRANCH_PRINTERS_MODULE_KEY, b_ as DEFAULT_POS_PRINTER_SETTINGS, bq as loadPosPrinterVerification, b$ as findBranchPrinter, br as isPosPrinterVerifiedForOrdering, j as cacheBranchPrinters, bo as loadPosPrinterSettings, c0 as mergeLocalPrinterSettingsWithBranch, c1 as savePosPrinterSettings, c2 as loadStoredBluetoothPrinter, P as PageHeader, F as Card, G as Chip, c3 as isLocalPosOrigin, c4 as canUseNetworkPrintAgent, c5 as bluetoothPrintingSupported, bN as runPosPrinterTestPrint, J as showError, c6 as resolvedPrinterMode, K as showSuccess, h as showInfo, c7 as canUnlockPosPrinter, c8 as clearStoredBluetoothPrinter, c9 as normalizeBranchPrinter, ca as defaultBranchPrinter, cb as upsertBranchPrinter, cc as pairPosBluetoothPrinter } from "./router-Vb911OjB.mjs";
import { P as PosPrinterSetup, b as appendPosPrinterAudit } from "./pos-printer-setup-_qOd5oOl.mjs";
import "../_libs/sonner.mjs";
import { al as Printer, r as Save, am as Share2, aQ as Bluetooth, aR as Unlink } from "../_libs/lucide-react.mjs";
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
function printerModeLabel(mode, t) {
  if (mode === "bluetooth") return t("Bluetooth ESC/POS", "ብሉቱዝ ESC/POS");
  if (mode === "network") return t("Network ESC/POS", "ኔትወርክ ESC/POS");
  if (mode === "gateway") return t("Cashier print gateway", "የካሸር ህትመት ጌትዌይ");
  return t("Browser print", "በአሳሽ ማተሚያ");
}
function paperWidthLabel(width, t) {
  return width === "58mm" ? t("58mm", "58 ሚሜ") : t("80mm", "80 ሚሜ");
}
function printerProfileLabel(profile, t) {
  if (profile === "epson") return t("Epson", "ኤፕሰን");
  if (profile === "xprinter") return t("XPrinter", "ኤክስፕሪንተር");
  if (profile === "rongta") return t("Rongta", "ሮንግታ");
  return t("Generic ESC/POS", "መደበኛ ESC/POS");
}
function PrinterSettings() {
  const t = useT();
  const auth = useAuth();
  const branch = auth.user?.branch?.trim() || "Main";
  const role = auth.user?.role;
  const isWaiter = role === "Waiter";
  const lockedForUser = isPosPrinterLockedForRole(role);
  const canUnlock = canUnlockPosPrinter(role);
  const {
    records: branchPrinters,
    setRecords: setBranchPrinters
  } = useModuleRecords(BRANCH_PRINTERS_MODULE_KEY, []);
  const [settings, setSettings] = reactExports.useState(DEFAULT_POS_PRINTER_SETTINGS);
  const [savedPrinter, setSavedPrinter] = reactExports.useState(null);
  const [verification, setVerification] = reactExports.useState(() => loadPosPrinterVerification());
  const [saved, setSaved] = reactExports.useState(false);
  const [ready, setReady] = reactExports.useState(false);
  const modeLabels = {
    browser: printerModeLabel("browser", t),
    bluetooth: printerModeLabel("bluetooth", t),
    network: printerModeLabel("network", t),
    gateway: t("Cashier print gateway", "የካሸር ህትመት ጌትዌይ")
  };
  const widthLabels = {
    "58mm": paperWidthLabel("58mm", t),
    "80mm": paperWidthLabel("80mm", t)
  };
  const profileLabels = {
    epson: printerProfileLabel("epson", t),
    xprinter: printerProfileLabel("xprinter", t),
    rongta: printerProfileLabel("rongta", t),
    generic: printerProfileLabel("generic", t)
  };
  const sharedBranchPrinter = reactExports.useMemo(() => findBranchPrinter(branchPrinters, branch), [branchPrinters, branch]);
  const readOnly = lockedForUser || isWaiter && isPosPrinterVerifiedForOrdering(verification);
  reactExports.useEffect(() => {
    cacheBranchPrinters(branchPrinters);
  }, [branchPrinters]);
  reactExports.useEffect(() => {
    const local = loadPosPrinterSettings();
    const shared = findBranchPrinter(branchPrinters, branch);
    const merged = mergeLocalPrinterSettingsWithBranch(local, shared ? {
      paperWidth: shared.paperWidth,
      profile: shared.profile,
      host: shared.host,
      port: shared.port,
      agentUrl: shared.agentUrl
    } : null);
    setSettings(merged);
    savePosPrinterSettings(merged);
    setSavedPrinter(loadStoredBluetoothPrinter());
    setVerification(loadPosPrinterVerification());
    setReady(true);
  }, [branch, branchPrinters]);
  function update(key, value) {
    if (readOnly) return;
    setSettings((current) => {
      const next = {
        ...current,
        [key]: value
      };
      savePosPrinterSettings(next);
      return next;
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  }
  function save(event) {
    event.preventDefault();
    if (readOnly) {
      showError(t("Printer settings are locked on this terminal. Ask a manager to unlock.", "የአታሚ ቅንብሮች በዚህ ተርሚናል ተቆልፈዋል። ለመክፈት ሥራ አስኪያጅ ይጠይቁ።"));
      return;
    }
    const next = {
      ...settings,
      networkHost: settings.networkHost?.trim() || DEFAULT_POS_PRINTER_SETTINGS.networkHost,
      networkPort: settings.networkPort || DEFAULT_POS_PRINTER_SETTINGS.networkPort,
      networkAgentUrl: (settings.networkAgentUrl || DEFAULT_POS_PRINTER_SETTINGS.networkAgentUrl || "").replace(/\/$/, "")
    };
    savePosPrinterSettings(next);
    setSettings(next);
    setSaved(true);
    showSuccess(t("Printer settings saved on this browser.", "የአታሚ ቅንብሮች በዚህ አሳሽ ላይ ተቀምጠዋል።"));
    window.setTimeout(() => setSaved(false), 1800);
  }
  function publishToBranch() {
    if (readOnly) return;
    const next = normalizeBranchPrinter({
      ...sharedBranchPrinter ?? defaultBranchPrinter(branch),
      branch,
      host: settings.networkHost || "192.168.1.50",
      port: settings.networkPort || 9100,
      agentUrl: settings.networkAgentUrl || "http://127.0.0.1:9101",
      paperWidth: settings.paperWidth,
      profile: settings.profile,
      active: true,
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
      updatedBy: auth.user?.name
    }, branch);
    const records = upsertBranchPrinter(branchPrinters, next);
    setBranchPrinters(records);
    cacheBranchPrinters(records);
    savePosPrinterSettings({
      ...settings,
      mode: "network",
      networkHost: next.host,
      networkPort: next.port,
      networkAgentUrl: next.agentUrl,
      paperWidth: next.paperWidth,
      profile: next.profile
    });
    setSettings((current) => ({
      ...current,
      mode: "network",
      networkHost: next.host,
      networkPort: next.port,
      networkAgentUrl: next.agentUrl,
      paperWidth: next.paperWidth,
      profile: next.profile
    }));
    showSuccess(t(`Shared network printer for ${branch}. Other devices: set mode to Network ESC/POS (config syncs automatically).`, `ለ${branch} የኔትወርክ አታሚ ተጋርቷል። ሌሎች መሳሪያዎች፡ ሁኔታን Network ESC/POS ያድርጉ (ቅንብሩ በራስ ይመሳሰላል)።`));
  }
  function reset() {
    if (readOnly) return;
    setSettings(DEFAULT_POS_PRINTER_SETTINGS);
    savePosPrinterSettings(DEFAULT_POS_PRINTER_SETTINGS);
    setSavedPrinter(null);
    clearStoredBluetoothPrinter();
    showSuccess(t("Printer settings reset.", "የአታሚ ቅንብሮች ተመልሰዋል።"));
  }
  async function pairBluetoothPrinter() {
    if (readOnly) return;
    try {
      const printer = await pairPosBluetoothPrinter();
      setSavedPrinter(printer);
      showSuccess(t(`${printer.name} paired and ready to print.`, `${printer.name} ተጣምሯል እና ለማተም ዝግጁ ነው።`));
    } catch (error) {
      if (error.name === "NotFoundError") {
        showError(t("No Bluetooth printer was selected.", "ምንም የብሉቱዝ አታሚ አልተመረጠም።"));
        return;
      }
      showError(error.message || t("Bluetooth pairing failed.", "የብሉቱዝ ማጣመር አልተሳካም።"));
    }
  }
  function forgetBluetoothPrinter() {
    if (readOnly) return;
    clearStoredBluetoothPrinter();
    setSavedPrinter(null);
    showSuccess(t("Saved Bluetooth printer removed from this browser.", "የተቀመጠው የብሉቱዝ አታሚ ከዚህ አሳሽ ተወግዷል።"));
  }
  async function testPrint() {
    try {
      const previous = loadPosPrinterVerification();
      const next = {
        ...settings,
        networkHost: settings.networkHost?.trim() || DEFAULT_POS_PRINTER_SETTINGS.networkHost,
        networkPort: settings.networkPort || DEFAULT_POS_PRINTER_SETTINGS.networkPort,
        networkAgentUrl: (settings.networkAgentUrl || DEFAULT_POS_PRINTER_SETTINGS.networkAgentUrl || "").replace(/\/$/, ""),
        gatewayCode: (settings.gatewayCode || DEFAULT_POS_PRINTER_SETTINGS.gatewayCode || "").trim().toUpperCase()
      };
      savePosPrinterSettings(next);
      setSettings(next);
      const result = await runPosPrinterTestPrint({
        requestedBy: auth.user?.name,
        branch
      });
      setVerification(result.verification);
      appendPosPrinterAudit({
        action: "test_print",
        actor: auth.user?.name || "Staff",
        actorRole: role || "Staff",
        branch,
        testPrintOk: result.ok,
        previous,
        next: result.verification,
        reason: result.error
      });
      if (!result.ok) {
        showError(result.error || t("Test print failed.", "የሙከራ ህትመት አልተሳካም።"));
        return;
      }
      const mode = resolvedPrinterMode(next);
      if (mode === "gateway") {
        showSuccess(t("Test ticket queued. The cashier laptop print agent will print it.", "የሙከራ ትኬት ተሰልፏል። የካሸር ላፕቶፕ print agent ያትመዋል።"));
        return;
      }
      if (mode === "browser") {
        showInfo(t("Opened browser test receipt.", "የአሳሽ ሙከራ ደረሰኝ ተከፍቷል።"));
        return;
      }
      showSuccess(mode === "network" ? t("Network test receipt printed.", "የኔትወርክ ሙከራ ደረሰኝ ታትሟል።") : t("Bluetooth test receipt printed.", "የብሉቱዝ ሙከራ ደረሰኝ ታትሟል።"));
    } catch (error) {
      showError(error.message || t("Could not open the test receipt.", "የሙከራ ደረሰኝ መክፈት አልተቻለም።"));
    }
  }
  if (isWaiter) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("POS Printer", "POS አታሚ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PosPrinterSetup, { onVerified: (next) => setVerification(next) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("POS Printer", "POS አታሚ"), action: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void testPrint(), className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
      " ",
      t("Test print", "ሙከራ አትም")
    ] }) }) }),
    verification.locked && isPosPrinterVerifiedForOrdering(verification) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PosPrinterSetup, { readOnlySummary: true, onVerified: (next) => setVerification(next), onVerificationChange: (next) => setVerification(next) }) }) : null,
    readOnly && !canUnlock ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-sm", children: t("Printer settings managed by this terminal. Ask a manager to unlock before changing the printer.", "የአታሚ ቅንብሮች በዚህ ተርሚናል ይተዳደራሉ። አታሚውን ከመቀየርዎ በፊት ሥራ አስኪያጅ እንዲከፍት ይጠይቁ።") }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid xl:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: save, className: "min-w-0 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("Receipt printer setup", "የደረሰኝ አታሚ ቅንብር") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                t("Branch", "ቅርንጫፍ"),
                ": ",
                branch
              ] })
            ] }),
            saved && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Saved", "ተቀምጧል") })
          ] }),
          !isLocalPosOrigin() ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-sm", children: t("Hosted POS: Browser print and Bluetooth work here. Network ESC/POS needs a LAN print-agent URL (not 127.0.0.1), or use Cashier print gateway with the agent on the cashier laptop.", "ተስተናገደ POS፡ Browser print እና Bluetooth እዚህ ይሰራሉ። Network ESC/POS የ LAN print-agent URL ይፈልጋል (127.0.0.1 አይደለም)፣ ወይም በካሸር ላፕቶፕ ላይ Cashier print gateway + agent ይጠቀሙ።") }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { disabled: readOnly, className: "space-y-5 disabled:opacity-70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PrinterSegment, { label: t("Printer mode", "የአታሚ ሁኔታ"), value: settings.mode, options: modeLabels, onChange: (value) => update("mode", value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PrinterSegment, { label: t("Paper width", "የወረቀት ስፋት"), value: settings.paperWidth, options: widthLabels, onChange: (value) => update("paperWidth", value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PrinterSegment, { label: t("Printer profile", "የአታሚ ፕሮፋይል"), value: settings.profile, options: profileLabels, onChange: (value) => update("profile", value) }),
            settings.mode === "gateway" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm space-y-1 block", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Gateway code", "የጌትዌይ ኮድ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: settings.gatewayCode ?? "CASHIER-LAPTOP-01", onChange: (e) => update("gatewayCode", e.target.value.toUpperCase()), placeholder: "CASHIER-LAPTOP-01", className: "w-full h-10 rounded-lg border border-border bg-card px-3 text-sm font-mono" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: reset, disabled: readOnly, className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium hover:bg-surface-2 disabled:opacity-50", children: t("Reset", "ዳግም አስጀምር") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: !ready || readOnly, className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-2 shadow-[var(--shadow-glow)] disabled:opacity-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "size-4" }),
              " ",
              t("Save settings", "ቅንብሮችን አስቀምጥ")
            ] })
          ] })
        ] }),
        settings.mode === "browser" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold mb-2", children: t("Browser print", "በአሳሽ ማተሚያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("Use Test print to open a sample receipt, then confirm in the browser print dialog.", "የሙከራ ደረሰኝ ለመክፈት Test print ይጫኑ፣ ከዚያ በአሳሹ ማተሚያ መስኮት ያረጋግጡ።") })
        ] }) : null,
        settings.mode === "network" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold mb-4", children: t("Network ESC/POS", "ኔትወርክ ESC/POS") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { disabled: readOnly, className: "grid sm:grid-cols-2 gap-3 disabled:opacity-70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Printer host (IP)", "የአታሚ አድራሻ (IP)") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: settings.networkHost ?? "", onChange: (e) => update("networkHost", e.target.value), className: "w-full h-10 rounded-lg border border-border bg-card px-3 text-sm" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Printer port", "የአታሚ ፖርት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 65535, value: settings.networkPort ?? 9100, onChange: (e) => update("networkPort", Number(e.target.value) || 9100), className: "w-full h-10 rounded-lg border border-border bg-card px-3 text-sm" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm space-y-1 sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Print agent URL", "የ print agent አድራሻ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: settings.networkAgentUrl ?? "", onChange: (e) => update("networkAgentUrl", e.target.value), className: "w-full h-10 rounded-lg border border-border bg-card px-3 text-sm" })
            ] })
          ] }),
          !canUseNetworkPrintAgent(settings) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive", children: t("This browser cannot reach 127.0.0.1. Point Print agent URL at a LAN PC running npm run print-agent, or switch to Cashier print gateway.", "ይህ አሳሽ 127.0.0.1ን ማግኘት አይችልም። Print agent URLን ወደ npm run print-agent የሚያሄድ LAN PC ያቀናብሩ፣ ወይም Cashier print gateway ይምረጡ።") }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: publishToBranch, disabled: readOnly, className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "size-4" }),
              " ",
              t("Publish to branch", "ለቅርንጫፍ አጋራ")
            ] }),
            sharedBranchPrinter && /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "teff", children: [
              t("Shared", "ተጋርቷል"),
              ": ",
              sharedBranchPrinter.host,
              ":",
              sharedBranchPrinter.port
            ] })
          ] })
        ] }) : null,
        settings.mode === "bluetooth" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold mb-4", children: t("Bluetooth printer", "የብሉቱዝ አታሚ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border bg-surface-2 p-4", children: savedPrinter ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium truncate", children: savedPrinter.name }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: t("Not paired", "አልተጣመረም") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: pairBluetoothPrinter, disabled: readOnly || !bluetoothPrintingSupported(), className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bluetooth, { className: "size-4" }),
              " ",
              t("Pair printer", "አታሚ አጣምር")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: forgetBluetoothPrinter, disabled: readOnly || !savedPrinter, className: "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2 disabled:opacity-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Unlink, { className: "size-4" }),
              " ",
              t("Forget", "አስወግድ")
            ] })
          ] })
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "min-w-0 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-w-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-3", children: t("Active setup", "ንቁ ቅንብር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Mode", "ሁኔታ"), value: modeLabels[settings.mode] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Paper", "ወረቀት"), value: widthLabels[settings.paperWidth] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Profile", "ፕሮፋይል"), value: profileLabels[settings.profile] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Network", "ኔትወርክ"), value: settings.networkHost ? `${settings.networkHost}:${settings.networkPort ?? 9100}` : t("Not set", "አልተቀመጠም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Agent", "Agent"), value: settings.networkAgentUrl ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Bluetooth", "ብሉቱዝ"), value: savedPrinter?.name ?? t("Not paired", "አልተጣመረም") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Gateway", "ጌትዌይ"), value: settings.gatewayCode?.trim() || DEFAULT_POS_PRINTER_SETTINGS.gatewayCode || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Status", "ሁኔታ"), value: verification.status === "verified" ? t("Verified", "ተረጋግጧል") : verification.status === "unavailable" ? t("Unavailable", "አይገኝም") : t("Not verified", "አልተረጋገጠም") })
        ] })
      ] }) })
    ] })
  ] });
}
function PrinterSegment({
  label,
  value,
  options,
  onChange
}) {
  const keys = Object.keys(options);
  const cols = keys.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : keys.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid grid-cols-1 ${cols} gap-2`, children: Object.entries(options).map(([key, text]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onChange(key), className: `min-h-10 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${value === key ? "border-ember bg-ember/10 text-ember" : "border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`, children: text }, key)) })
  ] });
}
function SettingLine({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3 py-2 border-b border-border last:border-0 min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground truncate", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-right shrink-0 truncate max-w-[180px]", children: value })
  ] });
}
export {
  PrinterSettings as component
};

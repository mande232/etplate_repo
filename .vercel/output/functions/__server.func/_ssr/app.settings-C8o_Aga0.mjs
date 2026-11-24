import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { b3 as Settings, o as Search, p as Icons, t as Pencil, T as Trash2, r as Save, aY as Construction, b4 as Banknote, b5 as WalletCards, b6 as Landmark, an as Smartphone, k as Plus, b7 as MapPin } from "../_libs/lucide-react.mjs";
import { D as DateRangePicker } from "./date-range-picker-CE2z7ljj.mjs";
import { u as useStore, l as useStockManagementModule, b as useLang, a as useAuth, a8 as loadSystemSettings, cR as canEditSettingsSection, cS as DEFAULT_TIMEZONE, cT as searchSettingsSections, cU as SETTINGS_SECTIONS, cV as SETTINGS_GROUPS, cW as validateReceiptTaxSettings, cX as validateCalendarSettings, P as PageHeader, cY as formatClock$2, F as Card, G as Chip, ac as formatDateTime$1, b2 as PAYMENT_METHODS, cZ as stationHelp, c_ as stationPrinter, c$ as formatDate, d0 as formatDateLong, a7 as defaultDateRangeValue, d1 as DEFAULT_RESTAURANT_PROFILE, a6 as useT, d2 as normalizeRestaurantProfile, cg as appendAuditEntry, ch as saveSystemSettings, i as useModuleRecords, E as EMPTY_MODULE_RECORDS, cQ as CENTRAL_STOCK_LOCATIONS } from "./router-Vb911OjB.mjs";
import { B as BRANCHES_MODULE_KEY, e as ensureSeedBranches, c as cacheBranches, n as normalizeBranchRecord, v as validateBranchRecord, a as activeBranchNames, b as branchRecordId, u as upsertBranchRecord, d as defaultBranchRecord } from "./branches-BwM0vH1k.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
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
function SettingsField({
  label,
  children,
  hint
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block min-w-0 space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
    children,
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground block", children: hint })
  ] });
}
function SettingsInput({
  value,
  onChange,
  type = "text",
  placeholder,
  disabled
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      value,
      disabled,
      placeholder,
      onChange: (event) => onChange(event.target.value),
      className: "w-full h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60"
    }
  );
}
function SettingsSelect({
  value,
  onChange,
  options,
  disabled
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "select",
    {
      value,
      disabled,
      onChange: (event) => onChange(event.target.value),
      className: "w-full h-10 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none disabled:opacity-60",
      children: options.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option.value, children: option.label }, option.value))
    }
  );
}
function SettingLine({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3 py-2 border-b border-border last:border-0 min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground truncate", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-right shrink-0", children: value })
  ] });
}
function ToggleRow({
  label,
  enabled,
  onChange,
  disabled
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      disabled: disabled || !onChange,
      onClick: () => onChange?.(!enabled),
      className: "w-full flex items-center justify-between gap-3 p-3 rounded-lg bg-surface-2 text-left disabled:opacity-60",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium min-w-0", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${enabled ? "bg-ember" : "bg-border"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `block size-4 rounded-full bg-background transition-transform ${enabled ? "translate-x-4" : ""}` }) })
      ]
    }
  );
}
function SectionFooter({
  dirty,
  canSave,
  errors,
  meta,
  onSave,
  onReset,
  saving
}) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky bottom-0 z-10 -mx-4 sm:-mx-5 px-4 sm:px-5 py-3 border-t border-border bg-background/95 backdrop-blur", children: [
    errors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive", children: errors.map((error) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: error }, error)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground", children: [
        dirty ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Unsaved changes", "ያልተቀመጡ ለውጦች") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Saved", "ተቀምጧል") }),
        meta && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          t("Last updated", "የመጨረሻ ማዘመን"),
          ": ",
          formatDateTime$1(meta.updatedAt),
          " · ",
          meta.updatedBy,
          " (",
          meta.updatedByRole,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onReset, disabled: !canSave || saving, className: "h-10 px-4 rounded-lg border border-border bg-card text-sm disabled:opacity-50", children: t("Reset", "ዳግም አስጀምር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onSave, disabled: !canSave || !dirty || saving || errors.length > 0, className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "size-4" }),
          saving ? t("Saving…", "በማስቀመጥ…") : t("Save", "አስቀምጥ")
        ] })
      ] })
    ] })
  ] });
}
function ComingSoonBlock({ title }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-dashed border-border p-8 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Construction, { className: "size-8 mx-auto text-muted-foreground mb-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold", children: t(title) })
  ] });
}
function emptyDraft(seedName = "New Branch") {
  return defaultBranchRecord(seedName, {
    isHeadquarters: false,
    active: true
  });
}
function BranchesSettings({ canEdit, seed }) {
  const lang = useLang();
  const { user } = useAuth();
  const t = (en, am) => lang === "am" ? am : en;
  const { records, setRecords } = useModuleRecords(BRANCHES_MODULE_KEY, EMPTY_MODULE_RECORDS);
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [draft, setDraft] = reactExports.useState(null);
  const [creating, setCreating] = reactExports.useState(false);
  const [message, setMessage] = reactExports.useState(null);
  const branches = reactExports.useMemo(
    () => ensureSeedBranches(records, {
      name: seed?.name || user?.branch || "Main",
      address: seed?.address,
      phone: seed?.phone,
      timezone: seed?.timezone
    }).sort((a, b) => {
      if (a.isHeadquarters !== b.isHeadquarters) return a.isHeadquarters ? -1 : 1;
      return a.name.localeCompare(b.name);
    }),
    [records, seed, user?.branch]
  );
  reactExports.useEffect(() => {
    cacheBranches(branches);
  }, [branches]);
  reactExports.useEffect(() => {
    if (records.length === 0 && branches.length > 0) {
      setRecords(branches);
    }
  }, [records.length, branches, setRecords]);
  reactExports.useEffect(() => {
    if (!selectedId && branches[0]) {
      setSelectedId(branches[0].id);
      setDraft(normalizeBranchRecord(branches[0], branches[0].name));
      setCreating(false);
    }
  }, [branches, selectedId]);
  const errors = draft ? validateBranchRecord(draft, branches) : [];
  const dirty = !!draft && (creating || JSON.stringify(draft) !== JSON.stringify(branches.find((row) => row.id === draft.id) ?? null));
  function selectBranch(row) {
    setSelectedId(row.id);
    setDraft(normalizeBranchRecord(row, row.name));
    setCreating(false);
    setMessage(null);
  }
  function startCreate() {
    if (!canEdit) return;
    const next = emptyDraft(t("New Branch", "አዲስ ቅርንጫፍ"));
    setCreating(true);
    setSelectedId(next.id);
    setDraft(next);
    setMessage(null);
  }
  function updateDraft(patch) {
    setDraft((current) => current ? normalizeBranchRecord({ ...current, ...patch }, current.name) : current);
  }
  function updateAdjustments(patch) {
    setDraft(
      (current) => current ? normalizeBranchRecord(
        { ...current, adjustments: { ...current.adjustments, ...patch } },
        current.name
      ) : current
    );
  }
  function saveDraft() {
    if (!canEdit || !draft || errors.length > 0) return;
    const next = normalizeBranchRecord(
      {
        ...draft,
        id: creating ? branchRecordId(draft.name) : draft.id,
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
        updatedBy: user?.name ?? user?.email ?? "Admin"
      },
      draft.name
    );
    const merged = upsertBranchRecord(branches, next);
    setRecords(merged);
    cacheBranches(merged);
    setSelectedId(next.id);
    setDraft(next);
    setCreating(false);
    setMessage(t("Branch saved.", "ቅርንጫፍ ተቀምጧል።"));
  }
  function deactivateSelected() {
    if (!canEdit || !draft || creating) return;
    if (draft.isHeadquarters) {
      setMessage(t("Set another HQ before deactivating this branch.", "ይህን ከማቦዘን በፊት ሌላ ዋና ቅርንጫፍ ይምረጡ።"));
      return;
    }
    const next = normalizeBranchRecord({ ...draft, active: false }, draft.name);
    const merged = upsertBranchRecord(branches, next);
    setRecords(merged);
    cacheBranches(merged);
    setDraft(next);
    setMessage(t("Branch deactivated.", "ቅርንጫፍ ቦዝኗል።"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t(
          "Set up each location, then adjust tax, receipt, inventory, and printer behaviour per branch.",
          "እያንዳንዱን ቦታ ያዋቅሩ፣ ከዚያ በቅርንጫፍ ታክስ፣ ደረሰኝ፣ ክምችት እና አታሚ ያስተካክሉ።"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
          activeBranchNames(branches).length,
          " ",
          t("active", "ንቁ"),
          " · ",
          branches.length,
          " ",
          t("total", "ጠቅላላ")
        ] })
      ] }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: startCreate,
          className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-ember px-3 text-sm font-semibold text-ember-foreground",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
            t("Add branch", "ቅርንጫፍ ጨምር")
          ]
        }
      ) : null
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: branches.map((row) => {
        const active = selectedId === row.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => selectBranch(row),
            className: `flex w-full items-start gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition ${active ? "bg-foreground text-background" : "bg-surface-2 hover:bg-surface-2/80"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 size-4 shrink-0 opacity-80" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate font-medium", children: row.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `block text-[11px] ${active ? "opacity-80" : "text-muted-foreground"}`, children: [
                  row.code,
                  row.isHeadquarters ? ` · ${t("HQ", "ዋና")}` : "",
                  !row.active ? ` · ${t("Off", "ጠፍቷል")}` : ""
                ] })
              ] })
            ]
          },
          row.id
        );
      }) }),
      draft ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 rounded-xl border border-border p-3 sm:p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold", children: creating ? t("New branch", "አዲስ ቅርንጫፍ") : draft.name }),
          draft.isHeadquarters ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Headquarters", "ዋና ቅርንጫፍ") }) : null,
          draft.active ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Active", "ንቁ") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "muted", children: t("Inactive", "ቦዝኗል") }),
          dirty ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Unsaved", "ያልተቀመጠ") }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Branch name", "የቅርንጫፍ ስም"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingsInput,
            {
              value: draft.name,
              disabled: !canEdit,
              onChange: (v) => updateDraft({ name: v })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Code", "ኮድ"), hint: t("Short code for receipts", "ለደረሰኝ አጭር ኮድ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingsInput,
            {
              value: draft.code,
              disabled: !canEdit,
              onChange: (v) => updateDraft({ code: v.toUpperCase() })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("City", "ከተማ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: draft.city, disabled: !canEdit, onChange: (v) => updateDraft({ city: v }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Phone", "ስልክ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: draft.phone, disabled: !canEdit, onChange: (v) => updateDraft({ phone: v }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Address", "አድራሻ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingsInput,
            {
              value: draft.address,
              disabled: !canEdit,
              onChange: (v) => updateDraft({ address: v })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Timezone", "የሰዓት ቀጠና"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingsInput,
            {
              value: draft.timezone,
              disabled: !canEdit,
              onChange: (v) => updateDraft({ timezone: v })
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ToggleRow,
            {
              label: t("Active branch", "ንቁ ቅርንጫፍ"),
              enabled: draft.active,
              onChange: canEdit ? (v) => updateDraft({ active: v }) : void 0
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ToggleRow,
            {
              label: t("Headquarters", "ዋና ቅርንጫፍ"),
              enabled: draft.isHeadquarters,
              onChange: canEdit ? (v) => updateDraft({ isHeadquarters: v }) : void 0
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-1 font-semibold text-sm", children: t("Branch adjustments", "የቅርንጫፍ ማስተካከያዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: t(
            "Leave overrides blank to use restaurant-wide Settings. These apply only to this location.",
            "ባዶ ከተው የምግብ ቤት አጠቃላይ ቅንብሮችን ይጠቀማል። እነዚህ ለዚህ ቦታ ብቻ ናቸው።"
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SettingsField,
              {
                label: t("Receipt prefix override", "የደረሰኝ ቅድመ-ቅጥያ"),
                hint: t("Blank = global prefix", "ባዶ = አጠቃላይ ቅድመ-ቅጥያ"),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SettingsInput,
                  {
                    value: draft.adjustments.receiptPrefix,
                    disabled: !canEdit,
                    placeholder: draft.code,
                    onChange: (v) => updateAdjustments({ receiptPrefix: v.toUpperCase() })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Default inventory store", "ነባሪ የክምችት ስቶር"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              SettingsSelect,
              {
                value: draft.adjustments.inventoryStore,
                disabled: !canEdit,
                onChange: (v) => updateAdjustments({
                  inventoryStore: v
                }),
                options: CENTRAL_STOCK_LOCATIONS.map((store) => ({ value: store, label: store }))
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SettingsField,
              {
                label: t("VAT % override", "VAT % ማስተካከያ"),
                hint: t("Blank = global VAT", "ባዶ = አጠቃላይ VAT"),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SettingsInput,
                  {
                    type: "number",
                    value: draft.adjustments.vatRateOverride ?? "",
                    disabled: !canEdit,
                    placeholder: t("Use global", "አጠቃላይ"),
                    onChange: (v) => updateAdjustments({
                      vatRateOverride: v.trim() === "" ? null : Number(v)
                    })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SettingsField,
              {
                label: t("Service charge % override", "የአገልግሎት ክፍያ %"),
                hint: t("Blank = global rate", "ባዶ = አጠቃላይ መጠን"),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SettingsInput,
                  {
                    type: "number",
                    value: draft.adjustments.serviceChargeRateOverride ?? "",
                    disabled: !canEdit,
                    placeholder: t("Use global", "አጠቃላይ"),
                    onChange: (v) => updateAdjustments({
                      serviceChargeRateOverride: v.trim() === "" ? null : Number(v)
                    })
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ToggleRow,
              {
                label: t("Share menu with headquarters", "ሜኑ ከዋና ቅርንጫፍ ጋር"),
                enabled: draft.adjustments.shareMenuWithHq,
                onChange: canEdit ? (v) => updateAdjustments({ shareMenuWithHq: v }) : void 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ToggleRow,
              {
                label: t("Share inventory master with HQ", "ክምችት ከዋና ቅርንጫፍ ጋር"),
                enabled: draft.adjustments.shareInventoryWithHq,
                onChange: canEdit ? (v) => updateAdjustments({ shareInventoryWithHq: v }) : void 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ToggleRow,
              {
                label: t("Use branch printer settings", "የቅርንጫፍ አታሚ ቅንብር"),
                enabled: draft.adjustments.useBranchPrinter,
                onChange: canEdit ? (v) => updateAdjustments({ useBranchPrinter: v }) : void 0
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Operations notes", "የስራ ማስታወሻ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              value: draft.adjustments.opsNotes,
              disabled: !canEdit,
              rows: 3,
              onChange: (e) => updateAdjustments({ opsNotes: e.target.value }),
              className: "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60",
              placeholder: t(
                "Opening hours, manager contact, local cash rules…",
                "የመክፈቻ ሰዓት፣ የአስተዳዳሪ ስልክ፣ የአካባቢ ጥሬ ገንዘብ ደንብ…"
              )
            }
          ) }) })
        ] }),
        errors.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive", children: errors.map((error) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: error }, error)) }) : null,
        message ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: message }) : null,
        canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 border-t border-border pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: saveDraft,
              disabled: !dirty || errors.length > 0,
              className: "inline-flex h-10 items-center gap-2 rounded-lg bg-ember px-4 text-sm font-semibold text-ember-foreground disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "size-4" }),
                t("Save branch", "ቅርንጫፍ አስቀምጥ")
              ]
            }
          ),
          !creating && draft.active ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: deactivateSelected,
              className: "h-10 rounded-lg border border-border bg-card px-4 text-sm",
              children: t("Deactivate", "አቦዝን")
            }
          ) : null
        ] }) : null
      ] }) : null
    ] })
  ] });
}
function PaymentIcon({ method }) {
  const Icon = method === "Cash" ? Banknote : method === "Mixed" ? WalletCards : method === "CBE" || method === "Dashen" || method === "BOA" || method === "Awash" || method === "Siinqee" ? Landmark : Smartphone;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 text-muted-foreground shrink-0" });
}
function sectionIcon(id) {
  const map = {
    "restaurant-profile": "Store",
    branches: "MapPin",
    localization: "Languages",
    "calendar-date": "CalendarClock",
    "receipt-tax": "Receipt",
    "order-rules": "ClipboardList",
    "production-stations": "ChefHat",
    "payment-methods": "Wallet",
    "seating-areas": "LayoutGrid",
    "devices-printers": "Printer",
    inventory: "Package",
    pos: "MonitorSmartphone",
    shift: "Timer",
    notifications: "Bell",
    "users-permissions": "Users",
    integrations: "Plug",
    audit: "ScrollText"
  };
  return Icons[map[id]];
}
function SettingsShell({ store, stock }) {
  const lang = useLang();
  const { user } = useAuth();
  const t = (en, am) => lang === "am" ? am : en;
  const [section, setSection] = reactExports.useState("restaurant-profile");
  const [search, setSearch] = reactExports.useState("");
  const [systemSettings, setSystemSettings] = reactExports.useState(() => loadSystemSettings());
  const [savedSettings, setSavedSettings] = reactExports.useState(() => loadSystemSettings());
  const [profileDraft, setProfileDraft] = reactExports.useState(store.restaurantProfile);
  const [savedProfile, setSavedProfile] = reactExports.useState(store.restaurantProfile);
  const [localizationDraft, setLocalizationDraft] = reactExports.useState(savedSettings.localization);
  const [calendarDraft, setCalendarDraft] = reactExports.useState(savedSettings.calendar);
  const [receiptDraft, setReceiptDraft] = reactExports.useState(savedSettings.receiptTax);
  const [orderRulesDraft, setOrderRulesDraft] = reactExports.useState(savedSettings.orderRules);
  const [posDraft, setPosDraft] = reactExports.useState(savedSettings.pos);
  const [shiftDraft, setShiftDraft] = reactExports.useState(savedSettings.shift);
  const [newStation, setNewStation] = reactExports.useState("");
  const [now, setNow] = reactExports.useState(() => /* @__PURE__ */ new Date());
  const [saving, setSaving] = reactExports.useState(false);
  const role = user?.role ?? "Cashier";
  const canEdit = canEditSettingsSection(section, role);
  const datePrefs = calendarDraft;
  const timezone = profileDraft.timezone || calendarDraft.timezone || DEFAULT_TIMEZONE;
  const branchName = store.restaurantProfile.address || user?.branch || t("Main Branch", "ዋና ቅርንጫፍ");
  reactExports.useEffect(() => {
    const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 3e4);
    return () => window.clearInterval(timer);
  }, []);
  reactExports.useEffect(() => {
    setProfileDraft(store.restaurantProfile);
    setSavedProfile(store.restaurantProfile);
  }, [store.restaurantProfile]);
  const visibleSections = reactExports.useMemo(() => {
    const ids = searchSettingsSections(search);
    return SETTINGS_SECTIONS.filter((row) => ids.includes(row.id));
  }, [search]);
  const groupedSections = reactExports.useMemo(() => {
    return SETTINGS_GROUPS.map((group) => ({
      ...group,
      sections: visibleSections.filter((row) => row.group === group.id)
    })).filter((group) => group.sections.length > 0);
  }, [visibleSections]);
  const sectionMeta = systemSettings.sectionMeta[section];
  const dirty = reactExports.useMemo(() => {
    switch (section) {
      case "restaurant-profile":
        return JSON.stringify(profileDraft) !== JSON.stringify(savedProfile);
      case "localization":
        return JSON.stringify(localizationDraft) !== JSON.stringify(savedSettings.localization);
      case "calendar-date":
        return JSON.stringify(calendarDraft) !== JSON.stringify(savedSettings.calendar);
      case "receipt-tax":
        return JSON.stringify(receiptDraft) !== JSON.stringify(savedSettings.receiptTax);
      case "order-rules":
        return JSON.stringify(orderRulesDraft) !== JSON.stringify(savedSettings.orderRules);
      case "pos":
        return JSON.stringify(posDraft) !== JSON.stringify(savedSettings.pos);
      case "shift":
        return JSON.stringify(shiftDraft) !== JSON.stringify(savedSettings.shift);
      default:
        return false;
    }
  }, [section, profileDraft, savedProfile, localizationDraft, calendarDraft, receiptDraft, orderRulesDraft, posDraft, shiftDraft, savedSettings]);
  const validationErrors = reactExports.useMemo(() => {
    if (section === "receipt-tax") return validateReceiptTaxSettings(receiptDraft);
    if (section === "calendar-date") return validateCalendarSettings(calendarDraft);
    return [];
  }, [section, receiptDraft, calendarDraft]);
  reactExports.useEffect(() => {
    function onBeforeUnload(event) {
      if (dirty) event.preventDefault();
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
  function resetSectionDraft() {
    switch (section) {
      case "restaurant-profile":
        setProfileDraft(savedProfile);
        break;
      case "localization":
        setLocalizationDraft(savedSettings.localization);
        break;
      case "calendar-date":
        setCalendarDraft(savedSettings.calendar);
        break;
      case "receipt-tax":
        setReceiptDraft(savedSettings.receiptTax);
        break;
      case "order-rules":
        setOrderRulesDraft(savedSettings.orderRules);
        break;
      case "pos":
        setPosDraft(savedSettings.pos);
        break;
      case "shift":
        setShiftDraft(savedSettings.shift);
        break;
    }
  }
  function persistSystemSection(key, value, settingName) {
    let next = { ...systemSettings, [key]: value };
    next = appendAuditEntry(next, {
      section,
      settingName,
      previousValue: JSON.stringify(savedSettings[key]),
      newValue: JSON.stringify(value),
      changedBy: user?.name ?? "System",
      changedByRole: role,
      branch: branchName
    });
    saveSystemSettings(next);
    setSystemSettings(next);
    setSavedSettings(next);
  }
  async function saveSection() {
    if (!canEdit || validationErrors.length > 0) return;
    setSaving(true);
    try {
      if (section === "restaurant-profile") {
        const next = normalizeRestaurantProfile(profileDraft);
        store.updateRestaurantProfile(next);
        setProfileDraft(next);
        setSavedProfile(next);
        let nextSettings = appendAuditEntry(systemSettings, {
          section,
          settingName: "restaurant-profile",
          previousValue: JSON.stringify(savedProfile),
          newValue: JSON.stringify(next),
          changedBy: user?.name ?? "System",
          changedByRole: role,
          branch: branchName
        });
        saveSystemSettings(nextSettings);
        setSystemSettings(nextSettings);
        setSavedSettings(nextSettings);
      } else if (section === "localization") {
        persistSystemSection("localization", localizationDraft, "localization");
      } else if (section === "calendar-date") {
        persistSystemSection("calendar", calendarDraft, "calendar-date");
      } else if (section === "receipt-tax") {
        persistSystemSection("receiptTax", receiptDraft, "receipt-tax");
      } else if (section === "order-rules") {
        persistSystemSection("orderRules", orderRulesDraft, "order-rules");
      } else if (section === "pos") {
        persistSystemSection("pos", posDraft, "pos");
      } else if (section === "shift") {
        persistSystemSection("shift", shiftDraft, "shift");
      }
    } finally {
      setSaving(false);
    }
  }
  function updateProfileField(key, value) {
    setProfileDraft((current) => ({ ...current, [key]: value }));
  }
  function handleLogoUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") updateProfileField("logoUrl", reader.result);
    };
    reader.readAsDataURL(file);
  }
  function addStation(event) {
    event.preventDefault();
    const value = newStation.trim();
    if (!value || !canEdit) return;
    store.addMenuStation(value);
    setNewStation("");
  }
  const stationRows = store.menuStations.map((station) => ({
    station,
    menuItems: store.menuItems.filter((item) => item.station === station).length,
    openTickets: store.orders.flatMap((order) => order.stationTickets).filter((ticket) => ticket.station === station && ticket.status !== "READY").length,
    readyTickets: store.orders.flatMap((order) => order.stationTickets).filter((ticket) => ticket.station === station && ticket.status === "READY").length
  }));
  const areaRows = store.tableAreas.filter((area) => area !== "All").map((area) => ({
    area,
    tables: store.tables.filter((table) => table.area === area).length,
    occupied: store.tables.filter((table) => table.area === area && table.status === "Occupied").length,
    bill: store.tables.filter((table) => table.area === area && table.status === "Bill").length
  }));
  function renderSectionContent() {
    switch (section) {
      case "restaurant-profile":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-4", onSubmit: (event) => {
          event.preventDefault();
          void saveSection();
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: profileDraft.logoUrl || DEFAULT_RESTAURANT_PROFILE.logoUrl, alt: "logo", className: "size-16 rounded-2xl object-cover bg-card border border-border shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: t("Restaurant information", "የምግብ ቤት መረጃ") }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Restaurant name", "የምግብ ቤት ስም"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.name, onChange: (v) => updateProfileField("name", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Short name", "አጭር ስም"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.shortName, onChange: (v) => updateProfileField("shortName", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Tagline", "መለያ መልእክት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.tagline, onChange: (v) => updateProfileField("tagline", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Logo URL", "የአርማ አድራሻ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.logoUrl, onChange: (v) => updateProfileField("logoUrl", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Upload logo", "አርማ ይጭኑ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", disabled: !canEdit, onChange: (event) => handleLogoUpload(event.target.files?.[0] ?? null), className: "w-full text-sm" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Address / branch", "አድራሻ / ቅርንጫፍ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.address, onChange: (v) => updateProfileField("address", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Phone", "ስልክ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.phone ?? "", onChange: (v) => updateProfileField("phone", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Email", "ኢሜይል"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.email ?? "", onChange: (v) => updateProfileField("email", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Website", "ድር ጣቢያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.website ?? "", onChange: (v) => updateProfileField("website", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: "TIN", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.tin, onChange: (v) => updateProfileField("tin", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("VAT Reg. No.", "የVAT መመዝገቢያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.vatRegNo, onChange: (v) => updateProfileField("vatRegNo", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Currency", "ምንዛሬ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.currency, onChange: (v) => updateProfileField("currency", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Default language", "ነባሪ ቋንቋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: profileDraft.defaultLanguage ?? "both", onChange: (v) => updateProfileField("defaultLanguage", v), disabled: !canEdit, options: [{ value: "en", label: "English" }, { value: "am", label: "Amharic" }, { value: "both", label: "Both" }] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Timezone", "የሰዓት ቀጠና"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.timezone ?? timezone, onChange: (v) => updateProfileField("timezone", v), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Receipt footer", "የደረሰኝ ግዛፍ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: profileDraft.receiptFooter ?? "", onChange: (v) => updateProfileField("receiptFooter", v), disabled: !canEdit }) })
          ] })
        ] });
      case "branches":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          BranchesSettings,
          {
            canEdit,
            seed: {
              name: user?.branch || branchName,
              address: profileDraft.address,
              phone: profileDraft.phone,
              timezone: profileDraft.timezone ?? timezone
            }
          }
        );
      case "localization":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Language", "ቋንቋ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: localizationDraft.language, onChange: (v) => setLocalizationDraft((c) => ({ ...c, language: v })), disabled: !canEdit, options: [{ value: "en", label: "English" }, { value: "am", label: "Amharic" }, { value: "both", label: "Both" }] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Currency", "ምንዛሬ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: localizationDraft.currency, onChange: (v) => setLocalizationDraft((c) => ({ ...c, currency: v })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Currency symbol", "ምልክት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: localizationDraft.currencySymbol, onChange: (v) => setLocalizationDraft((c) => ({ ...c, currencySymbol: v })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Decimal places", "አስርዮሽ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { type: "number", value: localizationDraft.decimalPlaces, onChange: (v) => setLocalizationDraft((c) => ({ ...c, decimalPlaces: Number(v) || 0 })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Thousand separator", "መለያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: localizationDraft.thousandSeparator, onChange: (v) => setLocalizationDraft((c) => ({ ...c, thousandSeparator: v })), disabled: !canEdit, options: [{ value: ",", label: "," }, { value: ".", label: "." }, { value: " ", label: "Space" }] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Preview", "ቅድመ-እይታ"), hint: `${localizationDraft.currencySymbol} 1,250.00`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-10 px-3 rounded-lg border border-border bg-surface-2 grid items-center font-mono text-sm", children: [
            localizationDraft.currencySymbol,
            " 1,250.00"
          ] }) })
        ] });
      case "calendar-date":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Time format", "የሰዓት ቅርጽ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: calendarDraft.timeFormat, onChange: (v) => setCalendarDraft((c) => ({ ...c, timeFormat: v })), disabled: !canEdit, options: [{ value: "12h", label: t("12-hour with AM/PM", "12-ሰዓት AM/PM") }, { value: "24h", label: t("24-hour", "24-ሰዓት") }] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Date format", "የቀን ቅርጽ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: calendarDraft.dateFormat, onChange: (v) => setCalendarDraft((c) => ({ ...c, dateFormat: v })), disabled: !canEdit, options: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD", "DD MMM YYYY", "MMM DD, YYYY"].map((value) => ({ value, label: value })) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Calendar system", "ቀን መቁጠሪያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: calendarDraft.calendarSystem, onChange: (v) => setCalendarDraft((c) => ({ ...c, calendarSystem: v })), disabled: !canEdit, options: [{ value: "gregorian", label: "Gregorian" }, { value: "ethiopian", label: "Ethiopian" }, { value: "both", label: "Both" }] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Timezone", "የሰዓት ቀጠና"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: calendarDraft.timezone, onChange: (v) => setCalendarDraft((c) => ({ ...c, timezone: v })), disabled: !canEdit }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("First day of week", "የሳምንት መጀመሪያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: String(calendarDraft.firstDayOfWeek), onChange: (v) => setCalendarDraft((c) => ({ ...c, firstDayOfWeek: Number(v) })), disabled: !canEdit, options: [{ value: "1", label: t("Monday", "ሰኞ") }, { value: "0", label: t("Sunday", "እሁድ") }] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4 space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              t("Current restaurant time", "አሁኑን የምግብ ቤት ሰዓት"),
              ": ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatClock$2(now, calendarDraft) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              t("Date preview", "የቀን ቅድመ-እይታ"),
              ": ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatDate(now, calendarDraft, lang) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              t("Long heading", "ረጅም ርዕስ"),
              ": ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatDateLong(now, calendarDraft) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              t("Date & time", "ቀን እና ሰዓት"),
              ": ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatDateTime$1(now, calendarDraft, lang) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold mb-2", children: t("Global date range component", "የቀን ክልል አካል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DateRangePicker, { value: defaultDateRangeValue(), onChange: () => void 0, preferences: calendarDraft })
          ] })
        ] });
      case "receipt-tax":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Receipt timing", "የደረሰኝ ጊዜ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSelect, { value: receiptDraft.receiptTiming, onChange: (v) => setReceiptDraft((c) => ({ ...c, receiptTiming: v })), disabled: !canEdit, options: [{ value: "before_payment", label: t("Before payment", "ከክፍያ በፊት") }, { value: "after_payment", label: t("After payment", "ከክፍያ በኋላ") }, { value: "on_generation", label: t("On generation", "በመፍጠር") }, { value: "on_close", label: t("On close", "በመዝጊያ") }] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Receipt number length", "የቁጥር ርዝመት"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { type: "number", value: receiptDraft.receiptNumberLength, onChange: (v) => setReceiptDraft((c) => ({ ...c, receiptNumberLength: Number(v) || 8 })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("VAT rate %", "VAT %"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { type: "number", value: receiptDraft.vatRate, onChange: (v) => setReceiptDraft((c) => ({ ...c, vatRate: Number(v) || 0 })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Service charge %", "አገልግሎት %"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { type: "number", value: receiptDraft.serviceChargeRate, onChange: (v) => setReceiptDraft((c) => ({ ...c, serviceChargeRate: Number(v) || 0 })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Receipt prefix", "ቅድመ-ቅጥል"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: receiptDraft.receiptPrefix, onChange: (v) => setReceiptDraft((c) => ({ ...c, receiptPrefix: v })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Reprint watermark", "ድጋሚ ማተሚያ"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { value: receiptDraft.reprintWatermark, onChange: (v) => setReceiptDraft((c) => ({ ...c, reprintWatermark: v })), disabled: !canEdit }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label: t("Service charge enabled", "አገልግሎት ክፍያ"), enabled: receiptDraft.serviceChargeEnabled, onChange: canEdit ? (v) => setReceiptDraft((c) => ({ ...c, serviceChargeEnabled: v })) : void 0 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label: t("Require receipt before payment", "ከክፍያ በፊት ደረሰኝ"), enabled: receiptDraft.requireReceiptBeforePayment, onChange: canEdit ? (v) => setReceiptDraft((c) => ({ ...c, requireReceiptBeforePayment: v })) : void 0 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label: t("Lock order after receipt", "ከደረሰኝ በኋላ ትዕዛዝ ቆልፍ"), enabled: receiptDraft.lockOrderAfterReceipt, onChange: canEdit ? (v) => setReceiptDraft((c) => ({ ...c, lockOrderAfterReceipt: v })) : void 0 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label: t("Show time on receipt (12-hour)", "12-ሰዓት በደረሰኝ"), enabled: receiptDraft.showTime, onChange: canEdit ? (v) => setReceiptDraft((c) => ({ ...c, showTime: v })) : void 0 })
          ] })
        ] });
      case "order-rules":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          [
            ["lockAfterReceipt", t("Lock after receipt", "ከደረሰኝ በኋላ ቆልፍ")],
            ["allowPartialPayments", t("Allow partial payments", "ከፊል ክፍያ")],
            ["allowMixedPayments", t("Allow mixed payments", "ቅልቅል ክፍያ")],
            ["requireTableDineIn", t("Require table for dine-in", "ጠረጴዛ ያስፈልጋል")],
            ["requireWaiterAssignment", t("Require waiter assignment", "አስተናጋጅ ያስፈልጋል")],
            ["managerApprovalVoid", t("Manager approval for void", "ማጥፋት ማጽደቅ")]
          ].map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label, enabled: orderRulesDraft[key], onChange: canEdit ? (v) => setOrderRulesDraft((c) => ({ ...c, [key]: v })) : void 0 }, key)),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsField, { label: t("Max discount %", "ከፍተኛ ቅናሽ %"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsInput, { type: "number", value: orderRulesDraft.maxDiscountPct, onChange: (v) => setOrderRulesDraft((c) => ({ ...c, maxDiscountPct: Number(v) || 0 })), disabled: !canEdit }) })
        ] });
      case "production-stations":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: addStation, className: "flex flex-col gap-2 sm:flex-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: newStation, onChange: (e) => setNewStation(e.target.value), placeholder: t("Add station", "ጣቢያ ጨምር"), className: "h-10 flex-1 rounded-lg border border-border bg-card px-3 text-sm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "h-10 px-4 rounded-lg bg-foreground text-background text-sm font-semibold", children: t("Add station", "ጣቢያ ጨምር") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[760px] text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Station", "ጣቢያ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Used for", "ለ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: t("Printer", "አታሚ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: t("Menu", "ምናሌ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: t("Open", "ክፍት") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: stationRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: row.station }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: stationHelp(row.station) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: stationPrinter(row.station) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: row.menuItems }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: row.openTickets }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  const next = window.prompt(t("Rename station", "ጣቢያ ሰይም"), row.station)?.trim();
                  if (next && next !== row.station) store.renameMenuStation(row.station, next);
                }, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: store.menuStations.length <= 1, onClick: () => store.removeMenuStation(row.station), className: "size-8 grid place-items-center rounded-lg hover:bg-destructive/10 text-destructive disabled:opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }) })
              ] }) })
            ] }, row.station)) })
          ] }) })
        ] });
      case "payment-methods":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: PAYMENT_METHODS.map((method) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-3 rounded-lg bg-surface-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentIcon, { method }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm", children: method })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Enabled", "ነቅቷል") })
        ] }, method)) });
      case "seating-areas":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          areaRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: row.area }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                row.tables,
                " ",
                t("tables", "ጠረጴዛ")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
              row.occupied,
              " ",
              t("occupied", "ተይዟል"),
              " · ",
              row.bill,
              " ",
              t("bills", "ቢሎች")
            ] })
          ] }, row.area)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/tables", className: "inline-flex text-sm text-ember hover:underline", children: [
            t("Manage tables", "ጠረጴዛዎችን አስተዳድር"),
            " →"
          ] })
        ] });
      case "devices-printers":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-3", children: [
            { name: "Cashier POS terminal", type: t("Order entry and payment", "ትዕዛዝ እና ክፍያ") },
            { name: "Receipt printer - 80mm", type: t("Customer receipt", "የደንበኛ ደረሰኝ") },
            ...store.menuStations.map((station) => ({ name: `${station} display`, type: `${station} KDS` }))
          ].map((device) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-3 rounded-lg bg-surface-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-sm", children: device.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: device.type })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "teff", children: t("Online", "ኦንላይን") })
          ] }, device.name)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground px-1", children: t(
            "For shared LAN printing: Printer Settings → Network ESC/POS → set host/port/agent → Publish to branch. Run npm run print-agent on a branch PC.",
            "የተጋራ LAN ማተሚያ፡ Printer Settings → Network ESC/POS → host/port/agent → Publish to branch። በቅርንጫፍ PC ላይ npm run print-agent ያስጀምሩ።"
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/printer-settings", className: "inline-flex text-sm text-ember hover:underline", children: [
            t("Printer settings", "የአታሚ ቅንብሮች"),
            " →"
          ] })
        ] });
      case "inventory":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Costing method", "የወጪ ዘዴ"), value: stock.settings.costingMethod }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Allow negative stock", "አሉታዊ ክምችት"), value: stock.settings.allowNegativeStock ? t("Yes", "አዎ") : t("No", "አይ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("POS deduction timing", "POS ቅነሳ"), value: stock.settings.posDeductionTiming }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SettingLine, { label: t("Out-of-stock behavior", "ከክምችት ውጭ"), value: stock.settings.posOutOfStockBehavior })
        ] });
      case "pos":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ToggleRow,
            {
              label: t("Disconnect POS items from stock", "የPOS እቃዎችን ከክምችት አላቅ"),
              enabled: posDraft.disconnectPosMenuFromStock,
              onChange: canEdit ? (v) => setPosDraft((c) => ({ ...c, disconnectPosMenuFromStock: v })) : void 0
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-1 text-[11px] text-muted-foreground", children: t(
            "When on, cashiers can sell menu items without stock checks, reservations, or deductions. Turn off to connect POS sales to inventory again.",
            "ሲበራ ካሸር የሜኑ እቃዎችን ያለ ክምችት ፍተሻ፣ ሪዘርቭ ወይም ቅነሳ መሸጥ ይችላል። እንደገና ለማገናኘት ያጥፉ።"
          ) }),
          [
            ["showStockAvailability", t("Show stock availability", "ክምችት አሳይ")],
            ["showMenuImages", t("Show menu images", "ምስል አሳይ")],
            ["show12HourClock", t("Show 12-hour clock", "12-ሰዓት ሰዓት")],
            ["autoPrintPaidReceipt", t("Auto-print paid receipt", "ደረሰኝ አትም")]
          ].map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label, enabled: posDraft[key], onChange: canEdit ? (v) => setPosDraft((c) => ({ ...c, [key]: v })) : void 0 }, key))
        ] });
      case "shift":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
          ["requireOpeningBalance", t("Require opening balance", "መክፈቻ ቀሪ")],
          ["requireCashCountAtClose", t("Cash count at close", "በመዝጊያ ቁጠራ")],
          ["blockCloseWithOpenOrders", t("Block close with open orders", "ክፍት ትዕዛዞች")],
          ["blockCloseWithUnpaidOrders", t("Block close with unpaid orders", "ያልተከፈሉ ትዕዛዞች")]
        ].map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { label, enabled: shiftDraft[key], onChange: canEdit ? (v) => setShiftDraft((c) => ({ ...c, [key]: v })) : void 0 }, key)) });
      case "notifications":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(ComingSoonBlock, { title: "Notification preferences" });
      case "users-permissions":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/staff", search: { tab: "accounts" }, className: "inline-flex text-sm text-ember hover:underline", children: [
          t("Manage staff & accounts", "ሰራተኞችን እና መለያዎችን አስተዳድር"),
          " →"
        ] }) });
      case "integrations":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(ComingSoonBlock, { title: "Integrations" });
      case "audit":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[700px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2", children: t("Section", "ክፍል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2", children: t("Setting", "ቅንብር") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2", children: t("By", "በ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2", children: t("When", "መቼ") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: systemSettings.auditLog.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, className: "px-3 py-8 text-center text-muted-foreground", children: t("No changes recorded yet.", "ምንም ለውጥ አልተመዘገበም።") }) }) : systemSettings.auditLog.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: entry.section }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: entry.settingName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2", children: [
              entry.changedBy,
              " (",
              entry.changedByRole,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: formatDateTime$1(entry.changedAtIso, datePrefs, lang) })
          ] }, entry.id)) })
        ] }) });
      default:
        return null;
    }
  }
  const activeSection = SETTINGS_SECTIONS.find((row) => row.id === section);
  const showFooter = ["restaurant-profile", "localization", "calendar-date", "receipt-tax", "order-rules", "pos", "shift"].includes(section);
  const ActiveIcon = activeSection ? sectionIcon(activeSection.id) : Settings;
  function selectSection(id) {
    setSection(id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto min-w-0 max-w-6xl space-y-4 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t("Settings", "ቅንብሮች"),
        subtitle: `${branchName} · ${formatClock$2(now, datePrefs)}`,
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full sm:w-72", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: search,
              onChange: (e) => setSearch(e.target.value),
              placeholder: t("Search settings…", "ቅንብሮችን ይፈልጉ…"),
              className: "h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden", children: visibleSections.map((row) => {
      const Icon = sectionIcon(row.id);
      const active = section === row.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => selectSection(row.id),
          className: `inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium ${active ? "border-ember bg-ember text-ember-foreground" : "border-border bg-card text-muted-foreground"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3.5" }),
            t(row.labelEn, row.labelAm)
          ]
        },
        row.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!sticky !top-4 !max-h-[calc(100vh-6rem)] !space-y-3 !overflow-y-auto !p-3", children: [
        groupedSections.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: t(group.labelEn, group.labelAm) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0.5", children: group.sections.map((row) => {
            const Icon = sectionIcon(row.id);
            const active = section === row.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => selectSection(row.id),
                className: `flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition ${active ? "bg-foreground text-background" : "text-foreground hover:bg-surface-2"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 shrink-0 opacity-80" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: t(row.labelEn, row.labelAm) })
                ]
              },
              row.id
            );
          }) })
        ] }, group.id)),
        visibleSections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-2 py-6 text-center text-sm text-muted-foreground", children: t("No matching settings.", "ተዛማጅ ቅንብር የለም።") }) : null
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "min-h-[420px] !flex !flex-col !p-4 sm:!p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-start justify-between gap-3 border-b border-border pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ActiveIcon, { className: "size-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold leading-tight", children: activeSection ? t(activeSection.labelEn, activeSection.labelAm) : t("Settings", "ቅንብሮች") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-xs text-muted-foreground", children: [
                canEdit ? t("You can edit this section.", "ይህን ክፍል ማስተካከል ይችላሉ።") : t("View only for your role.", "ለእርስዎ ሚና ለማየት ብቻ ነው።"),
                dirty ? ` · ${t("Unsaved changes", "ያልተቀመጡ ለውጦች")}` : ""
              ] })
            ] })
          ] }),
          dirty ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Unsaved", "ያልተቀመጠ") }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 pb-4", children: renderSectionContent() }),
        showFooter ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionFooter,
          {
            dirty,
            canSave: canEdit,
            errors: validationErrors,
            meta: sectionMeta,
            onSave: () => void saveSection(),
            onReset: resetSectionDraft,
            saving
          }
        ) : null
      ] })
    ] })
  ] });
}
function SettingsRoute() {
  const store = useStore();
  const stock = useStockManagementModule();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsShell, { store, stock: {
    settings: stock.settings
  } });
}
export {
  SettingsRoute as component
};

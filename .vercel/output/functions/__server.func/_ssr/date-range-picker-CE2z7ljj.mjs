import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a6 as useT, b as useLang, d3 as formatDateRangeLabel, F as Card, a7 as defaultDateRangeValue, a9 as resolveDateRange } from "./router-Vb911OjB.mjs";
import { y as CalendarDays, s as ChevronDown } from "../_libs/lucide-react.mjs";
const QUICK_PRESETS = [
  { id: "today", labelEn: "Today", labelAm: "ዛሬ" },
  { id: "yesterday", labelEn: "Yesterday", labelAm: "ትላንት" },
  { id: "this_week", labelEn: "This Week", labelAm: "ይህ ሳምንት" },
  { id: "last_week", labelEn: "Last Week", labelAm: "ያለፈ ሳምንት" },
  { id: "this_month", labelEn: "This Month", labelAm: "ይህ ወር" },
  { id: "last_month", labelEn: "Last Month", labelAm: "ያለፈ ወር" },
  { id: "this_year", labelEn: "This Year", labelAm: "ይህ ዓመት" }
];
function DateRangePicker({ value, onChange, preferences, className = "", compact = false }) {
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState(value);
  reactExports.useEffect(() => {
    setDraft(value);
  }, [value]);
  const label = reactExports.useMemo(
    () => formatDateRangeLabel(value, preferences, lang),
    [value, preferences, lang]
  );
  function applyDraft() {
    const resolved = resolveDateRange(
      draft.preset,
      draft.fromDate,
      draft.toDate,
      /* @__PURE__ */ new Date(),
      preferences?.firstDayOfWeek ?? 1
    );
    onChange({
      mode: draft.preset === "custom" ? "calendar" : "quick",
      preset: draft.preset,
      fromDate: resolved.fromDate,
      toDate: resolved.toDate
    });
    setOpen(false);
  }
  function resetToday() {
    const today = defaultDateRangeValue();
    setDraft(today);
    onChange(today);
    setOpen(false);
  }
  function selectQuickPreset(preset) {
    const resolved = resolveDateRange(
      preset,
      draft.fromDate,
      draft.toDate,
      /* @__PURE__ */ new Date(),
      preferences?.firstDayOfWeek ?? 1
    );
    const next = {
      mode: "quick",
      preset,
      fromDate: resolved.fromDate,
      toDate: resolved.toDate
    };
    setDraft(next);
    onChange(next);
    setOpen(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((current) => !current),
        className: `inline-flex items-center gap-2 rounded-lg border border-border bg-card hover:bg-surface-2 transition-colors ${compact ? "h-9 px-3 text-sm" : "h-10 px-3 text-sm"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[240px]", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "size-4 text-muted-foreground shrink-0" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-40", onClick: () => setOpen(false), "aria-hidden": "true" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "absolute left-0 top-full z-50 mt-2 w-[min(100vw-2rem,420px)] !p-3 shadow-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-lg border border-border overflow-hidden mb-3", children: ["quick", "calendar"].map((mode) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDraft((current) => ({
              ...current,
              mode,
              preset: mode === "calendar" ? "custom" : current.preset === "custom" ? "today" : current.preset
            })),
            className: `flex-1 h-9 text-sm font-medium ${draft.mode === mode ? "bg-foreground text-background" : "bg-card text-muted-foreground"}`,
            children: mode === "quick" ? t("Quick Dates", "ፈጣን ቀኖች") : t("Calendar", "ቀን መቁጠሪያ")
          },
          mode
        )) }),
        draft.mode === "quick" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: QUICK_PRESETS.map((preset) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => selectQuickPreset(preset.id),
            className: `h-9 px-2 rounded-lg text-sm border ${draft.preset === preset.id ? "border-foreground bg-foreground text-background" : "border-border bg-card"}`,
            children: t(preset.labelEn, preset.labelAm)
          },
          preset.id
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Start date", "መጀመሪያ ቀን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "date",
                value: draft.fromDate,
                max: draft.toDate || void 0,
                onChange: (event) => setDraft((current) => ({
                  ...current,
                  mode: "calendar",
                  preset: "custom",
                  fromDate: event.target.value
                })),
                className: "w-full h-9 px-2 rounded-lg border border-border bg-card text-sm"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("End date", "መጨረሻ ቀን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "date",
                value: draft.toDate,
                min: draft.fromDate || void 0,
                onChange: (event) => setDraft((current) => ({
                  ...current,
                  mode: "calendar",
                  preset: "custom",
                  toDate: event.target.value
                })),
                className: "w-full h-9 px-2 rounded-lg border border-border bg-card text-sm"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap gap-2 justify-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                const today = defaultDateRangeValue();
                setDraft(today);
              },
              className: "h-9 px-3 rounded-lg text-sm text-muted-foreground",
              children: t("Clear", "አጽዳ")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: resetToday, className: "h-9 px-3 rounded-lg border border-border bg-card text-sm", children: t("Reset to Today", "ወደ ዛሬ ዳግም አስጀምር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setOpen(false), className: "h-9 px-3 rounded-lg border border-border bg-card text-sm", children: t("Cancel", "ሰርዝ") }),
          draft.mode === "calendar" ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: applyDraft, className: "h-9 px-3 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Apply", "ተግብር") }) : null
        ] })
      ] })
    ] })
  ] });
}
export {
  DateRangePicker as D
};

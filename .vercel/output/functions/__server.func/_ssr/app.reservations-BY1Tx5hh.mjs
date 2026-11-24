import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DateRangePicker } from "./date-range-picker-CE2z7ljj.mjs";
import { a6 as useT, u as useStore, a7 as defaultDateRangeValue, a8 as loadSystemSettings, P as PageHeader, ab as RealtimeBadge, D as Stat, F as Card, cO as formatHmString, L as formatETB, G as Chip } from "./router-Vb911OjB.mjs";
import "../_libs/sonner.mjs";
import { n as LayoutGrid, k as Plus, aj as Check, b0 as MessageSquare, t as Pencil, T as Trash2, X } from "../_libs/lucide-react.mjs";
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
function reservationStatusLabel(status, t) {
  if (status === "Confirmed") return t("Confirmed", "ተረጋግጧል");
  if (status === "Deposit pending") return t("Deposit pending", "ቅድመ ክፍያ ተጠባባቂ");
  return t("Cancelled", "ተሰርዟል");
}
function Reservations() {
  const t = useT();
  const store = useStore();
  const reservations = store.reservations;
  const tables = store.tables;
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [selected, setSelected] = reactExports.useState(null);
  const [smsSent, setSmsSent] = reactExports.useState(null);
  const [dateRange, setDateRange] = reactExports.useState(defaultDateRangeValue);
  const datePrefs = loadSystemSettings().calendar;
  const depositsTotal = reservations.reduce((s, r) => s + r.deposit, 0);
  const confirmed = reservations.filter((r) => r.status === "Confirmed").length;
  const coversBooked = reservations.reduce((s, r) => s + r.party, 0);
  function sendSms(r) {
    setSmsSent(r.id);
    setTimeout(() => setSmsSent(null), 2500);
  }
  function cancel(id) {
    store.removeReservation(id);
  }
  function confirm(id) {
    store.confirmReservation(id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Reservations", "ቦታ ማስያዝ"), subtitle: `${reservations.length} ${t("bookings", "ቦታ ማስያዞች")} · ${confirmed} ${t("confirmed", "ተረጋግጧል")} · ${coversBooked} ${t("covers", "እንግዶች")}`, action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DateRangePicker, { value: dateRange, onChange: setDateRange, preferences: datePrefs, compact: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: store.realtimeStatus, lastSyncAt: store.lastRealtimeSyncAt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/tables", className: "h-10 px-3 rounded-lg border border-border bg-card text-sm hover:bg-surface-2 inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "size-4" }),
        " ",
        t("Tables", "ጠረጴዛዎች")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        t("New reservation", "አዲስ ቦታ ማስያዝ")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Bookings", "ቦታ ማስያዞች"), value: `${reservations.length}`, icon: "CalendarClock" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Confirmed", "ተረጋግጧል"), value: `${confirmed}`, tone: "teff", icon: "CheckCircle2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Covers booked", "እንግዶች"), value: `${coversBooked}`, icon: "Users" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[1fr_320px] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        reservations.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4 flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-14 rounded-xl bg-surface-2 grid place-items-center text-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold leading-none", children: formatHmString(r.time, datePrefs) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold", children: r.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              r.phone,
              " · ",
              r.party,
              " ",
              t("guests", "እንግዶች"),
              " · ",
              r.table
            ] }),
            r.deposit > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-mono text-teff mt-0.5", children: [
              t("Deposit", "ቅድመ ክፍያ"),
              " ",
              formatETB(r.deposit)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: r.status === "Confirmed" ? "teff" : r.status === "Deposit pending" ? "gold" : "muted", children: reservationStatusLabel(r.status, t) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            r.status === "Deposit pending" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => confirm(r.id), className: "h-8 px-2 rounded-lg bg-teff/10 text-teff text-xs font-medium hover:bg-teff/20 transition-colors", children: t("Confirm", "አረጋግጥ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => sendSms(r), title: t("Send SMS confirmation", "የኤስኤምኤስ ማረጋገጫ ላክ"), className: `size-9 grid place-items-center rounded-lg border transition-colors ${smsSent === r.id ? "border-teff/40 bg-teff/10 text-teff" : "border-border hover:bg-surface-2"}`, children: smsSent === r.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "size-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSelected(r), className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => cancel(r.id), className: "size-9 grid place-items-center rounded-lg border border-border hover:bg-destructive/5 hover:text-destructive hover:border-destructive/30 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }) })
          ] })
        ] }, r.id)),
        reservations.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-16 text-muted-foreground text-sm", children: t("No reservations today", "ዛሬ ቦታ ማስያዝ የለም") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold mb-3", children: t("Tonight's outlook", "የዛሬ ማታ እይታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Covers booked", "የተያዙ መቀመጫዎች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: coversBooked })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Confirmed", "ተረጋግጧል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-teff", children: confirmed })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Deposits collected", "የተሰበሰበ ቅድመ ክፍያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatETB(depositsTotal) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Deposit pending", "ቅድመ ክፍያ ተጠባባቂ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-gold-foreground", children: reservations.filter((r) => r.status === "Deposit pending").length })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-xl bg-gradient-to-br from-ember/10 to-teff/10 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: t("Suggestion", "ምክር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm mt-1", children: reservations.filter((item) => item.status === "Deposit pending").length > 0 ? t(`Follow up on ${reservations.filter((item) => item.status === "Deposit pending").length} pending deposit(s).`, `ተጠባባቂ ቅድመ ክፍያዎችን ${reservations.filter((item) => item.status === "Deposit pending").length} ያከታትሉ።`) : t("All deposits collected â€” great work!", "ሁሉም ቅድመ ክፍያዎች ተሰብስበዋል — ጥሩ ስራ!") })
        ] })
      ] })
    ] }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationModal, { onClose: () => setShowAdd(false), tables, onSave: (r) => {
      store.addReservation(r);
      setShowAdd(false);
    } }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationModal, { existing: selected, onClose: () => setSelected(null), tables, onSave: (r) => {
      store.updateReservation(r);
      setSelected(null);
    } })
  ] });
}
function ReservationModal({
  existing,
  tables,
  onClose,
  onSave
}) {
  const t = useT();
  const [form, setForm] = reactExports.useState(existing ?? {
    id: `r${Date.now()}`,
    name: "",
    phone: "",
    time: "19:00",
    party: 2,
    table: tables[0]?.label ?? "",
    deposit: 0,
    status: "Confirmed"
  });
  const textFields = [{
    label: t("Guest name", "የእንግዳ ስም"),
    key: "name",
    type: "text"
  }, {
    label: t("Phone", "ስልክ"),
    key: "phone",
    type: "text"
  }];
  function submit() {
    if (!form.name || !form.phone) return;
    onSave(form);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-md w-full !p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: existing ? t("Edit Reservation", "ቦታ ማስያዝ አስተካክል") : t("New Reservation", "አዲስ ቦታ ማስያዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-5", children: [
      textFields.map(({
        label,
        key,
        type
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value: form[key], onChange: (e) => setForm({
          ...form,
          [key]: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }, key)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Time", "ሰዓት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", value: form.time, onChange: (e) => setForm({
          ...form,
          time: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Party size", "የእንግዶች ብዛት") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, value: form.party, onChange: (e) => setForm({
          ...form,
          party: Number(e.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Table", "ጠረጴዛ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.table, onChange: (e) => setForm({
          ...form,
          table: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: tables.length > 0 ? tables.map((table) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: table.label, children: [
          table.label,
          " (",
          table.area,
          ")"
        ] }, table.id)) : /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("No tables", "ጠረጴዛ የለም") }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Deposit (ETB)", "ቅድመ ክፍያ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value: form.deposit, onChange: (e) => setForm({
          ...form,
          deposit: Number(e.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Status", "ሁኔታ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.status, onChange: (e) => setForm({
          ...form,
          status: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: ["Confirmed", "Deposit pending", "Cancelled"].map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: status, children: reservationStatusLabel(status, t) }, status)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Save", "አስቀምጥ") })
    ] })
  ] }) });
}
export {
  Reservations as component
};

import { useMemo, useState, type ReactNode } from "react";
import * as Icons from "lucide-react";

import { Card, Chip, Stat } from "@/components/ui-kit";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  findStockItemByName,
  activePurchaseCategories,
  buildDailyPurchaseReport,
  canEditDailyPurchase,
  DAILY_PURCHASE_STATUSES,
  DAILY_PURCHASE_UNITS,
  documentTotal,
  emptyPurchaseLine,
  filterDailyPurchases,
  isMiscellaneousCategory,
  isStockTrackedCategory,
  isSupplierLoanFunding,
  lineTotal,
  normalizeFundingSource,
  summarizeDailyPurchases,
  summarizePettyCashWithSales,
  validatePurchaseLines,
  type DailyPurchaseCategoryRecord,
  type DailyPurchaseDocument,
  type DailyPurchaseFundingSource,
  type DailyPurchaseLine,
  type DailyPurchasePaymentMethod,
  type DailyPurchaseSettings,
  type DailyPurchaseStatus,
  type PettyCashFund,
  type PettyCashLedgerEntry,
  type StorekeeperCashAdvance,
} from "@/lib/daily-purchases";
import type { PaymentLedgerEntry } from "@/lib/demo-data";
import { formatETB } from "@/lib/ethiopic";
import { useT } from "@/lib/i18n";
import {
  downloadXlsxBytes,
  exportRowsToCsv,
  exportRowsToXlsx,
  openInventoryPrintReport,
  type StockManagedItem,
} from "@/lib/stock-management";
import { showError } from "@/lib/toast";

type PayChoice = DailyPurchasePaymentMethod | "Credit";

const PAY_CHOICES: Array<{ key: PayChoice; en: string; am: string; icon: Icons.LucideIcon }> = [
  { key: "Cash", en: "Cash", am: "ጥሬ ገንዘብ", icon: Icons.Banknote },
  { key: "Telebirr", en: "Telebirr", am: "ቴሌብር", icon: Icons.Smartphone },
  { key: "Bank", en: "Bank", am: "ባንክ", icon: Icons.Landmark },
  { key: "Credit", en: "On credit (pay later)", am: "በብድር (በኋላ ክፍያ)", icon: Icons.HandCoins },
];

/** One choice covers both stored fields: credit is a supplier loan, the rest are paid from petty cash. */
function payChoiceOf(form: Pick<PurchaseFormState, "paymentMethod" | "fundingSource">): PayChoice {
  return isSupplierLoanFunding(form.fundingSource) ? "Credit" : form.paymentMethod;
}

function applyPayChoice(form: PurchaseFormState, choice: PayChoice): PurchaseFormState {
  if (choice === "Credit") return { ...form, fundingSource: "Supplier Loan", cashAdvanceId: "" };
  return { ...form, paymentMethod: choice, fundingSource: "Direct Payment", cashAdvanceId: "" };
}

type PanelView = "today" | "history" | "money" | "reports" | "setup";
type MoneyTab = "petty-cash" | "advances";
type ReportBreakdown = "category" | "purchaser" | "day";

function shiftDateKey(dateKeyValue: string, days: number) {
  const date = new Date(`${dateKeyValue}T12:00:00`);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export type PurchaseFormState = {
  purchaseDate: string;
  supplierName: string;
  paymentMethod: DailyPurchasePaymentMethod;
  fundingSource: DailyPurchaseFundingSource;
  cashAdvanceId: string;
  notes: string;
  receiptAttachmentName: string;
  lines: DailyPurchaseLine[];
};

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function monthStartKey(date = todayKey()) {
  return `${date.slice(0, 7)}-01`;
}

function statusTone(status: DailyPurchaseStatus): "default" | "ember" | "teff" | "gold" | "destructive" {
  if (status === "Approved") return "teff";
  if (status === "Submitted") return "gold";
  if (status === "Rejected") return "destructive";
  return "default";
}

function emptyForm(): PurchaseFormState {
  return {
    purchaseDate: todayKey(),
    supplierName: "",
    paymentMethod: "Cash",
    fundingSource: "Direct Payment",
    cashAdvanceId: "",
    notes: "",
    receiptAttachmentName: "",
    lines: [emptyPurchaseLine()],
  };
}

function formFromDocument(document: DailyPurchaseDocument): PurchaseFormState {
  return {
    purchaseDate: document.purchaseDate,
    supplierName: document.supplierName ?? "",
    paymentMethod: document.paymentMethod,
    fundingSource: normalizeFundingSource(document.fundingSource),
    cashAdvanceId: document.cashAdvanceId ?? "",
    notes: document.notes ?? "",
    receiptAttachmentName: document.receiptAttachmentName ?? "",
    lines: document.lines.map((line) => ({ ...line })),
  };
}

function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const STOCK_SUGGESTION_LIMIT = 50;

/**
 * Item name with a stock-item list that opens on focus. Replaces <datalist>,
 * which shows nothing until typing in most browsers and is unsupported in
 * several mobile ones, so stock items looked missing.
 */
function StockItemInput({
  items,
  value,
  linkedItemId,
  onText,
  onPick,
}: {
  items: StockManagedItem[];
  value: string;
  linkedItemId?: string;
  onText: (text: string) => void;
  onPick: (item: StockManagedItem) => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const query = value.trim().toLowerCase();
  const matches = useMemo(() => {
    const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
    // A line already linked to an item shows the full list, so it can be changed.
    if (!query || linkedItemId) return sorted;
    return sorted.filter(
      (item) => item.name.toLowerCase().includes(query) || String(item.category).toLowerCase().includes(query),
    );
  }, [items, query, linkedItemId]);
  const shown = matches.slice(0, STOCK_SUGGESTION_LIMIT);

  return (
    <div className="relative flex-1 min-w-0">
      <input
        className={`${fieldClass} w-full`}
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
        aria-label={t("Item name", "የእቃ ስም")}
        placeholder={t("Item name — tap to pick a stock item", "የእቃ ስም — የክምችት እቃ ይምረጡ")}
        value={value}
        autoComplete="off"
        onFocus={() => setOpen(true)}
        // Delay so a tap on a suggestion lands before the list closes.
        onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
          if (event.key === "Enter" && open && shown[0] && !linkedItemId) {
            event.preventDefault();
            onPick(shown[0]);
            setOpen(false);
          }
        }}
        onChange={(event) => {
          onText(event.target.value);
          setOpen(true);
        }}
      />
      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]"
        >
          {items.length === 0 ? (
            <div className="px-3 py-2.5 text-sm text-muted-foreground">
              {t("No stock items yet. Add them under Stock items, or type a name.", "እስካሁን የክምችት እቃ የለም። ስም ይጻፉ።")}
            </div>
          ) : shown.length === 0 ? (
            <div className="px-3 py-2.5 text-sm text-muted-foreground">
              {t("Not a stock item — saved as a new item.", "የክምችት እቃ አይደለም — እንደ አዲስ እቃ ይቀመጣል።")}
            </div>
          ) : (
            <>
              {shown.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={item.id === linkedItemId}
                  // mousedown fires before the input's blur, so the pick is not lost.
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onPick(item);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2.5 text-left text-sm flex items-center justify-between gap-3 hover:bg-surface-2 ${item.id === linkedItemId ? "bg-ember/10" : ""}`}
                >
                  <span className="min-w-0 truncate">{item.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.baseUnit}
                    {item.purchasePrice ? ` · ${formatETB(item.purchasePrice)}` : ""}
                  </span>
                </button>
              ))}
              {matches.length > shown.length && (
                <div className="px-3 py-2 text-xs text-muted-foreground">
                  {t("Type to narrow the list", "ዝርዝሩን ለማጥበብ ይጻፉ")} (+{matches.length - shown.length})
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

const fieldClass =
  "w-full h-11 md:h-10 px-3 rounded-lg border border-border bg-card text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60";

const mobileSheetClass =
  "max-w-4xl max-h-[92vh] overflow-y-auto max-md:inset-0 max-md:left-0 max-md:top-0 max-md:h-dvh max-md:max-h-dvh max-md:w-full max-md:max-w-none max-md:translate-x-0 max-md:translate-y-0 max-md:rounded-none max-md:p-4 max-md:gap-3 flex flex-col";

export function DailyPurchasesPanel({
  purchases,
  advances,
  pettyCashFunds,
  pettyCashLedger,
  payments,
  settings,
  items,
  suppliers,
  currentUserName,
  canApprove,
  canManageCategories,
  canManagePettyCash,
  canRepayLoan,
  readOnly,
  onSaveDraft,
  onSubmit,
  onApprove,
  onReject,
  onReceiveStock,
  onSaveSettings,
  onRepayLoan,
  onCloseLoan,
  onAddPettyCash,
}: {
  purchases: DailyPurchaseDocument[];
  advances: StorekeeperCashAdvance[];
  pettyCashFunds: PettyCashFund[];
  pettyCashLedger: PettyCashLedgerEntry[];
  payments: PaymentLedgerEntry[];
  settings: DailyPurchaseSettings;
  items: StockManagedItem[];
  suppliers: string[];
  currentUserName: string;
  canApprove: boolean;
  canManageCategories: boolean;
  canManagePettyCash: boolean;
  canRepayLoan: boolean;
  readOnly: boolean;
  onSaveDraft: (input: PurchaseFormState, existing?: DailyPurchaseDocument) => void;
  onSubmit: (input: PurchaseFormState, existing?: DailyPurchaseDocument) => void;
  onApprove: (document: DailyPurchaseDocument) => void;
  onReject: (document: DailyPurchaseDocument, reason: string) => void;
  onReceiveStock: (document: DailyPurchaseDocument) => void;
  onSaveSettings: (next: DailyPurchaseSettings) => void;
  onRepayLoan: (loan: StorekeeperCashAdvance, amount: number) => void;
  onCloseLoan: (loan: StorekeeperCashAdvance) => void;
  onAddPettyCash: (input: { purchaser: string; amount: number; date: string; notes?: string }) => void;
}) {
  const t = useT();
  const [view, setView] = useState<PanelView>("today");
  const [moneyTab, setMoneyTab] = useState<MoneyTab>("petty-cash");
  const [reportBreakdown, setReportBreakdown] = useState<ReportBreakdown>("category");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState(monthStartKey());
  const [toDate, setToDate] = useState(todayKey());
  const [status, setStatus] = useState("ALL");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<PurchaseFormState>(emptyForm);
  const [editing, setEditing] = useState<DailyPurchaseDocument | null>(null);
  const [viewing, setViewing] = useState<DailyPurchaseDocument | null>(null);
  const [rejecting, setRejecting] = useState<DailyPurchaseDocument | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const categories = activePurchaseCategories(settings);
  const summary = useMemo(() => summarizeDailyPurchases(purchases), [purchases]);
  const pettyCashSummary = useMemo(
    () => summarizePettyCashWithSales(pettyCashFunds, payments, purchases),
    [pettyCashFunds, payments, purchases],
  );
  const pettyCashAvailable = pettyCashSummary.availableTotal;
  const filtered = useMemo(
    () =>
      filterDailyPurchases(purchases, {
        search,
        fromDate: view === "today" ? todayKey() : fromDate,
        toDate: view === "today" ? todayKey() : toDate,
        status,
      }),
    [purchases, search, fromDate, toDate, status, view],
  );
  const report = useMemo(
    () => buildDailyPurchaseReport(purchases, fromDate, toDate),
    [purchases, fromDate, toDate],
  );

  const views: Array<{ key: PanelView; label: string }> = [
    { key: "today", label: t("Today", "ዛሬ") },
    { key: "history", label: t("History", "ታሪክ") },
    { key: "money", label: t("Money", "ገንዘብ") },
    { key: "reports", label: t("Reports", "ሪፖርት") },
    ...(canManageCategories ? [{ key: "setup" as const, label: t("Setup", "Setup") }] : []),
  ];

  function openCreate() {
    setEditing(null);
    setForm(emptyForm());
    setFormOpen(true);
  }

  function openEdit(document: DailyPurchaseDocument) {
    if (!canEditDailyPurchase(document)) {
      setViewing(document);
      return;
    }
    setEditing(document);
    setForm(formFromDocument(document));
    setFormOpen(true);
  }

  function updateLine(index: number, patch: Partial<DailyPurchaseLine>) {
    setForm((prev) => {
      const lines = prev.lines.map((line, lineIndex) => {
        if (lineIndex !== index) return line;
        const next = { ...line, ...patch };
        if (patch.itemId) {
          const item = items.find((row) => row.id === patch.itemId);
          if (item) {
            next.itemName = item.name;
            next.unit = item.baseUnit;
            next.unitPrice = item.purchasePrice;
          }
        }
        next.totalAmount = lineTotal(next.quantity, next.unitPrice);
        return next;
      });
      return { ...prev, lines };
    });
  }

  const otherCategories = categories.filter((row) => !isStockTrackedCategory(row.name, settings));
  const defaultStockCategory =
    categories.find((row) => isStockTrackedCategory(row.name, settings))?.name ?? "Regular Inventory";
  const defaultOtherCategory =
    otherCategories.find((row) => isMiscellaneousCategory(row.name))?.name ??
    otherCategories.at(-1)?.name ??
    "Miscellaneous / Other";

  /** Links the line to a stock item (fills its unit and last purchase price). */
  function pickStockItem(index: number, item: StockManagedItem) {
    const category = isStockTrackedCategory(form.lines[index]?.category ?? "", settings)
      ? form.lines[index]!.category
      : defaultStockCategory;
    updateLine(index, { itemId: item.id, itemName: item.name, category });
  }

  /** Typing a stock item's exact name links the line to it; anything else is a free-text item. */
  function setLineItemText(index: number, text: string) {
    const match = findStockItemByName(items, text);
    // Link on a match, but keep what was typed until a suggestion is picked.
    if (match && match.name.trim().toLowerCase() === text.trim().toLowerCase()) {
      pickStockItem(index, match);
      return;
    }
    const current = form.lines[index]?.category ?? "";
    updateLine(index, {
      itemId: undefined,
      itemName: text,
      category: isStockTrackedCategory(current, settings) ? defaultOtherCategory : current,
    });
  }

  const formProblem = (() => {
    if (form.lines.every((line) => !line.itemName.trim())) return t("Add at least one item.", "ቢያንስ አንድ እቃ ይጨምሩ።");
    if (isSupplierLoanFunding(form.fundingSource) && !form.supplierName.trim()) {
      return t("Say who you bought from when buying on credit.", "በብድር ሲገዙ የተገዛበትን ይጻፉ።");
    }
    const problem = validatePurchaseLines(form.lines, settings);
    return problem ? t(problem, problem) : null;
  })();

  function exportReport(kind: "csv" | "xlsx" | "pdf") {
    const headers = ["Date", "Document", "Item", "Category", "Qty", "Unit", "Unit Price", "Total", "By", "Payment", "Status"];
    const rows = report.rows.map((row) => [
      row.date,
      row.documentNumber,
      row.item,
      row.category,
      row.quantity,
      row.unit,
      row.unitPrice,
      row.total,
      row.purchasedBy,
      row.paymentMethod,
      row.status,
    ]);
    if (kind === "csv") {
      downloadCsv("daily-store-purchases.csv", exportRowsToCsv(headers, rows));
      return;
    }
    if (kind === "pdf") {
      openInventoryPrintReport("Daily Store Purchases", headers, rows);
      return;
    }
    void exportRowsToXlsx("Purchases", headers, rows).then((bytes) =>
      downloadXlsxBytes("daily-store-purchases.xlsx", bytes),
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {t("Available to spend", "ሊወጣ የሚችል")}
            </p>
            <p className="font-display text-2xl font-semibold text-teff tabular-nums">
              {formatETB(pettyCashAvailable)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "Seed + cash sales − Direct Payment purchases",
                "መነሻ + ሽያጭ − ቀጥተኛ ግዢ",
              )}
            </p>
          </div>
          {!readOnly ? (
            <button
              type="button"
              onClick={openCreate}
              className="h-12 px-5 rounded-xl bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 w-full sm:w-auto shadow-soft"
            >
              <Icons.Plus className="size-5" />
              {t("Add purchase", "ግዢ ጨምር")}
            </button>
          ) : null}
        </div>
      </Card>

      <div className="overflow-x-auto rounded-xl border border-border bg-card p-1.5">
        <div className="flex min-w-max gap-1" role="tablist" aria-label={t("Purchases workspace", "ግዢ")}>
          {views.map((row) => (
            <button
              key={row.key}
              type="button"
              role="tab"
              aria-selected={view === row.key}
              onClick={() => setView(row.key)}
              className={`h-10 rounded-lg px-3 text-sm font-medium transition-colors ${
                view === row.key
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              {row.label}
            </button>
          ))}
        </div>
      </div>

      {view === "today" || view === "history" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat
              label={view === "today" ? t("Today's purchases", "የዛሬ ግዢ") : t("Range total", "ድምር")}
              value={formatETB(view === "today" ? summary.todayTotal : report.total)}
              tone="ember"
            />
            <Stat label={t("This month", "ይህ ወር")} value={formatETB(summary.monthTotal)} />
            <div className="col-span-2 sm:col-span-1">
              <Stat label={t("Available", "ያለ")} value={formatETB(pettyCashAvailable)} tone="teff" />
            </div>
          </div>

          <Card>
            <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-end">
              <Field label={t("Search", "ፈልግ")}>
                <input
                  className={fieldClass}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t("Item, person, document…", "ዕቃ፣ ሰው…")}
                />
              </Field>
              {view === "history" ? (
                <>
                  <Field label={t("From", "ከ")}>
                    <input className={fieldClass} type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} />
                  </Field>
                  <Field label={t("To", "እስከ")}>
                    <input className={fieldClass} type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} />
                  </Field>
                </>
              ) : null}
              <Field label={t("Status", "ሁኔታ")}>
                <select className={fieldClass} value={status} onChange={(event) => setStatus(event.target.value)}>
                  <option value="ALL">{t("All", "ሁሉም")}</option>
                  {DAILY_PURCHASE_STATUSES.map((row) => (
                    <option key={row} value={row}>{row}</option>
                  ))}
                </select>
              </Field>
            </div>
            <PurchaseTable
              rows={filtered}
              onView={setViewing}
              onEdit={openEdit}
              canApprove={canApprove}
              onApprove={onApprove}
              onReject={(row) => {
                setRejecting(row);
                setRejectReason("");
              }}
              onReceive={onReceiveStock}
            />
          </Card>
        </div>
      ) : null}

      {view === "money" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "petty-cash" as const, label: t("Petty cash", "ጥሬ ገንዘብ") },
                { key: "advances" as const, label: t("Supplier loans", "የአቅራቢ ብድር") },
              ] as const
            ).map((row) => (
              <button
                key={row.key}
                type="button"
                onClick={() => setMoneyTab(row.key)}
                className={`h-9 px-3 rounded-lg text-sm font-medium ${
                  moneyTab === row.key
                    ? "bg-ember text-ember-foreground"
                    : "border border-border bg-card hover:bg-surface-2"
                }`}
              >
                {row.label}
              </button>
            ))}
          </div>
          {moneyTab === "petty-cash" ? (
            <PettyCashSection
              funds={pettyCashFunds}
              ledger={pettyCashLedger}
              payments={payments}
              purchases={purchases}
              purchasers={[...new Set(purchases.map((row) => row.purchasedBy).concat(currentUserName))]}
              canManage={canManagePettyCash && !readOnly}
              onAdd={onAddPettyCash}
            />
          ) : (
            <SupplierLoansSection
              loans={advances}
              canRepay={canRepayLoan && !readOnly}
              onRepay={onRepayLoan}
              onClose={onCloseLoan}
            />
          )}
        </div>
      ) : null}

      {view === "reports" ? (
        <div className="space-y-4">
          <Card>
            <div className="flex flex-wrap gap-2 mb-4">
              {(
                [
                  {
                    id: "today",
                    label: t("Today", "ዛሬ"),
                    apply: () => {
                      const day = todayKey();
                      setFromDate(day);
                      setToDate(day);
                    },
                  },
                  {
                    id: "week",
                    label: t("Last 7 days", "ባለፉት 7 ቀናት"),
                    apply: () => {
                      const day = todayKey();
                      setFromDate(shiftDateKey(day, -6));
                      setToDate(day);
                    },
                  },
                  {
                    id: "month",
                    label: t("This month", "ይህ ወር"),
                    apply: () => {
                      const day = todayKey();
                      setFromDate(monthStartKey(day));
                      setToDate(day);
                    },
                  },
                ] as const
              ).map((preset) => {
                const active =
                  (preset.id === "today" && fromDate === toDate && toDate === todayKey()) ||
                  (preset.id === "week" && fromDate === shiftDateKey(todayKey(), -6) && toDate === todayKey()) ||
                  (preset.id === "month" && fromDate === monthStartKey() && toDate === todayKey());
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={preset.apply}
                    className={`h-9 px-3 rounded-lg text-sm font-medium ${
                      active
                        ? "bg-ember text-ember-foreground"
                        : "border border-border bg-card hover:bg-surface-2"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                <Field label={t("From", "ከ")}>
                  <input className={fieldClass} type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} />
                </Field>
                <Field label={t("To", "እስከ")}>
                  <input className={fieldClass} type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} />
                </Field>
              </div>
              <button
                type="button"
                onClick={() => exportReport("xlsx")}
                className="h-11 px-4 rounded-xl bg-foreground text-background text-sm font-semibold inline-flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Icons.Download className="size-4" />
                {t("Download Excel", "Excel አውርድ")}
              </button>
            </div>
          </Card>

          <Card>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t("Purchases in range", "በጊዜው ግዢ")}
                </p>
                <p className="font-display text-3xl font-semibold text-ember tabular-nums">
                  {formatETB(report.total)}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span>
                  {t("Approved", "ጸድቋል")}{" "}
                  <span className="font-mono font-medium text-teff">{formatETB(report.approvedTotal)}</span>
                </span>
                <span>
                  {t("Items", "ዕቃዎች")}{" "}
                  <span className="font-mono font-medium text-foreground">{report.itemCount}</span>
                </span>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex flex-wrap gap-2 mb-4">
              {(
                [
                  { key: "category" as const, label: t("By category", "በምድብ") },
                  { key: "purchaser" as const, label: t("By purchaser", "በገዢ") },
                  { key: "day" as const, label: t("By day", "በቀን") },
                ] as const
              ).map((row) => (
                <button
                  key={row.key}
                  type="button"
                  onClick={() => setReportBreakdown(row.key)}
                  className={`h-9 px-3 rounded-lg text-sm font-medium ${
                    reportBreakdown === row.key
                      ? "bg-foreground text-background"
                      : "border border-border bg-card hover:bg-surface-2"
                  }`}
                >
                  {row.label}
                </button>
              ))}
            </div>
            <ReportGroup
              rows={
                reportBreakdown === "category"
                  ? report.byCategory.map((row) => ({ label: row.category, total: row.total, count: row.count }))
                  : reportBreakdown === "purchaser"
                    ? report.byStorekeeper.map((row) => ({ label: row.storekeeper, total: row.total, count: row.count }))
                    : report.byDay.map((row) => ({ label: row.date, total: row.total, count: row.count }))
              }
            />
          </Card>
        </div>
      ) : null}

      {view === "setup" && canManageCategories ? (
        <CategorySetup settings={settings} onSave={onSaveSettings} />
      ) : null}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className={mobileSheetClass}>
          <DialogHeader className="shrink-0 pr-8 text-left">
            <DialogTitle>{editing ? t("Edit Purchase", "ግዢ አስተካክል") : t("New Purchase", "አዲስ ግዢ")}</DialogTitle>
          </DialogHeader>
          <div className="flex-1 min-h-0 overflow-y-auto space-y-5 pb-4">
            <section className="space-y-2">
              <div className="text-sm font-medium">{t("1. How did you pay?", "1. እንዴት ከፈሉ?")}</div>
              <div className="grid grid-cols-2 gap-2">
                {PAY_CHOICES.map((choice) => {
                  const Icon = choice.icon;
                  const active = payChoiceOf(form) === choice.key;
                  return (
                    <button
                      key={choice.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setForm(applyPayChoice(form, choice.key))}
                      className={`min-h-16 rounded-xl border px-3 py-2 flex flex-col items-center justify-center gap-1 text-sm transition-colors ${
                        active
                          ? "border-ember bg-ember/10 text-ember font-semibold"
                          : "border-border bg-card hover:bg-surface-2"
                      }`}
                    >
                      <Icon className="size-5" />
                      {t(choice.en, choice.am)}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground">
                {isSupplierLoanFunding(form.fundingSource) ? (
                  t(
                    "Bought on credit. After approval it is kept as a supplier loan until a manager records repayment.",
                    "በብድር ተገዝቷል። ከጸደቀ በኋላ አስተዳዳሪ ክፍያ እስኪመዘግብ ድረስ እንደ የአቅራቢ ብድር ይቆያል።",
                  )
                ) : (
                  <>
                    {t("Paid from petty cash", "ከጥሬ ገንዘብ ተከፍሏል")} ·{" "}
                    {t("available", "ያለ")}{" "}
                    <span className="font-mono font-semibold text-teff">{formatETB(pettyCashAvailable)}</span>
                  </>
                )}
              </p>
            </section>

            <Field
              label={
                isSupplierLoanFunding(form.fundingSource)
                  ? t("Bought from (required)", "የተገዛበት (አስፈላጊ)")
                  : t("Bought from (optional)", "የተገዛበት (አማራጭ)")
              }
            >
              <input
                className={fieldClass}
                list="daily-purchase-suppliers"
                placeholder={t("e.g. Merkato shop, Abebe wholesale", "ለምሳሌ መርካቶ ሱቅ")}
                value={form.supplierName}
                onChange={(event) => setForm({ ...form, supplierName: event.target.value })}
              />
              <datalist id="daily-purchase-suppliers">
                {suppliers.map((name) => <option key={name} value={name} />)}
              </datalist>
            </Field>

            <section className="space-y-2">
              <div className="text-sm font-medium">{t("2. What did you buy?", "2. ምን ገዙ?")}</div>
              {form.lines.map((line, index) => {
                const linkedToStock = Boolean(line.itemId);
                return (
                  <div key={line.id} className="rounded-xl border border-border p-3 space-y-3">
                    <div className="flex gap-2">
                      <StockItemInput
                        items={items}
                        value={line.itemName}
                        linkedItemId={line.itemId}
                        onText={(text) => setLineItemText(index, text)}
                        onPick={(item) => pickStockItem(index, item)}
                      />
                      {form.lines.length > 1 ? (
                        <button
                          type="button"
                          aria-label={t("Remove item", "እቃ አስወግድ")}
                          onClick={() => setForm((prev) => ({ ...prev, lines: prev.lines.filter((_, lineIndex) => lineIndex !== index) }))}
                          className="h-11 md:h-10 w-11 md:w-10 shrink-0 rounded-lg border border-border text-muted-foreground hover:text-destructive inline-flex items-center justify-center"
                        >
                          <Icons.X className="size-4" />
                        </button>
                      ) : null}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <Field label={t("Qty", "ብዛት")}>
                        <input className={fieldClass} type="number" min="0" step="0.001" inputMode="decimal" value={String(line.quantity)} onChange={(event) => updateLine(index, { quantity: Number(event.target.value) })} />
                      </Field>
                      <Field label={t("Unit", "መለኪያ")}>
                        <select className={fieldClass} value={String(line.unit)} onChange={(event) => updateLine(index, { unit: event.target.value })}>
                          {DAILY_PURCHASE_UNITS.map((row) => <option key={row} value={row}>{row}</option>)}
                        </select>
                      </Field>
                      <Field label={t("Price each (ETB)", "የአንዱ ዋጋ")}>
                        <input className={fieldClass} type="number" min="0" step="0.01" inputMode="decimal" value={line.unitPrice ? String(line.unitPrice) : ""} onChange={(event) => updateLine(index, { unitPrice: Number(event.target.value) })} />
                      </Field>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      {linkedToStock ? (
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Icons.Package className="size-3.5" />
                          {t("Stock item", "የክምችት እቃ")}
                        </span>
                      ) : line.itemName.trim() ? (
                        <label className="inline-flex items-center gap-2 text-muted-foreground">
                          {t("Type", "አይነት")}:
                          <select
                            className="h-8 rounded-md border border-border bg-card px-2 text-xs text-foreground"
                            value={line.category}
                            onChange={(event) => updateLine(index, { category: event.target.value })}
                          >
                            {otherCategories.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}
                          </select>
                        </label>
                      ) : (
                        <span />
                      )}
                      <span className="font-mono font-semibold">{formatETB(line.totalAmount)}</span>
                    </div>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, lines: [...prev.lines, emptyPurchaseLine(defaultStockCategory)] }))}
                className="h-11 md:h-10 px-3 rounded-xl border border-dashed border-border text-sm inline-flex items-center justify-center gap-2 w-full hover:bg-surface-2"
              >
                <Icons.Plus className="size-4" />
                {t("Add another item", "ሌላ እቃ ጨምር")}
              </button>
            </section>

            <details className="group rounded-xl border border-border" open={Boolean(editing && (form.notes || form.receiptAttachmentName))}>
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-3 text-sm font-medium">
                {t("More details (date, receipt, notes)", "ተጨማሪ (ቀን፣ ደረሰኝ፣ ማስታወሻ)")}
                <Icons.ChevronDown className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="space-y-3 px-3 pb-3">
                <Field label={t("Purchase date", "የግዢ ቀን")}>
                  <input className={fieldClass} type="date" value={form.purchaseDate} onChange={(event) => setForm({ ...form, purchaseDate: event.target.value })} />
                </Field>
                <Field label={t("Receipt photo", "የደረሰኝ ፎቶ")}>
                  <input
                    className={`${fieldClass} file:mr-3 file:border-0 file:bg-transparent file:text-sm`}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(event) => setForm({ ...form, receiptAttachmentName: event.target.files?.[0]?.name ?? "" })}
                  />
                  {form.receiptAttachmentName ? <div className="text-xs text-muted-foreground mt-1">{form.receiptAttachmentName}</div> : null}
                </Field>
                <Field label={t("Notes", "ማስታወሻ")}>
                  <textarea className={`${fieldClass} h-20 py-2`} value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
                </Field>
              </div>
            </details>
          </div>
          <div className="shrink-0 border-t border-border pt-3 mt-auto space-y-3 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">{t("Total", "ጠቅላላ")}</span>
              <span className="font-mono text-xl font-semibold">{formatETB(documentTotal(form.lines))}</span>
            </div>
            {formProblem ? (
              <p role="alert" className="flex items-center gap-1.5 text-xs text-destructive">
                <Icons.CircleAlert className="size-4 shrink-0" />
                {formProblem}
              </p>
            ) : null}
            <button
              type="button"
              disabled={Boolean(formProblem)}
              onClick={() => { onSubmit(form, editing ?? undefined); setFormOpen(false); }}
              className="h-12 md:h-11 w-full rounded-xl bg-ember text-ember-foreground text-sm font-semibold disabled:opacity-50"
            >
              {t("Submit for approval", "ለማጽደቅ ላክ")}
            </button>
            <button
              type="button"
              disabled={Boolean(formProblem)}
              onClick={() => { onSaveDraft(form, editing ?? undefined); setFormOpen(false); }}
              className="h-10 w-full rounded-lg text-sm text-muted-foreground hover:text-foreground disabled:opacity-50"
            >
              {t("Save for later", "በኋላ ለመቀጠል አስቀምጥ")}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(viewing)} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogContent className={`${mobileSheetClass} max-w-2xl`}>
          <DialogHeader>
            <DialogTitle>{viewing?.documentNumber}</DialogTitle>
          </DialogHeader>
          {viewing ? (
            <div className="space-y-3 text-sm">
              <div className="flex flex-wrap gap-2">
                <Chip tone={statusTone(viewing.status)}>{viewing.status}</Chip>
                <Chip>{viewing.paymentMethod}</Chip>
                <Chip>{viewing.fundingSource}</Chip>
              </div>
              <div className="text-muted-foreground">
                {viewing.purchaseDate} · {viewing.purchasedBy}
                {viewing.supplierName ? ` · ${viewing.supplierName}` : ""}
              </div>
              {viewing.lines.map((line) => (
                <div key={line.id} className="flex justify-between gap-3">
                  <span>{line.itemName} · {line.category}</span>
                  <span className="font-mono">{line.quantity} {line.unit} · {formatETB(line.totalAmount)}</span>
                </div>
              ))}
              <div className="font-semibold text-right">{formatETB(viewing.subtotal)}</div>
              {viewing.grvNumber ? <div className="text-xs text-muted-foreground">GRV: {viewing.grvNumber}</div> : null}
              {viewing.rejectionReason ? <div className="text-destructive">{viewing.rejectionReason}</div> : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(rejecting)} onOpenChange={(open) => !open && setRejecting(null)}>
        <DialogContent className="max-md:inset-x-4 max-md:top-auto max-md:bottom-4 max-md:left-4 max-md:right-4 max-md:translate-x-0 max-md:translate-y-0 max-md:w-auto max-md:max-w-none">
          <DialogHeader>
            <DialogTitle>{t("Reject purchase", "Reject")}</DialogTitle>
          </DialogHeader>
          <textarea className={`${fieldClass} h-24 py-2`} value={rejectReason} onChange={(event) => setRejectReason(event.target.value)} />
          <DialogFooter>
            <button
              type="button"
              onClick={() => {
                if (!rejecting) return;
                if (!rejectReason.trim()) {
                  showError(t("A rejection reason is required.", "Reason required"));
                  return;
                }
                onReject(rejecting, rejectReason);
                setRejecting(null);
              }}
              className="h-11 md:h-10 px-4 rounded-lg bg-destructive text-destructive-foreground text-sm font-semibold w-full sm:w-auto"
            >
              {t("Reject", "Reject")}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PurchaseTable({
  rows,
  onView,
  onEdit,
  canApprove,
  onApprove,
  onReject,
  onReceive,
}: {
  rows: DailyPurchaseDocument[];
  onView: (row: DailyPurchaseDocument) => void;
  onEdit: (row: DailyPurchaseDocument) => void;
  canApprove: boolean;
  onApprove: (row: DailyPurchaseDocument) => void;
  onReject: (row: DailyPurchaseDocument) => void;
  onReceive: (row: DailyPurchaseDocument) => void;
}) {
  const t = useT();
  if (rows.length === 0) {
    return <div className="text-sm text-muted-foreground py-8 text-center">{t("No purchases in this view.", "None")}</div>;
  }

  function actions(row: DailyPurchaseDocument) {
    return (
      <div className="flex justify-end gap-2 flex-wrap">
        <button type="button" onClick={() => onView(row)} className="h-10 md:h-8 px-3 md:px-2 rounded-md border border-border text-xs flex-1 sm:flex-none">{t("View", "View")}</button>
        {canEditDailyPurchase(row) ? (
          <button type="button" onClick={() => onEdit(row)} className="h-10 md:h-8 px-3 md:px-2 rounded-md border border-border text-xs flex-1 sm:flex-none">{t("Edit", "Edit")}</button>
        ) : null}
        {canApprove && row.status === "Submitted" ? (
          <>
            <button type="button" onClick={() => onApprove(row)} className="h-10 md:h-8 px-3 md:px-2 rounded-md bg-teff/15 text-teff text-xs flex-1 sm:flex-none">{t("Approve", "OK")}</button>
            <button type="button" onClick={() => onReject(row)} className="h-10 md:h-8 px-3 md:px-2 rounded-md bg-destructive/10 text-destructive text-xs flex-1 sm:flex-none">{t("Reject", "No")}</button>
          </>
        ) : null}
        {row.status === "Approved" && row.grvId && !row.stockReceivedAt ? (
          <button type="button" onClick={() => onReceive(row)} className="h-10 md:h-8 px-3 md:px-2 rounded-md bg-ember/10 text-ember text-xs flex-1 sm:flex-none">{t("Receive stock", "Receive")}</button>
        ) : null}
      </div>
    );
  }

  return (
    <>
    <div className="space-y-3 md:hidden">
      {rows.map((row) => (
        <div key={row.id} className="rounded-xl border border-border p-3 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-medium truncate">{row.documentNumber}</div>
              <div className="text-xs text-muted-foreground">{row.purchaseDate} · {row.purchasedBy}</div>
              {row.supplierName ? <div className="text-xs text-muted-foreground">{row.supplierName}</div> : null}
            </div>
            <Chip tone={statusTone(row.status)}>{row.status}</Chip>
          </div>
          <div className="space-y-2">
            {row.lines.map((line) => (
              <div key={line.id} className="flex items-start justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <div className="truncate">{line.itemName || t("Untitled item", "Item")}</div>
                  <div className="text-xs text-muted-foreground">{line.category} · {line.quantity} {line.unit}</div>
                </div>
                <span className="font-mono shrink-0">{formatETB(line.totalAmount)}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm border-t border-border pt-2">
            <span className="text-muted-foreground">{row.paymentMethod}</span>
            <span className="font-mono font-semibold">{formatETB(row.subtotal)}</span>
          </div>
          {actions(row)}
        </div>
      ))}
    </div>
    <div className="overflow-auto hidden md:block">
      <table className="w-full text-sm min-w-[64rem]">
        <thead className="bg-surface-2 text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="text-left px-3 py-2">{t("Date", "Date")}</th>
            <th className="text-left px-3 py-2">{t("Item", "Item")}</th>
            <th className="text-left px-3 py-2">{t("Category", "Category")}</th>
            <th className="text-right px-3 py-2">{t("Quantity", "Qty")}</th>
            <th className="text-right px-3 py-2">{t("Unit Price", "Price")}</th>
            <th className="text-right px-3 py-2">{t("Total", "Total")}</th>
            <th className="text-left px-3 py-2">{t("Purchased By", "By")}</th>
            <th className="text-left px-3 py-2">{t("Payment Method", "Pay")}</th>
            <th className="text-left px-3 py-2">{t("Status", "Status")}</th>
            <th className="text-right px-3 py-2">{t("Actions", "Actions")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.flatMap((row) =>
            row.lines.map((line, index) => (
              <tr key={`${row.id}-${line.id}`} className="border-t border-border">
                <td className="px-3 py-2 whitespace-nowrap">{index === 0 ? row.purchaseDate : ""}</td>
                <td className="px-3 py-2">{line.itemName}</td>
                <td className="px-3 py-2">{line.category}</td>
                <td className="px-3 py-2 text-right font-mono">{line.quantity} {line.unit}</td>
                <td className="px-3 py-2 text-right font-mono">{formatETB(line.unitPrice)}</td>
                <td className="px-3 py-2 text-right font-mono">{formatETB(line.totalAmount)}</td>
                <td className="px-3 py-2">{index === 0 ? row.purchasedBy : ""}</td>
                <td className="px-3 py-2">{index === 0 ? row.paymentMethod : ""}</td>
                <td className="px-3 py-2">{index === 0 ? <Chip tone={statusTone(row.status)}>{row.status}</Chip> : null}</td>
                <td className="px-3 py-2">
                  {index === 0 ? actions(row) : null}
                </td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
    </>
  );
}

function ReportGroup({
  title,
  rows,
}: {
  title?: string;
  rows: Array<{ label: string; total: number; count: number }>;
}) {
  const body = (
    <div className="space-y-2">
      {rows.length === 0 ? <div className="text-sm text-muted-foreground">—</div> : null}
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-3 rounded-lg border border-border/70 px-3 py-2.5 text-sm">
          <span>
            {row.label} <span className="text-muted-foreground">· {row.count}</span>
          </span>
          <span className="font-mono font-medium">{formatETB(row.total)}</span>
        </div>
      ))}
    </div>
  );
  if (!title) return body;
  return (
    <Card>
      <h3 className="font-display text-lg font-semibold mb-3">{title}</h3>
      {body}
    </Card>
  );
}

function PettyCashSection({
  funds,
  ledger,
  payments,
  purchases,
  purchasers,
  canManage,
  onAdd,
}: {
  funds: PettyCashFund[];
  ledger: PettyCashLedgerEntry[];
  payments: PaymentLedgerEntry[];
  purchases: DailyPurchaseDocument[];
  purchasers: string[];
  canManage: boolean;
  onAdd: (input: { purchaser: string; amount: number; date: string; notes?: string }) => void;
}) {
  const t = useT();
  const [purchaser, setPurchaser] = useState(purchasers[0] ?? "");
  const [amount, setAmount] = useState("0");
  const [date, setDate] = useState(todayKey());
  const [notes, setNotes] = useState("");
  const summary = useMemo(
    () => summarizePettyCashWithSales(funds, payments, purchases),
    [funds, payments, purchases],
  );
  const deductedPurchases = useMemo(
    () =>
      summary.startedOn
        ? purchases
            .filter(
              (row) =>
                row.status === "Approved" &&
                row.fundingSource === "Direct Payment" &&
                row.purchaseDate >= summary.startedOn! &&
                (!funds[0] || row.destinationStore === funds[0].destinationStore),
            )
            .sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate) || b.updatedAt.localeCompare(a.updatedAt))
        : [],
    [funds, purchases, summary.startedOn],
  );
  const history = useMemo(
    () =>
      [...ledger].sort((a, b) => {
        const byDate = b.date.localeCompare(a.date);
        if (byDate !== 0) return byDate;
        return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
      }),
    [ledger],
  );

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <Stat label={t("Seeded petty cash", "የተጀመረ")} value={formatETB(summary.seededTotal)} />
        <Stat
          label={
            summary.startedOn
              ? t(`Cash sales since ${summary.startedOn}`, `ከ ${summary.startedOn} ሽያጭ`)
              : t("Cash sales", "የጥሬ ሽያጭ")
          }
          value={formatETB(summary.salesTotal)}
          tone="gold"
        />
        <Stat
          label={t("Purchases deducted", "የተቀነሰ ግዢ")}
          value={formatETB(summary.purchasesTotal)}
          tone="ember"
        />
        <Stat
          label={t("Available now", "አሁን ያለ")}
          value={formatETB(summary.availableTotal)}
          tone="teff"
        />
        <Stat label={t("Purchaser funds", "Funds")} value={String(funds.length)} />
      </div>

      {canManage ? (
        <Card>
          <h3 className="font-display text-lg font-semibold mb-3">
            {t("Add petty cash", "Add petty cash")}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            {t(
              "Seed or top up float for a purchaser. From that day, Cash sales add to available; Direct Payment purchases deduct from it.",
              "ለገዢ ጥሬ ገንዘብ ጨምር። ከዚያ ቀን ጀምሮ ሽያጭ ይታከላል፣ ቀጥተኛ ክፍያ ግዢዎች ይቀነሳሉ።",
            )}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            <Field label={t("Date", "ቀን")}>
              <input
                className={fieldClass}
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </Field>
            <Field label={t("Purchaser", "ገዢ")}>
              <input
                className={fieldClass}
                list="petty-cash-purchasers"
                value={purchaser}
                onChange={(event) => setPurchaser(event.target.value)}
                placeholder={t("Purchaser name", "የገዢ ስም")}
              />
              <datalist id="petty-cash-purchasers">
                {purchasers.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </Field>
            <Field label={t("Amount (ETB)", "መጠን (ብር)")}>
              <input
                className={fieldClass}
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </Field>
            <Field label={t("Notes (optional)", "ማስታወሻ")}>
              <input
                className={fieldClass}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </Field>
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onAdd({
                  purchaser,
                  amount: Number(amount),
                  date,
                  notes: notes.trim() || undefined,
                });
                setAmount("0");
                setNotes("");
              }}
              className="h-11 md:h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold w-full sm:w-auto"
            >
              {t("Add petty cash", "ጨምር")}
            </button>
          </div>
        </Card>
      ) : (
        <Card>
          <p className="text-sm text-muted-foreground">
            {t(
              "Only managers can add petty cash. You can still view balances below.",
              "ጥሬ ገንዘብ ማከል ለአስተዳዳሪ ብቻ ነው።",
            )}
          </p>
        </Card>
      )}

      <Card>
        <h3 className="font-display text-lg font-semibold mb-3">
          {t("Purchaser balances", "የገዢ ሂሳቦች")}
        </h3>
        <div className="space-y-3">
          {funds.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              {t("No petty cash funds yet.", "ጥሬ ገንዘብ ገና የለም።")}
            </div>
          ) : null}
          {funds.map((fund) => (
            <div key={fund.id} className="rounded-xl border border-border p-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-medium">{fund.purchaser}</div>
                <div className="text-xs text-muted-foreground">
                  {fund.destinationStore} · {t("Sales from", "ሽያጭ ከ")} {fund.startedOn}
                </div>
              </div>
              <div className="font-mono text-sm font-semibold">{formatETB(fund.balance)}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-display text-lg font-semibold mb-3">
          {t("Daily cash sales in petty cash", "ዕለታዊ የጥሬ ሽያጭ")}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">
          {summary.startedOn
            ? t(
                `Settled Cash sales from ${summary.startedOn} are included in the available total.`,
                `ከ ${summary.startedOn} ጀምሮ የተከፈለ ጥሬ ሽያጭ በድምሩ ውስጥ ነው።`,
              )
            : t("Add petty cash first to start including daily sales.", "መጀመሪያ ጥሬ ገንዘብ ጨምሩ።")}
        </p>
        <div className="space-y-2">
          {summary.byDay.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              {t("No cash sales in this period yet.", "በዚህ ጊዜ የጥሬ ሽያጭ የለም።")}
            </div>
          ) : null}
          {summary.byDay.map((row) => (
            <div key={row.date} className="rounded-xl border border-border p-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-medium">{row.date}</div>
                <div className="text-xs text-muted-foreground">
                  {row.paymentCount} {t("cash payments", "የጥሬ ክፍያዎች")}
                </div>
              </div>
              <div className="font-mono text-sm font-semibold text-gold">+{formatETB(row.salesTotal)}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-display text-lg font-semibold mb-3">
          {t("Direct Payment deductions", "የቀጥተኛ ክፍያ ቅናሾች")}
        </h3>
        <div className="space-y-2">
          {deductedPurchases.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              {t("No Direct Payment purchases deducted yet.", "ገና የተቀነሰ ግዢ የለም።")}
            </div>
          ) : null}
          {deductedPurchases.map((row) => (
            <div key={row.id} className="rounded-xl border border-border p-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-medium">
                  {row.documentNumber} · {row.purchasedBy}
                </div>
                <div className="text-xs text-muted-foreground">
                  {row.purchaseDate} · {row.paymentMethod}
                </div>
              </div>
              <div className="font-mono text-sm font-semibold text-ember">−{formatETB(row.subtotal)}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-display text-lg font-semibold mb-3">
          {t("Deposit history", "የተቀማጭ ታሪክ")}
        </h3>
        <div className="space-y-2">
          {history.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              {t("No deposits recorded yet.", "ተቀማጭ የለም።")}
            </div>
          ) : null}
          {history.map((entry) => {
            const fund = funds.find((row) => row.id === entry.fundId);
            return (
              <div key={entry.id} className="rounded-xl border border-border p-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-medium">
                    {fund?.purchaser ?? entry.fundId} · {entry.type}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {entry.date} · {entry.createdBy}
                    {entry.notes ? ` · ${entry.notes}` : ""}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-semibold">+{formatETB(entry.amount)}</div>
                  <div className="text-xs text-muted-foreground">
                    {t("Balance", "ቀሪ")} {formatETB(entry.balanceAfter)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function SupplierLoansSection({
  loans,
  canRepay,
  onRepay,
  onClose,
}: {
  loans: StorekeeperCashAdvance[];
  canRepay: boolean;
  onRepay: (loan: StorekeeperCashAdvance, amount: number) => void;
  onClose: (loan: StorekeeperCashAdvance) => void;
}) {
  const t = useT();
  const [actionAmount, setActionAmount] = useState<Record<string, string>>({});
  const openTotal = useMemo(
    () => loans.filter((row) => row.status !== "Closed").reduce((sum, row) => sum + row.remainingBalance, 0),
    [loans],
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Stat label={t("Open loans", "ክፍት ብድር")} value={String(loans.filter((row) => row.status !== "Closed").length)} />
        <Stat label={t("Still owed", "ያልተከፈለ")} value={formatETB(openTotal)} tone="ember" />
      </div>
      <Card>
        <h3 className="font-display text-lg font-semibold mb-1">
          {t("Supplier loans", "የአቅራቢ ብድር")}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">
          {t(
            "Created when a purchase is approved with Supplier Loan funding. Managers record repayments here.",
            "ግዢ በአቅራቢ ብድር ሲጸድቅ ይፈጠራል። አስተዳዳሪዎች ክፍያ እዚህ ይመዘግባሉ።",
          )}
        </p>
        <div className="space-y-3">
          {loans.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              {t("No supplier loans yet.", "የአቅራቢ ብድር የለም።")}
            </div>
          ) : null}
          {loans.map((row) => (
            <div key={row.id} className="rounded-xl border border-border p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-medium">
                    {row.documentNumber} · {row.supplierName || t("Supplier", "አቅራቢ")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {row.issuedDate} · {t("Purchaser", "ገዢ")} {row.storekeeper}
                  </div>
                </div>
                <Chip tone={row.status === "Closed" ? "teff" : row.status === "Reconciled" ? "gold" : "default"}>
                  {row.status === "Reconciled" ? t("Ready to close", "ለመዝጋት ዝግጁ") : row.status}
                </Chip>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                <div>
                  {t("Loan", "ብድር")} <span className="font-mono">{formatETB(row.amount)}</span>
                </div>
                <div>
                  {t("Repaid", "ተከፍሏል")} <span className="font-mono">{formatETB(row.returnedAmount)}</span>
                </div>
                <div>
                  {t("Still owed", "ቀሪ")} <span className="font-mono font-semibold text-ember">{formatETB(row.remainingBalance)}</span>
                </div>
              </div>
              {row.status !== "Closed" && canRepay ? (
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
                  <input
                    className={`${fieldClass} sm:max-w-[8rem]`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    value={actionAmount[row.id] ?? String(row.remainingBalance)}
                    onChange={(event) => setActionAmount((prev) => ({ ...prev, [row.id]: event.target.value }))}
                  />
                  <button
                    type="button"
                    onClick={() => onRepay(row, Number(actionAmount[row.id] ?? row.remainingBalance))}
                    className="h-11 sm:h-9 px-3 rounded-lg bg-ember text-ember-foreground text-xs font-semibold"
                  >
                    {t("Approve repayment", "ክፍያ አጽድቅ")}
                  </button>
                  {row.remainingBalance === 0 ? (
                    <button
                      type="button"
                      onClick={() => onClose(row)}
                      className="h-11 sm:h-9 px-3 rounded-lg bg-teff/15 text-teff text-xs"
                    >
                      {t("Close loan", "ብድር ዝጋ")}
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CategorySetup({
  settings,
  onSave,
}: {
  settings: DailyPurchaseSettings;
  onSave: (next: DailyPurchaseSettings) => void;
}) {
  const t = useT();
  const [categories, setCategories] = useState<DailyPurchaseCategoryRecord[]>(settings.categories);
  const [requireApproval, setRequireApproval] = useState(settings.requireApproval);
  const [approverRoles, setApproverRoles] = useState(settings.approverRoles.join(", "));

  return (
    <Card>
      <h3 className="font-display text-lg font-semibold mb-3">{t("Purchase categories & approval", "Setup")}</h3>
      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={requireApproval} onChange={(event) => setRequireApproval(event.target.checked)} />
          {t("Require manager approval", "Require approval")}
        </label>
        <Field label={t("Approver roles", "Roles")}>
          <input className={fieldClass} value={approverRoles} onChange={(event) => setApproverRoles(event.target.value)} />
        </Field>
      </div>
      <div className="space-y-2">
        {categories.map((row, index) => (
          <div key={row.id} className="grid grid-cols-2 md:grid-cols-5 gap-2 items-center rounded-lg border border-border p-2 md:border-0 md:p-0">
            <input className={`${fieldClass} col-span-2 md:col-span-1`} value={row.name} onChange={(event) => setCategories((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, name: event.target.value } : item))} />
            <label className="text-xs flex items-center gap-2"><input type="checkbox" checked={row.stockTracked} onChange={(event) => setCategories((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, stockTracked: event.target.checked } : item))} />{t("Stock", "Stock")}</label>
            <label className="text-xs flex items-center gap-2"><input type="checkbox" checked={row.expenseTracked} onChange={(event) => setCategories((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, expenseTracked: event.target.checked } : item))} />{t("Expense", "Expense")}</label>
            <label className="text-xs flex items-center gap-2"><input type="checkbox" checked={row.equipment} onChange={(event) => setCategories((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, equipment: event.target.checked } : item))} />{t("Equipment", "Equip")}</label>
            <label className="text-xs flex items-center gap-2"><input type="checkbox" checked={row.active} onChange={(event) => setCategories((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, active: event.target.checked } : item))} />{t("Active", "On")}</label>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-col-reverse sm:flex-row sm:justify-between gap-2">
        <button
          type="button"
          onClick={() => setCategories((prev) => [...prev, { id: `dpc-${Date.now()}`, name: "", stockTracked: false, expenseTracked: true, equipment: false, active: true, sortOrder: prev.length + 1 }])}
          className="h-11 md:h-10 px-3 rounded-lg border border-border text-sm w-full sm:w-auto"
        >
          {t("Add category", "Add")}
        </button>
        <button
          type="button"
          onClick={() =>
            onSave({
              ...settings,
              requireApproval,
              approverRoles: approverRoles.split(",").map((row) => row.trim()).filter(Boolean),
              categories: categories.map((row, index) => ({ ...row, sortOrder: index + 1 })),
              updatedAt: new Date().toISOString(),
            })
          }
          className="h-11 md:h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold w-full sm:w-auto"
        >
          {t("Save setup", "Save")}
        </button>
      </div>
    </Card>
  );
}

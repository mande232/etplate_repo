import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";

import { Card, Chip, PageHeader, Stat } from "@/components/ui-kit";
import { useAuth } from "@/lib/auth-context";
import { formatDashboardMoney, MoneyVisibilityToggle, useHideMoney } from "@/lib/dashboard-privacy";
import {
  isSupplierLoanFunding,
  summarizePettyCashWithSales,
  useDailyPurchasesModule,
  type DailyPurchaseStatus,
} from "@/lib/daily-purchases";
import { useLang } from "@/lib/lang-context";
import { resolveUserAssignedLocations } from "@/lib/inventory-access";
import { dateKey } from "@/lib/sales-analytics";
import { type CentralStockLocation } from "@/lib/stock-management";
import { useStore } from "@/lib/store";

/** Search params for deep links into the purchases page. */
const PURCHASES_SEARCH = { workspace: undefined, tab: undefined } as const;

function greeting(t: (en: string, am: string) => string) {
  const hour = new Date().getHours();
  if (hour < 12) return t("Good morning", "እንደምን አደሩ");
  if (hour < 18) return t("Good afternoon", "እንደምን ዋሉ");
  return t("Good evening", "እንደምን አመሹ");
}

function statusTone(status: DailyPurchaseStatus): "default" | "teff" | "gold" | "destructive" {
  if (status === "Approved") return "teff";
  if (status === "Submitted") return "gold";
  if (status === "Rejected") return "destructive";
  return "default";
}

type Task = {
  id: string;
  icon: keyof typeof Icons;
  tone: "ember" | "gold" | "destructive" | "teff";
  title: string;
  detail: string;
  to: "/app/purchases" | "/app/suppliers";
};

/** Mobile-first home for purchasers: money on hand, today's buying, and what needs doing. */
export function PurchaserDashboard() {
  const { user } = useAuth();
  const lang = useLang();
  const t = (en: string, am: string) => (lang === "am" ? am : en);
  const { hidden: hideMoney, toggle: toggleHideMoney } = useHideMoney();
  const money = (value: number) => formatDashboardMoney(value, hideMoney);
  const appStore = useStore();
  const purchasesModule = useDailyPurchasesModule();

  const assignedLocations = useMemo(() => (user ? resolveUserAssignedLocations(user) : []), [user]);
  const store: CentralStockLocation =
    user?.assignedStore ??
    (assignedLocations.find((row) => row === "Store 1" || row === "Store 2") as
      | CentralStockLocation
      | undefined) ??
    "Store 1";
  const today = dateKey();

  const storePurchases = useMemo(
    () => purchasesModule.purchases.filter((row) => row.destinationStore === store),
    [purchasesModule.purchases, store],
  );
  const pettyCash = useMemo(
    () =>
      summarizePettyCashWithSales(
        purchasesModule.pettyCashFunds.filter((fund) => fund.destinationStore === store),
        appStore.payments,
        storePurchases,
      ),
    [purchasesModule.pettyCashFunds, appStore.payments, storePurchases, store],
  );
  const openLoans = useMemo(
    () =>
      purchasesModule.advances.filter(
        (row) =>
          row.destinationStore === store &&
          Boolean(row.supplierName) &&
          row.status !== "Closed" &&
          row.remainingBalance > 0,
      ),
    [purchasesModule.advances, store],
  );
  const owed = openLoans.reduce((sum, row) => sum + row.remainingBalance, 0);

  const todayPurchases = useMemo(
    () =>
      storePurchases
        .filter((row) => row.purchaseDate === today && row.status !== "Rejected")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [storePurchases, today],
  );
  const todayPurchaseTotal = todayPurchases.reduce((sum, row) => sum + row.subtotal, 0);
  const waitingApproval = storePurchases.filter((row) => row.status === "Submitted");

  const tasks: Task[] = [];
  for (const row of storePurchases.filter((doc) => doc.status === "Rejected")) {
    tasks.push({
      id: row.id,
      icon: "CircleAlert",
      tone: "destructive",
      title: `${t("Fix rejected purchase", "ውድቅ የተደረገ ግዢ አስተካክል")} ${row.documentNumber}`,
      detail: row.rejectionReason ?? "",
      to: "/app/purchases",
    });
  }
  for (const row of storePurchases.filter((doc) => doc.status === "Draft")) {
    tasks.push({
      id: row.id,
      icon: "FilePen",
      tone: "gold",
      title: `${t("Finish draft purchase", "ረቂቅ ግዢ ጨርስ")} ${row.documentNumber}`,
      detail: money(row.subtotal),
      to: "/app/purchases",
    });
  }

  if (!user) return null;

  const quickLinks: Array<{
    key: string;
    to: "/app/purchases" | "/app/suppliers";
    icon: keyof typeof Icons;
    label: string;
    badge?: number;
    tone?: "ember";
  }> = [
    { key: "new", to: "/app/purchases", icon: "ShoppingCart", label: t("New purchase", "አዲስ ግዢ"), tone: "ember" },
    {
      key: "approval",
      to: "/app/purchases",
      icon: "Hourglass",
      label: t("Waiting approval", "ማረጋገጫ በመጠባበቅ"),
      badge: waitingApproval.length,
    },
    {
      key: "loans",
      to: "/app/purchases",
      icon: "HandCoins",
      label: t("Supplier loans", "የአቅራቢ ብድር"),
      badge: openLoans.length,
    },
    { key: "suppliers", to: "/app/suppliers", icon: "Truck", label: t("Suppliers", "አቅራቢዎች") },
  ];

  return (
    <div className="min-w-0 space-y-3 pb-6">
      <PageHeader
        title={`${greeting(t)}, ${user.name.split(" ")[0]}`}
        subtitle={store}
        action={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
            <MoneyVisibilityToggle hidden={hideMoney} onToggle={toggleHideMoney} t={t} />
            <Link
              to="/app/purchases"
              search={PURCHASES_SEARCH}
              className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-ember px-3 text-sm font-medium text-ember-foreground shadow-[var(--shadow-glow)] sm:w-auto"
            >
              <Icons.PlusCircle className="size-4" />
              {t("New purchase", "አዲስ ግዢ")}
            </Link>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        <Stat
          label={t("Petty cash available", "ያለ ጥቃቅን ገንዘብ")}
          value={money(pettyCash.availableTotal)}
          tone={pettyCash.availableTotal < 0 ? "destructive" : "ember"}
          icon="Banknote"
          hint={`${t("Cash sales", "የጥሬ ሽያጭ")} +${money(pettyCash.salesTotal)}`}
          to="/app/purchases"
          search={PURCHASES_SEARCH}
        />
        <Stat
          label={t("Purchases today", "የዛሬ ግዢ")}
          value={money(todayPurchaseTotal)}
          icon="ShoppingBag"
          hint={`${todayPurchases.length} ${t("purchases", "ግዢዎች")}`}
          to="/app/purchases"
          search={PURCHASES_SEARCH}
        />
        <Stat
          label={t("Waiting approval", "ማረጋገጫ በመጠባበቅ")}
          value={String(waitingApproval.length)}
          tone={waitingApproval.length > 0 ? "gold" : "default"}
          icon="Hourglass"
          hint={money(waitingApproval.reduce((sum, row) => sum + row.subtotal, 0))}
          to="/app/purchases"
          search={PURCHASES_SEARCH}
        />
        <Stat
          label={t("Owed to suppliers", "ለአቅራቢ ዕዳ")}
          value={money(owed)}
          tone={owed > 0 ? "gold" : "default"}
          icon="HandCoins"
          hint={`${openLoans.length} ${t("open loans", "ክፍት ብድር")}`}
          to="/app/purchases"
          search={PURCHASES_SEARCH}
        />
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold">{t("Quick access", "ፈጣን መዳረሻ")}</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {quickLinks.map((link) => {
            const Icon = Icons[link.icon] as typeof Icons.Circle;
            return (
              <Link
                key={link.key}
                to={link.to}
                search={link.to === "/app/purchases" ? PURCHASES_SEARCH : undefined}
                className={`relative flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-center transition hover:bg-surface-2 sm:min-h-[4.5rem] ${
                  link.tone === "ember" ? "border-ember/30 bg-ember/10 text-ember" : "border-border bg-card"
                }`}
              >
                {link.badge ? (
                  <span className="absolute right-1.5 top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ember px-1.5 text-[10px] font-semibold text-ember-foreground">
                    {link.badge}
                  </span>
                ) : null}
                <Icon className="size-4 sm:size-5" />
                <span className="text-[11px] font-medium leading-tight sm:text-xs">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
        {/* Needs attention */}
        <Card className="!p-0 overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-4">
            <h2 className="font-display text-base font-semibold">{t("To do", "የሚሰሩ")}</h2>
            <Chip tone={tasks.length > 0 ? "ember" : "teff"}>{tasks.length}</Chip>
          </div>
          {tasks.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground sm:px-4">
              {t("All caught up.", "ሁሉም ተጠናቋል።")}
            </div>
          ) : (
            <div className="divide-y divide-border">
              {tasks.slice(0, 8).map((task) => {
                const Icon = Icons[task.icon] as typeof Icons.Circle;
                const toneClass =
                  task.tone === "destructive"
                    ? "bg-destructive/10 text-destructive"
                    : task.tone === "gold"
                      ? "bg-gold/20 text-gold-foreground"
                      : task.tone === "teff"
                        ? "bg-teff/10 text-teff"
                        : "bg-ember/10 text-ember";
                return (
                  <Link
                    key={task.id}
                    to={task.to}
                    search={task.to === "/app/purchases" ? PURCHASES_SEARCH : undefined}
                    className="flex items-center gap-3 px-3 py-3 transition hover:opacity-90 sm:px-4"
                  >
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${toneClass}`}>
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{task.title}</span>
                      {task.detail ? (
                        <span className="mt-0.5 block truncate text-xs text-muted-foreground">{task.detail}</span>
                      ) : null}
                    </span>
                    <Icons.ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
          )}
        </Card>

        {/* Today's purchases */}
        <Card className="!p-0 overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-4">
            <div>
              <h2 className="font-display text-base font-semibold">{t("Today's purchases", "የዛሬ ግዢዎች")}</h2>
              <div className="mt-0.5 text-xs text-muted-foreground">
                {todayPurchases.length} · {money(todayPurchaseTotal)}
              </div>
            </div>
            <Link
              to="/app/purchases"
              search={PURCHASES_SEARCH}
              className="text-xs font-medium text-ember hover:underline"
            >
              {t("See all", "ሁሉንም እይ")}
            </Link>
          </div>
          {todayPurchases.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground sm:px-4">
              {t("Nothing bought yet today.", "ዛሬ ምንም አልተገዛም።")}
            </div>
          ) : (
            <div className="divide-y divide-border">
              {todayPurchases.slice(0, 6).map((row) => {
                const loan = isSupplierLoanFunding(row.fundingSource);
                return (
                  <Link
                    key={row.id}
                    to="/app/purchases"
                    search={PURCHASES_SEARCH}
                    className="flex items-center gap-3 px-3 py-3 transition hover:opacity-90 sm:px-4"
                  >
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2">
                      <Icons.ShoppingBag className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate font-mono text-sm font-semibold">{row.documentNumber}</span>
                        <Chip tone={statusTone(row.status)}>{row.status}</Chip>
                        {loan ? <Chip tone="gold">{t("Supplier loan", "የአቅራቢ ብድር")}</Chip> : null}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-muted-foreground">
                        {row.lines.map((line) => line.itemName).join(", ")}
                        {loan
                          ? row.supplierName
                            ? ` · ${row.supplierName}`
                            : ""
                          : ` · ${row.paymentMethod}`}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-sm font-semibold">{money(row.subtotal)}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

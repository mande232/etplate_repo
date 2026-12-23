import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { MenuItem } from "@/lib/demo-data";
import { useT } from "@/lib/i18n";
import { planPosStockIntegration } from "@/lib/pos-stock-integration";
import type { StockLocationBalance, StockManagedItem } from "@/lib/stock-management";
import {
  isPosMenuStockDisconnected,
  loadSystemSettings,
  saveSystemSettings,
} from "@/lib/system-settings";
import { showError, showSuccess } from "@/lib/toast";

type Props = {
  menuItems: MenuItem[];
  stockItems: StockManagedItem[];
  balances: StockLocationBalance[];
  saveStockItem: (item: StockManagedItem) => void;
  /** Saves the re-linked menu items (bulk) and updates the store. */
  saveMenuLinks: (items: MenuItem[]) => Promise<void>;
};

/**
 * "Integrate with POS": links every menu item to a stock item (creating the
 * missing ones) and switches POS stock deduction on, in one step.
 */
export function PosStockIntegrationButton({
  menuItems,
  stockItems,
  balances,
  saveStockItem,
  saveMenuLinks,
}: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [, setConnectedTick] = useState(0);

  const plan = useMemo(
    () => planPosStockIntegration(menuItems, stockItems, balances),
    [menuItems, stockItems, balances],
  );
  // Read on every render: the setting lives in localStorage, and connectedTick
  // re-renders after this button switches it on.
  const disconnected = isPosMenuStockDisconnected();
  const integrated = !disconnected && plan.create.length === 0 && plan.link.length === 0;

  async function apply() {
    setBusy(true);
    try {
      for (const item of plan.create) saveStockItem(item);
      if (plan.link.length > 0) await saveMenuLinks(plan.link);
      const settings = loadSystemSettings();
      if (settings.pos.disconnectPosMenuFromStock) {
        saveSystemSettings(
          { ...settings, pos: { ...settings.pos, disconnectPosMenuFromStock: false } },
          { pos: { disconnectPosMenuFromStock: false } },
        );
      }
      setConnectedTick((n) => n + 1);
      showSuccess(
        t(
          `POS connected to stock: ${plan.link.length} menu items linked, ${plan.create.length} stock items created.`,
          `POS ከክምችት ጋር ተገናኝቷል፡ ${plan.link.length} የምናሌ ዕቃዎች ተያይዘዋል፣ ${plan.create.length} የክምችት ዕቃዎች ተፈጥረዋል።`,
        ),
      );
      setOpen(false);
    } catch (error) {
      showError(
        `${t("POS integration failed", "POS ውህደት አልተሳካም")}: ${error instanceof Error ? error.message : String(error)}`,
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title={t(
          "Link the menu to stock so POS sales deduct stock",
          "የPOS ሽያጭ ክምችት እንዲቀንስ ምናሌውን ከክምችት ጋር ያገናኙ",
        )}
        className={
          integrated
            ? "h-10 px-4 rounded-lg border border-teff/40 bg-teff/10 text-teff text-sm font-medium inline-flex items-center gap-2"
            : "h-10 px-4 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-2 hover:bg-surface-2"
        }
      >
        {integrated ? <Icons.PlugZap className="size-4" /> : <Icons.Plug className="size-4" />}
        {integrated
          ? t("POS integrated", "ከPOS ጋር ተገናኝቷል")
          : t("Integrate with POS", "ከPOS ጋር አገናኝ")}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="surface-card max-w-lg w-full !p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-semibold">
                {t("Integrate stock with POS", "ክምችትን ከPOS ጋር አገናኝ")}
              </h3>
              <button
                onClick={() => setOpen(false)}
                aria-label={t("Close", "ዝጋ")}
                className="size-8 grid place-items-center rounded-lg hover:bg-surface-2"
              >
                <Icons.X className="size-4" />
              </button>
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              {t(
                "Every menu item is linked to a stock item, so each POS sale deducts stock at the station that sells it. Missing stock items are created at 0 in Store 1.",
                "እያንዳንዱ የምናሌ ዕቃ ከክምችት ዕቃ ጋር ይያያዛል፤ የPOS ሽያጭ በሚሸጥበት ጣቢያ ክምችትን ይቀንሳል። የሌሉ የክምችት ዕቃዎች በStore 1 በ0 ይፈጠራሉ።",
              )}
            </p>

            <dl className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <Summary
                label={t("Menu items to link", "የሚያያዙ የምናሌ ዕቃዎች")}
                value={plan.link.length}
              />
              <Summary
                label={t("Stock items to create", "የሚፈጠሩ የክምችት ዕቃዎች")}
                value={plan.create.length}
              />
              <Summary label={t("Already linked", "አስቀድሞ የተያያዙ")} value={plan.alreadyLinked} />
              <Summary
                label={t("POS stock deduction", "የPOS ክምችት ቅነሳ")}
                value={disconnected ? t("Off → On", "ጠፍቷል → በርቷል") : t("On", "በርቷል")}
              />
            </dl>

            {plan.noStockAtSellingPoint.length > 0 ? (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 mb-4 text-sm">
                <div className="font-medium mb-1 flex items-center gap-2">
                  <Icons.TriangleAlert className="size-4" />
                  {t(
                    `${plan.noStockAtSellingPoint.length} items have no stock where they are sold`,
                    `${plan.noStockAtSellingPoint.length} ዕቃዎች በሚሸጡበት ቦታ ክምችት የላቸውም`,
                  )}
                </div>
                <p className="text-muted-foreground mb-2">
                  {t(
                    "Receive or transfer stock to these locations; until then the POS follows your out-of-stock rule (Settings → Inventory).",
                    "ወደ እነዚህ ቦታዎች ክምችት ይቀበሉ ወይም ያስተላልፉ፤ እስከዚያ POS የክምችት-አልቋል ደንብዎን ይከተላል።",
                  )}
                </p>
                <ul className="max-h-32 overflow-y-auto text-xs space-y-0.5">
                  {plan.noStockAtSellingPoint.slice(0, 50).map((row) => (
                    <li key={row.menuItemId}>
                      {row.name} · <span className="text-muted-foreground">{row.location}</span>
                    </li>
                  ))}
                  {plan.noStockAtSellingPoint.length > 50 ? <li>…</li> : null}
                </ul>
              </div>
            ) : null}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="h-10 px-4 rounded-lg border border-border bg-card text-sm hover:bg-surface-2"
              >
                {t("Cancel", "ሰርዝ")}
              </button>
              <button
                onClick={() => void apply()}
                disabled={busy}
                className="h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60"
              >
                {busy ? (
                  <Icons.Loader2 className="size-4 animate-spin" />
                ) : (
                  <Icons.PlugZap className="size-4" />
                )}
                {integrated ? t("Re-sync", "እንደገና አመሳስል") : t("Integrate now", "አሁን አገናኝ")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function Summary({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 p-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-display text-lg font-semibold mt-0.5">{value}</dd>
    </div>
  );
}

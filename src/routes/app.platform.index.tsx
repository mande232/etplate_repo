import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, PageHeader, Stat } from "@/components/ui-kit";
import {
  errorText,
  Loading,
  LoadError,
  primaryButtonClass,
  type Restaurant,
  StatusPill,
  timeAgo,
  useT,
} from "@/components/platform/shared";
import { api } from "@/lib/backend/http";
import { BRAND_NAME } from "@/lib/brand";
import { formatETB } from "@/lib/ethiopic";

export const Route = createFileRoute("/app/platform/")({ component: PlatformOverview });

type Overview = {
  totals: {
    restaurants: number;
    active: number;
    suspended: number;
    newLast30Days: number;
    staff: number;
    openOrders: number;
    ordersLast30Days: number;
    paymentsLast30Days: number;
  };
  daily: { date: string; orders: number; payments: number }[];
  topRestaurants: Restaurant[];
  quietRestaurants: Restaurant[];
};

// Recharts can't read CSS vars; same ember as the restaurant dashboard.
const CHART_EMBER = "#b84a2a";

function PlatformOverview() {
  const t = useT();
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [metric, setMetric] = useState<"payments" | "orders">("payments");

  const load = useCallback(async () => {
    try {
      setData(await api<Overview>("/platform/overview"));
      setError("");
    } catch (e) {
      setError(errorText(e, "Could not load the overview."));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const header = (
    <PageHeader
      title={t("Overview", "አጠቃላይ እይታ")}
      subtitle={t(
        `How ${BRAND_NAME} is doing across every restaurant`,
        `${BRAND_NAME} በሁሉም ምግብ ቤቶች`,
      )}
      action={
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="h-10 px-3 rounded-lg border border-border bg-card text-sm inline-flex items-center gap-2 hover:bg-surface-2"
            title={t("Refresh", "አድስ")}
          >
            <Icons.RefreshCw className="size-4" />
          </button>
          <Link
            to="/app/platform/restaurants"
            search={{ new: true }}
            className={primaryButtonClass}
          >
            <Icons.Plus className="size-4" /> {t("New restaurant", "አዲስ ምግብ ቤት")}
          </Link>
        </div>
      }
    />
  );

  if (error)
    return (
      <div className="space-y-4">
        {header}
        <LoadError message={error} onRetry={() => void load()} />
      </div>
    );
  if (!data)
    return (
      <div className="space-y-4">
        {header}
        <Loading />
      </div>
    );

  const { totals } = data;
  const chartData = data.daily.map((d) => ({
    ...d,
    label: new Date(`${d.date}T00:00:00`).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
  }));
  const hasActivity = data.daily.some((d) => d.orders > 0 || d.payments > 0);

  return (
    <div className="space-y-4">
      {header}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat
          label={t("Restaurants", "ምግብ ቤቶች")}
          value={String(totals.restaurants)}
          hint={t(`${totals.newLast30Days} new in 30 days`, `በ30 ቀን ${totals.newLast30Days} አዲስ`)}
          icon="Store"
          tone="ember"
          to="/app/platform/restaurants"
        />
        <Stat
          label={t("Active / suspended", "ንቁ / የታገዱ")}
          value={`${totals.active} / ${totals.suspended}`}
          icon="CircleCheck"
          tone="teff"
          to="/app/platform/restaurants"
        />
        <Stat
          label={t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን")}
          value={formatETB(totals.paymentsLast30Days)}
          hint={t(`${totals.ordersLast30Days} orders`, `${totals.ordersLast30Days} ትዕዛዞች`)}
          icon="Banknote"
          tone="gold"
        />
        <Stat
          label={t("Open orders now", "አሁን ክፍት ትዕዛዞች")}
          value={String(totals.openOrders)}
          hint={t(`${totals.staff} staff accounts`, `${totals.staff} የሰራተኛ መለያዎች`)}
          icon="Receipt"
        />
      </div>

      <Card>
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="font-display text-base font-semibold">
            {metric === "payments"
              ? t("Payments per day", "ክፍያዎች በቀን")
              : t("Orders per day", "ትዕዛዞች በቀን")}
            <span className="ml-2 text-xs font-normal text-muted-foreground">
              {t("last 30 days", "ያለፉት 30 ቀናት")}
            </span>
          </h2>
          <div
            className="flex rounded-lg border border-border p-0.5 text-xs"
            role="group"
            aria-label={t("Metric", "መለኪያ")}
          >
            {(["payments", "orders"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={metric === m}
                onClick={() => setMetric(m)}
                className={`h-7 px-2.5 rounded-md font-medium ${
                  metric === m
                    ? "bg-ember text-ember-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "payments" ? t("Payments", "ክፍያዎች") : t("Orders", "ትዕዛዞች")}
              </button>
            ))}
          </div>
        </div>
        {hasActivity ? (
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
                barCategoryGap={2}
              >
                <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                  minTickGap={24}
                  tick={{ fontSize: 11, fill: "currentColor", opacity: 0.6 }}
                />
                <YAxis
                  width={metric === "payments" ? 64 : 32}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "currentColor", opacity: 0.6 }}
                  tickFormatter={(v: number) =>
                    metric === "payments" && v >= 1000 ? `${Math.round(v / 1000)}k` : String(v)
                  }
                />
                <Tooltip
                  cursor={{ fill: "currentColor", fillOpacity: 0.06 }}
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                    color: "var(--foreground)",
                  }}
                  formatter={(v: number) =>
                    metric === "payments"
                      ? [formatETB(v), t("Payments", "ክፍያዎች")]
                      : [v, t("Orders", "ትዕዛዞች")]
                  }
                />
                <Bar dataKey={metric} fill={CHART_EMBER} radius={[4, 4, 0, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-32 grid place-items-center text-sm text-muted-foreground">
            {t("No orders or payments in the last 30 days.", "ባለፉት 30 ቀናት ትዕዛዝ ወይም ክፍያ የለም።")}
          </div>
        )}
      </Card>

      <div className="grid lg:grid-cols-2 gap-4">
        <RestaurantList
          title={t("Busiest restaurants", "በጣም ስራ የበዛባቸው")}
          hint={t("By payments, last 30 days", "በክፍያ፣ ያለፉት 30 ቀናት")}
          empty={t("No activity yet.", "እስካሁን እንቅስቃሴ የለም።")}
          rows={data.topRestaurants}
          right={(r) => (
            <div className="text-right">
              <div className="font-mono text-sm">{formatETB(r.paymentsLast30Days)}</div>
              <div className="text-[11px] text-muted-foreground">
                {r.ordersLast30Days} {t("orders", "ትዕዛዞች")}
              </div>
            </div>
          )}
        />
        <RestaurantList
          title={t("Gone quiet", "ዝም ያሉ")}
          hint={t("Active, but no order for 14 days or more", "ንቁ፣ ግን ለ14 ቀናት ትዕዛዝ የሌላቸው")}
          empty={t(
            "Every active restaurant took an order recently.",
            "ሁሉም ንቁ ምግብ ቤቶች በቅርቡ ትዕዛዝ ወስደዋል።",
          )}
          rows={data.quietRestaurants}
          right={(r) => (
            <div className="text-right text-xs text-muted-foreground">
              {t("Last order", "የመጨረሻ ትዕዛዝ")}
              <div className="text-foreground">{timeAgo(r.lastOrderAt, t)}</div>
            </div>
          )}
        />
      </div>
    </div>
  );
}

function RestaurantList({
  title,
  hint,
  empty,
  rows,
  right,
}: {
  title: string;
  hint: string;
  empty: string;
  rows: Restaurant[];
  right: (r: Restaurant) => React.ReactNode;
}) {
  return (
    <Card>
      <h2 className="font-display text-base font-semibold">{title}</h2>
      <p className="text-xs text-muted-foreground mb-2">{hint}</p>
      {rows.length === 0 ? (
        <div className="text-sm text-muted-foreground py-4">{empty}</div>
      ) : (
        <div className="divide-y divide-border">
          {rows.map((r) => (
            <Link
              key={r.id}
              to="/app/platform/restaurants/$id"
              params={{ id: r.id }}
              className="flex items-center gap-3 py-2 -mx-2 px-2 rounded-lg hover:bg-surface-2"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium truncate">{r.name}</span>
                  {!r.active && <StatusPill active={false} />}
                </div>
                <div className="text-xs text-muted-foreground font-mono">{r.slug}</div>
              </div>
              {right(r)}
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}

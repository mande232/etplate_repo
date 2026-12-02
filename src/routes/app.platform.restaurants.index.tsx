import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as Icons from "lucide-react";
import { Card, PageHeader } from "@/components/ui-kit";
import {
  buttonClass,
  codeFromName,
  errorText,
  inputClass,
  Loading,
  LoadError,
  primaryButtonClass,
  type Restaurant,
  signInLink,
  StatusPill,
  timeAgo,
  useT,
} from "@/components/platform/shared";
import { useAuth } from "@/lib/auth-context";
import { api, normalizeTenantSlug } from "@/lib/backend/http";
import { BRAND_NAME } from "@/lib/brand";
import { formatETB } from "@/lib/ethiopic";
import { toast } from "@/lib/toast";
import { RestaurantMode } from "@/components/platform/restaurant-mode";
import type { PlatformSettings } from "@/lib/backend/platform-settings";

type Search = { new?: boolean };

export const Route = createFileRoute("/app/platform/restaurants/")({
  validateSearch: (search: Record<string, unknown>): Search =>
    search.new === true || search.new === "true" ? { new: true } : {},
  component: RestaurantsPage,
});

type StatusFilter = "all" | "active" | "suspended";
type SortKey = "name" | "newest" | "payments" | "lastOrder";

const emptyForm = { name: "", slug: "", adminName: "", adminEmail: "", adminPassword: "" };

function RestaurantsPage() {
  const { user } = useAuth();
  const t = useT();
  const search = Route.useSearch();
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState<Restaurant[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortKey>("name");
  const [creating, setCreating] = useState(Boolean(search.new));
  const [form, setForm] = useState(emptyForm);
  const [codeTouched, setCodeTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [settings, setSettings] = useState<PlatformSettings | null>(null);

  const load = useCallback(async () => {
    try {
      const [{ restaurants: rows }, config] = await Promise.all([
        api<{ restaurants: Restaurant[] }>("/platform/restaurants"),
        api<PlatformSettings>("/platform/settings"),
      ]);
      setRestaurants(rows);
      setSettings(config);
      setLoadError("");
    } catch (error) {
      setLoadError(errorText(error, "Could not load restaurants."));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (search.new) setCreating(true);
  }, [search.new]);

  const counts = useMemo(() => {
    const rows = restaurants ?? [];
    const active = rows.filter((r) => r.active).length;
    return { all: rows.length, active, suspended: rows.length - active };
  }, [restaurants]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = (restaurants ?? []).filter(
      (r) =>
        (status === "all" || (status === "active") === r.active) &&
        (!q || r.name.toLowerCase().includes(q) || r.slug.includes(q)),
    );
    const time = (iso: string | null) => (iso ? Date.parse(iso) : 0);
    return rows.sort((a, b) => {
      if (sort === "newest") return time(b.createdAt) - time(a.createdAt);
      if (sort === "payments") return b.paymentsLast30Days - a.paymentsLast30Days;
      if (sort === "lastOrder") return time(b.lastOrderAt) - time(a.lastOrderAt);
      return a.name.localeCompare(b.name);
    });
  }, [query, restaurants, sort, status]);

  function closeForm() {
    setCreating(false);
    if (search.new) void navigate({ to: "/app/platform/restaurants", search: {}, replace: true });
  }

  async function createRestaurant(e: React.FormEvent) {
    e.preventDefault();
    const slug = normalizeTenantSlug(form.slug);
    if (!slug) {
      toast.error(
        t(
          "The code may only use lowercase letters, digits and dashes.",
          "ኮዱ ትንሽ ፊደላት፣ ቁጥሮች እና ሰረዝ ብቻ።",
        ),
      );
      return;
    }
    setSaving(true);
    try {
      const created = await api<Restaurant>("/platform/restaurants", {
        method: "POST",
        body: {
          slug,
          name: form.name.trim(),
          admin: {
            name: form.adminName.trim(),
            email: form.adminEmail.trim(),
            password: form.adminPassword,
          },
        },
      });
      setRestaurants((prev) => [...(prev ?? []), created]);
      setForm(emptyForm);
      setCodeTouched(false);
      closeForm();
      toast.success(t(`${created.name} is ready`, `${created.name} ዝግጁ ነው`), {
        description: t(
          `Sign-in link: ${signInLink(created.slug)}`,
          `የመግቢያ ሊንክ፡ ${signInLink(created.slug)}`,
        ),
      });
    } catch (error) {
      toast.error(errorText(error, "Could not create the restaurant."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(r: Restaurant) {
    if (
      r.active &&
      !window.confirm(
        t(
          `Suspend ${r.name}? Its staff are signed out at once and cannot sign in, and its guest menu goes offline. Nothing is deleted; you can reactivate it later.`,
          `${r.name} ይታገድ? ሰራተኞቹ ወዲያው ይወጣሉ። ምንም አይሰረዝም፤ በኋላ ማንቃት ይቻላል።`,
        ),
      )
    ) {
      return;
    }
    setBusyId(r.id);
    try {
      const updated = await api<Restaurant>(`/platform/restaurants/${r.id}`, {
        method: "PATCH",
        body: { active: !r.active },
      });
      setRestaurants((prev) => (prev ?? []).map((x) => (x.id === r.id ? updated : x)));
      toast.success(
        r.active
          ? t(`${r.name} suspended`, `${r.name} ታግዷል`)
          : t(`${r.name} reactivated`, `${r.name} ነቅቷል`),
      );
    } catch (error) {
      toast.error(errorText(error, "Could not save the change."));
    } finally {
      setBusyId(null);
    }
  }

  async function copyLink(slug: string) {
    try {
      await navigator.clipboard.writeText(signInLink(slug));
      toast.success(t("Sign-in link copied", "የመግቢያ ሊንክ ተቀድቷል"));
    } catch {
      toast.message(signInLink(slug));
    }
  }

  function exportCsv() {
    const header = [
      "name",
      "code",
      "status",
      "staff",
      "admins",
      "orders_30d",
      "payments_30d",
      "last_order",
      "joined",
    ];
    const quote = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
    const lines = visible.map((r) =>
      [
        r.name,
        r.slug,
        r.active ? "active" : "suspended",
        String(r.staffCount),
        String(r.adminCount),
        String(r.ordersLast30Days),
        r.paymentsLast30Days.toFixed(2),
        r.lastOrderAt ?? "",
        r.createdAt,
      ]
        .map(quote)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `restaurants-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title={t("Restaurants", "ምግብ ቤቶች")}
        subtitle={t(`Every restaurant on ${BRAND_NAME}`, `በ${BRAND_NAME} ላይ ያሉ ሁሉም ምግብ ቤቶች`)}
        action={
          <button
            type="button"
            onClick={() => (creating ? closeForm() : setCreating(true))}
            disabled={!settings?.multiRestaurantEnabled}
            className={primaryButtonClass}
          >
            {creating ? <Icons.X className="size-4" /> : <Icons.Plus className="size-4" />}
            {creating ? t("Cancel", "ሰርዝ") : t("New restaurant", "አዲስ ምግብ ቤት")}
          </button>
        }
      />

      {settings && <RestaurantMode settings={settings} onChange={setSettings} />}

      {creating && settings?.multiRestaurantEnabled && (
        <Card>
          <form onSubmit={createRestaurant} className="grid gap-4">
            <div>
              <div className="font-medium">{t("New restaurant", "አዲስ ምግብ ቤት")}</div>
              <p className="text-sm text-muted-foreground mt-0.5">
                {t(
                  "Creates the restaurant and its first administrator. The administrator signs in with this code and password, then sets up menu, tables and staff.",
                  "ምግብ ቤቱን እና የመጀመሪያ አስተዳዳሪውን ይፈጥራል።",
                )}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="grid gap-1.5 text-sm">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Restaurant name", "የምግብ ቤት ስም")}
                </span>
                <input
                  required
                  autoFocus
                  className={inputClass}
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      name: e.target.value,
                      slug: codeTouched ? f.slug : codeFromName(e.target.value),
                    }))
                  }
                  placeholder="Addis Grill"
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Restaurant code (sign-in and QR links)", "የምግብ ቤት ኮድ")}
                </span>
                <input
                  required
                  className={`${inputClass} font-mono lowercase`}
                  value={form.slug}
                  onChange={(e) => {
                    setCodeTouched(true);
                    setForm((f) => ({ ...f, slug: e.target.value.toLowerCase() }));
                  }}
                  placeholder="addis-grill"
                  autoCapitalize="none"
                  spellCheck={false}
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Administrator name", "የአስተዳዳሪ ስም")}
                </span>
                <input
                  required
                  className={inputClass}
                  value={form.adminName}
                  onChange={(e) => setForm((f) => ({ ...f, adminName: e.target.value }))}
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Administrator email", "የአስተዳዳሪ ኢሜይል")}
                </span>
                <input
                  required
                  type="email"
                  className={inputClass}
                  value={form.adminEmail}
                  onChange={(e) => setForm((f) => ({ ...f, adminEmail: e.target.value }))}
                />
              </label>
              <label className="grid gap-1.5 text-sm sm:col-span-2">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Administrator password (min 8 characters)", "የአስተዳዳሪ የይለፍ ቃል (ቢያንስ 8)")}
                </span>
                <input
                  required
                  minLength={8}
                  type="password"
                  autoComplete="new-password"
                  className={inputClass}
                  value={form.adminPassword}
                  onChange={(e) => setForm((f) => ({ ...f, adminPassword: e.target.value }))}
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={saving} className={primaryButtonClass}>
                {saving ? (
                  <Icons.Loader2 className="size-4 animate-spin" />
                ) : (
                  <Icons.Store className="size-4" />
                )}
                {t("Create restaurant", "ምግብ ቤት ፍጠር")}
              </button>
            </div>
          </form>
        </Card>
      )}

      <div className="flex flex-col md:flex-row md:items-center gap-2">
        <div className="relative md:max-w-xs flex-1">
          <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            className={`${inputClass} pl-9`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search by name or code", "በስም ወይም በኮድ ይፈልጉ")}
            aria-label={t("Search restaurants", "ምግብ ቤቶችን ይፈልጉ")}
          />
        </div>
        <div
          className="flex rounded-lg border border-border bg-card p-0.5 text-xs w-fit"
          role="group"
          aria-label={t("Status", "ሁኔታ")}
        >
          {(
            [
              ["all", t("All", "ሁሉም")],
              ["active", t("Active", "ንቁ")],
              ["suspended", t("Suspended", "የታገዱ")],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={status === key}
              onClick={() => setStatus(key)}
              className={`h-8 px-3 rounded-md font-medium ${
                status === key
                  ? "bg-ember text-ember-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label} <span className="opacity-70">{counts[key]}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground md:ml-auto">
          {t("Sort", "ደርድር")}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-9 rounded-lg border border-border bg-card px-2 text-sm text-foreground"
          >
            <option value="name">{t("Name", "ስም")}</option>
            <option value="newest">{t("Newest", "አዲስ")}</option>
            <option value="payments">{t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን")}</option>
            <option value="lastOrder">{t("Last order", "የመጨረሻ ትዕዛዝ")}</option>
          </select>
        </label>
        <button
          type="button"
          onClick={exportCsv}
          disabled={!visible.length}
          className={buttonClass}
        >
          <Icons.Download className="size-3.5" /> CSV
        </button>
      </div>

      {loadError && <LoadError message={loadError} onRetry={() => void load()} />}

      {restaurants === null && !loadError ? (
        <Loading>{t("Loading restaurants…", "በመጫን ላይ…")}</Loading>
      ) : (
        <div className="grid gap-3">
          {visible.map((r) => {
            const own = r.slug === user?.tenantSlug;
            return (
              <Card key={r.id} className={r.active ? "" : "opacity-75"}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link
                        to="/app/platform/restaurants/$id"
                        params={{ id: r.id }}
                        className="font-semibold hover:underline underline-offset-2"
                      >
                        {r.name}
                      </Link>
                      <StatusPill active={r.active} />
                      {own && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                          {t("Your restaurant", "የእርስዎ ምግብ ቤት")}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                      <span className="font-mono">{r.slug}</span>
                      <span>
                        {r.staffCount} {t("staff", "ሰራተኞች")} · {r.adminCount}{" "}
                        {t("admins", "አስተዳዳሪዎች")}
                      </span>
                      <span>
                        {t("30 days", "30 ቀን")}: {r.ordersLast30Days} {t("orders", "ትዕዛዞች")} ·{" "}
                        {formatETB(r.paymentsLast30Days)}
                      </span>
                      <span>
                        {t("Last order", "የመጨረሻ ትዕዛዝ")}:{" "}
                        {r.lastOrderAt ? timeAgo(r.lastOrderAt, t) : t("none yet", "እስካሁን የለም")}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to="/app/platform/restaurants/$id"
                      params={{ id: r.id }}
                      className={buttonClass}
                    >
                      <Icons.PanelRightOpen className="size-3.5" /> {t("Manage", "አስተዳድር")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => void copyLink(r.slug)}
                      className={buttonClass}
                    >
                      <Icons.Link className="size-3.5" /> {t("Sign-in link", "የመግቢያ ሊንክ")}
                    </button>
                    {!own && (
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => void toggleActive(r)}
                        className={`h-9 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 disabled:opacity-50 ${
                          r.active
                            ? "border border-destructive/30 text-destructive hover:bg-destructive/5"
                            : "bg-teff text-teff-foreground hover:opacity-90"
                        }`}
                      >
                        {r.active ? (
                          <Icons.CirclePause className="size-3.5" />
                        ) : (
                          <Icons.CirclePlay className="size-3.5" />
                        )}
                        {r.active ? t("Suspend", "አግድ") : t("Reactivate", "አንቃ")}
                      </button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
          {restaurants && visible.length === 0 && (
            <div className="text-sm text-muted-foreground">
              {t("No restaurants match.", "ምንም አልተገኘም።")}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

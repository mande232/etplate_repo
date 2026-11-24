import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as Icons from "lucide-react";
import { Card, PageHeader, Stat } from "@/components/ui-kit";
import { useAuth } from "@/lib/auth-context";
import { api, ApiError, normalizeTenantSlug } from "@/lib/backend/http";
import { BRAND_NAME } from "@/lib/brand";
import { formatDateTime } from "@/lib/date-time";
import { formatETB } from "@/lib/ethiopic";
import { useLang } from "@/lib/lang-context";
import { toast } from "@/lib/toast";

/** Platform administration: every restaurant hosted on this EthioPlate install. */
export const Route = createFileRoute("/app/platform")({ component: PlatformPage });

type Restaurant = {
  id: string;
  slug: string;
  name: string;
  active: boolean;
  createdAt: string;
  staffCount: number;
  adminCount: number;
  lastOrderAt: string | null;
};

const emptyForm = { name: "", slug: "", adminName: "", adminEmail: "", adminPassword: "" };

/** "Addis Grill & Lounge" → "addis-grill-lounge" */
function codeFromName(name: string) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

const errorText = (error: unknown, fallback: string) =>
  error instanceof ApiError ? error.message : error instanceof Error ? error.message : fallback;

const inputClass =
  "w-full h-10 px-3 rounded-lg border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50";

function PlatformPage() {
  const { user } = useAuth();
  const lang = useLang();
  const t = (en: string, am: string) => (lang === "am" ? am : en);

  const [restaurants, setRestaurants] = useState<Restaurant[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [codeTouched, setCodeTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<{ id: string; name: string } | null>(null);
  const [addingAdmin, setAddingAdmin] = useState<{ id: string; name: string; email: string; password: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const { restaurants: rows } = await api<{ restaurants: Restaurant[] }>("/platform/restaurants");
      setRestaurants(rows);
      setLoadError("");
    } catch (error) {
      setLoadError(errorText(error, "Could not load restaurants."));
    }
  }, []);

  useEffect(() => {
    if (user?.platformAdmin) void load();
  }, [load, user?.platformAdmin]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (restaurants ?? []).filter(
      (r) => !q || r.name.toLowerCase().includes(q) || r.slug.includes(q),
    );
  }, [query, restaurants]);

  if (!user?.platformAdmin) {
    return (
      <Card className="max-w-lg">
        <div className="flex items-start gap-3">
          <Icons.ShieldOff className="size-5 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <div className="font-medium">{t("Platform administrators only", "ለመድረክ አስተዳዳሪዎች ብቻ")}</div>
            <p className="text-sm text-muted-foreground mt-1">
              {t(
                "This page manages every restaurant on the platform. Ask the platform owner for access.",
                "ይህ ገጽ በመድረኩ ያሉትን ምግብ ቤቶች ያስተዳድራል።",
              )}
            </p>
          </div>
        </div>
      </Card>
    );
  }

  const total = restaurants?.length ?? 0;
  const active = restaurants?.filter((r) => r.active).length ?? 0;
  const staff = restaurants?.reduce((sum, r) => sum + r.staffCount, 0) ?? 0;
  const signInLink = (slug: string) => `${window.location.origin}/r/${slug}`;

  async function createRestaurant(e: React.FormEvent) {
    e.preventDefault();
    const slug = normalizeTenantSlug(form.slug);
    if (!slug) {
      toast.error(t("The code may only use lowercase letters, digits and dashes.", "ኮዱ ትንሽ ፊደላት፣ ቁጥሮች እና ሰረዝ ብቻ።"));
      return;
    }
    setSaving(true);
    try {
      const created = await api<Restaurant>("/platform/restaurants", {
        method: "POST",
        body: {
          slug,
          name: form.name.trim(),
          admin: { name: form.adminName.trim(), email: form.adminEmail.trim(), password: form.adminPassword },
        },
      });
      setRestaurants((prev) => [...(prev ?? []), created]);
      setForm(emptyForm);
      setCodeTouched(false);
      setCreating(false);
      toast.success(t(`${created.name} is ready`, `${created.name} ዝግጁ ነው`), {
        description: t(`Sign-in link: ${signInLink(created.slug)}`, `የመግቢያ ሊንክ፡ ${signInLink(created.slug)}`),
      });
    } catch (error) {
      toast.error(errorText(error, "Could not create the restaurant."));
    } finally {
      setSaving(false);
    }
  }

  async function patch(id: string, body: { name?: string; active?: boolean }) {
    setBusyId(id);
    try {
      const updated = await api<Restaurant>(`/platform/restaurants/${id}`, { method: "PATCH", body });
      setRestaurants((prev) => (prev ?? []).map((r) => (r.id === id ? updated : r)));
      return true;
    } catch (error) {
      toast.error(errorText(error, "Could not save the change."));
      return false;
    } finally {
      setBusyId(null);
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
    if (await patch(r.id, { active: !r.active })) {
      toast.success(r.active ? t(`${r.name} suspended`, `${r.name} ታግዷል`) : t(`${r.name} reactivated`, `${r.name} ነቅቷል`));
    }
  }

  async function saveRename(e: React.FormEvent) {
    e.preventDefault();
    if (!renaming?.name.trim()) return;
    if (await patch(renaming.id, { name: renaming.name.trim() })) setRenaming(null);
  }

  async function saveAdmin(e: React.FormEvent) {
    e.preventDefault();
    if (!addingAdmin) return;
    setBusyId(addingAdmin.id);
    try {
      await api(`/platform/restaurants/${addingAdmin.id}/admins`, {
        method: "POST",
        body: { name: addingAdmin.name.trim(), email: addingAdmin.email.trim(), password: addingAdmin.password },
      });
      toast.success(t(`Administrator ${addingAdmin.email} added`, `አስተዳዳሪ ${addingAdmin.email} ታክሏል`));
      setAddingAdmin(null);
      await load();
    } catch (error) {
      toast.error(errorText(error, "Could not add the administrator."));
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

  return (
    <div className="space-y-4">
      <PageHeader
        title={t("Restaurants", "ምግብ ቤቶች")}
        subtitle={t(`Every restaurant on ${BRAND_NAME}`, `በ${BRAND_NAME} ላይ ያሉ ሁሉም ምግብ ቤቶች`)}
        action={
          <button
            type="button"
            onClick={() => setCreating((v) => !v)}
            className="h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2 hover:opacity-90"
          >
            {creating ? <Icons.X className="size-4" /> : <Icons.Plus className="size-4" />}
            {creating ? t("Cancel", "ሰርዝ") : t("New restaurant", "አዲስ ምግብ ቤት")}
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat label={t("Restaurants", "ምግብ ቤቶች")} value={String(total)} icon="Store" tone="ember" />
        <Stat label={t("Active", "ንቁ")} value={String(active)} icon="CircleCheck" tone="teff" />
        <Stat label={t("Suspended", "የታገዱ")} value={String(total - active)} icon="CirclePause" tone="destructive" />
        <Stat label={t("Staff accounts", "የሰራተኛ መለያዎች")} value={String(staff)} icon="Users" tone="gold" />
      </div>

      {creating && (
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
                <span className="text-xs font-medium text-muted-foreground">{t("Restaurant name", "የምግብ ቤት ስም")}</span>
                <input
                  required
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
                <span className="text-xs font-medium text-muted-foreground">{t("Administrator name", "የአስተዳዳሪ ስም")}</span>
                <input
                  required
                  className={inputClass}
                  value={form.adminName}
                  onChange={(e) => setForm((f) => ({ ...f, adminName: e.target.value }))}
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span className="text-xs font-medium text-muted-foreground">{t("Administrator email", "የአስተዳዳሪ ኢሜይል")}</span>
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
              <button
                type="submit"
                disabled={saving}
                className="h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2 disabled:opacity-50"
              >
                {saving ? <Icons.Loader2 className="size-4 animate-spin" /> : <Icons.Store className="size-4" />}
                {t("Create restaurant", "ምግብ ቤት ፍጠር")}
              </button>
            </div>
          </form>
        </Card>
      )}

      <div className="relative max-w-sm">
        <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          className={`${inputClass} pl-9`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Search by name or code", "በስም ወይም በኮድ ይፈልጉ")}
        />
      </div>

      {loadError && (
        <Card className="border-destructive/30 text-sm text-destructive flex items-center justify-between gap-3">
          <span>{loadError}</span>
          <button type="button" onClick={() => void load()} className="underline">
            {t("Retry", "እንደገና")}
          </button>
        </Card>
      )}

      {restaurants === null && !loadError ? (
        <div className="text-sm text-muted-foreground flex items-center gap-2">
          <Icons.Loader2 className="size-4 animate-spin" /> {t("Loading restaurants…", "በመጫን ላይ…")}
        </div>
      ) : (
        <div className="grid gap-3">
          {visible.map((r) => {
            const own = r.slug === user.tenantSlug;
            const busy = busyId === r.id;
            return (
              <Card key={r.id} className={r.active ? "" : "opacity-75"}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                  <div className="min-w-0 flex-1">
                    {renaming?.id === r.id ? (
                      <form onSubmit={saveRename} className="flex gap-2 max-w-md">
                        <input
                          autoFocus
                          className={inputClass}
                          value={renaming.name}
                          onChange={(e) => setRenaming({ id: r.id, name: e.target.value })}
                        />
                        <button type="submit" disabled={busy} className="h-10 px-3 rounded-lg bg-ember text-ember-foreground text-sm">
                          {t("Save", "አስቀምጥ")}
                        </button>
                        <button type="button" onClick={() => setRenaming(null)} className="h-10 px-3 rounded-lg border border-border text-sm">
                          {t("Cancel", "ሰርዝ")}
                        </button>
                      </form>
                    ) : (
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold">{r.name}</span>
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                            r.active ? "bg-teff/10 text-teff" : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {r.active ? t("Active", "ንቁ") : t("Suspended", "ታግዷል")}
                        </span>
                        {own && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                            {t("Your restaurant", "የእርስዎ ምግብ ቤት")}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="mt-1 text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                      <span className="font-mono">{r.slug}</span>
                      <span>
                        {r.staffCount} {t("staff", "ሰራተኞች")} · {r.adminCount} {t("admins", "አስተዳዳሪዎች")}
                      </span>
                      <span>
                        {t("Last order", "የመጨረሻ ትዕዛዝ")}: {r.lastOrderAt ? formatDateTime(r.lastOrderAt) : t("none yet", "እስካሁን የለም")}
                      </span>
                      <span>
                        {t("Joined", "የተቀላቀለበት")}: {formatDateTime(r.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setOpenId(openId === r.id ? null : r.id)}
                      aria-expanded={openId === r.id}
                      className="h-9 px-3 rounded-lg border border-border bg-card text-xs inline-flex items-center gap-1.5 hover:bg-surface-2"
                    >
                      <Icons.ChevronDown className={`size-3.5 transition-transform ${openId === r.id ? "rotate-180" : ""}`} />
                      {t("Details", "ዝርዝር")}
                    </button>
                    <button
                      type="button"
                      onClick={() => void copyLink(r.slug)}
                      className="h-9 px-3 rounded-lg border border-border bg-card text-xs inline-flex items-center gap-1.5 hover:bg-surface-2"
                    >
                      <Icons.Link className="size-3.5" /> {t("Sign-in link", "የመግቢያ ሊንክ")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRenaming({ id: r.id, name: r.name })}
                      className="h-9 px-3 rounded-lg border border-border bg-card text-xs inline-flex items-center gap-1.5 hover:bg-surface-2"
                    >
                      <Icons.Pencil className="size-3.5" /> {t("Rename", "ስም ቀይር")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddingAdmin({ id: r.id, name: "", email: "", password: "" })}
                      className="h-9 px-3 rounded-lg border border-border bg-card text-xs inline-flex items-center gap-1.5 hover:bg-surface-2"
                    >
                      <Icons.UserPlus className="size-3.5" /> {t("Add admin", "አስተዳዳሪ ጨምር")}
                    </button>
                    {!own && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void toggleActive(r)}
                        className={`h-9 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 disabled:opacity-50 ${
                          r.active
                            ? "border border-destructive/30 text-destructive hover:bg-destructive/5"
                            : "bg-teff text-teff-foreground hover:opacity-90"
                        }`}
                      >
                        {r.active ? <Icons.CirclePause className="size-3.5" /> : <Icons.CirclePlay className="size-3.5" />}
                        {r.active ? t("Suspend", "አግድ") : t("Reactivate", "አንቃ")}
                      </button>
                    )}
                  </div>
                </div>
                {addingAdmin?.id === r.id && (
                  <form onSubmit={saveAdmin} className="mt-3 pt-3 border-t border-border grid sm:grid-cols-4 gap-2">
                    <input
                      required
                      className={inputClass}
                      placeholder={t("Name", "ስም")}
                      value={addingAdmin.name}
                      onChange={(e) => setAddingAdmin({ ...addingAdmin, name: e.target.value })}
                    />
                    <input
                      required
                      type="email"
                      className={inputClass}
                      placeholder={t("Email", "ኢሜይል")}
                      value={addingAdmin.email}
                      onChange={(e) => setAddingAdmin({ ...addingAdmin, email: e.target.value })}
                    />
                    <input
                      required
                      minLength={8}
                      type="password"
                      autoComplete="new-password"
                      className={inputClass}
                      placeholder={t("Password (min 8)", "የይለፍ ቃል (ቢያንስ 8)")}
                      value={addingAdmin.password}
                      onChange={(e) => setAddingAdmin({ ...addingAdmin, password: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <button type="submit" disabled={busy} className="flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm disabled:opacity-50">
                        {t("Add", "ጨምር")}
                      </button>
                      <button type="button" onClick={() => setAddingAdmin(null)} className="h-10 px-3 rounded-lg border border-border text-sm">
                        <Icons.X className="size-4" />
                      </button>
                    </div>
                  </form>
                )}
                {openId === r.id && <RestaurantDetail id={r.id} lang={lang} />}
              </Card>
            );
          })}
          {restaurants && visible.length === 0 && (
            <div className="text-sm text-muted-foreground">{t("No restaurants match.", "ምንም አልተገኘም።")}</div>
          )}
        </div>
      )}
    </div>
  );
}

type Detail = {
  stats: { openOrders: number; ordersLast30Days: number; paymentsLast30Days: number };
  staff: {
    id: string;
    name: string;
    email: string | null;
    role: string;
    active: boolean;
    lastSignInAt: string | null;
  }[];
};

/** Activity and staff accounts of one restaurant, with password resets. */
function RestaurantDetail({ id, lang }: { id: string; lang: string }) {
  const t = (en: string, am: string) => (lang === "am" ? am : en);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState("");
  const [resetting, setResetting] = useState<{ userId: string; password: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    api<Detail>(`/platform/restaurants/${id}`).then(
      (d) => active && setDetail(d),
      (e: unknown) => active && setError(errorText(e, "Could not load details.")),
    );
    return () => {
      active = false;
    };
  }, [id]);

  async function resetPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!resetting) return;
    setSaving(true);
    try {
      await api(`/platform/restaurants/${id}/staff/${resetting.userId}/password`, {
        method: "POST",
        body: { password: resetting.password },
      });
      toast.success(
        t("Password changed. They were signed out on every device.", "የይለፍ ቃል ተቀይሯል። ከሁሉም መሣሪያዎች ወጥተዋል።"),
      );
      setResetting(null);
    } catch (err) {
      toast.error(errorText(err, "Could not change the password."));
    } finally {
      setSaving(false);
    }
  }

  if (error) return <div className="mt-3 pt-3 border-t border-border text-sm text-destructive">{error}</div>;
  if (!detail) {
    return (
      <div className="mt-3 pt-3 border-t border-border text-sm text-muted-foreground flex items-center gap-2">
        <Icons.Loader2 className="size-4 animate-spin" /> {t("Loading…", "በመጫን ላይ…")}
      </div>
    );
  }

  const activeStaff = detail.staff.filter((s) => s.active);
  return (
    <div className="mt-3 pt-3 border-t border-border space-y-3">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          [t("Open orders", "ክፍት ትዕዛዞች"), String(detail.stats.openOrders)],
          [t("Orders, 30 days", "ትዕዛዞች፣ 30 ቀን"), String(detail.stats.ordersLast30Days)],
          [t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን"), formatETB(detail.stats.paymentsLast30Days)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-surface-2/60 px-2 py-2">
            <div className="text-[11px] text-muted-foreground">{label}</div>
            <div className="font-display font-semibold">{value}</div>
          </div>
        ))}
      </div>
      <div>
        <div className="text-xs font-medium text-muted-foreground mb-1.5">
          {t("Staff accounts", "የሰራተኛ መለያዎች")} ({activeStaff.length})
        </div>
        <div className="divide-y divide-border rounded-lg border border-border">
          {activeStaff.map((s) => (
            <div key={s.id} className="px-3 py-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-medium">{s.name}</span>
                <span className="text-xs text-muted-foreground">{s.role}</span>
                <span className="text-xs text-muted-foreground truncate">{s.email}</span>
                <span className="text-xs text-muted-foreground">
                  {t("Last sign-in", "መጨረሻ የገባበት")}: {s.lastSignInAt ? formatDateTime(s.lastSignInAt) : t("never", "አልገባም")}
                </span>
                <button
                  type="button"
                  onClick={() => setResetting(resetting?.userId === s.id ? null : { userId: s.id, password: "" })}
                  className="ml-auto h-8 px-2.5 rounded-md border border-border text-xs inline-flex items-center gap-1 hover:bg-surface-2"
                >
                  <Icons.KeyRound className="size-3.5" /> {t("Reset password", "የይለፍ ቃል ቀይር")}
                </button>
              </div>
              {resetting?.userId === s.id && (
                <form onSubmit={resetPassword} className="mt-2 flex gap-2 max-w-md">
                  <input
                    required
                    autoFocus
                    minLength={8}
                    type="password"
                    autoComplete="new-password"
                    aria-label={t("New password", "አዲስ የይለፍ ቃል")}
                    placeholder={t("New password (min 8)", "አዲስ የይለፍ ቃል (ቢያንስ 8)")}
                    className={inputClass}
                    value={resetting.password}
                    onChange={(e) => setResetting({ userId: s.id, password: e.target.value })}
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="h-10 px-3 rounded-lg bg-ember text-ember-foreground text-sm disabled:opacity-50"
                  >
                    {t("Save", "አስቀምጥ")}
                  </button>
                </form>
              )}
            </div>
          ))}
          {activeStaff.length === 0 && (
            <div className="px-3 py-2 text-sm text-muted-foreground">{t("No active staff.", "ንቁ ሰራተኛ የለም።")}</div>
          )}
        </div>
      </div>
    </div>
  );
}

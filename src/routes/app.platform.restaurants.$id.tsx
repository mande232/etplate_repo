import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { Card, Stat } from "@/components/ui-kit";
import {
  buttonClass,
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
import { api } from "@/lib/backend/http";
import { formatDateTime } from "@/lib/date-time";
import { formatETB } from "@/lib/ethiopic";
import { toast } from "@/lib/toast";

export const Route = createFileRoute("/app/platform/restaurants/$id")({
  component: RestaurantPage,
});

type StaffMember = {
  id: string;
  name: string;
  email: string | null;
  role: string;
  active: boolean;
  lastSignInAt: string | null;
};

type Detail = {
  restaurant: Restaurant;
  stats: { openOrders: number; ordersLast30Days: number; paymentsLast30Days: number };
  staff: StaffMember[];
};

function RestaurantPage() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const t = useT();
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [addingAdmin, setAddingAdmin] = useState<{
    name: string;
    email: string;
    password: string;
  } | null>(null);
  const [resetting, setResetting] = useState<{ userId: string; password: string } | null>(null);
  const [showInactive, setShowInactive] = useState(false);
  const [staffQuery, setStaffQuery] = useState("");

  const load = useCallback(async () => {
    try {
      setDetail(await api<Detail>(`/platform/restaurants/${id}`));
      setError("");
    } catch (e) {
      setError(errorText(e, "Could not load the restaurant."));
    }
  }, [id]);

  useEffect(() => {
    setDetail(null);
    void load();
  }, [load]);

  const back = (
    <Link
      to="/app/platform/restaurants"
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <Icons.ChevronLeft className="size-4" /> {t("All restaurants", "ሁሉም ምግብ ቤቶች")}
    </Link>
  );

  if (error)
    return (
      <div className="space-y-4">
        {back}
        <LoadError message={error} onRetry={() => void load()} />
      </div>
    );
  if (!detail)
    return (
      <div className="space-y-4">
        {back}
        <Loading />
      </div>
    );

  const r = detail.restaurant;
  const own = r.slug === user?.tenantSlug;
  const q = staffQuery.trim().toLowerCase();
  const staff = detail.staff.filter(
    (s) =>
      (showInactive || s.active) &&
      (!q ||
        s.name.toLowerCase().includes(q) ||
        (s.email ?? "").toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q)),
  );
  const inactiveCount = detail.staff.filter((s) => !s.active).length;

  async function patch(body: { name?: string; active?: boolean }) {
    setBusy(true);
    try {
      const updated = await api<Restaurant>(`/platform/restaurants/${id}`, {
        method: "PATCH",
        body,
      });
      setDetail((d) => (d ? { ...d, restaurant: updated } : d));
      return true;
    } catch (e) {
      toast.error(errorText(e, "Could not save the change."));
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function toggleActive() {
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
    if (await patch({ active: !r.active })) {
      toast.success(
        r.active
          ? t(`${r.name} suspended`, `${r.name} ታግዷል`)
          : t(`${r.name} reactivated`, `${r.name} ነቅቷል`),
      );
    }
  }

  async function saveRename(e: React.FormEvent) {
    e.preventDefault();
    if (!renaming?.trim()) return;
    if (await patch({ name: renaming.trim() })) {
      setRenaming(null);
      toast.success(t("Renamed", "ስም ተቀይሯል"));
    }
  }

  async function saveAdmin(e: React.FormEvent) {
    e.preventDefault();
    if (!addingAdmin) return;
    setBusy(true);
    try {
      await api(`/platform/restaurants/${id}/admins`, {
        method: "POST",
        body: {
          name: addingAdmin.name.trim(),
          email: addingAdmin.email.trim(),
          password: addingAdmin.password,
        },
      });
      toast.success(
        t(`Administrator ${addingAdmin.email} added`, `አስተዳዳሪ ${addingAdmin.email} ታክሏል`),
      );
      setAddingAdmin(null);
      await load();
    } catch (err) {
      toast.error(errorText(err, "Could not add the administrator."));
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!resetting) return;
    setBusy(true);
    try {
      await api(`/platform/restaurants/${id}/staff/${resetting.userId}/password`, {
        method: "POST",
        body: { password: resetting.password },
      });
      toast.success(
        t(
          "Password changed. They were signed out on every device.",
          "የይለፍ ቃል ተቀይሯል። ከሁሉም መሣሪያዎች ወጥተዋል።",
        ),
      );
      setResetting(null);
    } catch (err) {
      toast.error(errorText(err, "Could not change the password."));
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(signInLink(r.slug));
      toast.success(t("Sign-in link copied", "የመግቢያ ሊንክ ተቀድቷል"));
    } catch {
      toast.message(signInLink(r.slug));
    }
  }

  return (
    <div className="space-y-4">
      {back}

      <div className="flex flex-col lg:flex-row lg:items-start gap-3">
        <div className="min-w-0 flex-1">
          {renaming !== null ? (
            <form onSubmit={saveRename} className="flex gap-2 max-w-md">
              <input
                autoFocus
                aria-label={t("Restaurant name", "የምግብ ቤት ስም")}
                className={inputClass}
                value={renaming}
                onChange={(e) => setRenaming(e.target.value)}
              />
              <button type="submit" disabled={busy} className={primaryButtonClass}>
                {t("Save", "አስቀምጥ")}
              </button>
              <button
                type="button"
                onClick={() => setRenaming(null)}
                className="h-10 px-3 rounded-lg border border-border text-sm"
              >
                {t("Cancel", "ሰርዝ")}
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-xl sm:text-2xl font-semibold">{r.name}</h1>
              <StatusPill active={r.active} />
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
              {t("Joined", "የተቀላቀለበት")}: {formatDateTime(r.createdAt)}
            </span>
            <span>
              {t("Last order", "የመጨረሻ ትዕዛዝ")}:{" "}
              {r.lastOrderAt ? formatDateTime(r.lastOrderAt) : t("none yet", "እስካሁን የለም")}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => void copyLink()} className={buttonClass}>
            <Icons.Link className="size-3.5" /> {t("Sign-in link", "የመግቢያ ሊንክ")}
          </button>
          <a href={signInLink(r.slug)} target="_blank" rel="noreferrer" className={buttonClass}>
            <Icons.ExternalLink className="size-3.5" /> {t("Open sign-in", "መግቢያ ክፈት")}
          </a>
          <button type="button" onClick={() => setRenaming(r.name)} className={buttonClass}>
            <Icons.Pencil className="size-3.5" /> {t("Rename", "ስም ቀይር")}
          </button>
          {!own && (
            <button
              type="button"
              disabled={busy}
              onClick={() => void toggleActive()}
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

      {!r.active && (
        <div className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive flex items-start gap-2">
          <Icons.CirclePause className="size-4 mt-0.5 shrink-0" />
          {t(
            "Suspended: staff cannot sign in and the guest menu is offline. Reactivate to restore access; no data was deleted.",
            "ታግዷል፡ ሰራተኞች መግባት አይችሉም። ለመመለስ ያንቁ፤ ምንም መረጃ አልተሰረዘም።",
          )}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat
          label={t("Open orders", "ክፍት ትዕዛዞች")}
          value={String(detail.stats.openOrders)}
          icon="Receipt"
        />
        <Stat
          label={t("Orders, 30 days", "ትዕዛዞች፣ 30 ቀን")}
          value={String(detail.stats.ordersLast30Days)}
          icon="ShoppingBag"
          tone="ember"
        />
        <Stat
          label={t("Payments, 30 days", "ክፍያዎች፣ 30 ቀን")}
          value={formatETB(detail.stats.paymentsLast30Days)}
          icon="Banknote"
          tone="gold"
        />
        <Stat
          label={t("Staff accounts", "የሰራተኛ መለያዎች")}
          value={String(r.staffCount)}
          hint={t(`${r.adminCount} administrators`, `${r.adminCount} አስተዳዳሪዎች`)}
          icon="Users"
          tone="teff"
        />
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
          <h2 className="font-display text-base font-semibold">
            {t("Staff accounts", "የሰራተኛ መለያዎች")}
          </h2>
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <input
              className={`${inputClass} h-9 w-48`}
              value={staffQuery}
              onChange={(e) => setStaffQuery(e.target.value)}
              placeholder={t("Search staff", "ሰራተኛ ይፈልጉ")}
              aria-label={t("Search staff", "ሰራተኛ ይፈልጉ")}
            />
            {inactiveCount > 0 && (
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={showInactive}
                  onChange={(e) => setShowInactive(e.target.checked)}
                />
                {t(`Show inactive (${inactiveCount})`, `ንቁ ያልሆኑ (${inactiveCount})`)}
              </label>
            )}
            <button
              type="button"
              onClick={() =>
                setAddingAdmin(addingAdmin ? null : { name: "", email: "", password: "" })
              }
              className={buttonClass}
            >
              <Icons.UserPlus className="size-3.5" /> {t("Add admin", "አስተዳዳሪ ጨምር")}
            </button>
          </div>
        </div>

        {addingAdmin && (
          <form
            onSubmit={saveAdmin}
            className="mb-3 rounded-lg border border-border bg-surface-2/40 p-3 grid sm:grid-cols-4 gap-2"
          >
            <input
              required
              autoFocus
              className={inputClass}
              placeholder={t("Name", "ስም")}
              aria-label={t("Administrator name", "የአስተዳዳሪ ስም")}
              value={addingAdmin.name}
              onChange={(e) => setAddingAdmin({ ...addingAdmin, name: e.target.value })}
            />
            <input
              required
              type="email"
              className={inputClass}
              placeholder={t("Email", "ኢሜይል")}
              aria-label={t("Administrator email", "የአስተዳዳሪ ኢሜይል")}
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
              aria-label={t("Administrator password", "የአስተዳዳሪ የይለፍ ቃል")}
              value={addingAdmin.password}
              onChange={(e) => setAddingAdmin({ ...addingAdmin, password: e.target.value })}
            />
            <div className="flex gap-2">
              <button type="submit" disabled={busy} className={`${primaryButtonClass} flex-1`}>
                {t("Add", "ጨምር")}
              </button>
              <button
                type="button"
                onClick={() => setAddingAdmin(null)}
                className="h-10 px-3 rounded-lg border border-border text-sm"
                aria-label={t("Cancel", "ሰርዝ")}
              >
                <Icons.X className="size-4" />
              </button>
            </div>
          </form>
        )}

        <div className="divide-y divide-border rounded-lg border border-border">
          {staff.map((s) => (
            <div key={s.id} className={`px-3 py-2 ${s.active ? "" : "opacity-60"}`}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-medium">{s.name}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full ${
                    s.role === "Administrator"
                      ? "bg-ember/10 text-ember"
                      : "bg-surface-2 text-muted-foreground"
                  }`}
                >
                  {s.role}
                </span>
                {!s.active && (
                  <span className="text-[11px] text-muted-foreground">
                    {t("inactive", "ንቁ ያልሆነ")}
                  </span>
                )}
                <span className="text-xs text-muted-foreground truncate">{s.email}</span>
                <span
                  className="text-xs text-muted-foreground"
                  title={s.lastSignInAt ? formatDateTime(s.lastSignInAt) : undefined}
                >
                  {t("Last sign-in", "መጨረሻ የገባበት")}: {timeAgo(s.lastSignInAt, t)}
                </span>
                {s.active && (
                  <button
                    type="button"
                    onClick={() =>
                      setResetting(
                        resetting?.userId === s.id ? null : { userId: s.id, password: "" },
                      )
                    }
                    className="ml-auto h-8 px-2.5 rounded-md border border-border text-xs inline-flex items-center gap-1 hover:bg-surface-2"
                  >
                    <Icons.KeyRound className="size-3.5" /> {t("Reset password", "የይለፍ ቃል ቀይር")}
                  </button>
                )}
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
                  <button type="submit" disabled={busy} className={primaryButtonClass}>
                    {t("Save", "አስቀምጥ")}
                  </button>
                </form>
              )}
            </div>
          ))}
          {staff.length === 0 && (
            <div className="px-3 py-2 text-sm text-muted-foreground">
              {t("No staff match.", "ምንም ሰራተኛ አልተገኘም።")}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

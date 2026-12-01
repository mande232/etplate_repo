import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { Card, PageHeader } from "@/components/ui-kit";
import {
  errorText,
  inputClass,
  Loading,
  LoadError,
  primaryButtonClass,
  timeAgo,
  useT,
} from "@/components/platform/shared";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/backend/http";
import { formatDateTime } from "@/lib/date-time";
import { toast } from "@/lib/toast";

export const Route = createFileRoute("/app/platform/admins")({ component: PlatformAdminsPage });

type PlatformAdmin = {
  id: string;
  name: string;
  email: string | null;
  active: boolean;
  platformOnly: boolean;
  restaurant: { slug: string; name: string } | null;
  lastSignInAt: string | null;
  grantedAt: string;
};

const emptyForm = { name: "", email: "", password: "" };

function PlatformAdminsPage() {
  const { user } = useAuth();
  const t = useT();
  const [admins, setAdmins] = useState<PlatformAdmin[] | null>(null);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setAdmins((await api<{ admins: PlatformAdmin[] }>("/platform/admins")).admins);
      setError("");
    } catch (e) {
      setError(errorText(e, "Could not load platform administrators."));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy("new");
    try {
      const created = await api<PlatformAdmin>("/platform/admins", {
        method: "POST",
        body: { name: form.name.trim(), email: form.email.trim(), password: form.password },
      });
      setAdmins((prev) => [...(prev ?? []), created]);
      setForm(emptyForm);
      setAdding(false);
      toast.success(
        t(`${created.email} can now sign in at /admin`, `${created.email} አሁን በ/admin መግባት ይችላሉ`),
      );
    } catch (err) {
      toast.error(errorText(err, "Could not add the administrator."));
    } finally {
      setBusy(null);
    }
  }

  async function remove(a: PlatformAdmin) {
    const message = a.platformOnly
      ? t(
          `Remove ${a.name}? Their platform account is deactivated and signed out at once.`,
          `${a.name} ይወገዱ? የመድረክ መለያቸው ወዲያው ይቦዝናል።`,
        )
      : t(
          `Remove platform access from ${a.name}? They keep their role in ${a.restaurant?.name ?? "their restaurant"}.`,
          `ከ${a.name} የመድረክ ፈቃድ ይወገድ? በምግብ ቤታቸው ያላቸው ሚና ይቀራል።`,
        );
    if (!window.confirm(message)) return;
    setBusy(a.id);
    try {
      await api(`/platform/admins/${a.id}`, { method: "DELETE" });
      setAdmins((prev) => (prev ?? []).filter((x) => x.id !== a.id));
      toast.success(t(`${a.name} removed`, `${a.name} ተወግደዋል`));
    } catch (err) {
      toast.error(errorText(err, "Could not remove the administrator."));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title={t("Platform admins", "የመድረክ አስተዳዳሪዎች")}
        subtitle={t("People who can manage every restaurant", "ሁሉንም ምግብ ቤቶች ማስተዳደር የሚችሉ")}
        action={
          <button type="button" onClick={() => setAdding((v) => !v)} className={primaryButtonClass}>
            {adding ? <Icons.X className="size-4" /> : <Icons.UserPlus className="size-4" />}
            {adding ? t("Cancel", "ሰርዝ") : t("Add platform admin", "የመድረክ አስተዳዳሪ ጨምር")}
          </button>
        }
      />

      {adding && (
        <Card>
          <form onSubmit={add} className="grid gap-3">
            <p className="text-sm text-muted-foreground">
              {t(
                "Creates a platform account. It signs in at /admin with this email and password and belongs to no restaurant.",
                "የመድረክ መለያ ይፈጥራል። በ/admin በዚህ ኢሜይል እና የይለፍ ቃል ይገባል።",
              )}
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Full name", "ሙሉ ስም")}
                </span>
                <input
                  required
                  autoFocus
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Email", "ኢሜይል")}
                </span>
                <input
                  required
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("Password (min 8)", "የይለፍ ቃል (ቢያንስ 8)")}
                </span>
                <input
                  required
                  minLength={8}
                  type="password"
                  autoComplete="new-password"
                  className={inputClass}
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={busy === "new"} className={primaryButtonClass}>
                {busy === "new" ? (
                  <Icons.Loader2 className="size-4 animate-spin" />
                ) : (
                  <Icons.ShieldCheck className="size-4" />
                )}
                {t("Create platform admin", "የመድረክ አስተዳዳሪ ፍጠር")}
              </button>
            </div>
          </form>
        </Card>
      )}

      {error && <LoadError message={error} onRetry={() => void load()} />}
      {admins === null && !error ? (
        <Loading />
      ) : (
        <Card className="!p-0 overflow-hidden">
          <div className="divide-y divide-border">
            {(admins ?? []).map((a) => {
              const you = a.id === user?.id;
              return (
                <div
                  key={a.id}
                  className={`flex flex-col sm:flex-row sm:items-center gap-2 px-4 py-3 ${a.active ? "" : "opacity-60"}`}
                >
                  <div className="size-9 rounded-full bg-primary/10 text-primary grid place-items-center text-sm font-semibold shrink-0">
                    {a.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium">{a.name}</span>
                      {you && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                          {t("You", "እርስዎ")}
                        </span>
                      )}
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-surface-2 text-muted-foreground">
                        {a.platformOnly
                          ? t("Platform account", "የመድረክ መለያ")
                          : t(`Staff of ${a.restaurant?.name}`, `የ${a.restaurant?.name} ሰራተኛ`)}
                      </span>
                      {!a.active && (
                        <span className="text-[11px] text-muted-foreground">
                          {t("inactive", "ንቁ ያልሆነ")}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-0.5 mt-0.5">
                      <span>{a.email}</span>
                      <span title={a.lastSignInAt ? formatDateTime(a.lastSignInAt) : undefined}>
                        {t("Last sign-in", "መጨረሻ የገባበት")}: {timeAgo(a.lastSignInAt, t)}
                      </span>
                      <span>
                        {t("Since", "ከ")} {formatDateTime(a.grantedAt)}
                      </span>
                    </div>
                  </div>
                  {!you && (
                    <button
                      type="button"
                      disabled={busy === a.id}
                      onClick={() => void remove(a)}
                      className="h-9 px-3 rounded-lg border border-destructive/30 text-destructive text-xs inline-flex items-center gap-1.5 hover:bg-destructive/5 disabled:opacity-50 self-start sm:self-auto"
                    >
                      <Icons.UserMinus className="size-3.5" /> {t("Remove", "አስወግድ")}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}

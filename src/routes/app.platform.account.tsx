import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import * as Icons from "lucide-react";
import { Card, PageHeader } from "@/components/ui-kit";
import { errorText, inputClass, primaryButtonClass, useT } from "@/components/platform/shared";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/backend/http";
import { toast } from "@/lib/toast";

export const Route = createFileRoute("/app/platform/account")({ component: AccountPage });

const empty = { current: "", next: "", confirm: "" };

function AccountPage() {
  const { user, signInWithPassword } = useAuth();
  const t = useT();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [show, setShow] = useState(false);

  if (!user) return null;

  if (!user.platformOnly) {
    return (
      <Card className="max-w-lg text-sm text-muted-foreground">
        {t(
          "This account belongs to a restaurant. Change its password from that restaurant's Staff page.",
          "ይህ መለያ የምግብ ቤት ነው። የይለፍ ቃሉን ከምግብ ቤቱ የሰራተኞች ገጽ ይቀይሩ።",
        )}
      </Card>
    );
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (form.next !== form.confirm) {
      toast.error(t("The new passwords do not match.", "አዲሶቹ የይለፍ ቃሎች አይመሳሰሉም።"));
      return;
    }
    setSaving(true);
    try {
      await api("/platform/me/password", {
        method: "POST",
        body: { currentPassword: form.current, password: form.next },
      });
      // Every session was revoked; sign this device in again with the new password.
      if (user?.email) await signInWithPassword(user.email, form.next);
      setForm(empty);
      toast.success(
        t("Password changed. Other devices were signed out.", "የይለፍ ቃል ተቀይሯል። ሌሎች መሣሪያዎች ወጥተዋል።"),
      );
    } catch (err) {
      toast.error(errorText(err, "Could not change the password."));
    } finally {
      setSaving(false);
    }
  }

  const field = (key: keyof typeof empty, label: string, autoComplete: string) => (
    <label className="grid gap-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <input
        required
        minLength={key === "current" ? 1 : 8}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        className={inputClass}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
      />
    </label>
  );

  return (
    <div className="space-y-4 max-w-2xl">
      <PageHeader
        title={t("My account", "የእኔ መለያ")}
        subtitle={t("Your platform sign-in", "የመድረክ መግቢያዎ")}
      />

      <Card>
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-full bg-primary text-primary-foreground grid place-items-center font-semibold">
            {user.name.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-muted-foreground truncate">{user.email}</div>
          </div>
          <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full bg-ember/10 text-ember inline-flex items-center gap-1">
            <Icons.ShieldCheck className="size-3" /> {t("Platform administrator", "የመድረክ አስተዳዳሪ")}
          </span>
        </div>
      </Card>

      <Card>
        <form onSubmit={changePassword} className="grid gap-3">
          <div>
            <h2 className="font-display text-base font-semibold">
              {t("Change password", "የይለፍ ቃል ቀይር")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t(
                "At least 8 characters. Your other devices are signed out.",
                "ቢያንስ 8 ቁምፊዎች። ሌሎች መሣሪያዎችዎ ይወጣሉ።",
              )}
            </p>
          </div>
          {field("current", t("Current password", "የአሁኑ የይለፍ ቃል"), "current-password")}
          <div className="grid sm:grid-cols-2 gap-3">
            {field("next", t("New password", "አዲስ የይለፍ ቃል"), "new-password")}
            {field("confirm", t("Repeat new password", "አዲሱን ይድገሙ"), "new-password")}
          </div>
          <div className="flex items-center justify-between gap-3">
            <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
              {t("Show passwords", "የይለፍ ቃሎችን አሳይ")}
            </label>
            <button type="submit" disabled={saving} className={primaryButtonClass}>
              {saving ? (
                <Icons.Loader2 className="size-4 animate-spin" />
              ) : (
                <Icons.KeyRound className="size-4" />
              )}
              {t("Change password", "የይለፍ ቃል ቀይር")}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}

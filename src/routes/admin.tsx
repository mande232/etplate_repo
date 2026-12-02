import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { BRAND_NAME } from "@/lib/brand";
import { useLang, useSetLang } from "@/lib/lang-context";
import { PwaInstallButton } from "@/components/pwa-provider";

/**
 * Platform administration sign-in (email + password). Platform administrators
 * manage the restaurants on EthioPlate; restaurant staff sign in at /login.
 */
export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: `${BRAND_NAME} Admin` }] }),
  component: AdminSignIn,
});

function AdminSignIn() {
  const { user, loading, signInWithPassword, logout } = useAuth();
  const navigate = useNavigate();
  const lang = useLang();
  const setLang = useSetLang();
  const t = (en: string, am: string) => (lang === "am" ? am : en);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  // Already signed in as a platform administrator: go straight to the console.
  useEffect(() => {
    if (!loading && user?.platformAdmin) void navigate({ to: "/app/platform", replace: true });
  }, [loading, navigate, user]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError(t("Enter your email and password.", "ኢሜይልዎን እና የይለፍ ቃልዎን ያስገቡ።"));
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const result = await signInWithPassword(email.trim(), password);
      if (!result.ok) {
        setError(t("Incorrect email or password.", "ኢሜይል ወይም የይለፍ ቃል ትክክል አይደለም።"));
        return;
      }
      if (!result.user.platformAdmin) {
        // A restaurant account: it belongs on the restaurant sign-in.
        logout();
        setError(
          t(
            "This account is not a platform administrator. Restaurant staff sign in on the restaurant sign-in page.",
            "ይህ መለያ የመድረክ አስተዳዳሪ አይደለም። የምግብ ቤት ሰራተኞች በምግብ ቤት መግቢያ ገጽ ይግቡ።",
          ),
        );
        return;
      }
      await navigate({ to: "/app/platform", replace: true });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-dvh min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="absolute top-4 right-4 flex rounded-xl border border-border/60 p-0.5 bg-card text-xs shadow-sm">
        <PwaInstallButton />
        {(["en", "am"] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            className={`min-w-10 h-8 px-2.5 rounded-lg font-medium ${
              lang === l ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {l === "en" ? "EN" : "አማ"}
          </button>
        ))}
      </div>

      <div className="w-full max-w-[380px]">
        <div className="flex flex-col items-center gap-3 mb-8 text-center">
          <div className="size-12 rounded-2xl bg-primary text-primary-foreground grid place-items-center shadow-[var(--shadow-lift)]">
            <Icons.Building2 className="size-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">{BRAND_NAME}</h1>
            <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">
              {t("Platform administration", "የመድረክ አስተዳደር")}
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-[var(--shadow-lift)] p-7">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                {t("Email", "ኢሜይል")}
              </label>
              <div className="relative mt-2">
                <Icons.Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  autoFocus
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  className="w-full h-12 pl-10 pr-3 rounded-xl border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50"
                />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                {t("Password", "የይለፍ ቃል")}
              </label>
              <div className="relative mt-2">
                <Icons.Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className="w-full h-12 pl-10 pr-12 rounded-xl border border-border bg-surface/60 text-sm focus:outline-none focus:ring-2 focus:ring-ember/25 focus:border-ember/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 size-10 grid place-items-center rounded-lg text-muted-foreground hover:text-foreground"
                  aria-label={showPwd ? t("Hide", "ደብቅ") : t("Show", "አሳይ")}
                >
                  {showPwd ? <Icons.EyeOff className="size-4" /> : <Icons.Eye className="size-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl bg-destructive/8 border border-destructive/25 px-3.5 py-3 text-sm text-destructive">
                <Icons.AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 rounded-xl bg-ember text-ember-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 hover:opacity-90"
            >
              {submitting ? <Icons.Loader2 className="size-4 animate-spin" /> : <Icons.LogIn className="size-4" />}
              {t("Sign in", "ይግቡ")}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          {t("Restaurant staff?", "የምግብ ቤት ሰራተኛ?")}{" "}
          <Link to="/login" className="font-medium text-foreground/80 underline-offset-2 hover:underline">
            {t("Restaurant sign-in", "የምግብ ቤት መግቢያ")}
          </Link>
        </p>
      </div>
    </div>
  );
}

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { BRAND_NAME, DEFAULT_RESTAURANT_PROFILE } from "@/lib/brand";
import { useLang, useSetLang } from "@/lib/lang-context";
import { lookupRestaurant } from "@/lib/backend/pos-backend";
import { getTenantSlug, hasChosenTenant, normalizeTenantSlug, setTenantSlug } from "@/lib/backend/http";
import { loadPublicConfig } from "@/lib/backend/platform-settings";
import { PwaInstallButton } from "@/components/pwa-provider";
import { showSuccess } from "@/lib/toast";

export const Route = createFileRoute("/login")({ component: LoginPage });

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 3 + (i % 5) * 2,
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  delay: (i * 0.4) % 4,
  duration: 6 + (i % 4) * 2,
}));

function LoginPage() {
  const { signInWithPasswordOnly, loading } = useAuth();
  const navigate = useNavigate();
  // The server and first browser render must agree; the effect loads the selected restaurant.
  const [restaurantProfile, setRestaurantProfile] = useState(DEFAULT_RESTAURANT_PROFILE);
  const lang = useLang();
  const setLang = useSetLang();
  const [dark, setDark] = useState(false);
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [shake, setShake] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Restaurant code: asked once per device, then remembered. `null` = still checking.
  const [restaurantCode, setRestaurantCode] = useState<string | null>(null);
  const [changingRestaurant, setChangingRestaurant] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState("");
  const [checkingCode, setCheckingCode] = useState(false);
  const [multiRestaurantEnabled, setMultiRestaurantEnabled] = useState(false);
  const [configReady, setConfigReady] = useState(false);
  const [configError, setConfigError] = useState(false);
  const [configAttempt, setConfigAttempt] = useState(0);

  const t = (en: string, am: string) => (lang === "am" ? am : en);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const nextDark =
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    setPreferencesReady(true);
    // stagger mount animation
    requestAnimationFrame(() => setMounted(true));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setConfigReady(false);
    setConfigError(false);
    void (async () => {
      try {
        const config = await loadPublicConfig();
        if (cancelled) return;
        const code = config.multiRestaurantEnabled ? getTenantSlug() : config.defaultRestaurantSlug;
        setMultiRestaurantEnabled(config.multiRestaurantEnabled);
        setChangingRestaurant(config.multiRestaurantEnabled && !hasChosenTenant());
        if (!config.multiRestaurantEnabled) setTenantSlug(code);
        setRestaurantCode(code);
        setCodeInput(code);
        const found = await lookupRestaurant(code);
        if (cancelled) return;
        if (found) setRestaurantProfile(found.profile);
        else if (config.multiRestaurantEnabled) setChangingRestaurant(true);
        setConfigReady(true);
      } catch {
        if (!cancelled) setConfigError(true);
      }
    })();
    return () => { cancelled = true; };
  }, [configAttempt]);

  useEffect(() => {
    if (!configReady || !restaurantCode || changingRestaurant) return;
    let active = true;
    const refreshProfile = () => {
      if (document.visibilityState !== "visible") return;
      void lookupRestaurant(restaurantCode).then(
        (found) => { if (active && found) setRestaurantProfile(found.profile); },
        (error) => console.warn("Could not refresh restaurant branding", error),
      );
    };
    // Pick up branding saved on another tab/device when returning to sign-in.
    window.addEventListener("focus", refreshProfile);
    return () => {
      active = false;
      window.removeEventListener("focus", refreshProfile);
    };
  }, [configReady, restaurantCode, changingRestaurant]);

  async function handleRestaurantCode(e: React.FormEvent) {
    e.preventDefault();
    const code = normalizeTenantSlug(codeInput);
    if (!code) {
      setCodeError(t("Enter your restaurant code (letters, digits and dashes).", "የምግብ ቤት ኮድ ያስገቡ።"));
      return;
    }
    setCheckingCode(true);
    try {
      const found = await lookupRestaurant(code);
      if (!found) {
        setCodeError(t("No restaurant uses that code.", "በዚህ ኮድ ምግብ ቤት አልተገኘም።"));
        return;
      }
      setTenantSlug(found.slug);
      setRestaurantCode(found.slug);
      setRestaurantProfile(found.profile);
      setChangingRestaurant(false);
      setCodeError("");
      setError("");
    } catch {
      setCodeError(t("Could not reach the server. Try again.", "ከአገልጋዩ ጋር መገናኘት አልተቻለም።"));
    } finally {
      setCheckingCode(false);
    }
  }

  useEffect(() => {
    if (!preferencesReady) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark, preferencesReady]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!configReady) return;
    if (!password.trim()) { triggerError(t("Enter your password.", "የይለፍ ቃል ያስገቡ።")); return; }
    const result = await signInWithPasswordOnly(password);
    if (!result.ok) { triggerError(result.error); return; }
    const name = result.user.name?.trim();
    showSuccess(
      t("Logged in successfully", "በተሳካ ሁኔታ ገብተዋል"),
      name ? t(`Welcome, ${name}`, `እንኳን ደህና መጡ፣ ${name}`) : undefined,
    );
    navigate({ to: "/app" });
  }

  function triggerError(msg: string) {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 600);
  }

  return (
    <div className="relative min-h-dvh min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">

      {/* ── animated gradient background ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,color-mix(in_oklab,var(--ember)_18%,transparent)_0%,transparent_55%),radial-gradient(ellipse_at_80%_80%,oklch(0.45_0.12_150/0.15)_0%,transparent_55%),radial-gradient(ellipse_at_60%_10%,oklch(0.78_0.14_80/0.12)_0%,transparent_45%)] dark:bg-[radial-gradient(ellipse_at_20%_20%,color-mix(in_oklab,var(--ember)_22%,transparent)_0%,transparent_55%),radial-gradient(ellipse_at_80%_80%,oklch(0.62_0.14_150/0.18)_0%,transparent_55%)]" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--color-background)", opacity: 0.7 }}
      />

      {/* ── floating particles ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-ember/20 dark:bg-ember/15"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              animation: `loginFloat ${p.duration}s ${p.delay}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* ── top-right controls ── */}
      <div
        className="absolute top-4 right-4 flex items-center gap-2 z-10"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 0.5s 0.1s, transform 0.5s 0.1s",
        }}
      >
        <PwaInstallButton />
        <div className="flex rounded-xl border border-border/60 p-0.5 bg-card/80 backdrop-blur-sm text-xs shadow-sm">
          {(["en", "am"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`min-w-10 h-8 px-2.5 rounded-lg font-medium touch-manipulation transition-all duration-200 ${
                lang === l
                  ? "bg-ember text-ember-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l === "en" ? "EN" : "አማ"}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          className="size-9 grid place-items-center rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm hover:bg-surface-2 touch-manipulation transition-all duration-200 shadow-sm"
          aria-label={dark ? t("Light mode", "ብርሃን") : t("Dark mode", "ጨለማ")}
        >
          <span
            style={{
              display: "inline-flex",
              transition: "transform 0.4s, opacity 0.3s",
              transform: dark ? "rotate(0deg)" : "rotate(-90deg)",
            }}
          >
            {dark ? <Icons.Sun className="size-4" /> : <Icons.Moon className="size-4" />}
          </span>
        </button>
      </div>

      {/* ── main content ── */}
      <div className="relative z-10 w-full max-w-[380px]">

        {/* logo block */}
        <div
          className="flex flex-col items-center gap-4 mb-8"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0) scale(1)" : "translateY(24px) scale(0.95)",
            transition: "opacity 0.6s 0.05s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s 0.05s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          {!changingRestaurant && restaurantProfile.logoUrl && (
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-ember/20 blur-xl scale-110 animate-pulse" />
              <img
                src={restaurantProfile.logoUrl}
                alt={`${restaurantProfile.name} logo`}
                className="relative size-24 rounded-3xl object-cover border-2 border-white/20 shadow-[0_8px_32px_-8px_color-mix(in_oklab,var(--ember)_50%,transparent)]"
              />
            </div>
          )}
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              {changingRestaurant ? BRAND_NAME : restaurantProfile.name}
            </h2>
            <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">
              {t("Point of Sale", "የሽያጭ ስርዓት")}
            </p>
          </div>
        </div>

        {/* card */}
        <div
          className="relative"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.6s 0.18s ease-out, transform 0.6s 0.18s ease-out",
          }}
        >
          {/* card glow ring */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-ember/30 via-transparent to-teff/20 opacity-60 blur-sm pointer-events-none" />

          <div className="relative bg-card/90 backdrop-blur-xl border border-border/60 rounded-2xl shadow-[0_24px_64px_-16px_oklch(0.2_0.04_60/0.2)] p-7">

            {!configReady ? (
              <div className="text-center text-sm text-muted-foreground" role="status">
                {configError ? (
                  <>
                    <p>{t("Could not reach the server.", "ከአገልጋዩ ጋር መገናኘት አልተቻለም።")}</p>
                    <button type="button" onClick={() => setConfigAttempt((n) => n + 1)} className="mt-3 underline">
                      {t("Try again", "እንደገና ይሞክሩ")}
                    </button>
                  </>
                ) : t("Loading…", "በመጫን ላይ…")}
              </div>
            ) : multiRestaurantEnabled && changingRestaurant ? (
              <>
                <div className="mb-7 text-center">
                  <h1 className="font-display text-2xl font-semibold leading-tight">
                    {t("Find your restaurant", "ምግብ ቤትዎን ያግኙ")}
                  </h1>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t(
                      "Enter the restaurant code from your manager. This device remembers it.",
                      "ከአስተዳዳሪዎ የተሰጠዎትን የምግብ ቤት ኮድ ያስገቡ። መሣሪያው ያስታውሰዋል።",
                    )}
                  </p>
                </div>
                <form onSubmit={handleRestaurantCode} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground tracking-wide uppercase" htmlFor="restaurant-code">
                      {t("Restaurant code", "የምግብ ቤት ኮድ")}
                    </label>
                    <div className="relative mt-2">
                      <Icons.Store className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" />
                      <input
                        id="restaurant-code"
                        value={codeInput}
                        onChange={(e) => { setCodeInput(e.target.value); setCodeError(""); }}
                        placeholder="addis-grill"
                        className={`w-full h-12 pl-10 pr-3 rounded-xl border bg-surface/60 text-sm lowercase focus:outline-none focus:ring-2 transition-all duration-200 ${
                          codeError ? "border-destructive/60 focus:ring-destructive/25" : "border-border focus:ring-ember/25 focus:border-ember/50"
                        }`}
                        autoFocus
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint="next"
                      />
                    </div>
                  </div>
                  {codeError && (
                    <div className="flex items-center gap-2.5 rounded-xl bg-destructive/8 border border-destructive/25 px-3.5 py-3 text-sm text-destructive">
                      <Icons.AlertCircle className="size-4 shrink-0" />
                      <span>{codeError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={checkingCode || !codeInput.trim()}
                    className="w-full h-12 rounded-xl bg-ember text-ember-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 touch-manipulation transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.98]"
                  >
                    {checkingCode ? <Icons.Loader2 className="size-4 animate-spin" /> : <Icons.ArrowRight className="size-4" />}
                    {t("Continue", "ቀጥል")}
                  </button>
                  {restaurantCode && hasChosenTenant() && (
                    <button
                      type="button"
                      onClick={() => { setChangingRestaurant(false); setCodeInput(restaurantCode); setCodeError(""); }}
                      className="w-full text-xs text-muted-foreground hover:text-foreground"
                    >
                      {t("Back to sign-in", "ወደ መግቢያ ተመለስ")}
                    </button>
                  )}
                </form>
              </>
            ) : (
            <>
            {/* heading */}
            <div className="mb-7 text-center">
              <h1 className="font-display text-2xl font-semibold leading-tight">
                {t("Welcome back", "እንኳን ደህና መጡ")}
              </h1>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">

              {/* password field */}
              <div>
                <label className="text-xs font-semibold text-muted-foreground tracking-wide uppercase" htmlFor="pwd">
                  {t("Password", "የይለፍ ቃል")}
                </label>
                <div
                  className="relative mt-2"
                  style={shake ? { animation: "loginShake 0.5s ease-in-out" } : {}}
                >
                  <div className={`absolute inset-0 rounded-xl transition-all duration-300 pointer-events-none ${
                    error
                      ? "shadow-[0_0_0_2px_oklch(0.55_0.22_27/0.4)]"
                      : "shadow-none"
                  }`} />
                  <Icons.Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none z-10" />
                  <input
                    id="pwd"
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    placeholder={t("Enter your password", "የይለፍ ቃልዎን ያስገቡ")}
                    className={`w-full h-12 pl-10 pr-12 rounded-xl border bg-surface/60 text-sm focus:outline-none focus:ring-2 transition-all duration-200 ${
                      error
                        ? "border-destructive/60 focus:ring-destructive/25"
                        : "border-border focus:ring-ember/25 focus:border-ember/50"
                    }`}
                    autoFocus
                    autoComplete="current-password"
                    enterKeyHint="go"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 size-10 grid place-items-center rounded-lg text-muted-foreground hover:text-foreground touch-manipulation transition-colors"
                    aria-label={showPwd ? t("Hide", "ደብቅ") : t("Show", "አሳይ")}
                  >
                    {showPwd ? <Icons.EyeOff className="size-4" /> : <Icons.Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {/* error banner */}
              {error && (
                <div
                  className="flex items-center gap-2.5 rounded-xl bg-destructive/8 border border-destructive/25 px-3.5 py-3 text-sm text-destructive"
                  style={{ animation: "loginFadeIn 0.3s ease-out" }}
                >
                  <Icons.AlertCircle className="size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* submit */}
              <button
                type="submit"
                disabled={loading || !password.trim()}
                className="relative w-full h-12 rounded-xl bg-ember text-ember-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 touch-manipulation transition-all duration-200 overflow-hidden mt-1 disabled:opacity-40 disabled:cursor-not-allowed group hover:opacity-90 active:scale-[0.98]"
                style={{
                  boxShadow: "0 4px 20px -4px color-mix(in oklab, var(--ember) 50%, transparent)",
                }}
              >
                {/* shimmer */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
                {loading ? (
                  <Icons.Loader2 className="size-4 animate-spin" />
                ) : (
                  <Icons.LogIn className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                )}
                {t("Sign in", "ይግቡ")}
              </button>
            </form>
            {multiRestaurantEnabled && <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Icons.Store className="size-3.5" />
              <span className="font-mono">{restaurantCode}</span>
              <span aria-hidden>·</span>
              <button
                type="button"
                onClick={() => { setChangingRestaurant(true); setCodeError(""); }}
                className="font-medium text-foreground/80 underline-offset-2 hover:underline"
              >
                {t("Change restaurant", "ምግብ ቤት ቀይር")}
              </button>
            </div>}
            </>
            )}
          </div>
        </div>

      </div>

      {/* keyframes injected inline */}
      <style>{`
        @keyframes loginFloat {
          0%   { transform: translateY(0px) scale(1); opacity: 0.4; }
          100% { transform: translateY(-22px) scale(1.15); opacity: 0.15; }
        }
        @keyframes loginShake {
          0%,100% { transform: translateX(0); }
          18%     { transform: translateX(-7px); }
          36%     { transform: translateX(7px); }
          54%     { transform: translateX(-5px); }
          72%     { transform: translateX(5px); }
          90%     { transform: translateX(-2px); }
        }
        @keyframes loginFadeIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

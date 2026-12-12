import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, useCallback, useMemo, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AuthContext, type AuthUser, type AuthUserInput } from "../lib/auth-context";
import { BRAND_NAME } from "../lib/brand";
import { LangContext, type AppCalendar, type AppLang } from "../lib/lang-context";
import {
  onSessionChange,
  restoreSession,
  signInWithEmail,
  signInWithStaffPassword,
  signOut,
  type SessionUser,
} from "../lib/backend/http";
import { createStaff, deactivateStaff, listStaff, toAuthUser, updateStaff } from "../lib/backend/auth";
import { Toaster } from "../components/ui/sonner";
import { installRestaurantSwitchGuard } from "../lib/restaurant-switch";
import { StoreProvider, useStore } from "@/lib/store";
import { PwaProvider } from "@/components/pwa-provider";
import { applyRestaurantInstallLinks, TENANT_CHANGED_EVENT } from "@/lib/pwa-install-links";
import {
  restorePosPrinterLocalStorage,
  snapshotPosPrinterLocalStorage,
} from "@/lib/pos-printer";

function NotFoundComponent() {
  const lang = typeof window !== "undefined" && window.localStorage.getItem("lang") === "am" ? "am" : "en";
  const t = (en: string, am: string) => (lang === "am" ? am : en);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t("Page not found", "ገጹ አልተገኘም")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "The page you're looking for doesn't exist or has been moved.",
            "የፈለጉት ገጽ የለም ወይም ተንቀሳቅሷል።",
          )}
        </p>
        <div className="mt-6">
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("Go to login", "ወደ መግቢያ ሂድ")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const lang = typeof window !== "undefined" && window.localStorage.getItem("lang") === "am" ? "am" : "en";
  const t = (en: string, am: string) => (lang === "am" ? am : en);
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t("This page didn't load", "ይህ ገጽ አልተጫነም")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "Something went wrong on our end. You can try refreshing or head back home.",
            "በእኛ በኩል ችግር ተፈጥሯል። እባክዎ ዳግም ይሞክሩ ወይም ወደ መነሻ ይመለሱ።",
          )}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("Try again", "ደግመው ይሞክሩ")}
          </button>
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t("Go to login", "ወደ መግቢያ ሂድ")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#d7371d" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "EthioPlate" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { title: BRAND_NAME },
      { name: "description", content: "POS, station tickets, inventory, reservations, catering, ETB, VAT, Telebirr, CBE Birr, Amharic, and English for Ethiopian bars and restaurants." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/icons/icon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png", sizes: "180x180" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

function useAuthState() {
  // Accounts live only in the API; there is no local/demo sign-in.
  const authMode = "backend" as const;
  const [user, setUser] = useState<AuthUser | null>(null);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);

  /** Signed-in user + the staff list, or a clean signed-out state. */
  const applySession = useCallback(async (sessionUser: SessionUser | null) => {
    if (!sessionUser) {
      setUser(null);
      setUsers([]);
      return null;
    }
    const nextUser = toAuthUser(sessionUser);
    setUser(nextUser);
    // Platform accounts have no restaurant staff list.
    if (nextUser.platformOnly) {
      setUsers([nextUser]);
      return nextUser;
    }
    try {
      setUsers(await listStaff());
    } catch (staffListError) {
      console.warn("Failed to list staff", staffListError);
      setUsers([nextUser]);
    }
    return nextUser;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      // The old demo mode kept staff (with passwords) in this browser.
      window.localStorage.removeItem("bl_users");
    } catch {
      // ignore storage errors
    }
    // Before any session arrives: a different restaurant must not see this device's cache.
    installRestaurantSwitchGuard();
    let active = true;
    // A refresh, sign-out elsewhere (revoked session) or role change lands here.
    const unsubscribe = onSessionChange((sessionUser) => {
      if (!active) return;
      if (!sessionUser) {
        setUser(null);
        setUsers([]);
      } else {
        setUser(toAuthUser(sessionUser));
      }
    });
    void restoreSession()
      .then((sessionUser) => (active ? applySession(sessionUser) : null))
      .catch((error) => console.error("Failed to restore session", error))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [applySession]);

  // Other devices add and edit staff too: keep this device's list current
  // (waiter pickers, assignments) without having to sign in again.
  useEffect(() => {
    if (!user || user.platformOnly || typeof window === "undefined") return;
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      void listStaff().then(setUsers, (error) => console.warn("Failed to refresh staff", error));
    };
    // Staff changes are rare; focus also refreshes, so a slow backup timer is enough.
    const timer = window.setInterval(refresh, 5 * 60_000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [user]);

  // Kept for the context shape; sign-in always goes through the API.
  const login = useCallback((_user: AuthUser) => undefined, []);

  const signInWithPassword = useCallback(async (email: string, password: string) => {
    try {
      const nextUser = await applySession(await signInWithEmail(email.trim(), password));
      return nextUser
        ? { ok: true as const, user: nextUser }
        : { ok: false as const, error: "Signed in, but no user profile was found." };
    } catch (error) {
      return { ok: false as const, error: errorMessage(error, "Sign-in failed.") };
    }
  }, [applySession]);

  const signInWithPasswordOnly = useCallback(async (password: string) => {
    const loginPassword = password.trim();
    if (!loginPassword) return { ok: false as const, error: "Enter your password." };
    try {
      const nextUser = await applySession(await signInWithStaffPassword(loginPassword));
      return nextUser
        ? { ok: true as const, user: nextUser }
        : { ok: false as const, error: "Signed in, but no user profile was found." };
    } catch (error) {
      return { ok: false as const, error: errorMessage(error, "Wrong password.") };
    }
  }, [applySession]);

  const logout = useCallback(() => {
    // Device printer setup must survive logout on shared POS terminals.
    const printerSnapshot = snapshotPosPrinterLocalStorage();
    try {
      sessionStorage.removeItem("bl_user");
      window.localStorage.removeItem("bl_user");
    } catch {
      // ignore
    }
    setUser(null);
    void signOut().finally(() => restorePosPrinterLocalStorage(printerSnapshot));
  }, []);

  const refreshStaff = useCallback(async (fallback: (prev: AuthUser[]) => AuthUser[]) => {
    try {
      setUsers(await listStaff());
    } catch (staffListError) {
      console.warn("Failed to refresh staff", staffListError);
      setUsers(fallback);
    }
  }, []);

  const addUser = useCallback(async (input: AuthUserInput) => {
    try {
      const created = await createStaff(input);
      await refreshStaff((prev) => [...prev.filter((u) => u.id !== created.id), created]);
      return { ok: true as const, user: created };
    } catch (error) {
      console.error("Failed to create staff user", error);
      return { ok: false as const, error: errorMessage(error, "Staff account could not be created.") };
    }
  }, [refreshStaff]);

  const updateUser = useCallback(async (id: string, input: AuthUserInput) => {
    try {
      const updated = await updateStaff(id, input);
      if (user?.id === id) setUser(updated);
      await refreshStaff((prev) => prev.map((u) => (u.id === id ? updated : u)));
      return { ok: true as const, user: updated };
    } catch (error) {
      console.error("Failed to update staff user", error);
      return { ok: false as const, error: errorMessage(error, "Staff account could not be updated.") };
    }
  }, [user, refreshStaff]);

  const removeUser = useCallback(async (id: string) => {
    try {
      await deactivateStaff(id);
      await refreshStaff((prev) => prev.filter((u) => u.id !== id));
      return { ok: true as const };
    } catch (error) {
      console.error("Failed to remove staff user", error);
      return { ok: false as const, error: errorMessage(error, "Staff account could not be removed.") };
    }
  }, [refreshStaff]);

  return useMemo(
    () => ({
      user,
      users,
      authMode,
      loading,
      login,
      signInWithPassword,
      signInWithPasswordOnly,
      logout,
      addUser,
      updateUser,
      removeUser,
    }),
    [user, users, authMode, loading, login, signInWithPassword, signInWithPasswordOnly, logout, addUser, updateUser, removeUser],
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const auth = useAuthState();
  const [lang, setLang] = useState<AppLang>("en");
  const [calendar, setCalendar] = useState<AppCalendar>("gregorian");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedLang = window.localStorage.getItem("lang");
    if (savedLang === "am" || savedLang === "en") {
      setLang(savedLang);
    }
    const savedCalendar = window.localStorage.getItem("calendar");
    if (savedCalendar === "ethiopian" || savedCalendar === "gregorian") {
      setCalendar(savedCalendar);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", lang);
    }
    if (lang === "am") {
      setCalendar("ethiopian");
    }
  }, [lang]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("calendar", calendar);
    }
  }, [calendar]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "lang" && (event.newValue === "am" || event.newValue === "en")) {
        setLang(event.newValue);
      }
      if (event.key === "calendar" && (event.newValue === "ethiopian" || event.newValue === "gregorian")) {
        setCalendar(event.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, calendar, setCalendar }}>
      <AuthContext.Provider value={auth}>
        <QueryClientProvider client={queryClient}>
          <PwaProvider>
            <StoreProvider>
              <RestaurantInstallLinks />
              <Outlet />
            </StoreProvider>
          </PwaProvider>
          <Toaster richColors closeButton position="bottom-right" />
        </QueryClientProvider>
      </AuthContext.Provider>
    </LangContext.Provider>
  );
}

/** Keeps the install manifest and icons on this device's restaurant (name and logo). */
function RestaurantInstallLinks() {
  const logoUrl = useStore().restaurantProfile.logoUrl;
  useEffect(() => {
    applyRestaurantInstallLinks(logoUrl);
    const onTenantChanged = () => applyRestaurantInstallLinks(logoUrl);
    window.addEventListener(TENANT_CHANGED_EVENT, onTenantChanged);
    return () => window.removeEventListener(TENANT_CHANGED_EVENT, onTenantChanged);
  }, [logoUrl]);
  return null;
}

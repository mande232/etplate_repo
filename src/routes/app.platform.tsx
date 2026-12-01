import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { Card } from "@/components/ui-kit";
import { isPlatformNavActive, PLATFORM_NAV, useT } from "@/components/platform/shared";
import { useAuth } from "@/lib/auth-context";

/**
 * Platform administration: every restaurant hosted on this EthioPlate install.
 * Platform-only accounts get the sections in the sidebar of their own shell;
 * restaurant accounts with platform access see them as tabs here.
 */
export const Route = createFileRoute("/app/platform")({ component: PlatformLayout });

function PlatformLayout() {
  const { user } = useAuth();
  const t = useT();
  const path = useRouterState({ select: (s) => s.location.pathname });

  if (!user?.platformAdmin) {
    return (
      <Card className="max-w-lg">
        <div className="flex items-start gap-3">
          <Icons.ShieldOff className="size-5 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <div className="font-medium">
              {t("Platform administrators only", "ለመድረክ አስተዳዳሪዎች ብቻ")}
            </div>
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

  return (
    <div className="space-y-4">
      {!user.platformOnly && (
        <nav
          aria-label={t("Platform sections", "የመድረክ ክፍሎች")}
          className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1 w-fit max-w-full"
        >
          {PLATFORM_NAV.filter((n) => !n.platformOnly).map((n) => {
            const Icon = Icons[n.icon] as React.ComponentType<{ className?: string }>;
            const active = isPlatformNavActive(n.to, path);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`h-8 px-3 rounded-lg text-sm inline-flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? "bg-ember text-ember-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                }`}
              >
                <Icon className="size-4" />
                {t(n.en, n.am)}
              </Link>
            );
          })}
        </nav>
      )}
      <Outlet />
    </div>
  );
}

import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useRouterState, L as Link, O as Outlet } from "../_libs/tanstack__react-router.mjs";
import { aR as ShieldOff, p as Icons } from "../_libs/lucide-react.mjs";
import { u as useAuth, O as Card } from "./router-Dl6hUJaj.mjs";
import { u as useT, P as PLATFORM_NAV, i as isPlatformNavActive } from "./shared-DWAP0fub.mjs";
import "../_libs/sonner.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/react-day-picker.mjs";
import "../_libs/date-fns__tz.mjs";
import "../_libs/date-fns.mjs";
function PlatformLayout() {
  const {
    user
  } = useAuth();
  const t = useT();
  const path = useRouterState({
    select: (s) => s.location.pathname
  });
  if (!user?.platformAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "max-w-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { className: "size-5 text-muted-foreground shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: t("Platform administrators only", "ለመድረክ አስተዳዳሪዎች ብቻ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: t("This page manages every restaurant on the platform. Ask the platform owner for access.", "ይህ ገጽ በመድረኩ ያሉትን ምግብ ቤቶች ያስተዳድራል።") })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    !user.platformOnly && /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": t("Platform sections", "የመድረክ ክፍሎች"), className: "flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1 w-fit max-w-full", children: PLATFORM_NAV.filter((n) => !n.platformOnly).map((n) => {
      const Icon = Icons[n.icon];
      const active = isPlatformNavActive(n.to, path);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: n.to, className: `h-8 px-3 rounded-lg text-sm inline-flex items-center gap-1.5 whitespace-nowrap ${active ? "bg-ember text-ember-foreground" : "text-muted-foreground hover:text-foreground hover:bg-surface-2"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }),
        t(n.en, n.am)
      ] }, n.to);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {})
  ] });
}
export {
  PlatformLayout as component
};

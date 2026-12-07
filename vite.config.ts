// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

// Dev only: set DEV_API_PROXY_TARGET (e.g. https://100.31.224.159.sslip.io) to run
// the local client against a remote API. /api and /socket.io are proxied so the
// refresh cookie stays same-origin, as vercel.json does in production. Pair it
// with VITE_API_URL=/api and no VITE_WS_URL (realtime then uses the page origin).
const devApiProxyTarget = (
  process.env.DEV_API_PROXY_TARGET ??
  loadEnv("development", process.cwd(), "DEV_").DEV_API_PROXY_TARGET
)?.trim();

export default defineConfig({
  vite: devApiProxyTarget
    ? {
        server: {
          proxy: {
            "/api": {
              target: devApiProxyTarget,
              changeOrigin: true,
              secure: true,
              rewrite: (path) => path.replace(/^\/api/, ""),
            },
            "/socket.io": {
              target: devApiProxyTarget,
              changeOrigin: true,
              secure: true,
              ws: true,
            },
          },
        },
      }
    : undefined,
  nitro: {
    preset: "vercel",
    vercel: {
      functions: {
        runtime: "nodejs22.x",
      },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

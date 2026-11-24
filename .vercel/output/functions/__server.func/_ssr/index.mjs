let lastCapturedError;
const TTL_MS = 5e3;
function isFreshCapture(entry) {
  return Boolean(entry && Date.now() - entry.at <= TTL_MS);
}
function record(error, source) {
  if (isFreshCapture(lastCapturedError)) {
    return;
  }
  lastCapturedError = { error, at: Date.now(), source };
}
if (typeof globalThis.addEventListener === "function") {
  globalThis.addEventListener(
    "error",
    (event) => record(event.error ?? event, "globalThis.error")
  );
  globalThis.addEventListener(
    "unhandledrejection",
    (event) => record(event.reason, "globalThis.unhandledrejection")
  );
}
const processLike = typeof globalThis === "object" && "process" in globalThis ? globalThis.process : void 0;
processLike?.on?.("uncaughtException", (error) => {
  record(error, "process.uncaughtException");
});
processLike?.on?.("unhandledRejection", (reason) => {
  record(reason, "process.unhandledRejection");
});
function captureError(error, source = "manual") {
  record(error, source);
}
function consumeLastCapturedError() {
  if (!lastCapturedError) return void 0;
  if (!isFreshCapture(lastCapturedError)) {
    lastCapturedError = void 0;
    return void 0;
  }
  const { error, source } = lastCapturedError;
  lastCapturedError = void 0;
  if (error instanceof Error && !error.message.includes(`[captured via ${source}]`)) {
    error.message = `${error.message} [captured via ${source}]`;
  }
  return error;
}
function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function renderErrorPage(details) {
  const detailBlock = details ? `<details style="margin-top:1rem;text-align:left;border:1px solid #d1d5db;border-radius:0.5rem;padding:0.75rem 1rem;background:#fff;"><summary style="cursor:pointer;font-weight:600;">Error details</summary><pre style="white-space:pre-wrap;word-break:break-word;margin:0.75rem 0 0;font-size:0.875rem;color:#374151;">${escapeHtml(details)}</pre></details>` : "";
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      ${detailBlock}
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
let serverEntryPromise;
async function getServerEntry() {
  if (!serverEntryPromise) {
    serverEntryPromise = import("./server-Cd4ylmLA.mjs").then((n) => n.s).then(
      (m) => m.default ?? m
    );
  }
  return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;
  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }
  const swallowed = consumeLastCapturedError();
  const diagnostic = swallowed ?? new Error(`h3 swallowed SSR error: ${body}`);
  console.error(diagnostic);
  return new Response(renderErrorPage(describeError(diagnostic)), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" }
  });
}
function describeError(error) {
  if (error instanceof Error) {
    return [error.name, error.message, error.stack].filter(Boolean).join("\n");
  }
  if (typeof error === "string") return error;
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
}
const server = {
  async fetch(request, env, ctx) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      if (response.status >= 500) {
        const cloned = response.clone();
        const contentType = cloned.headers.get("content-type") ?? "";
        const body = await cloned.text().catch(() => "");
        captureError(
          new Error(
            [
              `SSR request failed for ${request.method} ${new URL(request.url).pathname}`,
              `status=${response.status}`,
              `content-type=${contentType || "unknown"}`,
              body ? `body=${body}` : "body=<empty>"
            ].join("\n")
          ),
          "server.fetch.response"
        );
      }
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      captureError(error, "server.fetch.catch");
      if (error instanceof Response) {
        return error;
      }
      console.error(error);
      return new Response(renderErrorPage(describeError(error)), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }
  }
};
export {
  server as default,
  renderErrorPage as r
};

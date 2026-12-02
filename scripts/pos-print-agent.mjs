#!/usr/bin/env node
/**
 * EthioPlate print agent
 *
 * Dual mode:
 * 1) Legacy LAN agent — HTTP POST /print → TCP ESC/POS (port 9100)
 * 2) Gateway worker — claims print jobs from the EthioPlate API and prints
 *    sequentially via Windows RAW printer or network ESC/POS.
 *
 * Gateway usage (cashier laptop; the account must be a Cashier, Supervisor,
 * Branch Manager or Administrator):
 *   set VITE_API_URL=https://api.example.com
 *   set PRINT_GATEWAY_EMAIL=cashier@...
 *   set PRINT_GATEWAY_PASSWORD=...
 *   set PRINT_GATEWAY_CODE=CASHIER-LAPTOP-01
 *   set PRINT_ADAPTER=windows
 *   set WINDOWS_PRINTER_NAME=XP-80C
 *   npm run print-agent
 *
 * Legacy / network:
 *   POS_PRINT_AGENT_PORT=9101 POS_PRINTER_HOST=192.168.1.50 npm run print-agent
 */

import http from "node:http";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { io } from "socket.io-client";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = path.resolve(ROOT_DIR, "..");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const text = fs.readFileSync(filePath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(path.join(PROJECT_DIR, ".env.local"));
loadEnvFile(path.join(PROJECT_DIR, ".env"));

const AGENT_PORT = Number(process.env.POS_PRINT_AGENT_PORT || 9101);
const DEFAULT_HOST = process.env.POS_PRINTER_HOST || "192.168.1.50";
const DEFAULT_PORT = Number(process.env.POS_PRINTER_PORT || 9100);
const TIMEOUT_MS = Number(process.env.POS_PRINT_TIMEOUT_MS || 8000);

const API_URL = (process.env.PRINT_API_URL || process.env.VITE_API_URL || "").replace(/\/+$/, "");
const GATEWAY_EMAIL = process.env.PRINT_GATEWAY_EMAIL || "";
const GATEWAY_PASSWORD = process.env.PRINT_GATEWAY_PASSWORD || "";
const GATEWAY_CODE = (process.env.PRINT_GATEWAY_CODE || "CASHIER-LAPTOP-01").trim().toUpperCase();
const PRINT_ADAPTER = (process.env.PRINT_ADAPTER || "windows").trim().toLowerCase();
const WINDOWS_PRINTER_NAME = process.env.WINDOWS_PRINTER_NAME || "XP-80C";
const HEARTBEAT_MS = Number(process.env.PRINT_HEARTBEAT_MS || 30_000);
/** Fast fallback poll; the API's live push wakes the worker immediately. */
const POLL_MS = Number(process.env.PRINT_POLL_MS || 2_000);
/** Slower safety poll while live push is connected (push already wakes the worker). */
const IDLE_POLL_MS = Number(process.env.PRINT_IDLE_POLL_MS || 15_000);
/** Longest wait between printer reconnect attempts during an outage. */
const MAX_BACKOFF_MS = Number(process.env.PRINT_MAX_BACKOFF_MS || 30_000);
const API_TIMEOUT_MS = Number(process.env.PRINT_API_TIMEOUT_MS || 15_000);
// Stable across restarts so the audit log shows one worker per laptop.
const WORKER_ID = process.env.PRINT_WORKER_ID || `${os.hostname()}-${GATEWAY_CODE}`;

const STATE_DIR = path.join(
  process.env.APPDATA || process.env.HOME || os.tmpdir(),
  "ethioplate-print-agent",
);
const PROCESSED_PATH = path.join(STATE_DIR, "processed.json");
const UNCERTAIN_PATH = path.join(STATE_DIR, "uncertain.json");

const gatewayEnabled = Boolean(API_URL && GATEWAY_EMAIL && GATEWAY_PASSWORD);

/** @type {Set<string>} */
let processedIds = new Set();
/** @type {Set<string>} */
let uncertainIds = new Set();
let busy = false;
let gatewayId = null;
let wakeQueue = false;

function ensureStateDir() {
  fs.mkdirSync(STATE_DIR, { recursive: true });
}

function loadJsonSet(filePath) {
  try {
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return new Set(Array.isArray(raw) ? raw.map(String) : []);
  } catch {
    return new Set();
  }
}

function saveJsonSet(filePath, set) {
  ensureStateDir();
  fs.writeFileSync(filePath, JSON.stringify([...set].slice(-500), null, 2));
}

function markProcessed(jobId) {
  processedIds.add(jobId);
  uncertainIds.delete(jobId);
  saveJsonSet(PROCESSED_PATH, processedIds);
  saveJsonSet(UNCERTAIN_PATH, uncertainIds);
}

function markUncertain(jobId) {
  uncertainIds.add(jobId);
  saveJsonSet(UNCERTAIN_PATH, uncertainIds);
}

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Printer-Host, X-Printer-Port");
  res.setHeader("Access-Control-Allow-Private-Network", "true");
}

function send(res, status, body) {
  cors(res);
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

/**
 * Marks an error as "the printer was never reached": nothing printed, so the
 * job can safely wait in the queue until the printer is back.
 */
function notPrinted(error) {
  const wrapped = error instanceof Error ? error : new Error(String(error));
  wrapped.notPrinted = true;
  return wrapped;
}

function tcpPrint(host, port, payload) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let connected = false;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      try {
        socket.destroy();
      } catch {
        /* ignore */
      }
      if (error) reject(connected ? error : notPrinted(error));
      else resolve();
    };
    const socket = net.createConnection({ host, port }, () => {
      connected = true;
      socket.write(payload, (error) => {
        if (error) {
          finish(error);
          return;
        }
        // Resolve as soon as bytes are written. Many thermal printers keep the
        // TCP session open and waiting for close used to stall ~TIMEOUT_MS.
        socket.end();
        finish();
      });
    });
    socket.setTimeout(TIMEOUT_MS);
    socket.on("timeout", () => finish(new Error(`Printer timeout ${host}:${port}`)));
    socket.on("error", (error) => finish(error));
  });
}

/** ESC/POS text → bytes (ASCII + Latin-1 fallback for simple tickets). */
function textToEscPos(text) {
  const init = Buffer.from([0x1b, 0x40]);
  const body = Buffer.from(String(text ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n"), "utf8");
  const feed = Buffer.from([0x0a, 0x0a, 0x0a]);
  const cut = Buffer.from([0x1d, 0x56, 0x00]);
  return Buffer.concat([init, body, feed, cut]);
}

function listWindowsPrinters() {
  return new Promise((resolve) => {
    if (process.platform !== "win32") {
      resolve([]);
      return;
    }
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-Command", "Get-Printer | Select-Object -ExpandProperty Name"],
      { windowsHide: true },
    );
    let stdout = "";
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.on("error", () => resolve([]));
    child.on("close", () => {
      const names = stdout
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      resolve(names);
    });
  });
}

const RAW_PRINTER_HELPER_CS = `
using System;
using System.IO;
using System.Runtime.InteropServices;
public class RawPrinterHelper {
  [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Ansi)]
  public class DOCINFOA {
    [MarshalAs(UnmanagedType.LPStr)] public string pDocName;
    [MarshalAs(UnmanagedType.LPStr)] public string pOutputFile;
    [MarshalAs(UnmanagedType.LPStr)] public string pDataType;
  }
  [DllImport("winspool.Drv", EntryPoint="OpenPrinterA", SetLastError=true)]
  public static extern bool OpenPrinter(string src, out IntPtr hPrinter, IntPtr pd);
  [DllImport("winspool.Drv", EntryPoint="ClosePrinter", SetLastError=true)]
  public static extern bool ClosePrinter(IntPtr hPrinter);
  [DllImport("winspool.Drv", EntryPoint="StartDocPrinterA", SetLastError=true)]
  public static extern bool StartDocPrinter(IntPtr hPrinter, int level, [In] DOCINFOA di);
  [DllImport("winspool.Drv", EntryPoint="EndDocPrinter", SetLastError=true)]
  public static extern bool EndDocPrinter(IntPtr hPrinter);
  [DllImport("winspool.Drv", EntryPoint="StartPagePrinter", SetLastError=true)]
  public static extern bool StartPagePrinter(IntPtr hPrinter);
  [DllImport("winspool.Drv", EntryPoint="EndPagePrinter", SetLastError=true)]
  public static extern bool EndPagePrinter(IntPtr hPrinter);
  [DllImport("winspool.Drv", EntryPoint="WritePrinter", SetLastError=true)]
  public static extern bool WritePrinter(IntPtr hPrinter, IntPtr pBytes, int dwCount, out int dwWritten);
  public static void SendBytes(string printerName, string filePath) {
    IntPtr hPrinter;
    if (!OpenPrinter(printerName, out hPrinter, IntPtr.Zero)) throw new Exception("OpenPrinter failed for " + printerName);
    try {
      DOCINFOA di = new DOCINFOA();
      di.pDocName = "EthioPlate";
      di.pDataType = "RAW";
      if (!StartDocPrinter(hPrinter, 1, di)) throw new Exception("StartDocPrinter failed");
      try {
        if (!StartPagePrinter(hPrinter)) throw new Exception("StartPagePrinter failed");
        try {
          byte[] bytes = File.ReadAllBytes(filePath);
          IntPtr pUnmanaged = Marshal.AllocCoTaskMem(bytes.Length);
          Marshal.Copy(bytes, 0, pUnmanaged, bytes.Length);
          try {
            int written;
            if (!WritePrinter(hPrinter, pUnmanaged, bytes.Length, out written)) throw new Exception("WritePrinter failed");
          } finally { Marshal.FreeCoTaskMem(pUnmanaged); }
        } finally { EndPagePrinter(hPrinter); }
      } finally { EndDocPrinter(hPrinter); }
    } finally { ClosePrinter(hPrinter); }
  }
}
`;

/** One long-lived PowerShell so we do not recompile C# / spawn a process per job (major latency). */
let printWorker = null;
let printWorkerBuffer = "";
/** @type {{resolve:(v?:unknown)=>void, reject:(e:Error)=>void, binPath:string}[]} */
let printWaiters = [];
let printWorkerStarting = null;

function resetPrintWorker(error) {
  const waiters = printWaiters;
  printWaiters = [];
  printWorkerBuffer = "";
  printWorker = null;
  printWorkerStarting = null;
  for (const waiter of waiters) {
    try {
      fs.unlinkSync(waiter.binPath);
    } catch {
      /* ignore */
    }
    waiter.reject(error instanceof Error ? error : new Error(String(error || "print worker stopped")));
  }
}

function ensurePrintWorker() {
  if (printWorker && printWorker.stdin.writable) return Promise.resolve();
  if (printWorkerStarting) return printWorkerStarting;

  printWorkerStarting = new Promise((resolve, reject) => {
    const script = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
${RAW_PRINTER_HELPER_CS}
'@
[Console]::Out.WriteLine('READY')
[Console]::Out.Flush()
while ($true) {
  $line = [Console]::In.ReadLine()
  if ($null -eq $line) { break }
  if ($line -eq 'EXIT') { break }
  try {
    $req = $line | ConvertFrom-Json
    [RawPrinterHelper]::SendBytes([string]$req.printer, [string]$req.file)
    [Console]::Out.WriteLine('OK')
  } catch {
    $msg = $_.Exception.Message -replace '[\\r\\n]+',' '
    [Console]::Out.WriteLine(('ERR:' + $msg))
  }
  [Console]::Out.Flush()
}
`;
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", script],
      { windowsHide: true, stdio: ["pipe", "pipe", "pipe"] },
    );
    printWorker = child;
    let ready = false;
    const readyTimer = setTimeout(() => {
      if (!ready) {
        child.kill();
        resetPrintWorker(new Error("Windows print worker failed to start"));
        reject(new Error("Windows print worker failed to start"));
      }
    }, 20_000);

    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      printWorkerBuffer += String(chunk);
      let idx;
      while ((idx = printWorkerBuffer.indexOf("\n")) >= 0) {
        const line = printWorkerBuffer.slice(0, idx).replace(/\r$/, "");
        printWorkerBuffer = printWorkerBuffer.slice(idx + 1);
        if (!ready) {
          if (line === "READY") {
            ready = true;
            clearTimeout(readyTimer);
            printWorkerStarting = null;
            console.log("[gateway] Windows print worker ready (persistent PowerShell)");
            resolve();
          }
          continue;
        }
        const waiter = printWaiters.shift();
        if (!waiter) continue;
        try {
          fs.unlinkSync(waiter.binPath);
        } catch {
          /* ignore */
        }
        if (line === "OK") waiter.resolve();
        else {
          const message = line.startsWith("ERR:") ? line.slice(4) : line || "print worker error";
          // Failing before WritePrinter means no bytes were sent.
          const error = /OpenPrinter|StartDocPrinter|StartPagePrinter/.test(message)
            ? notPrinted(message)
            : new Error(message);
          waiter.reject(error);
        }
      }
    });
    child.stderr.on("data", (chunk) => {
      console.warn(`[gateway] print worker stderr: ${String(chunk).trim()}`);
    });
    child.on("error", (error) => {
      clearTimeout(readyTimer);
      resetPrintWorker(error);
      if (!ready) reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(readyTimer);
      const err = new Error(`Windows print worker exited (code ${code ?? "?"})`);
      resetPrintWorker(err);
      if (!ready) reject(err);
    });
  });

  return printWorkerStarting;
}

function windowsRawPrint(printerName, bytes) {
  return ensurePrintWorker().catch((error) => Promise.reject(notPrinted(error))).then(
    () =>
      new Promise((resolve, reject) => {
        ensureStateDir();
        const binPath = path.join(STATE_DIR, `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.bin`);
        fs.writeFileSync(binPath, bytes);
        const payload = `${JSON.stringify({ printer: printerName, file: binPath })}\n`;
        printWaiters.push({
          resolve,
          reject: (error) => {
            void listWindowsPrinters().then((names) => {
              const available = names.length ? names.join(", ") : "(none found)";
              const wrapped = new Error(
                `${error.message}. Set WINDOWS_PRINTER_NAME in .env.local to an installed printer. Available: ${available}`,
              );
              wrapped.notPrinted = Boolean(error.notPrinted);
              reject(wrapped);
            });
          },
          binPath,
        });
        try {
          printWorker.stdin.write(payload);
        } catch (error) {
          printWaiters.pop();
          try {
            fs.unlinkSync(binPath);
          } catch {
            /* ignore */
          }
          resetPrintWorker(error);
          reject(error instanceof Error ? error : new Error(String(error)));
        }
      }),
  );
}

async function printPayload(payload) {
  const text = typeof payload?.text === "string" ? payload.text : "";
  if (!text.trim()) throw new Error("Empty print payload");
  const bytes = Buffer.isBuffer(payload?.bytes)
    ? payload.bytes
    : textToEscPos(text);

  if (PRINT_ADAPTER === "network") {
    await tcpPrint(DEFAULT_HOST, DEFAULT_PORT, bytes);
    return;
  }
  if (process.platform !== "win32") {
    throw new Error("Windows RAW adapter requires Windows. Set PRINT_ADAPTER=network for TCP.");
  }
  await windowsRawPrint(WINDOWS_PRINTER_NAME, bytes);
}

// --- HTTP legacy server ----------------------------------------------------

const server = http.createServer(async (req, res) => {
  cors(res);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && (req.url === "/" || req.url === "/health")) {
    send(
      res,
      200,
      `ok ethioplate-print-agent gateway=${gatewayEnabled ? GATEWAY_CODE : "off"} adapter=${PRINT_ADAPTER} default=${DEFAULT_HOST}:${DEFAULT_PORT}\n`,
    );
    return;
  }

  if (req.method === "POST" && req.url?.startsWith("/print")) {
    try {
      const body = await readBody(req);
      if (!body.length) {
        send(res, 400, "Empty print body\n");
        return;
      }
      const host = String(req.headers["x-printer-host"] || DEFAULT_HOST).trim();
      const port = Number(req.headers["x-printer-port"] || DEFAULT_PORT);
      if (!host || !Number.isFinite(port) || port <= 0) {
        send(res, 400, "Invalid printer host/port\n");
        return;
      }
      await tcpPrint(host, port, body);
      console.log(`[print] ${body.length} bytes -> ${host}:${port}`);
      send(res, 200, "printed\n");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[print] failed: ${message}`);
      send(res, 502, `${message}\n`);
    }
    return;
  }

  send(res, 404, "Not found. POST /print with raw ESC/POS bytes.\n");
});

server.listen(AGENT_PORT, "0.0.0.0", () => {
  console.log(`EthioPlate print agent listening on http://0.0.0.0:${AGENT_PORT}`);
  console.log(`Default TCP printer ${DEFAULT_HOST}:${DEFAULT_PORT}`);
  if (gatewayEnabled) {
    console.log(`Gateway mode ON code=${GATEWAY_CODE} adapter=${PRINT_ADAPTER}`);
  } else {
    const missing = [
      !API_URL && "VITE_API_URL",
      !GATEWAY_EMAIL && "PRINT_GATEWAY_EMAIL",
      !GATEWAY_PASSWORD && "PRINT_GATEWAY_PASSWORD",
    ].filter(Boolean);
    console.log(`Gateway mode OFF (missing ${missing.join(", ")})`);
    console.log("Add those to .env.local, then restart npm run print-agent.");
  }
});

// --- Gateway worker --------------------------------------------------------

/**
 * Minimal API client for the agent: signs in once with the gateway account,
 * then keeps the session alive with the refresh cookie (handled by hand, since
 * Node's fetch has no cookie jar). Re-signs in if the session is lost.
 */
function createApiClient() {
  let accessToken = null;
  let expiresAt = 0;
  let refreshCookie = null;

  function captureRefreshCookie(res) {
    for (const header of res.headers.getSetCookie?.() ?? []) {
      const [pair] = header.split(";");
      if (pair.startsWith("ep_refresh=")) refreshCookie = pair.slice("ep_refresh=".length) || null;
    }
  }

  async function startSession(path, init) {
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      ...init,
    });
    if (!res.ok) return null;
    captureRefreshCookie(res);
    const session = await res.json();
    accessToken = session.accessToken;
    expiresAt = Date.now() + session.expiresIn * 1000;
    return session;
  }

  async function signIn() {
    const session = await startSession("/auth/login", {
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: GATEWAY_EMAIL, password: GATEWAY_PASSWORD }),
    });
    if (!session) throw new Error("Gateway sign-in failed: check PRINT_GATEWAY_EMAIL / PASSWORD");
    return session;
  }

  async function token() {
    if (accessToken && Date.now() < expiresAt - 30_000) return accessToken;
    const refreshed = refreshCookie
      ? await startSession("/auth/refresh", { headers: { cookie: `ep_refresh=${refreshCookie}` } })
      : null;
    if (!refreshed) await signIn();
    return accessToken;
  }

  async function request(method, path, body) {
    const send = async () =>
      fetch(`${API_URL}${path}`, {
        method,
        headers: {
          authorization: `Bearer ${await token()}`,
          ...(body === undefined ? {} : { "content-type": "application/json" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        // A hung request must never stall the queue.
        signal: AbortSignal.timeout(API_TIMEOUT_MS),
      });
    let res = await send();
    if (res.status === 401) {
      accessToken = null;
      res = await send();
    }
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok) {
      const error = new Error(data?.message || `${method} ${path} failed (${res.status})`);
      error.status = res.status;
      throw error;
    }
    return data;
  }

  return { signIn, token, request };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Signs in and binds the gateway, retrying until the network/API is reachable. */
async function connectGateway(api) {
  for (let attempt = 0; ; attempt++) {
    try {
      const session = await api.signIn();
      console.log(`[gateway] signed in as ${session.user?.email} (${session.user?.role})`);
      const { gateway } = await api.request(
        "GET",
        `/print/gateways/${encodeURIComponent(GATEWAY_CODE)}`,
      );
      return gateway;
    } catch (error) {
      const delay = Math.min(2_000 * 2 ** attempt, 60_000);
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[gateway] cannot reach the API (${message}); retrying in ${delay / 1000}s`);
      await sleep(delay);
    }
  }
}

async function runGatewayWorker() {
  processedIds = loadJsonSet(PROCESSED_PATH);
  uncertainIds = loadJsonSet(UNCERTAIN_PATH);

  const api = createApiClient();
  const gateway = await connectGateway(api);
  const code = encodeURIComponent(GATEWAY_CODE);
  if (gateway) {
    gatewayId = gateway.id;
    console.log(`[gateway] bound to ${gateway.name} (${gateway.id})`);
  } else {
    // Created by the API with the first print job queued for this code.
    console.log(`[gateway] ${GATEWAY_CODE} has no jobs yet; waiting for the first one`);
  }
  console.log(`[gateway] Windows printer name="${WINDOWS_PRINTER_NAME}" adapter=${PRINT_ADAPTER}`);
  if (PRINT_ADAPTER === "windows") {
    const names = await listWindowsPrinters();
    console.log(`[gateway] installed printers: ${names.join(" | ") || "(none)"}`);
    if (!names.includes(WINDOWS_PRINTER_NAME)) {
      console.warn(
        `[gateway] "${WINDOWS_PRINTER_NAME}" is not installed. Pair the XPrinter in Windows Bluetooth, add it as a printer, then set WINDOWS_PRINTER_NAME to that exact name.`,
      );
    }
  }

  /** Printer health as last reported to the API. */
  let printerStatus = "ONLINE";
  /** While the printer is unreachable, claiming pauses until this time. */
  let printerDownUntil = 0;
  let outageAttempts = 0;
  let pushConnected = false;
  let pollTimer = null;
  let retryTimer = null;

  async function heartbeat() {
    try {
      const res = await api.request("POST", `/print/gateways/${code}/heartbeat`, {
        status: "ONLINE",
        printerStatus,
      });
      if (!gatewayId && res?.gateway?.id) {
        gatewayId = res.gateway.id;
        console.log(`[gateway] bound to ${res.gateway.name} (${gatewayId})`);
      }
    } catch (error) {
      if (error.status !== 404) console.warn(`[gateway] heartbeat failed: ${error.message}`);
    }
  }

  function setPrinterStatus(next) {
    if (printerStatus === next) return;
    printerStatus = next;
    void heartbeat();
  }

  const jobAction = (jobId, action, body) =>
    api.request("POST", `/print/jobs/${encodeURIComponent(jobId)}/${action}`, body ?? {});

  /** Completes a job and, in the same call, claims the next one. */
  async function completeAndClaimNext(jobId) {
    const res = await jobAction(jobId, "complete", { claimNext: true, workerId: WORKER_ID });
    return res?.next ?? null;
  }

  async function claimFirst() {
    try {
      const res = await api.request("POST", `/print/gateways/${code}/claim`, {
        workerId: WORKER_ID,
      });
      return res?.job ?? null;
    } catch (error) {
      if (error.status !== 404) console.error(`[gateway] claim failed: ${error.message}`);
      return null;
    }
  }

  /** Prints one claimed job; returns the next claimed job, or null to stop. */
  async function handleJob(job) {
    if (processedIds.has(job.id)) {
      console.warn(`[gateway] skip already-processed ${job.id}`);
      return completeAndClaimNext(job.id);
    }
    if (uncertainIds.has(job.id)) {
      console.warn(`[gateway] skip uncertain ${job.id} — cashier must review`);
      await jobAction(job.id, "fail", { error: "UNCERTAIN_STATE_NEEDS_REVIEW", requeue: false });
      return claimFirst();
    }

    console.log(`[gateway] printing ${job.id} (${job.job_type})`);
    const started = Date.now();
    await jobAction(job.id, "printing");
    markUncertain(job.id);
    try {
      await printPayload(job.payload);
    } catch (printError) {
      const message = printError instanceof Error ? printError.message : String(printError);
      if (printError?.notPrinted) {
        // Printer off / out of range: nothing printed. Put the ticket back and
        // wait for the printer instead of failing every queued ticket.
        uncertainIds.delete(job.id);
        saveJsonSet(UNCERTAIN_PATH, uncertainIds);
        await jobAction(job.id, "fail", { error: message.slice(0, 500), notPrinted: true });
        outageAttempts += 1;
        const delay = Math.min(2_000 * 2 ** (outageAttempts - 1), MAX_BACKOFF_MS);
        printerDownUntil = Date.now() + delay;
        console.error(
          `[gateway] printer unreachable (${message}); ${job.id} kept in queue, retrying in ${delay / 1000}s`,
        );
        setPrinterStatus("OFFLINE");
        return null;
      }
      // Bytes may have reached the printer: never reprint blindly.
      console.error(`[gateway] print failed ${job.id}: ${message}`);
      await jobAction(job.id, "fail", { error: message.slice(0, 500), requeue: false });
      setPrinterStatus("DEGRADED");
      return claimFirst();
    }

    markProcessed(job.id);
    if (outageAttempts > 0) console.log("[gateway] printer is back");
    outageAttempts = 0;
    printerDownUntil = 0;
    setPrinterStatus("ONLINE");
    const next = await completeAndClaimNext(job.id);
    console.log(`[gateway] printed ${job.id} in ${Date.now() - started}ms`);
    return next;
  }

  async function processQueue() {
    if (busy) return;
    busy = true;
    try {
      let job = await claimFirst();
      while (job) job = await handleJob(job);
    } catch (error) {
      // A claimed job whose update failed is recovered by the API (stale claims
      // go back to the queue; stale prints are flagged for review).
      console.error(`[gateway] job update failed: ${error.message}`);
    } finally {
      busy = false;
      if (wakeQueue) {
        wakeQueue = false;
        requestProcess();
      }
    }
  }

  function requestProcess() {
    const waitMs = printerDownUntil - Date.now();
    if (waitMs > 0) {
      // Printer outage: one retry when the backoff ends, not one per wake-up.
      if (!retryTimer) {
        retryTimer = setTimeout(() => {
          retryTimer = null;
          requestProcess();
        }, waitMs);
      }
      return;
    }
    if (busy) {
      wakeQueue = true;
      return;
    }
    void processQueue();
  }

  /** Fast poll only when live push is down; push covers the normal case. */
  function schedulePoll() {
    if (pollTimer) clearTimeout(pollTimer);
    pollTimer = setTimeout(
      () => {
        requestProcess();
        schedulePoll();
      },
      pushConnected ? IDLE_POLL_MS : POLL_MS,
    );
  }

  await heartbeat();
  if (PRINT_ADAPTER === "windows") {
    try {
      await ensurePrintWorker();
    } catch (error) {
      console.warn(
        `[gateway] print worker warmup failed: ${error instanceof Error ? error.message : error}`,
      );
    }
  }
  console.log(
    `[gateway] ONLINE worker=${WORKER_ID} — live push, poll ${IDLE_POLL_MS}ms (${POLL_MS}ms when push is down)`,
  );
  requestProcess();
  schedulePoll();

  setInterval(() => {
    void heartbeat();
  }, HEARTBEAT_MS);

  // Live push: a queued job on this gateway wakes the worker immediately.
  const socket = io(API_URL, {
    path: "/socket.io",
    transports: ["websocket"],
    auth: (cb) => {
      api.token().then(
        (token) => cb({ token }),
        () => cb({ token: "" }),
      );
    },
  });
  socket.on("connect", () => {
    console.log("[gateway] live push connected");
    pushConnected = true;
    schedulePoll();
    requestProcess();
  });
  socket.on("disconnect", (reason) => {
    console.warn(`[gateway] live push disconnected (${reason}) — using fast poll`);
    pushConnected = false;
    schedulePoll();
    // Reconnect on any server-side or transport disconnect.
    if (reason !== "io client disconnect") {
      setTimeout(() => {
        if (!socket.connected) socket.connect();
      }, 5_000);
    }
  });
  socket.on("connect_error", (err) => {
    console.warn(`[gateway] live push error (${err?.message}) — retrying`);
    pushConnected = false;
    schedulePoll();
    setTimeout(() => {
      if (!socket.connected) socket.connect();
    }, 5_000);
  });
  socket.on("db:change", (change) => {
    if (change.event === "RESYNC") return requestProcess();
    if (change.table !== "print_jobs" || !change.row) return;
    if (gatewayId && change.row.gateway_id !== gatewayId) return;
    if (change.row.status === "QUEUED") requestProcess();
  });

  process.on("SIGINT", async () => {
    console.log("[gateway] shutting down");
    socket.disconnect();
    try {
      printWorker?.stdin?.write("EXIT\n");
    } catch {
      /* ignore */
    }
    printWorker?.kill();
    process.exit(0);
  });
}

process.on("unhandledRejection", (error) => {
  console.error("[agent] unhandled:", error instanceof Error ? error.message : error);
});

if (gatewayEnabled) {
  runGatewayWorker().catch((error) => {
    console.error("[gateway] fatal:", error instanceof Error ? error.message : error);
    process.exit(1); // let Task Scheduler / the service wrapper restart us
  });
}

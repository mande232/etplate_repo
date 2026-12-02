import { api, isBackendConfigured } from "./backend/http.ts";
import { subscribeDbChanges } from "./backend/realtime.ts";
import { loadPosPrinterSettings, resolvedPrinterMode } from "./pos-printer.ts";

export type PrintJobStatus =
  | "QUEUED"
  | "CLAIMED"
  | "PRINTING"
  | "PRINTED"
  | "FAILED"
  | "CANCELLED";

export type PrintJobType = "STATION_BONO" | "CUSTOMER_RECEIPT" | "REPRINT" | "TEST";

export type PrintJobPayload = {
  text: string;
  station?: string;
  paperWidth?: "58mm" | "80mm";
  orderNo?: string;
  tableNumber?: string;
  area?: string;
  meta?: Record<string, unknown>;
};

export type PrintJob = {
  id: string;
  orderId?: string;
  printerId?: string;
  gatewayId: string;
  jobType: PrintJobType;
  status: PrintJobStatus;
  payload: PrintJobPayload;
  attemptCount: number;
  maxAttempts: number;
  requestedBy?: string;
  claimedBy?: string;
  claimedAt?: string;
  printedAt?: string;
  failedAt?: string;
  errorMessage?: string;
  reprintOf?: string;
  reprintReason?: string;
  idempotencyKey: string;
  createdAt: string;
  updatedAt: string;
};

export type PrintGateway = {
  id: string;
  code: string;
  name: string;
  branch: string;
  status: "ONLINE" | "OFFLINE" | "DEGRADED";
  lastSeenAt?: string;
  claimedByUserId?: string;
  createdAt: string;
  updatedAt: string;
};

export type PrinterRecord = {
  id: string;
  name: string;
  printerType: string;
  connectionType: "bluetooth" | "network" | "windows";
  stationId?: string;
  gatewayId: string;
  paperWidth: "58mm" | "80mm";
  status: "ONLINE" | "OFFLINE" | "DEGRADED";
  lastSeenAt?: string;
};

const DEFAULT_GATEWAY_CODE = "CASHIER-LAPTOP-01";

type PrintJobRow = {
  id: string;
  order_id: string | null;
  printer_id: string | null;
  gateway_id: string;
  job_type: PrintJobType;
  status: PrintJobStatus;
  payload: PrintJobPayload | null;
  attempt_count: number;
  max_attempts: number;
  requested_by: string | null;
  claimed_by: string | null;
  claimed_at: string | null;
  printed_at: string | null;
  failed_at: string | null;
  error_message: string | null;
  reprint_of: string | null;
  reprint_reason: string | null;
  idempotency_key: string;
  created_at: string;
  updated_at: string;
};

type GatewayRow = {
  id: string;
  code: string;
  name: string;
  branch: string;
  status: PrintGateway["status"];
  last_seen_at: string | null;
  claimed_by_user_id: string | null;
  created_at: string;
  updated_at: string;
};

type PrinterRow = {
  id: string;
  name: string;
  printer_type: string;
  connection_type: PrinterRecord["connectionType"];
  station_id: string | null;
  gateway_id: string;
  paper_width: "58mm" | "80mm";
  status: PrinterRecord["status"];
  last_seen_at: string | null;
};

function jobFromRow(row: PrintJobRow): PrintJob {
  return {
    id: row.id,
    orderId: row.order_id ?? undefined,
    printerId: row.printer_id ?? undefined,
    gatewayId: row.gateway_id,
    jobType: row.job_type,
    status: row.status,
    payload: row.payload ?? { text: "" },
    attemptCount: row.attempt_count,
    maxAttempts: row.max_attempts,
    requestedBy: row.requested_by ?? undefined,
    claimedBy: row.claimed_by ?? undefined,
    claimedAt: row.claimed_at ?? undefined,
    printedAt: row.printed_at ?? undefined,
    failedAt: row.failed_at ?? undefined,
    errorMessage: row.error_message ?? undefined,
    reprintOf: row.reprint_of ?? undefined,
    reprintReason: row.reprint_reason ?? undefined,
    idempotencyKey: row.idempotency_key,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export type FailedPrintReprintRequest = {
  by: string;
  at: string;
  reason?: string;
};

export const UNPRINTED_PRINT_STATUSES: PrintJobStatus[] = [
  "FAILED",
  "CANCELLED",
  "QUEUED",
  "CLAIMED",
  "PRINTING",
];

/** Jobs that did not print successfully — including queued tickets while the gateway is offline. */
export function isUnprintedFailedJob(job: PrintJob, gatewayOnline: boolean): boolean {
  if (job.status === "PRINTED") return false;
  if (job.status === "FAILED" || job.status === "CANCELLED") return true;
  if (job.errorMessage || job.failedAt) return true;
  if (!gatewayOnline && (job.status === "QUEUED" || job.status === "CLAIMED" || job.status === "PRINTING")) {
    return true;
  }
  return false;
}

export function failedJobReprintRequest(job: PrintJob): FailedPrintReprintRequest | null {
  if (job.status === "PRINTED") return null;
  const meta = job.payload.meta ?? {};
  const by = typeof meta.reprintRequestedBy === "string" ? meta.reprintRequestedBy.trim() : "";
  if (!by) return null;
  const at =
    typeof meta.reprintRequestedAt === "string" && meta.reprintRequestedAt
      ? meta.reprintRequestedAt
      : (job.failedAt ?? job.updatedAt);
  const reason =
    typeof meta.reprintRequestedReason === "string" && meta.reprintRequestedReason.trim()
      ? meta.reprintRequestedReason.trim()
      : undefined;
  return { by, at, reason };
}


function gatewayFromRow(row: GatewayRow): PrintGateway {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    branch: row.branch,
    status: row.status,
    lastSeenAt: row.last_seen_at ?? undefined,
    claimedByUserId: row.claimed_by_user_id ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function printerFromRow(row: PrinterRow): PrinterRecord {
  return {
    id: row.id,
    name: row.name,
    printerType: row.printer_type,
    connectionType: row.connection_type,
    stationId: row.station_id ?? undefined,
    gatewayId: row.gateway_id,
    paperWidth: row.paper_width,
    status: row.status,
    lastSeenAt: row.last_seen_at ?? undefined,
  };
}

export function isPrintGatewayMode() {
  return resolvedPrinterMode() === "gateway";
}

export function defaultPrintGatewayCode() {
  return loadPosPrinterSettings().gatewayCode?.trim() || DEFAULT_GATEWAY_CODE;
}

export type EnqueuePrintJobInput = {
  orderId?: string;
  jobType: PrintJobType;
  payload: PrintJobPayload;
  idempotencyKey: string;
  requestedBy?: string;
  reprintOf?: string;
  reprintReason?: string;
  branch?: string;
};

const NOT_CONFIGURED = "The API is not configured for print jobs.";

/**
 * Queues a job on this device's gateway. The API creates the default gateway and
 * printer on first use and returns the existing job for a repeated idempotency key.
 */
export async function enqueuePrintJob(
  input: EnqueuePrintJobInput,
): Promise<{ ok: true; job: PrintJob; created: boolean } | { ok: false; error: string }> {
  if (!isBackendConfigured) return { ok: false, error: NOT_CONFIGURED };
  try {
    const { job, created } = await api<{ job: PrintJobRow; created: boolean }>("/print/jobs", {
      method: "POST",
      body: {
        ...input,
        payload: {
          ...input.payload,
          paperWidth: input.payload.paperWidth ?? loadPosPrinterSettings().paperWidth,
        },
        gatewayCode: defaultPrintGatewayCode(),
      },
    });
    return { ok: true, job: jobFromRow(job), created };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

export type StationBonoEnqueueItem = {
  orderId: string;
  orderNo?: string;
  tableNumber?: string;
  area?: string;
  ticketId: string;
  station: string;
  text: string;
  batchKey?: string;
  /**
   * True for anything a person asked to print again (reprint, return, void,
   * or a slip with no stored ticket id). Those get a key of their own, so the
   * server never treats a second tap as a duplicate of an earlier print.
   */
  unique?: boolean;
};

/** One random value per print tap; a network retry of the same tap reuses it. */
export function printRequestNonce() {
  const random = globalThis.crypto?.randomUUID?.();
  if (random) return random;
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Key that decides when the server treats a bono request as a repeat.
 * A fresh ticket keeps a stable key so two devices cannot both print it;
 * a requested reprint is keyed by the tap that asked for it.
 */
export function bonoPrintKey(item: StationBonoEnqueueItem, nonce: string) {
  if (item.unique) return `bono:${item.orderId}:${item.ticketId}:${nonce}`;
  const batch = item.batchKey ?? new Date().toISOString().slice(0, 16);
  return `bono:${item.orderId}:${item.ticketId}:${batch}`;
}

/** Every receipt tap is its own print: the print counter is per device and resets with the bill. */
export function receiptPrintKey(orderId: string, printCount: number, nonce: string) {
  return `receipt:${orderId}:${printCount}:${nonce}`;
}

export async function enqueueStationBonoJobs(
  items: StationBonoEnqueueItem[],
  requestedBy?: string,
  branch?: string,
): Promise<{ ok: boolean; queued: number; duplicates: number; error?: string; jobs: PrintJob[] }> {
  if (items.length === 0) return { ok: true, queued: 0, duplicates: 0, jobs: [] };
  const nonce = printRequestNonce();
  const results = await Promise.all(
    items.map((item) => {
      return enqueuePrintJob({
        orderId: item.orderId,
        jobType: "STATION_BONO",
        requestedBy,
        branch,
        idempotencyKey: bonoPrintKey(item, nonce),
        payload: {
          text: item.text,
          station: item.station,
          orderNo: item.orderNo,
          tableNumber: item.tableNumber,
          area: item.area,
          meta: { ticketId: item.ticketId },
        },
      });
    }),
  );
  const jobs: PrintJob[] = [];
  let duplicates = 0;
  for (const result of results) {
    if (!result.ok) return { ok: false, queued: jobs.length, duplicates, error: result.error, jobs };
    if (result.created) jobs.push(result.job);
    else duplicates += 1;
  }
  return { ok: true, queued: jobs.length, duplicates, jobs };
}

export async function enqueueCustomerReceiptJob(input: {
  orderId: string;
  orderNo?: string;
  tableNumber?: string;
  area?: string;
  text: string;
  printCount: number;
  requestedBy?: string;
  branch?: string;
}) {
  return enqueuePrintJob({
    orderId: input.orderId,
    jobType: "CUSTOMER_RECEIPT",
    requestedBy: input.requestedBy,
    branch: input.branch,
    idempotencyKey: receiptPrintKey(input.orderId, input.printCount, printRequestNonce()),
    payload: {
      text: input.text,
      orderNo: input.orderNo,
      tableNumber: input.tableNumber,
      area: input.area,
      meta: { printCount: input.printCount },
    },
  });
}

export async function enqueueTestPrintJob(input?: { requestedBy?: string; branch?: string; text?: string }) {
  const stamp = Date.now();
  return enqueuePrintJob({
    jobType: "TEST",
    requestedBy: input?.requestedBy,
    branch: input?.branch,
    idempotencyKey: `test:${stamp}`,
    payload: {
      text:
        input?.text ??
        [
          "----------------------------",
          "      POS PRINTER TEST",
          "----------------------------",
          `Queued: ${new Date(stamp).toLocaleString("en-GB")}`,
          "Cashier print gateway",
          "PRINTER READY",
          "----------------------------",
        ].join("\n"),
      meta: { test: true },
    },
  });
}

export async function requestReprint(input: {
  originalJobId: string;
  reason: string;
  requestedBy: string;
  branch?: string;
}) {
  if (!isBackendConfigured) return { ok: false as const, error: NOT_CONFIGURED };
  try {
    const { job } = await api<{ job: PrintJobRow }>(
      `/print/jobs/${encodeURIComponent(input.originalJobId)}/reprint`,
      {
        method: "POST",
        body: {
          reason: input.reason,
          requestedBy: input.requestedBy,
          branch: input.branch,
          gatewayCode: defaultPrintGatewayCode(),
        },
      },
    );
    return { ok: true as const, job: jobFromRow(job), created: true };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function listPrintJobs(filters?: {
  status?: PrintJobStatus | PrintJobStatus[];
  gatewayId?: string;
  limit?: number;
}) {
  if (!isBackendConfigured) return [] as PrintJob[];
  const statuses = filters?.status
    ? Array.isArray(filters.status)
      ? filters.status
      : [filters.status]
    : [];
  const { jobs } = await api<{ jobs: PrintJobRow[] }>("/print/jobs", {
    query: {
      status: statuses.length ? statuses.join(",") : undefined,
      gatewayId: filters?.gatewayId,
      limit: filters?.limit ?? 50,
    },
  });
  return jobs.map(jobFromRow);
}

/** Re-queues a job (failed, cancelled or stuck); printed jobs need a reprint instead. */
export async function retryFailedPrintJob(jobId: string) {
  if (!isBackendConfigured) throw new Error(NOT_CONFIGURED);
  const { job } = await api<{ job: PrintJobRow }>(
    `/print/jobs/${encodeURIComponent(jobId)}/retry`,
    { method: "POST" },
  );
  return jobFromRow(job);
}

export async function requestFailedPrintJobReprint(input: {
  jobId: string;
  requestedBy: string;
  reason?: string;
}) {
  if (!isBackendConfigured) throw new Error(NOT_CONFIGURED);
  const { job } = await api<{ job: PrintJobRow }>(
    `/print/jobs/${encodeURIComponent(input.jobId)}/reprint-request`,
    { method: "POST", body: { requestedBy: input.requestedBy, reason: input.reason } },
  );
  return jobFromRow(job);
}

export async function clearFailedPrintJobReprintRequest(jobId: string) {
  if (!isBackendConfigured) throw new Error(NOT_CONFIGURED);
  const { job } = await api<{ job: PrintJobRow }>(
    `/print/jobs/${encodeURIComponent(jobId)}/reprint-request`,
    { method: "DELETE" },
  );
  return jobFromRow(job);
}

type GatewayResponse = {
  gateway: GatewayRow | null;
  stats: { queued: number; failed: number; printing: number; lastPrintedAt: string | null };
};

function fetchGateway(code = defaultPrintGatewayCode()) {
  return api<GatewayResponse>(`/print/gateways/${encodeURIComponent(code)}`);
}

export async function fetchPrintGatewayByCode(code = defaultPrintGatewayCode()) {
  if (!isBackendConfigured) return null;
  const { gateway } = await fetchGateway(code);
  return gateway ? gatewayFromRow(gateway) : null;
}

/** The gateway and its queue counts in one request. */
export async function fetchPrintGatewayWithStats(code = defaultPrintGatewayCode()) {
  if (!isBackendConfigured) {
    return {
      gateway: null,
      stats: { queued: 0, failed: 0, printing: 0, lastPrintedAt: undefined as string | undefined },
    };
  }
  const { gateway, stats } = await fetchGateway(code);
  return {
    gateway: gateway ? gatewayFromRow(gateway) : null,
    stats: {
      queued: stats.queued,
      failed: stats.failed,
      printing: stats.printing,
      lastPrintedAt: stats.lastPrintedAt ?? undefined,
    },
  };
}

/** Queue counts for this device's gateway (the gateway id argument is kept for callers). */
export async function fetchGatewayQueueStats(_gatewayId?: string) {
  if (!isBackendConfigured) {
    return { queued: 0, failed: 0, printing: 0, lastPrintedAt: undefined as string | undefined };
  }
  const { stats } = await fetchGateway();
  return {
    queued: stats.queued,
    failed: stats.failed,
    printing: stats.printing,
    lastPrintedAt: stats.lastPrintedAt ?? undefined,
  };
}

/** Calls `onChange` when a job on this gateway, or the gateway itself, changes. */
export function subscribePrintJobs(gatewayId: string, onChange: () => void): () => void {
  if (!isBackendConfigured) return () => undefined;
  return subscribeDbChanges((change) => {
    if (change.event === "RESYNC") onChange();
    else if (change.table === "print_jobs" && change.row?.gateway_id === gatewayId) onChange();
    else if (change.table === "print_gateways" && change.row?.id === gatewayId) onChange();
  });
}

export function gatewayLooksOnline(gateway: PrintGateway | null | undefined, maxAgeMs = 45_000) {
  if (!gateway || gateway.status === "OFFLINE") return false;
  if (!gateway.lastSeenAt) return false;
  const age = Date.now() - new Date(gateway.lastSeenAt).getTime();
  return Number.isFinite(age) && age <= maxAgeMs && gateway.status !== "OFFLINE";
}

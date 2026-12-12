import { useEffect, useState } from "react";
import { isBackendConfigured } from "./backend/http.ts";
import {
  defaultPrintGatewayCode,
  failedJobReprintRequest,
  fetchPrintGatewayWithStats,
  gatewayLooksOnline,
  isPrintGatewayMode,
  isUnprintedFailedJob,
  listPrintJobs,
  subscribePrintJobs,
  UNPRINTED_PRINT_STATUSES,
  type PrintGateway,
  type PrintJob,
} from "./print-jobs.ts";

export type PrintGatewaySnapshot = {
  gateway: PrintGateway | null;
  online: boolean;
  queued: number;
  failed: number;
  printing: number;
  waiting: number;
  lastPrintedAt?: string;
  recentJobs: PrintJob[];
};

export async function loadPrintGatewaySnapshot(): Promise<PrintGatewaySnapshot> {
  const { gateway, stats } = await fetchPrintGatewayWithStats(defaultPrintGatewayCode());
  const online = gatewayLooksOnline(gateway);
  const loaded = gateway
    ? await listPrintJobs({ gatewayId: gateway.id, status: UNPRINTED_PRINT_STATUSES, limit: 50 })
    : [];
  const recentJobs = loaded.filter((job) => isUnprintedFailedJob(job, online));
  return {
    gateway,
    online,
    queued: stats.queued,
    failed: recentJobs.length,
    printing: stats.printing,
    waiting: stats.queued + stats.failed + stats.printing,
    lastPrintedAt: stats.lastPrintedAt,
    recentJobs,
  };
}

export { subscribePrintJobs, defaultPrintGatewayCode };

/** Failed jobs that staff asked a manager to reprint. */
export function useFailedPrintReprintJobs(enabled: boolean) {
  const [jobs, setJobs] = useState<PrintJob[]>([]);

  useEffect(() => {
    if (!enabled || !isBackendConfigured || !isPrintGatewayMode()) {
      setJobs([]);
      return;
    }
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    let gatewayId: string | undefined;
    let debounce: number | null = null;

    const load = async () => {
      try {
        const snapshot = await loadPrintGatewaySnapshot();
        if (cancelled) return;
        setJobs(snapshot.recentJobs.filter((job) => Boolean(failedJobReprintRequest(job))));
        if (snapshot.gateway?.id && snapshot.gateway.id !== gatewayId) {
          unsubscribe?.();
          gatewayId = snapshot.gateway.id;
          // A busy queue changes several times per ticket; refetch once it settles.
          unsubscribe = subscribePrintJobs(gatewayId, () => {
            if (debounce) window.clearTimeout(debounce);
            debounce = window.setTimeout(() => {
              debounce = null;
              void load();
            }, 2_500);
          });
        }
      } catch {
        if (!cancelled) setJobs([]);
      }
    };

    void load();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      void load();
      // Job changes arrive live via subscribePrintJobs; this is only a backup.
    }, 5 * 60_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      if (debounce) window.clearTimeout(debounce);
      unsubscribe?.();
    };
  }, [enabled]);

  return jobs;
}

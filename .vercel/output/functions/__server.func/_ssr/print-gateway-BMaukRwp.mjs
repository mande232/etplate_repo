import { r as reactExports } from "../_libs/react.mjs";
import { aK as isBackendConfigured, bi as isPrintGatewayMode, aB as failedJobReprintRequest, bm as subscribePrintJobs, bV as fetchPrintGatewayByCode, bW as defaultPrintGatewayCode, bX as fetchGatewayQueueStats, bY as gatewayLooksOnline, bk as listPrintJobs, bl as isUnprintedFailedJob, bj as UNPRINTED_PRINT_STATUSES } from "./router-Vb911OjB.mjs";
async function loadPrintGatewaySnapshot() {
  const gateway = await fetchPrintGatewayByCode(defaultPrintGatewayCode());
  const stats = await fetchGatewayQueueStats(gateway?.id);
  const online = gatewayLooksOnline(gateway);
  const loaded = gateway ? await listPrintJobs({ gatewayId: gateway.id, status: UNPRINTED_PRINT_STATUSES, limit: 50 }) : [];
  const recentJobs = loaded.filter((job) => isUnprintedFailedJob(job, online));
  return {
    gateway,
    online,
    queued: stats.queued,
    failed: recentJobs.length,
    printing: stats.printing,
    waiting: stats.queued + stats.failed + stats.printing,
    lastPrintedAt: stats.lastPrintedAt,
    recentJobs
  };
}
function useFailedPrintReprintJobs(enabled) {
  const [jobs, setJobs] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (!enabled || !isBackendConfigured || !isPrintGatewayMode()) {
      setJobs([]);
      return;
    }
    let cancelled = false;
    let unsubscribe;
    let gatewayId;
    const load = async () => {
      try {
        const snapshot = await loadPrintGatewaySnapshot();
        if (cancelled) return;
        setJobs(snapshot.recentJobs.filter((job) => Boolean(failedJobReprintRequest(job))));
        if (snapshot.gateway?.id && snapshot.gateway.id !== gatewayId) {
          unsubscribe?.();
          gatewayId = snapshot.gateway.id;
          unsubscribe = subscribePrintJobs(gatewayId, () => {
            void load();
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
    }, 6e4);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      unsubscribe?.();
    };
  }, [enabled]);
  return jobs;
}
export {
  loadPrintGatewaySnapshot as l,
  useFailedPrintReprintJobs as u
};

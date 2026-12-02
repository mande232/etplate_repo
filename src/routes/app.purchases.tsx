import { createFileRoute } from "@tanstack/react-router";
import { StockManagementPage } from "@/components/stock/stock-management-page";

export const Route = createFileRoute("/app/purchases")({
  component: PurchasesRoute,
  validateSearch: (search: Record<string, unknown>) => ({
    workspace: typeof search.workspace === "string" ? search.workspace : undefined,
    tab: typeof search.tab === "string" ? search.tab : undefined,
  }),
});

function PurchasesRoute() {
  return <StockManagementPage initialTab="daily-purchases" />;
}
